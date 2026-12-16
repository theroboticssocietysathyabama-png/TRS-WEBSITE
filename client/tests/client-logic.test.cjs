const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const Module = require('node:module');
const esbuild = require(path.resolve(__dirname, '../node_modules/esbuild'));

async function compileClientModule(entryRelFromClient, stubs = {}, external = []) {
  const entryAbs = path.resolve(__dirname, '..', entryRelFromClient);
  const res = await esbuild.build({
    entryPoints: [entryAbs],
    bundle: true,
    write: false,
    platform: 'node',
    format: 'cjs',
    jsx: 'automatic',
    external,
    define: {
      'import.meta.env': JSON.stringify({ DEV: false, PROD: true, VITE_API_BASE: '', VITE_API_URL: '', VITE_ALLOW_CROSS_ORIGIN_API: '' }),
    },
    plugins: [
      {
        name: 'test-stubs',
        setup(build) {
          for (const [pattern, code] of Object.entries(stubs)) {
            const re = new RegExp(pattern);
            build.onResolve({ filter: re }, (args) => ({ path: args.path, namespace: `stub-${pattern}` }));
            build.onLoad({ filter: /.*/, namespace: `stub-${pattern}` }, () => ({ contents: code, loader: 'js' }));
          }
        },
      },
    ],
  });
  const mod = new Module(entryAbs);
  mod.paths = [path.resolve(__dirname, '../node_modules'), path.resolve(__dirname, '../../node_modules')];
  const fn = new Function('exports', 'require', 'module', '__filename', '__dirname', res.outputFiles[0].text);
  fn(mod.exports, mod.require.bind(mod), mod, entryAbs, path.dirname(entryAbs));
  return mod.exports;
}

describe('Client Utilities, Networking & State Logic Suite', () => {
  it('parses JSON/plain photo sources and resolves media URLs consistently', async () => {
    const origWindow = globalThis.window;
    globalThis.window = { location: { hostname: 'trs-website.vercel.app' } };
    try {
      const mediaUrl = await compileClientModule('src/services/mediaUrl.ts');
      assert.equal(mediaUrl.parsePhotoSrc(undefined), '');
      assert.equal(mediaUrl.parsePhotoSrc(''), '');
      assert.equal(mediaUrl.parsePhotoSrc('{"src":"/api/media/abc","focalX":50}'), '/api/media/abc');
      assert.equal(mediaUrl.parsePhotoSrc('/api/media/abc'), '/api/media/abc');
      assert.equal(mediaUrl.parsePhotoSrc('{bad-json'), '{bad-json');
      assert.equal(mediaUrl.resolveMediaUrl('/api/media/abc'), '/api/media/abc');
    } finally {
      globalThis.window = origWindow;
    }
  });

  it('strictly parses event IST dates/times and ignores room numbers', async () => {
    const eventUtils = await compileClientModule('src/utils/eventUtils.ts');
    const nowLateMs = new Date('2026-08-10T10:30:00Z').getTime(); // 16:00 IST
    assert.equal(eventUtils.getEventStatus('2026-08-10', 'Room 101, 2:00 PM', nowLateMs), 'completed');
    assert.equal(eventUtils.getEventStatus('2026-08-10', '9:00 PM - 2:00 AM', nowLateMs), 'upcoming');
    assert.equal(eventUtils.getEventStatus('2026-02-31', '10:00 AM', nowLateMs), 'upcoming');
  });

  it('decodes Blob error payloads in axiosInstance without losing server messages', async () => {
    const axiosMod = await compileClientModule('src/services/axiosInstance.ts');
    const blob = new Blob([JSON.stringify({ message: 'Resume record not found' })], { type: 'application/json' });
    const msg = await axiosMod.extractAxiosErrorMessage({
      isAxiosError: true,
      message: 'Request failed with status code 404',
      response: { status: 404, data: blob },
    });
    assert.equal(msg, 'Resume record not found');
    assert.equal(axiosMod.DEFAULT_REQUEST_TIMEOUT_MS >= 30000, true);
    assert.equal(axiosMod.UPLOAD_TIMEOUT_MS >= 120000, true);
  });

  it('rethrows recruitment status errors instead of failing open in websiteService', async () => {
    const mod = await compileClientModule('src/services/website/websiteService.ts', {
      'axiosInstance$': `export default { get: async () => { throw new Error('Network error'); }, post: async () => ({}), put: async () => ({}), delete: async () => ({}) };`,
    });
    await assert.rejects(() => mod.fetchRecruitmentStatus(), /Network error/);
  });

  it('interprets live backend/Mongo health status in Dashboard helper', async () => {
    const dashMod = await compileClientModule(
      'src/pages/admin/Dashboard.tsx',
      {
        '\\.css$': 'export default "";',
        'AuthContext$|Loader$': 'export default function Loader(){ return null; } export function useAuth(){ return { admin: null }; }',
      },
      ['react', 'react/jsx-runtime', 'react-dom', 'react-router-dom']
    );
    const degraded = dashMod.interpretHealthStatus({ status: 'ok', mongo: 'disconnected', mongoReadyState: 0 }, false);
    assert.equal(degraded.apiLabel, 'Operational');
    assert.equal(degraded.dbLabel, 'Disconnected');
  });
});
