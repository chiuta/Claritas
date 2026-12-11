/* Claritas v1.11 — unelte noi (inerte până nu sunt activate din popup → „Unelte noi (v1.11)”):
   pos       poziția de citire ca legătură cu fragment de text (pentru codul QR „continuă pe alt dispozitiv”)
   fixcss    corecțiile de contrast aplicate, exportate ca fișier CSS pentru dezvoltatorul site-ului
   letter    sesizare către proprietarul site-ului: probleme găsite, exemple, declarația de accesibilitate, contact
   strip     bandă de citire: textul de sub cursor / din focus, reafișat mare într-o fâșie fixă
   pageScore semaforul paginii: notă de efort 0–100 (formulă publică, vezi README) + calm automat peste prag
   typeProfile ajutoare după tipul paginii (formular, articol, tabel, video)
   learn     propuneri pornite din gesturi repetate (mărire, recitire); o singură dată, se pot opri definitiv
   sound     peisaj sonor: semnale scurte pentru titluri, câmpuri și zone la derulare + rezumat vorbit
   pixelContrast contrast măsurat din pixelii afișați (captură locală a zonei vizibile) pentru text peste imagini / video
   Totul rulează local: nicio cerere de rețea. Funcțiile pure sunt exportate în CLR.m4 pentru teste. */
