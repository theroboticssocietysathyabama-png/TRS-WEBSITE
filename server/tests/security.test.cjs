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
const Blog = require(path.join(serverDist, 'models/Blog.js')).default;
const SiteData = require(path.join(serverDist, 'models/SiteData.js')).default;
const { deriveCsrfToken, SESSION_COOKIE_NAME } = require(path.join(serverDist, 'utils/cookies.js'));
const { detectSafeImageMime, sanitizeFilename } = require(path.join(serverDist, 'utils/fileSignatures.js'));
const { getJwtSecret } = require(path.join(serverDist, 'utils/envConfig.js'));

function sendReq(socketPath, method, reqPath, headers = {}, rawBody = null, isJson = true) {
  return new Promise((resolve, reject) => {
    let bodyBuf = null;
    const hdrs = { ...headers };
    if (rawBody !== null) {
      bodyBuf = Buffer.isBuffer(rawBody) ? rawBody : Buffer.from(isJson ? JSON.stringify(rawBody) : String(rawBody), 'utf8');
      if (isJson && !hdrs['Content-Type']) hdrs['Content-Type'] = 'application/json';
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

function buildMultipart(boundary, fields = {}, fileField = null) {
  const parts = [];
  for (const [k, v] of Object.entries(fields)) {
    parts.push(Buffer.from(`--${boundary}\r\nContent-Disposition: form-data; name="${k}"\r\n\r\n${v}\r\n`));
  }
  if (fileField) {
    parts.push(
      Buffer.from(`--${boundary}\r\nContent-Disposition: form-data; name="${fileField.name}"; filename="${fileField.filename}"\r\nContent-Type: ${fileField.type}\r\n\r\n`),
      fileField.data,
      Buffer.from('\r\n')
    );
  }
  parts.push(Buffer.from(`--${boundary}--\r\n`));
  return Buffer.concat(parts);
}

describe('Backend Security & Access Control Suite', () => {
  let srv;
  let pipePath;
  const siteStore = new Map();
  let adminHeaders;
  const orig = {};

  before(async () => {
    assert.equal(mongoose.connection.readyState, 0, 'Tests must run disconnected from production Atlas DB');
    pipePath = `\\\\.\\pipe\\trs-sec-${process.pid}-${Date.now()}`;
    srv = http.createServer(app);
    await new Promise((r) => srv.listen(pipePath, r));

    orig.AdminFindOne = Admin.findOne;
    orig.SiteFind = SiteData.find;
    orig.SiteFindOne = SiteData.findOne;
    orig.SiteFindOneAndUpdate = SiteData.findOneAndUpdate;
    orig.SiteCreate = SiteData.create;
    orig.SiteDeleteOne = SiteData.deleteOne;
    orig.BlogFind = Blog.find;

    Admin.findOne = () => ({
      select: () => ({
        lean: async () => ({
          _id: '507f1f77bcf86cd799439011',
          email: 'admin@trs.local',
          name: 'Admin',
          role: 'admin',
          tokenVersion: 0,
        }),
      }),
    });

    SiteData.find = (query = {}) => ({
      select() { return this; },
      lean: async () => {
        const list = Array.from(siteStore.values());
        if (query?.key?.$in) return list.filter((e) => query.key.$in.includes(e.key));
        return list;
      },
    });
    SiteData.findOne = ({ key }) => ({
      select() { return this; },
      lean: async () => siteStore.get(key) || null,
    });
    SiteData.findOneAndUpdate = ({ key }, update) => {
      const nextVal = update?.$set?.value;
      const doc = { key, value: nextVal };
      siteStore.set(key, doc);
      const q = { select: () => q, then: (res, rej) => Promise.resolve(doc).then(res, rej) };
      return q;
    };
    SiteData.create = async ({ key, value }) => {
      const doc = { key, value };
      siteStore.set(key, doc);
      return doc;
    };
    SiteData.deleteOne = async ({ key }) => {
      const had = siteStore.delete(key);
      return { deletedCount: had ? 1 : 0 };
    };
    Blog.find = () => ({
      select() { return this; },
      populate() { return this; },
      sort() { return this; },
      lean: async () => [],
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
    Admin.findOne = orig.AdminFindOne;
    SiteData.find = orig.SiteFind;
    SiteData.findOne = orig.SiteFindOne;
    SiteData.findOneAndUpdate = orig.SiteFindOneAndUpdate;
    SiteData.create = orig.SiteCreate;
    SiteData.deleteOne = orig.SiteDeleteOne;
    Blog.find = orig.BlogFind;
    await new Promise((r) => srv.close(r));
  });

  beforeEach(() => {
    siteStore.clear();
  });

  it('rejects untrusted Vercel/lookalike/null CORS origins while allowing trusted production origins', async () => {
    const trusted = await sendReq(pipePath, 'GET', '/api/health', { Origin: 'https://trs-website.vercel.app' });
    assert.equal(trusted.headers['access-control-allow-origin'], 'https://trs-website.vercel.app');
    assert.equal(trusted.headers['access-control-allow-credentials'], 'true');

    const rootDomain = await sendReq(pipePath, 'GET', '/api/health', { Origin: 'https://theroboticssociety.com' });
    assert.equal(rootDomain.headers['access-control-allow-origin'], 'https://theroboticssociety.com');
    assert.equal(rootDomain.headers['access-control-allow-credentials'], 'true');

    for (const evil of ['https://evil-trs-robotics.vercel.app', 'https://trs-website-attacker.vercel.app', 'https://trs-sathyabama.com.attacker.tld', 'null']) {
      const res = await sendReq(pipePath, 'GET', '/api/health', { Origin: evil });
      assert.equal(res.headers['access-control-allow-origin'], undefined);
      assert.equal(res.headers['access-control-allow-credentials'], undefined);
    }

    assert.equal(typeof getJwtSecret(), 'string');
  });

  it('enforces Cache-Control: no-store and Vary headers on authenticated/private responses', async () => {
    siteStore.set('trs_aboutContent', { key: 'trs_aboutContent', value: { hero: { eyebrow: 'Public' } } });
    siteStore.set('trs_joinResponses', { key: 'trs_joinResponses', value: [{ email: 'secret@trs.edu' }] });

    const pubRes = await sendReq(pipePath, 'GET', '/api/site-data');
    assert.equal(pubRes.status, 200);
    assert.equal(pubRes.json.trs_joinResponses, undefined);
    assert.match(String(pubRes.headers.vary || ''), /Cookie/i);

    const privKeyUnauth = await sendReq(pipePath, 'GET', '/api/site-data/trs_joinResponses');
    assert.equal(privKeyUnauth.status, 401);
    assert.equal(privKeyUnauth.headers['cache-control'], 'no-store');

    const adminBlogs = await sendReq(pipePath, 'GET', '/api/blogs?admin=true', adminHeaders);
    assert.equal(adminBlogs.status, 200);
    assert.equal(adminBlogs.headers['cache-control'], 'no-store');
  });

  it('blocks state-changing cookie requests without valid derived X-CSRF-Token', async () => {
    const cookieOnly = { Cookie: adminHeaders.Cookie };
    const noCsrf = await sendReq(pipePath, 'PUT', '/api/site-data/recruitment_status', cookieOnly, { value: { isOpen: false } });
    assert.equal(noCsrf.status, 403);

    const badCsrf = await sendReq(pipePath, 'PUT', '/api/site-data/recruitment_status', { ...cookieOnly, 'X-CSRF-Token': 'forged' }, { value: { isOpen: false } });
    assert.equal(badCsrf.status, 403);
  });

  it('blocks NoSQL operators, prototype pollution keys, and post-Multer multipart object payloads', async () => {
    const bodyInj = await sendReq(pipePath, 'POST', '/api/auth/login', {}, { email: { $ne: '' }, password: 'x' });
    assert.equal(bodyInj.status, 400);

    const protoInj = await sendReq(pipePath, 'POST', '/api/auth/login', {}, '{"__proto__":{"admin":true}}', true);
    assert.equal(protoInj.status, 400);

    const boundary = `----trsBound${Date.now()}`;
    const multipartPayload = buildMultipart(boundary, {
      name: 'Alice',
      'email[$ne]': 'x',
      phone: '9876543210',
    });
    const mpRes = await sendReq(
      pipePath,
      'POST',
      '/api/join-requests',
      { 'Content-Type': `multipart/form-data; boundary=${boundary}` },
      multipartPayload,
      false
    );
    assert.equal(mpRes.status, 400);
  });

  it('rejects unrecognized SiteData keys and obfuscated XSS URLs cleanly', async () => {
    const badKey = await sendReq(pipePath, 'PUT', '/api/site-data/unlisted_key', adminHeaders, { value: { a: 1 } });
    assert.equal(badKey.status, 400);

    const xssDataHtml = await sendReq(pipePath, 'PUT', '/api/site-data/trs_aboutContent', adminHeaders, {
      value: { hero: { primaryButtonTo: 'data:text/html,<script>alert(1)</script>' } },
    });
    assert.equal(xssDataHtml.status, 400);
  });

  it('validates image magic bytes strictly and neutralizes filename path traversal', () => {
    const pngSig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]);
    const svgBuf = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>');
    assert.equal(detectSafeImageMime(pngSig), 'image/png');
    assert.equal(detectSafeImageMime(svgBuf), null);
    assert.equal(sanitizeFilename('../../etc/passwd.png'), 'passwd.png');
  });
});
