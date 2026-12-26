/* Claritas — verificare manuală a versiunii. Este singura cerere de rețea pe care o trimite extensia și pornește
   numai la apăsarea butonului din popup: citește lista publică de versiuni din GitHub; nu descarcă și nu instalează nimic.
   Rulează în popup și în Node (teste). */
(function (root) {
  'use strict';
  const HOST = 'api.github.com';
  const API = 'https://api.github.com/repos/chiuta/Claritas/';
  const PAGE = 'https://github.com/chiuta/Claritas/releases';

  /* 'v1.2.0-alpha.10' → { n: [1, 2, 0], pre: ['alpha', '10'] }; o etichetă care nu arată a versiune ('engine-v2') → null */
  function parse(tag) {
    const m = /^v?(\d+(?:\.\d+)*)(?:-([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?(?:\+[0-9A-Za-z.-]+)?$/.exec(String(tag == null ? '' : tag).trim());
    return m ? { n: m[1].split('.').map(Number), pre: m[2] ? m[2].split('.') : [] } : null;
  }
  /* reguli semver: numeric < alfanumeric; o versiune finală e mai nouă decât prerelease-urile ei */
  function cmpId(a, b) {
    const x = /^\d+$/.test(a), y = /^\d+$/.test(b);
    if (x && y) return Math.sign(Number(a) - Number(b));
    if (x !== y) return x ? -1 : 1;
    return a < b ? -1 : a > b ? 1 : 0;
  }
  function compare(a, b) {
    for (let i = 0; i < Math.max(a.n.length, b.n.length); i++) { const d = Math.sign((a.n[i] || 0) - (b.n[i] || 0)); if (d) return d; }
    if (!a.pre.length || !b.pre.length) return a.pre.length ? -1 : b.pre.length ? 1 : 0;
    for (let i = 0; i < Math.min(a.pre.length, b.pre.length); i++) { const d = cmpId(a.pre[i], b.pre[i]); if (d) return d; }
    return Math.sign(a.pre.length - b.pre.length);
  }
  /* cea mai nouă etichetă care arată a versiune: { tag, v } sau null */
  function newest(tags) {
    let best = null;
    (tags || []).forEach((tag) => { const v = parse(tag); if (v && (!best || compare(v, best.v) > 0)) best = { tag: String(tag).trim(), v }; });
    return best;
  }
  /* ciornele sunt ignorate; prerelease-urile contează */
  const fromReleases = (json) => (Array.isArray(json) ? json.filter((r) => r && !r.draft).map((r) => r.tag_name) : null);
  const fromTags = (json) => (Array.isArray(json) ? json.map((t) => t && t.name) : null);

  async function getJson(path, signal) {
    const r = await fetch(API + path, { signal, cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer', headers: { Accept: 'application/vnd.github+json' } });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return r.json();
  }

  /* → { state: 'newer', version, url } | { state: 'latest', version } | { state: 'offline' } | { state: 'error', detail } */
  async function check(current, timeoutMs) {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return { state: 'offline' };
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), timeoutMs || 10000);
    try {
      let list = fromReleases(await getJson('releases?per_page=20', ctl.signal));
      if (list && !newest(list)) list = fromTags(await getJson('tags?per_page=30', ctl.signal)); /* fără release-uri: etichetele */
      const best = newest(list), cur = parse(current);
      if (!best || !cur) return { state: 'error', detail: 'no version found' };
      return compare(best.v, cur) > 0 ? { state: 'newer', version: best.tag.replace(/^v/, ''), url: PAGE } : { state: 'latest', version: String(current) };
    } catch (e) {
      /* TypeError = nu s-a ajuns la server; AbortError = a expirat timpul */
      if (e && (e.name === 'TypeError' || e.name === 'AbortError')) return { state: 'offline' };
      return { state: 'error', detail: e && e.name === 'SyntaxError' ? 'invalid response' : String((e && e.message) || e) };
    } finally { clearTimeout(timer); }
  }

  const api = { HOST, PAGE, parse, compare, newest, fromReleases, fromTags, check };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  const C = (root.CLR = root.CLR || {}); C.update = api;
})(typeof window !== 'undefined' ? window : globalThis);