(function (GCLR) {
  'use strict';
  const CLR = GCLR || (window.CLR = window.CLR || {});
  const api = typeof browser !== 'undefined' ? browser : chrome;
  let S = null, active = false, ctx = null, doc = document, win = window;
  const T = (k, v) => CLR.t(S && S.lang, k, v);
  const txt = (e) => (e.textContent || '').replace(/\s+/g, ' ').trim();
  const ours = (e) => !!(e && e.closest && e.closest('[id^="clr-"]'));
  const vis = (e) => { try { return e.checkVisibility ? e.checkVisibility({ visibilityProperty: true }) : e.getClientRects().length > 0; } catch (x) { return false; } };
  const words = (s) => String(s || '').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);

  /* ================= funcții pure ================= */
  /* Fragment de text (https://wicg.github.io/scroll-to-text-fragment/): doar textStart, primele cuvinte ale blocului. */
  function textDirective(text, n) {
    const w = words(text);
    if (w.length < 2) return '';
    const enc = (s) => encodeURIComponent(s).replace(/-/g, '%2D');
    return ':~:text=' + enc(w.slice(0, n || 8).join(' ').slice(0, 160).trim());
  }
  /* Câte cuvinte de început fac fraza unică în textul paginii (8, 12, 16); 0 dacă nici 16 nu ajung: browserul ar sări la prima apariție. */
  function uniqueLen(text, pageText) {
    const w = words(text), all = ' ' + words(pageText).join(' ') + ' ';
    for (const n of [8, 12, 16]) { const s = w.slice(0, n).join(' ').slice(0, 160).trim(); const i = all.indexOf(s); if (i >= 0 && all.indexOf(s, i + 1) < 0) return n; if (w.length <= n) break; }
    return 0;
  }
  function fragmentUrl(href, text, n) {
    let u; try { u = new URL(href); } catch (e) { return ''; }
    if (!/^https?:$/.test(u.protocol)) return '';
    const anchor = u.hash.replace(/^#/, '').split(':~:')[0], d = textDirective(text, n);
    u.hash = '';
    return u.href + (d ? '#' + anchor + d : (anchor ? '#' + anchor : ''));
  }

  /* Selector scurt și cât mai stabil: id unic sau lanț de cel mult 4 etichete cu clase „omenești” (fără clase generate). */
  const cssEsc = (s) => (typeof CSS !== 'undefined' && CSS.escape) ? CSS.escape(s) : String(s).replace(/[^\w-]/g, '\\$&');
  const okId = (s) => /^[A-Za-z][\w-]{0,40}$/.test(s) && !/\d{4,}/.test(s) && !/^clr-/.test(s);
  const okCls = (s) => /^[A-Za-z_][\w-]{1,30}$/.test(s) && !/\d{3,}|^(css|sc|jsx|svelte|emotion)-|^_|__[\w-]{6,}$|^clr-/.test(s);
  function selectorFor(el) {
    const parts = []; let n = el, d = 0;
    const root = el.ownerDocument;
    while (n && n.nodeType === 1 && d < 4) {
      const tag = n.localName;
      if (tag === 'html' || tag === 'body') break;
      const id = n.getAttribute('id');
      if (id && okId(id)) { let uniq = false; try { uniq = root.querySelectorAll('#' + cssEsc(id)).length === 1; } catch (e) { } if (uniq) { parts.unshift('#' + cssEsc(id)); break; } }
      const cls = Array.prototype.slice.call(n.classList || []).filter(okCls).slice(0, 2).map((c) => '.' + cssEsc(c)).join('');
      parts.unshift(tag + cls); n = n.parentElement; d++;
    }
    return parts.join(' > ');
  }
  /* items: [{sel, to, from, bg}] → foaie de stil comentată (în engleză: se adresează dezvoltatorului). */
  function cssPatch(items, meta) {
    meta = meta || {};
    const by = new Map();
    (items || []).forEach((it) => { if (!it || !it.sel || !/^rgb\(\d{1,3}, \d{1,3}, \d{1,3}\)$/.test(it.to)) return; const k = it.to; if (!by.has(k)) by.set(k, { sels: [], notes: [] }); const g = by.get(k); if (g.sels.indexOf(it.sel) < 0 && g.sels.length < 60) { g.sels.push(it.sel); if (it.from && g.notes.length < 3) g.notes.push(it.from + (it.bg ? ' on ' + it.bg : '')); } });
    const clean = (s) => String(s || '').replace(/\*\//g, '* /').replace(/[\r\n]+/g, ' ').slice(0, 300);
    let out = '/* Claritas ' + clean(meta.version) + ' — contrast patch\n   Page: ' + clean(meta.url) + '\n   Date: ' + clean(meta.date) + '\n   Target: ' + clean(meta.target) + ':1 (WCAG 2.x contrast, SC 1.4.3' + (Number(meta.target) >= 7 ? ' / 1.4.6' : '') + ')\n   Rules: ' + by.size + '\n   Generated automatically from the colour corrections Claritas applied in a user\'s browser.\n   The selectors are heuristic: review each rule before using it. Text over images is not covered. */\n';
    by.forEach((g, color) => { out += '\n/* was ' + clean(g.notes.join('; ')) + ' */\n' + g.sels.join(',\n') + ' {\n  color: ' + color + ';\n}\n'; });
    return out;
  }

  /* Semaforul paginii. stats: {words, anim, autoplay, overlays, fails, textEls, frames}. Scor 0 (ușor) … 100 (greu). */
  function pageScore(st) {
    st = st || {};
    const n = (v) => Math.max(0, Number(v) || 0);
    const minutes = n(st.words) / 200;
    const parts = {
      read: Math.min(25, minutes * 2.5),
      motion: Math.min(25, n(st.anim) * 5 + n(st.autoplay) * 8),
      overlays: Math.min(20, n(st.overlays) * 10),
      contrast: Math.min(20, (n(st.fails) / Math.max(1, n(st.textEls))) * 80),
      clutter: Math.min(10, n(st.frames) * 2)
    };
    const score = Math.round(parts.read + parts.motion + parts.overlays + parts.contrast + parts.clutter);
    Object.keys(parts).forEach((k) => { parts[k] = Math.round(parts[k]); });
    return { score, level: score >= 65 ? 'red' : score >= 35 ? 'yellow' : 'green', minutes: Math.round(minutes * 10) / 10, parts };
  }
  /* Tipul paginii. st: {words, fields, cells, paras, bigVideo}. */
  function pageType(st) {
    st = st || {};
    const w = Number(st.words) || 0, f = Number(st.fields) || 0, c = Number(st.cells) || 0, p = Number(st.paras) || 0;
    if (st.bigVideo && w < 600) return 'video';
    if (f >= 4 && w / f < 60) return 'form';
    if (c >= 40 && c * 4 >= w) return 'table';
    if (w >= 350 && p >= 4) return 'article';
    return 'other';
  }
  const TYPE_SET = {
    form: { bigTargets: true, focus: true, unblockPaste: true },
    article: { maxWidth: 80 },
    table: {},
    video: { capStyle: true, noFlash: true }
  };
  /* Contrastul „cel mai slab rezonabil”: percentila 10 a rapoartelor față de pixelii din spatele textului. */
  function pixelWorst(fg, px) {
    if (!px || !px.length) return null;
    const r = px.map((p) => CLR.ratio(fg, p)).sort((a, b) => a - b);
    return r[Math.min(r.length - 1, Math.floor(r.length * 0.1))];
  }
  /* Alege culoarea textului (alb/negru) sau, dacă niciuna nu ajunge, o placă semi-opacă sub text. */
  function pixelChoose(fg, px, need) {
    const cur = pixelWorst(fg, px);
    if (cur == null) return { ok: true, cur: 0 };
    if (cur >= need) return { ok: true, cur };
    const W = { r: 255, g: 255, b: 255 }, K = { r: 0, g: 0, b: 0 };
    const w = pixelWorst(W, px), k = pixelWorst(K, px);
    if (Math.max(w, k) >= need) return { ok: false, cur, color: w >= k ? W : K, got: Math.max(w, k) };
    const mean = px.reduce((a, p) => a + CLR.lum(p), 0) / px.length;
    return mean < 0.4 ? { ok: false, cur, color: W, plate: 'rgba(0, 0, 0, 0.8)' } : { ok: false, cur, color: K, plate: 'rgba(255, 255, 255, 0.85)' };
  }

  /* ================= interfață (shadow DOM propriu) ================= */
  let host = null, root = null, live = null, panel = null, panelKind = '', prevFocus = null, toastEl = null, toastT = 0, styleEl = null;
  const UI = `:host{all:initial}*{box-sizing:border-box;font-family:system-ui,sans-serif}
  .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
  .pnl{position:fixed;inset:5vh 5vw;max-width:860px;margin:0 auto;background:#fff;color:#111;border:3px solid #111;border-radius:12px;padding:14px;z-index:2147483647;overflow:auto;font-size:16px;line-height:1.5;box-shadow:0 8px 40px rgba(0,0,0,.5)}
  .pnl h2{margin:0 0 8px;font-size:20px}.pnl h3{margin:12px 0 4px;font-size:16px}.pnl p{margin:6px 0}
  button,input,textarea{font-size:16px;padding:6px 10px;border:2px solid #111;border-radius:8px;background:#fff;color:#111;min-height:32px}
  button{cursor:pointer}.pnl textarea{width:100%;min-height:16em;font-family:ui-monospace,monospace;font-size:14px}
  button:focus-visible,textarea:focus-visible,a:focus-visible{outline:4px solid #ffbf00;outline-offset:2px}
  .x{float:right}.row{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.warn{color:#7a4b00;font-weight:700}
  .pnl small{display:block;color:#333}.pnl a{color:#0b3d91;word-break:break-all}
  .pnl table{border-collapse:collapse;width:100%}.pnl td,.pnl th{border:1px solid #777;padding:4px 8px;text-align:left}
  .lvl{display:inline-block;min-width:3em;text-align:center;font-weight:700;border:2px solid #111;border-radius:8px;padding:2px 10px}
  .lvl.green{background:#c9f2c9}.lvl.yellow{background:#ffe9a8}.lvl.red{background:#ffc9c9}
  .toast{position:fixed;right:16px;bottom:16px;max-width:360px;background:#111;color:#fff;border:2px solid #fff;border-radius:12px;padding:12px;z-index:2147483646;font-size:16px;line-height:1.4;box-shadow:0 6px 30px rgba(0,0,0,.6)}
  .toast button{background:#fff;color:#111}.toast .row{margin:8px 0 0}
  .strip{position:fixed;left:0;right:0;bottom:0;z-index:2147483645;background:#000;color:#fff;border-top:4px solid #ffbf00;padding:10px 18px;font-size:clamp(22px,3.2vw,40px);line-height:1.3;font-weight:600;pointer-events:none;max-height:38vh;overflow:hidden;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow-wrap:anywhere}
  .strip.top{bottom:auto;top:0;border-top:0;border-bottom:4px solid #ffbf00}.strip:empty{display:none}`;
  function ensureUI() {
    if (host && host.isConnected) return;
    host = doc.createElement('div'); host.id = 'clr-m4'; host.style.cssText = 'all:initial';
    root = host.attachShadow({ mode: 'closed' /*@SH*/ });
    const st = doc.createElement('style'); st.textContent = UI; root.appendChild(st);
    live = doc.createElement('div'); live.className = 'sr'; live.setAttribute('role', 'status'); live.setAttribute('aria-live', 'polite'); root.appendChild(live);
    doc.documentElement.appendChild(host);
  }
  function say(m) { ensureUI(); live.textContent = ''; setTimeout(() => { if (live) live.textContent = m; }, 30); }
  function el(tag, cls, text, attrs) { const e = doc.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; if (attrs) for (const k in attrs) e.setAttribute(k, attrs[k]); return e; }
  function btn(label, fn, cls) { const b = el('button', cls || '', label, { type: 'button' }); b.addEventListener('click', fn); return b; }
  function closePanel() { if (panel) { panel.remove(); panel = null; panelKind = ''; if (prevFocus && prevFocus.isConnected) { try { prevFocus.focus(); } catch (e) { } } prevFocus = null; } }
  function openPanel(kind, title) {
    ensureUI(); closePanel();
    prevFocus = doc.activeElement; panelKind = kind;
    panel = el('div', 'pnl', null, { role: 'dialog', 'aria-modal': 'true', 'aria-label': title, tabindex: '-1' });
    const x = btn(T('m3_close'), closePanel, 'x'); panel.appendChild(x); panel.appendChild(el('h2', '', title));
    panel.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closePanel();
      else if (e.key === 'Tab') { const f = Array.prototype.slice.call(panel.querySelectorAll('button,input,textarea,a[href]')).filter((n) => !n.disabled); if (f.length) { const a = root.activeElement, first = f[0], last = f[f.length - 1]; if (e.shiftKey && a === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && a === last) { e.preventDefault(); first.focus(); } } }
      e.stopPropagation();
    });
    ['keyup', 'keypress'].forEach((ev) => panel.addEventListener(ev, (e) => e.stopPropagation()));
    root.appendChild(panel); setTimeout(() => { try { x.focus(); } catch (e) { } }, 30); return panel;
  }
  function download(name, mime, text) { const u = URL.createObjectURL(new Blob([text], { type: mime })); const a = doc.createElement('a'); a.href = u; a.download = name; doc.documentElement.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); }
  function toast(msg, actions, ms) {
    ensureUI(); if (toastEl) toastEl.remove(); clearTimeout(toastT);
    const t = el('div', 'toast', null, { role: 'status', 'aria-live': 'polite' }); t.appendChild(el('div', '', msg));
    const r = el('div', 'row');
    (actions || []).forEach((a) => r.appendChild(btn(a[0], () => { hideToast(); try { a[1](); } catch (e) { } })));
    r.appendChild(btn(T('m3_close'), hideToast)); t.appendChild(r);
    root.appendChild(t); toastEl = t; toastT = setTimeout(hideToast, ms || 20000);
  }
  function hideToast() { clearTimeout(toastT); if (toastEl) { toastEl.remove(); toastEl = null; } }
  function pageCss(css) {
    if (!css) { if (styleEl) { styleEl.remove(); styleEl = null; } return; }
    if (!styleEl || !styleEl.isConnected) { styleEl = doc.createElement('style'); styleEl.id = 'clr-m4-css'; (doc.head || doc.documentElement).appendChild(styleEl); }
    if (styleEl.textContent !== css) styleEl.textContent = css;
  }
  const store = { get: async (k) => { try { const r = await api.storage.local.get(k); return r ? r[k] : undefined; } catch (e) { return undefined; } }, set: async (o) => { try { await api.storage.local.set(o); } catch (e) { } } };

  /* ================= 5. poziția de citire ================= */
  function readPos() {
    let sel = ''; try { sel = String(win.getSelection() || '').replace(/\s+/g, ' ').trim(); } catch (e) { }
    if (words(sel).length >= 3) return sel;
    const els = doc.querySelectorAll('p,li,h1,h2,h3,h4,h5,h6,blockquote,dd,td');
    const vh = win.innerHeight; let i = 0;
    for (const e of els) {
      if (i++ > 6000) break; if (ours(e)) continue;
      const r = e.getBoundingClientRect();
      if (r.height < 8 || r.top < -4 || r.top > vh * 0.8) continue;
      const t = txt(e); if (words(t).length >= 4 && vis(e)) return t;
    }
    return '';
  }
  function posInfo() {
    const t = readPos(); let n = 0;
    if (t) { let all = ''; try { all = (doc.body.innerText || doc.body.textContent || '').slice(0, 600000); } catch (e) { } n = uniqueLen(t, all); }
    const base = fragmentUrl(win.location.href, '') || win.location.href;
    return { ok: true, url: n ? fragmentUrl(win.location.href, t, n) : base, text: words(t).slice(0, n || 8).join(' ').slice(0, 90), frag: !!n };
  }

  /* ================= 2. corecții → CSS ================= */
  function collectFixes(limit) {
    const out = [], seen = new Set();
    doc.querySelectorAll('[data-clr-c]').forEach((e) => {
      if (out.length >= (limit || 400) || ours(e)) return;
      const to = e.style.getPropertyValue('--clr-c').trim(); if (!to) return;
      const o = CLR.eng && CLR.eng.orig ? CLR.eng.orig(e) : null, sel = selectorFor(e); if (!sel) return;
      const k = sel + '|' + to; if (seen.has(k)) return; seen.add(k);
      out.push({ sel, to, from: (o && o.fg) || '', bg: (o && o.bg) || '' });
    });
    return out;
  }
  const version = () => { try { return api.runtime.getManifest().version; } catch (e) { return ''; } };
  const today = () => new Date().toISOString().slice(0, 10);
  function fixCss() { return cssPatch(collectFixes(), { version: version(), url: win.location.href, date: today(), target: S ? S.target : 4.5 }); }
  function exportCss() {
    const items = collectFixes();
    if (!items.length) { say(T('m4_css_none')); return { ok: true, n: 0 }; }
    download('claritas-contrast-' + (win.location.hostname || 'page').replace(/[^\w.-]/g, '_') + '.css', 'text/css', fixCss());
    say(T('m4_css_done', { n: items.length })); return { ok: true, n: items.length };
  }

  /* ================= 1. sesizare către proprietarul site-ului ================= */
  const A11Y_RE = /accessib|accesibil|barrierefrei|acessibil|akadálymentes|a11y/i;
  function findStatement() {
    const as = doc.querySelectorAll('a[href]'); let i = 0;
    for (const a of as) { if (i++ > 4000) break; if (ours(a)) continue; if (A11Y_RE.test((a.textContent || '').slice(0, 200) + ' ' + (a.getAttribute('href') || ''))) { try { const u = new URL(a.href); if (/^https?:$/.test(u.protocol)) return u.href; } catch (e) { } } }
    return '';
  }
  function findContact() {
    const as = doc.querySelectorAll('a[href^="mailto:" i]');
    for (const m of as) { if (ours(m)) continue; let a = ''; try { a = decodeURIComponent(m.getAttribute('href').slice(7).split('?')[0]).trim(); } catch (e) { } if (/^[^\s@<>"',;]+@[^\s@<>"',;]+\.[a-z]{2,}$/i.test(a) && a.length < 120) return a; }
    return '';
  }
  function letterText(L, d) {
    const t = (k, v) => CLR.t(L, k, v);
    const lines = [t('m4_let_hello'), '', t('m4_let_intro', { url: d.url, title: d.title, date: d.date }), ''];
    if (d.fails > 0) {
      lines.push(t('m4_let_contrast', { n: d.fails, t: d.target }));
      d.examples.forEach((x) => lines.push('  - ' + x.sel + ': ' + (x.from ? x.from + ' → ' : '') + x.to));
      lines.push('');
    }
    if (d.audit.length) { lines.push(t('m4_let_other')); d.audit.forEach((a) => lines.push('  - ' + a.name + ': ' + a.n)); lines.push(''); }
    if (!d.fails && !d.audit.length) lines.push(t('m4_let_none'), '');
    if (d.fails > 0) lines.push(t('m4_let_patch'), '');
    lines.push(t('m4_let_limits'), '', t('m4_let_thanks'));
    return lines.join('\n');
  }
  async function letterData() {
    const pg = (doc.documentElement.getAttribute('lang') || '').slice(0, 2).toLowerCase();
    const L = (CLR.LANGS && CLR.LANGS.indexOf(pg) >= 0) ? pg : CLR.langCode(S.lang);
    try { if (!CLR.I18N[L] && CLR.loadLang) await CLR.loadLang(L); } catch (e) { }
    const fixes = collectFixes(400);
    let items = []; try { const r = CLR.feat ? CLR.feat.run({ cmd: 'audit' }) : null; items = (r && r.items) || []; } catch (e) { }
    const cnt = {}; items.forEach((it) => { if (it.sev === 'err' || it.sev === 'warn') cnt[it.rule] = (cnt[it.rule] || 0) + 1; });
    const audit = Object.keys(cnt).filter((k) => k !== 'contrast').sort((a, b) => cnt[b] - cnt[a]).slice(0, 12).map((k) => ({ rule: k, name: CLR.t(L, 'a_' + k), n: cnt[k] }));
    return { L, url: win.location.href.split('#')[0], host: win.location.hostname, title: (doc.title || '').replace(/\s+/g, ' ').trim().slice(0, 140), date: today(), fails: doc.querySelectorAll('[data-clr-c]').length, target: S.target, examples: fixes.slice(0, 5), audit, statement: findStatement(), contact: findContact() };
  }
  async function openLetter() {
    const d = await letterData(), body = letterText(d.L, d), subj = CLR.t(d.L, 'm4_let_subj', { host: d.host });
    const p = openPanel('letter', T('m4_let_title'));
    p.appendChild(el('p', '', T('m4_let_note')));
    const info = el('p');
    if (d.statement) { info.appendChild(doc.createTextNode(T('m4_let_stmt') + ' ')); info.appendChild(el('a', '', d.statement, { href: d.statement, target: '_blank', rel: 'noopener noreferrer' })); }
    else info.textContent = T('m4_let_nostmt');
    p.appendChild(info);
    p.appendChild(el('p', '', d.contact ? T('m4_let_contact', { a: d.contact }) : T('m4_let_nocontact')));
    const ta = el('textarea', '', null, { 'aria-label': T('m4_let_title'), lang: d.L }); ta.value = subj + '\n\n' + body; p.appendChild(ta);
    const r = el('div', 'row');
    r.appendChild(btn(T('sm_copy'), async () => { try { await navigator.clipboard.writeText(ta.value); say(T('sm_copied')); } catch (e) { ta.select(); say(T('sm_copy_err')); } }));
    r.appendChild(btn(T('m4_let_save'), () => download('claritas-' + d.host.replace(/[^\w.-]/g, '_') + '.txt', 'text/plain', ta.value)));
    if (d.fails) r.appendChild(btn(T('m4b_fixcss'), exportCss));
    if (d.contact) r.appendChild(el('a', '', T('m4_let_mail'), { href: 'mailto:' + encodeURIComponent(d.contact).replace(/%40/g, '@') + '?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(ta.value.slice(0, 1800)), rel: 'noopener noreferrer' }));
    p.appendChild(r);
    p.appendChild(el('small', '', T('m4_let_cap')));
    return { ok: true, fails: d.fails, audit: d.audit.length, statement: !!d.statement, contact: !!d.contact };
  }

  const PX_CSS = '[data-clr-px],[data-clr-px] *{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important}';
  const TABLE_CSS = 'table:not([role=presentation]) tbody tr:nth-child(even)>*{background-image:linear-gradient(rgba(127,127,127,.14),rgba(127,127,127,.14))!important}table:not([role=presentation]) tr:hover>*{outline:2px solid #ffbf00!important;outline-offset:-2px!important}';
  function syncCss(px) { pageCss((ptype === 'table' ? TABLE_CSS : '') + (px ? PX_CSS : '')); }

  /* ================= 7 + 9. semafor și tip de pagină ================= */
  let over = {}, scored = null, ptype = '', typeOff = false, analysed = false, analyseT = 0, autoUndone = false;
  function measure() {
    const body = doc.body; if (!body) return null;
    const main = doc.querySelector('main,article,[role=main]') || body;
    const w = words((main.innerText || main.textContent || '').slice(0, 400000)).length;
    let anim = 0; try { anim = doc.getAnimations().filter((a) => { try { const t = a.effect && a.effect.getComputedTiming(); return a.playState === 'running' && t && (t.iterations === Infinity || t.activeDuration > 8000) && !ours(a.effect.target); } catch (e) { return false; } }).length; } catch (e) { }
    let autoplay = 0; doc.querySelectorAll('video,audio').forEach((v) => { if (!v.paused && !ours(v)) autoplay++; });
    doc.querySelectorAll('img[src$=".gif" i]').forEach((g) => { if (vis(g) && g.width > 40) autoplay += 0.5; });
    const vw = win.innerWidth, vh = win.innerHeight; let overlays = 0, k = 0;
    doc.querySelectorAll('dialog[open],[role=dialog],[aria-modal=true],div,section,aside').forEach((e) => {
      if (k++ > 3000 || ours(e)) return; let cs; try { cs = win.getComputedStyle(e); } catch (x) { return; }
      if (cs.position !== 'fixed' && cs.position !== 'sticky') return; const r = e.getBoundingClientRect();
      if (r.width * r.height >= 0.15 * vw * vh && cs.display !== 'none' && cs.visibility !== 'hidden' && parseFloat(cs.opacity) > 0.1) overlays++;
    });
    const fails = doc.querySelectorAll('[data-clr-c]').length;
    const textEls = Math.max(1, doc.querySelectorAll('p,li,a,span,h1,h2,h3,h4,h5,h6,td,th,label,button,dd,dt').length);
    const frames = doc.querySelectorAll('iframe').length;
    let fields = 0; doc.querySelectorAll('input:not([type=hidden]):not([type=search]):not([type=submit]):not([type=button]),select,textarea').forEach((f) => { if (vis(f) && !ours(f)) fields++; });
    const cells = doc.querySelectorAll('table td').length, paras = main.querySelectorAll('p').length;
    let bigVideo = false; doc.querySelectorAll('video,iframe[src*="youtube" i],iframe[src*="vimeo" i]').forEach((v) => { const r = v.getBoundingClientRect(); if (r.width >= 0.4 * vw && r.height > 150) bigVideo = true; });
    return { words: w, anim, autoplay, overlays, fails, textEls, frames, fields, cells, paras, bigVideo };
  }
  function badge(sc) { try { api.runtime.sendMessage({ type: 'm4-badge', score: sc ? sc.score : null, level: sc ? sc.level : '' }).catch(() => { }); } catch (e) { } }
  function reapply() { try { if (ctx && ctx.reapply) ctx.reapply(); } catch (e) { } }
  async function analyse() {
    if (!active || !S || !ctx || !ctx.isTop) return;
    const st = measure(); if (!st) return;
    analysed = true;
    const next = {};
    if (S.pageScore) {
      scored = Object.assign(pageScore(st), { stats: st }); badge(scored);
      if (S.scoreAuto && scored.level === 'red' && !autoUndone) { Object.assign(next, { calm: true, noMotion: true, unstick: true }); if (!over.calm) toast(T('m4_score_auto', { n: scored.score }), [[T('m4_undo'), () => { autoUndone = true; analyse(); }]]); }
    } else { scored = null; }
    if (S.typeProfile && !typeOff) {
      const tp = pageType(st);
      if (tp !== 'other') { const set = TYPE_SET[tp]; Object.keys(set).forEach((k) => { if (k === 'maxWidth') { if (!S0 || !S0.maxWidth) next.maxWidth = set.maxWidth; } else next[k] = true; });
        if (tp !== ptype) toast(T('m4_type_on', { t: T('m4_type_' + tp) }), [[T('m4_type_off'), async () => { typeOff = true; const o = (await store.get('typeOff')) || {}; o[win.location.hostname] = 1; await store.set({ typeOff: o }); analyse(); }]], 12000); }
      ptype = tp;
    } else ptype = '';
    syncCss();
    const same = JSON.stringify(next) === JSON.stringify(over);
    over = next; if (!same) reapply();
  }
  /* apelat din content.js înainte de construirea CSS-ului: adaugă ajustările temporare ale paginii (nu se scriu în setări) */
  let S0 = null;
  function adjust(s) { S0 = s; return (s && Object.keys(over).length && (s.pageScore || s.typeProfile)) ? Object.assign({}, s, over) : s; }
  function openScore() {
    const st = measure(); if (!st) return { ok: false };
    const sc = pageScore(st); scored = Object.assign(sc, { stats: st }); if (S.pageScore) badge(scored);
    const p = openPanel('score', T('m4_score_title'));
    const h = el('p'); h.appendChild(el('span', 'lvl ' + sc.level, String(sc.score))); h.appendChild(doc.createTextNode(' ' + T('m4_score_' + sc.level))); p.appendChild(h);
    const tb = el('table'); [['read', T('m4_sc_read', { m: sc.minutes }), 25], ['motion', T('m4_sc_motion', { n: Math.round(st.anim + st.autoplay) }), 25], ['overlays', T('m4_sc_over', { n: st.overlays }), 20], ['contrast', T('m4_sc_contrast', { n: st.fails }), 20], ['clutter', T('m4_sc_clutter', { n: st.frames }), 10]].forEach((r) => { const tr = el('tr'); tr.appendChild(el('th', '', r[1], { scope: 'row' })); tr.appendChild(el('td', '', sc.parts[r[0]] + ' / ' + r[2])); tb.appendChild(tr); });
    p.appendChild(tb); p.appendChild(el('small', '', T('m4_score_note')));
    p.appendChild(el('p', '', T('m4_type_is', { t: T('m4_type_' + pageType(st)) })));
    return { ok: true, score: sc.score, level: sc.level, type: pageType(st) };
  }

  /* ================= 10. banda de citire ================= */
  let stripEl = null, stripLast = 0, stripOn = false;
  function sentenceAt(x, y) {
    let node = null, off = 0;
    try { if (doc.caretPositionFromPoint) { const c = doc.caretPositionFromPoint(x, y); if (c) { node = c.offsetNode; off = c.offset; } } else if (doc.caretRangeFromPoint) { const c = doc.caretRangeFromPoint(x, y); if (c) { node = c.startContainer; off = c.startOffset; } } } catch (e) { }
    if (!node || node.nodeType !== 3) return '';
    const s = node.nodeValue || ''; let a = off, b = off;
    while (a > 0 && !/[.!?…]/.test(s[a - 1])) a--; while (b < s.length && !/[.!?…]/.test(s[b])) b++;
    return s.slice(a, Math.min(s.length, b + 1)).replace(/\s+/g, ' ').trim();
  }
  function stripFor(e, x, y) {
    if (!e || e.nodeType !== 1 || ours(e)) return null;
    const tag = e.localName;
    if (tag === 'img' || tag === 'area') return (e.getAttribute('alt') || '').trim();
    if (/^(input|textarea|select)$/.test(tag)) { let n = ''; try { n = CLR.m3 && CLR.m3.accName ? CLR.m3.accName(e, doc) : ''; } catch (x2) { } const v = (e.type === 'password' || /(^|\s)(cc-|one-time-code|current-password|new-password)/i.test(e.getAttribute('autocomplete') || '')) ? '' : (tag === 'select' ? (e.selectedOptions[0] ? e.selectedOptions[0].textContent : '') : e.value || ''); return (n + (n && v ? ': ' : '') + v).trim(); }
    const b = e.closest('p,li,h1,h2,h3,h4,h5,h6,td,th,dd,dt,blockquote,figcaption,label,a,button,summary,caption,[role=button],[role=link]') || e;
    let t = txt(b);
    if (t.length > 320) { if (x == null) t = t.slice(0, 320) + '…'; else { const s = sentenceAt(x, y); t = s.length >= 12 ? s.slice(0, 420) : ''; } }
    if (!t && b !== e) t = '';
    return t.length > 700 ? '' : t;
  }
  function setStrip(t, y) {
    if (t == null) return; ensureUI();
    if (!stripEl || !stripEl.isConnected) { stripEl = el('div', 'strip', null, { 'aria-hidden': 'true' }); root.appendChild(stripEl); }
    if (stripEl.textContent !== t) stripEl.textContent = t;
    if (y != null) stripEl.classList.toggle('top', y > win.innerHeight * 0.7);
  }
  function onStripMove(e) { const n = Date.now(); if (n - stripLast < 110) return; stripLast = n; const t = stripFor(e.target, e.clientX, e.clientY); if (t) setStrip(t, e.clientY); }
  function onStripFocus(e) { const t = stripFor(e.target); if (t) { let y = null; try { y = e.target.getBoundingClientRect().top; } catch (x) { } setStrip(t, y); } }
  function stripToggle(on) {
    if (on === stripOn) return; stripOn = on;
    if (on) { doc.addEventListener('mousemove', onStripMove, true); doc.addEventListener('focusin', onStripFocus, true); }
    else { doc.removeEventListener('mousemove', onStripMove, true); doc.removeEventListener('focusin', onStripFocus, true); if (stripEl) { stripEl.remove(); stripEl = null; } }
  }

  /* ================= 8. propuneri din gesturi ================= */
  let learnOn = false, learned = {}, zoomN = 0, lastY = 0, dir = 0, turnY = 0, turns = [];
  function propose(kind, msg, yes) {
    if (learned[kind]) return; learned[kind] = 'asked';
    const keep = (v) => { learned[kind] = v; store.get('learn').then((o) => { o = o && typeof o === 'object' ? o : {}; o[kind] = v; store.set({ learn: o }); }); };
    keep('asked');
    toast(msg, [[T('m4_learn_yes'), () => { keep('done'); yes(); }], [T('m4_learn_never'), () => { keep('never'); if (ctx && ctx.write) ctx.write({ learn: false }); }]], 30000);
  }
  function onZoomKey(e) {
    if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
    if (e.key === '+' || e.key === '=' || e.code === 'NumpadAdd') zoomed();
  }
  function onZoomWheel(e) { if (e.ctrlKey && e.deltaY < 0) zoomed(); }
  let zoomT = 0;
  function zoomed() { const n = Date.now(); if (n - zoomT < 250) return; zoomT = n; if (++zoomN >= 3 && S && S.textScale < 300) propose('zoom', T('m4_learn_zoom'), () => { if (ctx && ctx.write) ctx.write({ textScale: Math.min(300, (S.textScale || 100) + 25) }); }); }
  function onLearnScroll() {
    const y = win.scrollY, d = y - lastY; if (Math.abs(d) < 4) return; const nd = d > 0 ? 1 : -1;
    if (dir && nd !== dir && Math.abs(y - turnY) >= 120) { const n = Date.now(); turns.push(n); turns = turns.filter((t) => n - t < 40000); turnY = y; if (turns.length >= 4 && S && !S.guide) propose('reread', T('m4_learn_reread'), () => { if (ctx && ctx.write) ctx.write({ guide: true }); }); }
    if (!dir) turnY = y; dir = nd; lastY = y;
  }
  function learnToggle(on) {
    if (on === learnOn) return; learnOn = on;
    const f = on ? 'addEventListener' : 'removeEventListener';
    doc[f]('keydown', onZoomKey, true); win[f]('wheel', onZoomWheel, { capture: true, passive: true }); win[f]('scroll', onLearnScroll, { capture: true, passive: true });
    if (on) { lastY = win.scrollY; store.get('learn').then((o) => { if (o && typeof o === 'object') Object.keys(o).forEach((k) => { if (o[k] === 'done' || o[k] === 'never' || o[k] === 'asked') learned[k] = o[k]; }); }); }
  }

  /* ================= 11. peisaj sonor ================= */
  let ac = null, io = null, soundOn = false, lastTone = 0, armed = false;
  function tone(freqs, type, dur) {
    if (!ac || ac.state !== 'running') return; const n = Date.now(); if (n - lastTone < 140) return; lastTone = n;
    let t = ac.currentTime;
    freqs.forEach((f) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.07, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + dur + 0.02); t += dur * 0.8; });
  }
  function kindOf(e) { const t = e.localName, r = e.getAttribute('role') || ''; if (/^h[1-6]$/.test(t) || r === 'heading') return 'h'; if (/^(input|select|textarea)$/.test(t)) return 'f'; return 'l'; }
  function cue(e) {
    const k = kindOf(e);
    if (k === 'h') { const lv = /^h[1-6]$/.test(e.localName) ? +e.localName[1] : (+e.getAttribute('aria-level') || 2); tone([[880, 784, 698, 622, 587, 523][Math.min(5, lv - 1)]], 'sine', 0.12); }
    else if (k === 'f') tone([330], 'square', 0.05);
    else tone([523, 659], 'triangle', 0.08);
  }
  function arm() { if (armed) return; armed = true; try { const C = win.AudioContext || win.webkitAudioContext; if (!ac && C) ac = new C(); if (ac && ac.state === 'suspended') ac.resume(); } catch (e) { } }
  function soundToggle(on) {
    if (on === soundOn) return; soundOn = on;
    if (on) {
      ['pointerdown', 'keydown'].forEach((ev) => doc.addEventListener(ev, arm, { capture: true, passive: true }));
      try {
        io = new IntersectionObserver((es) => { es.forEach((x) => { if (x.isIntersecting && !ours(x.target)) cue(x.target); }); }, { rootMargin: '-46% 0px -46% 0px' });
        let n = 0; doc.querySelectorAll('h1,h2,h3,h4,h5,h6,[role=heading],input:not([type=hidden]),select,textarea,main,nav,footer,aside,[role=main],[role=navigation],[role=contentinfo],[role=complementary]').forEach((e) => { if (n++ < 600 && !ours(e)) io.observe(e); });
      } catch (e) { }
    } else {
      ['pointerdown', 'keydown'].forEach((ev) => doc.removeEventListener(ev, arm, { capture: true }));
      if (io) { io.disconnect(); io = null; } if (ac) { try { ac.close(); } catch (e) { } ac = null; } armed = false;
    }
  }
  function soundSummary() {
    const st = measure() || {}; const c = (q) => { let n = 0; doc.querySelectorAll(q).forEach((e) => { if (!ours(e)) n++; }); return n; };
    const m = T('m4_snd_sum', { h: c('h1,h2,h3,h4,h5,h6,[role=heading]'), l: c('a[href]'), f: st.fields || 0, m: Math.max(1, Math.round((st.words || 0) / 200)) });
    say(m);
    try { if (win.speechSynthesis) { win.speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(m); u.lang = CLR.langCode(S.lang); u.rate = S.ttsRate || 1; win.speechSynthesis.speak(u); } } catch (e) { }
    return { ok: true, text: m };
  }

  /* ================= 3. contrast din pixelii afișați ================= */
  let pxDone = [], pxBusy = false, pxRuns = 0, pxLast = 0, pxT = 0, pxOn = false;

  function pxCandidates() {
    const E = CLR.eng; if (!E || !doc.body) return [];
    const vh = win.innerHeight, vw = win.innerWidth, out = [], seen = new Set();
    const tw = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT); let n, k = 0;
    while ((n = tw.nextNode()) && out.length < 50 && k++ < 15000) {
      if (!n.nodeValue || n.nodeValue.trim().length < 2) continue;
      const e = n.parentElement; if (!e || seen.has(e) || ours(e) || e.hasAttribute('data-clr-pxf')) continue; seen.add(e);
      if (/^(script|style|noscript|option|textarea)$/.test(e.localName)) continue;
      const r = e.getBoundingClientRect();
      if (r.width < 8 || r.height < 8 || r.bottom <= 0 || r.top >= vh || r.right <= 0 || r.left >= vw || !vis(e)) continue;
      let bi = null; try { bi = E.effBg(e); } catch (x) { }
      let media = !!(bi && (bi.img || (bi.stops && bi.stops.length > 1)));
      if (!media) { try { media = doc.elementsFromPoint(Math.min(vw - 1, Math.max(0, r.left + r.width / 2)), Math.min(vh - 1, Math.max(0, r.top + r.height / 2))).some((x) => x !== e && !e.contains(x) && !x.contains(e) && /^(img|video|canvas|picture)$/.test(x.localName)); } catch (x) { } }
      if (!media) continue;
      const cs = win.getComputedStyle(e), fg = CLR.parseColor(cs.color); if (!fg || fg.a === 0) continue;
      const fs = parseFloat(cs.fontSize) || 16, large = fs >= 24 || (fs >= 18.66 && parseInt(cs.fontWeight, 10) >= 700);
      out.push({ e, r, fg: { r: fg.r, g: fg.g, b: fg.b }, need: S.target >= 7 ? (large ? 4.5 : 7) : (large ? 3 : 4.5) });
    }
    return out;
  }
  async function bitmapFrom(dataUrl) {
    const b64 = dataUrl.slice(dataUrl.indexOf(',') + 1), bin = atob(b64), u8 = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    return await createImageBitmap(new Blob([u8], { type: 'image/png' }));
  }
  const raf2 = () => new Promise((res) => win.requestAnimationFrame(() => win.requestAnimationFrame(() => setTimeout(res, 70))));
  function pxApply(c, ch) {
    const st = c.e.style, keep = {};
    const set = (p, v) => { keep[p] = [st.getPropertyValue(p), st.getPropertyPriority(p)]; st.setProperty(p, v, 'important'); };
    const col = CLR.rgbStr(ch.color); set('color', col); set('-webkit-text-fill-color', col);
    if (ch.plate) { set('background-color', ch.plate); set('text-shadow', 'none'); set('box-decoration-break', 'clone'); set('-webkit-box-decoration-break', 'clone'); }
    c.e.setAttribute('data-clr-pxf', ch.plate ? 'p' : '1'); pxDone.push({ e: c.e, keep });
  }
  function pxUndo() { pxDone.forEach((d) => { try { Object.keys(d.keep).forEach((p) => { if (d.keep[p][0]) d.e.style.setProperty(p, d.keep[p][0], d.keep[p][1]); else d.e.style.removeProperty(p); }); d.e.removeAttribute('data-clr-pxf'); } catch (e) { } }); pxDone = []; }
  /* un cadru gol (toate punctele eșantionate identice) nu e o captură utilizabilă: nu decidem pe baza lui */
  function frameBlank(g, w, h) {
    let first = null, same = 0, n = 0;
    for (let y = 0; y < h; y += Math.max(1, Math.floor(h / 24))) for (let x = 0; x < w; x += Math.max(1, Math.floor(w / 24))) {
      const d = g.getImageData(x, y, 1, 1).data, k = d[0] + ',' + d[1] + ',' + d[2] + ',' + d[3];
      if (first === null) first = k; if (k === first) same++; n++;
    }
    return n > 0 && same === n;
  }
  async function pixelRun(manual) {
    if (pxBusy || !active || !S || !ctx || !ctx.isTop) return { ok: false, busy: pxBusy };
    if (doc.visibilityState !== 'visible') return { ok: false, hidden: true };
    const cand = pxCandidates();
    if (!cand.length) { if (manual) say(T('m4_px_none')); return { ok: true, checked: 0, fixed: 0, plated: 0 }; }
    pxBusy = true; pxLast = Date.now(); pxRuns++;
    let res = null, checked = 0, fixed = 0, plated = 0;
    try {
      cand.forEach((c) => c.e.setAttribute('data-clr-px', '1'));
      syncCss(true);
      if (host) host.style.visibility = 'hidden';
      await raf2();
      /* imaginile încă nedecodate ar apărea goale în captură */
      try { await Promise.race([Promise.all(Array.from(doc.images).filter((im) => !im.complete || !im.naturalWidth ? false : true).slice(0, 40).map((im) => im.decode ? im.decode().catch(() => 0) : 0)), new Promise((r) => setTimeout(r, 700))]); } catch (e) { }
      await new Promise((r) => setTimeout(r, 150));
      try { res = await api.runtime.sendMessage({ type: 'cap-visible' }); } catch (e) { res = { err: String(e) }; }
    } finally {
      cand.forEach((c) => c.e.removeAttribute('data-clr-px'));
      syncCss(false);
      if (host) host.style.visibility = '';
    }
    try {
      if (res && res.url) {
        const bmp = await bitmapFrom(res.url), sx = bmp.width / win.innerWidth, sy = bmp.height / win.innerHeight;
        const cv = doc.createElement('canvas'); cv.width = bmp.width; cv.height = bmp.height;
        const g = cv.getContext('2d', { willReadFrequently: true }); g.drawImage(bmp, 0, 0);
        pxBlank = Math.abs(sx / sy - 1) > 0.03 || frameBlank(g, bmp.width, bmp.height); /* captură cu alt raport decât fereastra: coordonatele nu se potrivesc */ pxDiag = bmp.width + 'x' + bmp.height + ' win ' + win.innerWidth + 'x' + win.innerHeight + ' c' + cand.length + ' p0 ' + Array.from(g.getImageData(Math.floor(bmp.width / 2), Math.floor(bmp.height / 2), 1, 1).data).join(',');
        if (!pxBlank) cand.forEach((c) => {
          const x0 = Math.max(0, Math.floor(c.r.left * sx)), y0 = Math.max(0, Math.floor(c.r.top * sy)), x1 = Math.min(bmp.width, Math.ceil(c.r.right * sx)), y1 = Math.min(bmp.height, Math.ceil(c.r.bottom * sy));
          const w = x1 - x0, h = y1 - y0; if (w < 4 || h < 4) return;
          let d; try { d = g.getImageData(x0, y0, w, h).data; } catch (e) { return; }
          const step = Math.max(1, Math.floor(Math.sqrt((w * h) / 400))), px = [];
          for (let y = 0; y < h; y += step) for (let x = 0; x < w; x += step) { const i = (y * w + x) * 4; px.push({ r: d[i], g: d[i + 1], b: d[i + 2] }); }
          checked++;
          const ch = pixelChoose(c.fg, px, c.need);
          if (!ch.ok && c.e.isConnected) { pxApply(c, ch); if (ch.plate) plated++; else fixed++; }
        });
        try { bmp.close(); } catch (e) { }
      }
    } catch (e) { res = { err: String(e && e.message || e) }; }
    pxBusy = false;
    if (manual) say(res && res.err ? T('m4_px_err') : T('m4_px_done', { c: checked, f: fixed + plated }));
    return { ok: !(res && res.err), err: res && res.err, checked, fixed, plated };
  }
  function pxSchedule() { if (!pxOn) return; clearTimeout(pxT); pxT = setTimeout(() => { if (pxOn && pxRuns < 8 && Date.now() - pxLast > 4000) pixelRun(false); }, 900); }
  function pxToggle(on) {
    if (on === pxOn) return; pxOn = on;
    if (on) { win.addEventListener('scroll', pxSchedule, { capture: true, passive: true }); pxT = setTimeout(() => pixelRun(false), 1400); }
    else { win.removeEventListener('scroll', pxSchedule, { capture: true }); clearTimeout(pxT); }
  }

  /* ================= cârlig către content.js ================= */
  function teardown() {
    closePanel(); hideToast(); stripToggle(false); learnToggle(false); soundToggle(false); pxToggle(false); pxUndo(); pageCss('');
    clearTimeout(analyseT);
    if (scored) badge(null); scored = null; over = {}; ptype = ''; analysed = false;
    if (host) { host.remove(); host = null; root = null; live = null; stripEl = null; }
  }
  const ANY = (s) => s.strip || s.pageScore || s.typeProfile || s.learn || s.sound || s.pixelContrast;
  let wasScore = false, wasType = false;
  function onApply(s, act) {
    S = s; active = !!act; ctx = CLR.ctx || ctx; doc = (ctx && ctx.doc) || document; win = doc.defaultView || window;
    if (!active || !S) { teardown(); return; }
    if (!ctx || !ctx.isTop) return;
    stripToggle(!!S.strip); learnToggle(!!S.learn); soundToggle(!!S.sound); pxToggle(!!S.pixelContrast);
    if (!S.pixelContrast && pxDone.length && !pxBusy && !manualPx) pxUndo();
    const need = !!(S.pageScore || S.typeProfile);
    if (need && (!analysed || wasScore !== !!S.pageScore || wasType !== !!S.typeProfile)) {
      wasScore = !!S.pageScore; wasType = !!S.typeProfile; clearTimeout(analyseT);
      const go = async () => { if (S && S.typeProfile) { const o = await store.get('typeOff'); typeOff = !!(o && o[win.location.hostname]); } analyse(); };
      analyseT = setTimeout(go, doc.readyState === 'complete' ? 400 : 1800);
    } else if (!need && (analysed || Object.keys(over).length)) { analysed = false; wasScore = wasType = false; if (scored) badge(null); scored = null; ptype = ''; const had = Object.keys(over).length; over = {}; syncCss(false); if (had) reapply(); }
    if (!ANY(S)) { hideToast(); if (!panel && host) { host.remove(); host = null; root = null; live = null; stripEl = null; } }
  }
  let manualPx = false, pxBlank = false, pxDiag = '';
  function run(msg) {
    if (!active || !S) return { ok: false, inactive: true };
    switch (msg.what) {
      case 'pos': return posInfo();
      case 'fixcss': return exportCss();
      case 'fixcssText': return { ok: true, css: fixCss(), n: collectFixes().length };
      case 'letter': openLetter(); return { ok: true };
      case 'score': return openScore();
      case 'sound': return soundSummary();
      case 'pixel': manualPx = true; pixelRun(true); return { ok: true };
      case 'state': return { ok: true, strip: stripOn, stripText: stripEl ? stripEl.textContent : '', score: scored ? scored.score : null, level: scored ? scored.level : '', type: ptype, over: Object.keys(over), learn: learnOn, sound: soundOn, px: pxDone.length, pxBlank, pxDiag, pxBusy, panel: panelKind, toast: !!toastEl };
    }
    return { ok: false };
  }
  CLR.m4 = { onApply, run, adjust, textDirective, uniqueLen, fragmentUrl, selectorFor, cssPatch, pageScore, pageType, pixelWorst, pixelChoose, letterText, pixelRun, TYPE_SET };
  if (CLR.ctx) onApply(CLR.ctx.S, CLR.ctx.active);
})(typeof CLR !== 'undefined' ? CLR : null);
