"""Audit adversarial v1.11: pagini ostile pentru modules4 (injecție în CSS / sesizare / mailto, câmpuri sensibile în bandă, pagină uriașă, subcadre)."""
import tempfile, asyncio, pathlib, sys, threading, http.server, socketserver, shutil, functools, re, time
from playwright.async_api import async_playwright
EXT = str(pathlib.Path('../dist/chromium').resolve()); TMP = tempfile.gettempdir().replace('\\', '/')
fails = []
def ok(c, m):
    print(('PASS ' if c else 'FAIL ') + m); sys.stdout.flush()
    if not c: fails.append(m)
W = pathlib.Path(TMP + '/t25www'); shutil.rmtree(W, ignore_errors=True); W.mkdir()
(W / 'x.html').write_text("""<!doctype html><html lang="zz'><script>window.__pwn=1</script>"><head><meta charset="utf-8"><title>&lt;/textarea&gt;&lt;img src=x onerror=window.__pwn=2&gt; "quote" ‮ RLO</title></head><body style="background:#fff">
<main><div id="a{}b" class="x}y z{color:red}"><p id="low" style="color:#aaa">Text slab contrastat numarul unu pe fundal alb pentru test</p></div>
<div class="a/*"><p class="w*/ body{display:none}" style="color:#bbb">Alt text slab contrastat numarul doi pe fundal alb</p></div>
<p style="color:#ccc" id="p2">Al treilea text slab contrastat pentru test, destul de lung ca sa conteze.</p>
<form><input type="password" id="pw" value="s3cr3t-parola"><input id="cc" autocomplete="cc-number" value="4111111111111111"><input id="nm" aria-label="Nume" value="Ion"></form>
<iframe src="/inner.html" width="300" height="100"></iframe></main>
<footer><a href="javascript:alert(1)">Accessibility statement</a> <a href="mailto:a@b.co%0D%0Abcc:evil@x.com?subject=x">mail1</a> <a href="mailto:%22a%22@x.com">mail2</a></footer></body></html>""", encoding='utf-8')
(W / 'inner.html').write_text('<!doctype html><html><body><p style="color:#aaa">Text in subcadru slab contrastat</p></body></html>', encoding='utf-8')
(W / 'big.html').write_text('<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Big</title></head><body><main>' + ''.join('<div><p style="color:#aaa">Paragraf numarul %d cu cateva cuvinte ca sa existe text real de masurat aici</p></div>' % i for i in range(9000)) + '</main></body></html>', encoding='utf-8')
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Q, directory=str(W))); PORT = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start(); BASE = f'http://localhost:{PORT}/'
SRC = (pathlib.Path(EXT) / 'modules4.js').read_text(encoding='utf-8'); OPEN = "attachShadow({ mode: 'open'" in SRC
SH = "(document.getElementById('clr-m4') && document.getElementById('clr-m4').shadowRoot)"
async def main():
    async with async_playwright() as p:
        ctx = await p.chromium.launch_persistent_context(TMP + '/prof25', channel='chrome', headless=True, accept_downloads=True,
            args=[f'--disable-extensions-except={EXT}', f'--load-extension={EXT}', '--headless=new', '--no-sandbox'], viewport={'width': 1000, 'height': 800})
        sw = ctx.service_workers[0] if ctx.service_workers else await ctx.wait_for_event('serviceworker', timeout=30000)
        async def setset(**kw):
            base = dict(enabled=True, lang='en', autoFix=True); base.update(kw)
            await sw.evaluate("async(s)=>{await chrome.storage.local.set({settings:s})}", base)
        async def m4(tid, what):
            return await sw.evaluate("async([t,w])=>{try{return await chrome.tabs.sendMessage(t,{type:'feat',cmd:'m4',what:w})}catch(e){return {err:String(e)}}}", [tid, what])
        async def tab_of(url):
            return await sw.evaluate("async(u)=>{const ts=await chrome.tabs.query({});const t=ts.filter(x=>x.url&&x.url.indexOf(u)===0).slice(-1)[0];return t?t.id:null}", url)
        await sw.evaluate("async()=>{await chrome.storage.local.clear()}")
        await setset(strip=True, pageScore=True, typeProfile=True, learn=True, sound=True, pixelContrast=True)
        pg = await ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(BASE + 'x.html'); await pg.wait_for_timeout(2500)
        tid = await tab_of(BASE + 'x.html')
        # CSS exportat din pagină ostilă
        r = await m4(tid, 'fixcssText'); css = r.get('css', '')
        body = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
        bad = [l for l in body.splitlines() if l.strip() and not re.fullmatch(r'\s*([^{};]+,?|\s*color: rgb\(\d+, \d+, \d+\);|\}|[^{};]+ \{)\s*', l)]
        ok(r.get('n', 0) >= 2 and 'display:none' not in body.replace(' ', '') and body.count('{') == body.count('}') and 'red' not in body, 'CSS exportat: fără injecție din id/clase ostile (%s reguli, %d linii suspecte)' % (r.get('n'), len(bad)))
        ok(css.count('/*') == css.count('*/') and not any(x in css for x in ['</', 'onerror']), 'CSS exportat: comentariile rămân închise, fără etichete')
        # sesizarea
        await m4(tid, 'letter'); await pg.wait_for_timeout(1200)
        if OPEN:
            L = await pg.evaluate("(()=>{const r=%s;const p=r&&r.querySelector('.pnl');if(!p)return null;return {imgs:p.querySelectorAll('img,script,iframe').length,links:[...p.querySelectorAll('a')].map(a=>a.getAttribute('href')),v:p.querySelector('textarea').value,lang:p.querySelector('textarea').getAttribute('lang')}})()" % SH)
            ok(L and L['imgs'] == 0, 'sesizare: titlul ostil nu produce elemente HTML în panou')
            ok(L and not any((h or '').lower().startswith('javascript:') for h in L['links']), 'sesizare: legătura javascript: nu devine „declarație de accesibilitate”')
            mails = [h for h in L['links'] if (h or '').startswith('mailto:')]
            ok(all('bcc' not in h.lower() and '%0d' not in h.lower() and '\r' not in h for h in mails), 'sesizare: adresa de contact cu CRLF nu poate injecta antete (%s)' % mails)
            ok(L and L['lang'] in ('en', 'ro', 'fr', 'it', 'es', 'pt', 'de', 'hu'), 'sesizare: atributul lang vine din lista de limbi, nu din pagină (%s)' % L['lang'])
        else: print('SKIP panoul sesizării (shadow închis)')
        ok(await pg.evaluate('window.__pwn') is None, 'niciun cod din pagina ostilă nu a fost executat prin extensie')
        # bandă: câmpuri sensibile
        await pg.mouse.move(5, 5)
        for sel, nm in (('#pw', 'parolă'), ('#cc', 'cc-number'), ('#nm', 'câmp obișnuit')):
            await pg.focus(sel); await pg.wait_for_timeout(300)
            if OPEN:
                t = await pg.evaluate("(()=>{const r=%s;const s=r&&r.querySelector('.strip');return s?s.textContent:''})()" % SH)
                if nm == 'câmp obișnuit': ok('Ion' in t, 'bandă: câmpul obișnuit își arată valoarea')
                else: ok('s3cr3t' not in t and '4111' not in t, 'bandă: %s nu își afișează valoarea (%s)' % (nm, t))
        # subcadru
        fr = [f for f in pg.frames if f != pg.main_frame]
        ok(len(fr) == 1 and await fr[0].evaluate("!document.getElementById('clr-m4')"), 'subcadrul nu primește interfața uneltelor noi')
        ok(not errs, 'fără erori JavaScript pe pagina ostilă: %s' % errs[:2])
        await pg.close()
        # pagină uriașă
        await setset(strip=False, pageScore=True, typeProfile=True, learn=False, sound=False, pixelContrast=False)
        big = await ctx.new_page(); t0 = time.time(); await big.goto(BASE + 'big.html'); await big.wait_for_timeout(3000)
        btid = await tab_of(BASE + 'big.html'); t1 = time.time()
        st = await m4(btid, 'score'); dt = time.time() - t1
        ok(st.get('ok') and dt < 4, 'pagină cu 9000 de paragrafe: semaforul răspunde în %.1fs (nota %s)' % (dt, st.get('score')))
        ev = await big.evaluate("new Promise(r=>{const t=performance.now();requestAnimationFrame(()=>r(performance.now()-t))})")
        ok(ev < 1500, 'pagină uriașă: pagina rămâne receptivă după analiză (%.0f ms până la cadru)' % ev)
        await big.close(); await ctx.close()
    print('FAILS', len(fails)); sys.exit(1 if fails else 0)
asyncio.run(main())
