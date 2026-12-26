// Teste pentru extension/update.js. Rulare: node --test test/update.test.js
// Fără rețea: fetch este înlocuit cu răspunsuri fixe (forma celor din API-ul GitHub).
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const U = require('../extension/update.js');

const BASE = 'https://api.github.com/repos/chiuta/Claritas/';
const REL = (tag_name, extra) => Object.assign({ tag_name, draft: false, prerelease: false }, extra);
const RELEASES = [
  REL('engine-v9.9.9'), REL('v2.0.0', { draft: true }), REL('v1.12.0-alpha.9', { prerelease: true }),
  REL('v1.12.0-alpha.10', { prerelease: true }), REL('v1.11.1'),
];
const gt = (a, b) => U.compare(U.parse(a), U.parse(b));

/* routes: cale → JSON, număr (status HTTP), Error (aruncată) */
function stub(t, routes) {
  const calls = [], orig = globalThis.fetch;
  t.after(() => { globalThis.fetch = orig; });
  globalThis.fetch = async (url, opts) => {
    calls.push({ path: url.replace(BASE, ''), opts });
    const r = routes[url.replace(BASE, '')];
    if (r instanceof Error) throw r;
    if (typeof r === 'number' || r === undefined) return { ok: false, status: r || 404, json: async () => ({}) };
    return { ok: true, status: 200, json: async () => (typeof r === 'string' ? JSON.parse(r) : r) };
  };
  return calls;
}

test('numai etichetele care arată a versiune sunt recunoscute', () => {
  ['v1.2.3', '1.2', 'v2', 'v1.0.0-alpha.10', 'v1.0.0+build.5'].forEach((s) => assert.ok(U.parse(s), s));
  ['engine-v2', 'nightly', 'v', '', null, undefined, 'v1.0_rc', 'release-1.0'].forEach((s) => assert.equal(U.parse(s), null, String(s)));
});

test('comparare semver, cu părți numerice în prerelease', () => {
  assert.equal(gt('1.11.1', '1.11.0'), 1);
  assert.equal(gt('1.2.10', '1.2.9'), 1);
  assert.equal(gt('2.0.0', '1.99.99'), 1);
  assert.equal(gt('1.0.0-alpha.10', '1.0.0-alpha.9'), 1);
  assert.equal(gt('1.0.0', '1.0.0-rc.1'), 1);
  assert.equal(gt('1.0.0-beta', '1.0.0-alpha.2'), 1);
  assert.equal(gt('1.0.0-alpha', '1.0.0-1'), 1);
  assert.equal(gt('1.0.0-alpha.1', '1.0.0-alpha'), 1);
  assert.equal(gt('v1.11', '1.11.0'), 0);
  assert.equal(gt('1.10.3', '1.11.0'), -1);
});

test('release-uri: ciornele sar, prerelease-urile contează', () => {
  const tags = U.fromReleases(RELEASES);
  assert.ok(!tags.includes('v2.0.0'));
  assert.equal(U.newest(tags).tag, 'v1.12.0-alpha.10');
  assert.equal(U.fromReleases({ message: 'Not Found' }), null);
});

test('versiune mai nouă → pagina de release-uri; cererea nu trimite cookie-uri', async (t) => {
  const calls = stub(t, { 'releases?per_page=20': RELEASES });
  assert.deepEqual(await U.check('1.11.1'), { state: 'newer', version: '1.12.0-alpha.10', url: 'https://github.com/chiuta/Claritas/releases' });
  assert.deepEqual(calls.map((c) => c.path), ['releases?per_page=20']);
  const o = calls[0].opts;
  assert.equal(o.credentials, 'omit'); assert.equal(o.cache, 'no-store'); assert.equal(o.referrerPolicy, 'no-referrer');
  assert.equal(o.method, undefined); assert.equal(o.body, undefined);
});

test('aceeași versiune sau una locală mai nouă → ai cea mai nouă', async (t) => {
  stub(t, { 'releases?per_page=20': [REL('v1.11.1'), REL('v1.11.0')] });
  assert.deepEqual(await U.check('1.11.1'), { state: 'latest', version: '1.11.1' });
  assert.deepEqual(await U.check('1.12.0'), { state: 'latest', version: '1.12.0' });
});

test('fără release-uri (sau doar ciorne / alte etichete) → se citesc etichetele', async (t) => {
  for (const list of [[], [REL('v9.0.0', { draft: true }), REL('engine-v3')]]) {
    const calls = stub(t, { 'releases?per_page=20': list, 'tags?per_page=30': [{ name: 'engine-v7' }, { name: 'v1.0.0' }, { name: 'v0.9.0' }] });
    assert.equal((await U.check('0.9.0')).version, '1.0.0');
    assert.deepEqual(calls.map((c) => c.path), ['releases?per_page=20', 'tags?per_page=30']);
  }
});

test('erori clare: fără versiuni, HTTP 403, răspuns invalid', async (t) => {
  stub(t, { 'releases?per_page=20': [], 'tags?per_page=30': [{ name: 'nightly' }] });
  assert.deepEqual(await U.check('1.0.0'), { state: 'error', detail: 'no version found' });
  stub(t, { 'releases?per_page=20': 403 });
  assert.deepEqual(await U.check('1.0.0'), { state: 'error', detail: 'HTTP 403' });
  stub(t, { 'releases?per_page=20': '<html>' });
  assert.deepEqual(await U.check('1.0.0'), { state: 'error', detail: 'invalid response' });
});

test('offline: eroare de rețea, expirare, navigator.onLine = false (fără nicio cerere)', async (t) => {
  stub(t, { 'releases?per_page=20': new TypeError('Failed to fetch') });
  assert.deepEqual(await U.check('1.0.0'), { state: 'offline' });
  const orig = globalThis.fetch;
  globalThis.fetch = (url, { signal }) => new Promise((res, rej) => signal.addEventListener('abort', () => rej(signal.reason)));
  assert.deepEqual(await U.check('1.0.0', 20), { state: 'offline' });
  globalThis.fetch = orig;
  const calls = stub(t, {}), nav = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  Object.defineProperty(globalThis, 'navigator', { value: { onLine: false }, configurable: true });
  t.after(() => { if (nav) Object.defineProperty(globalThis, 'navigator', nav); });
  assert.deepEqual(await U.check('1.0.0'), { state: 'offline' });
  assert.equal(calls.length, 0);
});
