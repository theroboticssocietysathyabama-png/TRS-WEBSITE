const { describe, it, before, after, beforeEach } = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const path = require('node:path');

process.env.NODE_ENV = 'test';
process.env.MONGO_URI = '';
process.env.JWT_SECRET = 'isolated_test_jwt_secret_0123456789abcdef0123456789abcdef';
process.env.PASSWORD_SALT = 'isolated_test_salt_0123456789';

const serverDist = path.resolve(__dirname, '../dist');
const app = require(path.join(serverDist, 'server.js')).default;
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const Admin = require(path.join(serverDist, 'models/Admin.js')).default;
const Member = require(path.join(serverDist, 'models/Member.js')).default;
const Event = require(path.join(serverDist, 'models/Event.js')).default;
const Blog = require(path.join(serverDist, 'models/Blog.js')).default;
const Badge = require(path.join(serverDist, 'models/Badge.js')).default;
const Gallery = require(path.join(serverDist, 'models/Gallery.js')).default;
const GalleryImage = require(path.join(serverDist, 'models/GalleryImage.js')).default;
const TickerItem = require(path.join(serverDist, 'models/TickerItem.js')).default;
const SiteData = require(path.join(serverDist, 'models/SiteData.js')).default;
const { deriveCsrfToken, SESSION_COOKIE_NAME } = require(path.join(serverDist, 'utils/cookies.js'));

function sendReq(socketPath, method, reqPath, headers = {}, bodyObj = null) {
  return new Promise((resolve, reject) => {
    const bodyBuf = bodyObj === null ? null : Buffer.from(JSON.stringify(bodyObj), 'utf8');
    const hdrs = { ...headers };
    if (bodyBuf) {
      hdrs['Content-Type'] = 'application/json';
      hdrs['Content-Length'] = String(bodyBuf.length);
    }
    const req = http.request({ socketPath, method, path: reqPath, headers: hdrs }, (res) => {
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => {
        const text = Buffer.concat(chunks).toString('utf8');
        let json = null;
        try { json = JSON.parse(text); } catch {}
        resolve({ status: res.statusCode, headers: res.headers, text, json });
      });
    });
    req.on('error', reject);
    if (bodyBuf) req.write(bodyBuf);
    req.end();
  });
}

describe('Backend Data Integrity & API Contract Suite', () => {
  let srv;
  let pipePath;
  let adminHeaders;
  const members = new Map();
  const events = new Map();
  const blogs = new Map();
  const badges = new Map();
  const tickers = new Map();
  const orig = {};
  let origReadyDesc;

  const setReadyState = (v) => Object.defineProperty(mongoose.connection, 'readyState', { value: v, configurable: true, writable: true });

  before(async () => {
    assert.equal(mongoose.connection.readyState, 0);
    origReadyDesc = Object.getOwnPropertyDescriptor(mongoose.connection, 'readyState');

    pipePath = `\\\\.\\pipe\\trs-data-${process.pid}-${Date.now()}`;
    srv = http.createServer(app);
    await new Promise((r) => srv.listen(pipePath, r));

    orig.AdminFindOne = Admin.findOne;
    orig.MemberFind = Member.find;
    orig.MemberFindById = Member.findById;
    orig.EventCreate = Event.create;
    orig.EventFindById = Event.findById;
    orig.EventFindByIdAndUpdate = Event.findByIdAndUpdate;
    orig.BlogCreate = Blog.create;
    orig.BlogFindOne = Blog.findOne;
    orig.BlogFindById = Blog.findById;
    orig.BlogFindOneAndUpdate = Blog.findOneAndUpdate;
    orig.BadgeSave = Badge.prototype.save;
    orig.GalleryFindOne = Gallery.findOne;
    orig.GalleryFindById = Gallery.findById;
    orig.GalleryImageFind = GalleryImage.find;
    orig.TickerFindById = TickerItem.findById;
    orig.TickerSave = TickerItem.prototype.save;
    orig.SiteFindOne = SiteData.findOne;

    Admin.findOne = () => ({
      select: () => ({
        lean: async () => ({ _id: '507f1f77bcf86cd799439011', email: 'admin@trs.local', name: 'Admin', role: 'admin', tokenVersion: 0 }),
      }),
    });

    Member.find = (q = {}) => {
      const match = () => {
        const list = Array.from(members.values());
        if (q?._id?.$in) return list.filter((m) => q._id.$in.map(String).includes(String(m._id)));
        return list;
      };
      const chain = {
        select() { return chain; },
        lean: async () => match(),
        then: (res, rej) => Promise.resolve(match()).then(res, rej),
      };
      return chain;
    };
    Member.findById = (id) => ({
      select() { return this; },
      lean: async () => members.get(String(id)) || null,
    });

    Event.create = async (data) => {
      const doc = new Event(data);
      await doc.validate();
      const obj = doc.toObject();
      events.set(String(obj._id), JSON.parse(JSON.stringify(obj)));
      return obj;
    };
    Event.findById = (id) => ({
      lean: async () => events.get(String(id)) || null,
    });
    Event.findByIdAndUpdate = async (id, upd) => {
      const existing = events.get(String(id));
      if (!existing) return null;
      const merged = { ...existing, ...(upd?.$set || {}) };
      const doc = new Event(merged);
      await doc.validate();
      const saved = doc.toObject();
      saved._id = existing._id;
      events.set(String(id), JSON.parse(JSON.stringify(saved)));
      return saved;
    };

    Blog.create = async (data) => {
      const doc = new Blog(data);
      await doc.validate();
      const obj = doc.toObject();
      blogs.set(String(obj._id), JSON.parse(JSON.stringify(obj)));
      return obj;
    };
    Blog.findOne = (filter = {}) => ({
      lean: async () => {
        for (const b of blogs.values()) {
          if (filter.blogId && b.blogId === filter.blogId) return JSON.parse(JSON.stringify(b));
          if (filter._id && String(b._id) === String(filter._id)) return JSON.parse(JSON.stringify(b));
          if (Array.isArray(filter.$or) && filter.$or.some((c) => (c.blogId && b.blogId === c.blogId) || (c._id && String(b._id) === String(c._id)))) {
            return JSON.parse(JSON.stringify(b));
          }
        }
        return null;
      },
    });
    Blog.findById = (id) => ({
      populate() { return this; },
      lean() { return this; },
      then: (res, rej) => Promise.resolve(blogs.get(String(id)) || null).then(res, rej),
    });
    Blog.findOneAndUpdate = (filter = {}, upd = {}) => ({
      populate() { return this; },
      then(res, rej) {
        let existing = null;
        for (const b of blogs.values()) {
          if (
            (filter._id && String(b._id) === String(filter._id)) ||
            (filter.blogId && b.blogId === filter.blogId) ||
            (Array.isArray(filter.$or) && filter.$or.some((c) => (c.blogId && b.blogId === c.blogId) || (c._id && String(b._id) === String(c._id))))
          ) {
            existing = b;
            break;
          }
        }
        if (!existing) return Promise.resolve(null).then(res, rej);
        const next = { ...existing, ...(upd?.$set || upd) };
        blogs.set(String(existing._id), next);
        return Promise.resolve(next).then(res, rej);
      },
    });

    Badge.prototype.save = async function () {
      await this.validate();
      const obj = this.toObject();
      badges.set(String(obj._id), JSON.parse(JSON.stringify(obj)));
      return this;
    };

    Gallery.findOne = () => ({
      select() { return this; },
      lean() { return this; },
      then: (res, rej) => Promise.resolve(null).then(res, rej),
    });
    Gallery.findById = () => ({
      select() { return this; },
      lean() { return this; },
      then: (res, rej) => Promise.resolve(null).then(res, rej),
    });
    GalleryImage.find = () => ({
      sort() { return this; },
      lean: async () => [],
    });

    TickerItem.findById = async (id) => {
      const raw = tickers.get(String(id));
      return raw ? new TickerItem(raw) : null;
    };
    TickerItem.prototype.save = async function () {
      const obj = this.toObject();
      tickers.set(String(obj._id), JSON.parse(JSON.stringify(obj)));
      return this;
    };

    SiteData.findOne = () => ({
      maxTimeMS() { return this; },
      lean: async () => { throw new Error('Simulated DB outage'); },
    });

    const token = jwt.sign(
      { id: '507f1f77bcf86cd799439011', email: 'admin@trs.local', name: 'Admin', role: 'admin', tv: 0 },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );
    adminHeaders = {
      Cookie: `${SESSION_COOKIE_NAME}=${token}`,
      'X-CSRF-Token': deriveCsrfToken(token),
    };
  });

  after(async () => {
    if (origReadyDesc) Object.defineProperty(mongoose.connection, 'readyState', origReadyDesc);
    Admin.findOne = orig.AdminFindOne;
    Member.find = orig.MemberFind;
    Member.findById = orig.MemberFindById;
    Event.create = orig.EventCreate;
    Event.findById = orig.EventFindById;
    Event.findByIdAndUpdate = orig.EventFindByIdAndUpdate;
    Blog.create = orig.BlogCreate;
    Blog.findOne = orig.BlogFindOne;
    Blog.findById = orig.BlogFindById;
    Blog.findOneAndUpdate = orig.BlogFindOneAndUpdate;
    Badge.prototype.save = orig.BadgeSave;
    Gallery.findOne = orig.GalleryFindOne;
    Gallery.findById = orig.GalleryFindById;
    GalleryImage.find = orig.GalleryImageFind;
    TickerItem.findById = orig.TickerFindById;
    TickerItem.prototype.save = orig.TickerSave;
    SiteData.findOne = orig.SiteFindOne;
    await new Promise((r) => srv.close(r));
  });

  beforeEach(() => {
    setReadyState(1);
    members.clear();
    events.clear();
    blogs.clear();
    badges.clear();
    tickers.clear();
    members.set('507f1f77bcf86cd799439022', {
      _id: '507f1f77bcf86cd799439022',
      name: 'Alice',
      division: 'Technical',
      team: 'Technical',
      isActive: true,
    });
  });

  it('preserves full coordinator fields across Event create and partial title-only update', async () => {
    const createRes = await sendReq(pipePath, 'POST', '/api/events', adminHeaders, {
      title: 'RoboHack',
      date: '2026-10-12',
      time: '10:00 AM',
      coordinators: [{
        memberId: '507f1f77bcf86cd799439022',
        name: 'Alice',
        role: 'Lead',
        phone: '9876543210',
        email: 'alice@trs.edu',
        division: 'Technical',
        team: 'Technical',
      }],
    });
    assert.equal(createRes.status, 201);
    const id = createRes.json._id;
    assert.equal(createRes.json.coordinators[0].division, 'Technical');

    const updRes = await sendReq(pipePath, 'PUT', `/api/events/${id}`, adminHeaders, { title: 'RoboHack v2' });
    assert.equal(updRes.status, 200);
    assert.equal(updRes.json.title, 'RoboHack v2');
    assert.equal(updRes.json.coordinators[0].memberId, '507f1f77bcf86cd799439022');
    assert.equal(updRes.json.coordinators[0].email, 'alice@trs.edu');
  });

  it('validates Blog team authors and preserves primary author during coAuthors-only updates', async () => {
    const invalidAuthor = await sendReq(pipePath, 'POST', '/api/blogs', adminHeaders, {
      title: 'Invalid Ref',
      content: 'Body',
      primaryAuthor: { authorType: 'team', memberId: 'not-valid' },
    });
    assert.equal(invalidAuthor.status, 400);

    const created = await sendReq(pipePath, 'POST', '/api/blogs', adminHeaders, {
      title: 'Valid Post',
      content: 'Body',
      primaryAuthor: { authorType: 'manual', authorName: 'Primary Alice' },
    });
    assert.equal(created.status, 201);

    const coUpd = await sendReq(pipePath, 'PUT', `/api/blogs/${created.json._id}`, adminHeaders, {
      coAuthors: [{ authorType: 'manual', authorName: 'Co Bob' }],
    });
    assert.equal(coUpd.status, 200);
    assert.equal(coUpd.json.authors.length, 2);
    assert.equal(coUpd.json.authors[0].authorName, 'Primary Alice');
  });

  it('rejects non-existent Badge member references (404) and allows active member assignment', async () => {
    const missing = await sendReq(pipePath, 'POST', '/api/badges/assign', adminHeaders, {
      memberId: '507f1f77bcf86cd799439099',
      memberName: 'Ghost',
      badgeType: 'top-performer',
      badgeLabel: 'Top Performer',
    });
    assert.equal(missing.status, 404);

    const valid = await sendReq(pipePath, 'POST', '/api/badges/assign', adminHeaders, {
      memberId: '507f1f77bcf86cd799439022',
      memberName: 'Spoofed Name',
      badgeType: 'top-performer',
      badgeLabel: 'Top Performer',
    });
    assert.equal(valid.status, 201);
    assert.equal(valid.json.memberName, 'Alice');
  });

  it('fails closed (503) on recruitment status DB outage and returns 404 on missing gallery event', async () => {
    const statusRes = await sendReq(pipePath, 'GET', '/api/join-requests/status');
    assert.equal(statusRes.status, 503);

    const galRes = await sendReq(pipePath, 'GET', '/api/gallery/missing-event');
    assert.equal(galRes.status, 404);
  });

  it('rejects invalid/rollover ticker expiry strings with 400 while allowing valid ISO dates', async () => {
    const badRollover = await sendReq(pipePath, 'POST', '/api/tickers', adminHeaders, {
      title: 'Bad Date',
      type: 'announcement',
      expiry: '2026-02-31T10:00:00Z',
    });
    assert.equal(badRollover.status, 400);

    const valid = await sendReq(pipePath, 'POST', '/api/tickers', adminHeaders, {
      title: 'Good Date',
      type: 'announcement',
      expiry: '2030-12-31T23:59:59.000Z',
    });
    assert.equal(valid.status, 201);
  });
});
