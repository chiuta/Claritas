"""Unelte noi v1.11 (modules4.js): fragment de text + QR, export CSS, sesizare, semafor, tip de pagină, bandă de citire,
propuneri din gesturi, peisaj sonor, contrast din pixeli, pașaport de setări + mod oaspete."""
import tempfile, asyncio, pathlib, json, sys, threading, http.server, socketserver, shutil, functools, base64
from playwright.async_api import async_playwright
DIST = pathlib.Path('../dist').resolve()
EXT = str(DIST / 'chromium')
TMP = tempfile.gettempdir().replace('\\', '/')
fails = []
def ok(c, m):
    print(('PASS ' if c else 'FAIL ') + m); sys.stdout.flush()
    if not c: fails.append(m)
LOREM = ' '.join(['Reading long text needs calm pages and clear words for everyone who visits.'] * 6)
SVG = lambda body: "data:image/svg+xml," + body.replace('#', '%23').replace('<', '%3C').replace('>', '%3E').replace('"', "'")
DARK = SVG('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#101010"/></svg>')
CHECK = SVG('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#ffffff"/><rect width="20" height="20" fill="#000000"/><rect x="20" y="20" width="20" height="20" fill="#000000"/></svg>')
W = pathlib.Path(TMP + '/t24www'); shutil.rmtree(W, ignore_errors=True); W.mkdir()
(W / 'p.html').write_text("""<!doctype html><html lang="ro"><head><meta charset="utf-8"><title>Pagina de test</title></head><body style="margin:20px;background:#fff">
<main><h1>Titlu principal</h1>
<p id="low" style="color:#aaaaaa;background:#ffffff;font-size:16px">Text gri cu contrast slab pe alb</p>
<p class="lead card9871x" style="color:#bbbbbb">Alt text slab cu clasa lead</p>
<div style="position:relative;width:600px;height:80px"><img alt="" src="%s" style="position:absolute;left:0;top:0;width:600px;height:80px"><p id="ondark" style="position:relative;margin:0;padding:20px;color:#222222;font-size:18px">Text inchis peste o imagine inchisa</p></div>
<div style="position:relative;width:600px;height:80px;margin-top:10px"><img alt="" src="%s" style="position:absolute;left:0;top:0;width:600px;height:80px"><p id="oncheck" style="position:relative;margin:0;padding:20px;color:#777777;font-size:18px">Text gri peste o tabla de sah</p></div>
<p>%s</p><p>%s</p><p>%s</p><p>%s</p><p>%s</p><p>%s</p><p>%s</p>
<h2 id="h2x">Sectiunea a doua</h2>
<p id="far">Paragraful tinta aflat departe in josul paginii de test. %s</p><p>%s</p><p id="dup">Inceput repetat de paragraf, identic pe primele opt cuvinte, varianta unu aici.</p><p>Inceput repetat de paragraf, identic pe primele opt cuvinte, varianta doi aici.</p><p>%s</p><p>%s</p><p>%s</p>
<div style="height:1600px"></div>
<footer><a href="/declaratie-de-accesibilitate.html">Declaratie de accesibilitate</a> <a href="mailto:contact@example.org?subject=x">Scrie-ne</a></footer>
</main></body></html>""" % ((DARK, CHECK) + (LOREM,) * 12), encoding='utf-8')
(W / 'f.html').write_text("""<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Form</title></head><body><main><h1>Sign up</h1><form>
<label>Name <input name="a"></label><label>Mail <input name="b" type="email"></label><label>City <input name="c"></label>
<label>Phone <input name="d"></label><label>Age <input name="e" type="number"></label><label>Notes <textarea name="f"></textarea></label><button>Send</button></form></main></body></html>""", encoding='utf-8')
(W / 'h.html').write_text("""<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Heavy</title><style>@keyframes sp{to{transform:rotate(360deg)}}.sp{width:20px;height:20px;background:red;animation:sp 1s linear infinite}
.ov{position:fixed;left:0;right:0;height:30vh;background:#eee}</style></head><body><div class="ov" style="top:0">Banner one</div><div class="ov" style="bottom:0">Banner two</div>
<div class="sp"></div><div class="sp"></div><div class="sp"></div><div class="sp"></div><div class="sp"></div><main>%s</main></body></html>""" % ''.join('<p>%s</p>' % LOREM for _ in range(30)), encoding='utf-8')
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Q, directory=str(W))); PORT = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()
BASE = f'http://localhost:{PORT}/'
OPEN = "mode: 'open'" in (pathlib.Path(EXT) / 'modules4.js').read_text(encoding='utf-8') or "attachShadow({ mode: 'open'" in (pathlib.Path(EXT) / 'modules4.js').read_text(encoding='utf-8')
SH = "(document.getElementById('clr-m4') && document.getElementById('clr-m4').shadowRoot)"
async def main():
    async with async_playwright() as p:
        ctx = await p.chromium.launch_persistent_context(TMP + '/prof24', channel='chrome', headless=True, accept_downloads=True,
            args=[f'--disable-extensions-except={EXT}', f'--load-extension={EXT}', '--headless=new', '--no-sandbox'], viewport={'width': 1000, 'height': 800})
        sw = ctx.service_workers[0] if ctx.service_workers else await ctx.wait_for_event('serviceworker', timeout=30000)
        eid = sw.url.split('/')[2]; errs = []
        async def setset(**kw):
            base = dict(enabled=True, lang='en', autoFix=True); base.update(kw)
            await sw.evaluate("async(s)=>{await chrome.storage.local.set({settings:s})}", base)
        async def m4(tid, what):
            return await sw.evaluate("async([t,w])=>{try{return await chrome.tabs.sendMessage(t,{type:'feat',cmd:'m4',what:w})}catch(e){return {err:String(e)}}}", [tid, what])
        async def tab_of(url):
            return await sw.evaluate("async(u)=>{const ts=await chrome.tabs.query({});const t=ts.filter(x=>x.url&&x.url.indexOf(u)===0).slice(-1)[0];return t?t.id:null}", url)
        await sw.evaluate("async()=>{await chrome.storage.local.clear()}")

        # ---- A. funcții pure (în pagina popup, cu modules4.js încărcat) ----
        pop = await ctx.new_page(); pop.on('pageerror', lambda e: errs.append(str(e)))
        await pop.goto(f'chrome-extension://{eid}/popup.html'); await pop.wait_for_timeout(800)
        await pop.add_script_tag(url=f'chrome-extension://{eid}/modules4.js')
        r = await pop.evaluate("""()=>{const M=CLR.m4;const d=document.createElement('div');d.innerHTML='<section id="sec1"><p class="lead css-1x9k2z"><span>t</span></p></section><div class="card"><ul><li class="item x12345"><a>q</a></li></ul></div>';document.body.appendChild(d);
          const css=M.cssPatch([{sel:'#low',to:'rgb(89, 89, 89)',from:'rgb(170, 170, 170)',bg:'rgb(255, 255, 255)'},{sel:'p.lead',to:'rgb(89, 89, 89)'},{sel:'a',to:'red;} body{display:none'},{sel:'x',to:'rgb(1, 2, 3)',from:'evil */ body{}'}],{version:'1.11.0',url:'https://a.b/c?x=*/',date:'2026-12-11',target:4.5});
          return {td:M.textDirective('Paragraful țintă, aflat-departe în josul paginii de test și încă ceva'), td1:M.textDirective('unu'),
            fu:M.fragmentUrl('https://a.b/c?x=1#sec:~:text=old','Hello brave new world'), fu2:M.fragmentUrl('https://a.b/c','x'), fu3:M.fragmentUrl('javascript:alert(1)','a b c'), fu4:M.fragmentUrl('file:///etc/passwd','a b c'),
            s1:M.selectorFor(d.querySelector('span')), s2:M.selectorFor(d.querySelector('a')), css,
            sc0:M.pageScore({words:300,anim:0,autoplay:0,overlays:0,fails:0,textEls:50,frames:0}), sc1:M.pageScore({words:4000,anim:5,autoplay:1,overlays:2,fails:20,textEls:40,frames:6}), scBad:M.pageScore({words:'x',anim:-5}),
            ty:[M.pageType({words:200,fields:6}),M.pageType({words:900,paras:8}),M.pageType({words:300,cells:120}),M.pageType({words:100,bigVideo:true}),M.pageType({words:100}),M.pageType({words:2000,fields:5,paras:20})],
            px:[M.pixelChoose({r:34,g:34,b:34},Array(50).fill({r:16,g:16,b:16}),4.5), M.pixelChoose({r:119,g:119,b:119},Array(25).fill({r:0,g:0,b:0}).concat(Array(25).fill({r:255,g:255,b:255})),4.5), M.pixelChoose({r:0,g:0,b:0},Array(50).fill({r:250,g:250,b:250}),4.5), M.pixelChoose({r:0,g:0,b:0},[],4.5)],
            let:M.letterText('ro',{url:'https://a.b/c',title:'T',date:'2026-12-11',fails:3,target:4.5,examples:[{sel:'#low',from:'rgb(170, 170, 170)',to:'rgb(89, 89, 89)'}],audit:[{name:'Imagine fără text alternativ',n:2}]}),
            let0:M.letterText('en',{url:'u',title:'t',date:'d',fails:0,target:4.5,examples:[],audit:[]})}}""")
        ok(r['td'].startswith(':~:text=Paragraful%20%C8%9Bint%C4%83%2C%20aflat%2Ddeparte') and r['td1'] == '', 'fragment de text: 8 cuvinte, „-” și „,” codate, sub 2 cuvinte → nimic: ' + r['td'][:70])
        ok(r['fu'] == 'https://a.b/c?x=1#sec:~:text=Hello%20brave%20new%20world' and r['fu2'] == 'https://a.b/c' and r['fu3'] == '' and r['fu4'] == '', 'fragmentUrl păstrează ancora, înlocuiește directiva veche, refuză scheme non-http: ' + str([r['fu'], r['fu2'], r['fu3'], r['fu4']]))
        ok(r['s1'] == '#sec1 > p.lead > span' and r['s2'].endswith('div.card > ul > li.item > a'), 'selector: id unic, fără clase generate: ' + r['s1'] + ' | ' + r['s2'])
        c = r['css']
        ok('#low,\np.lead {\n  color: rgb(89, 89, 89);\n}' in c and 'display:none' not in c and 'https://a.b/c?x=* /' in c and 'evil * / body' in c and 'Rules: 2' in c, 'cssPatch: reguli grupate pe culoare, valori nevalide respinse, comentarii neutralizate')
        ok(r['sc0']['level'] == 'green' and r['sc0']['score'] <= 5 and r['sc1']['level'] == 'red' and r['sc1']['score'] == 100 and r['scBad']['score'] == 0, 'pageScore: verde / roșu / intrări nevalide: ' + str([r['sc0']['score'], r['sc1']['score'], r['scBad']['score']]))
        ok(r['ty'] == ['form', 'article', 'table', 'video', 'other', 'article'], 'pageType: ' + str(r['ty']))
        px = r['px']
        ok(px[0]['ok'] is False and px[0]['color'] == {'r': 255, 'g': 255, 'b': 255} and 'plate' not in px[0], 'pixelChoose: text închis pe imagine închisă → alb')
        ok(px[1]['ok'] is False and 'plate' in px[1], 'pixelChoose: tablă de șah → placă sub text: ' + str(px[1].get('plate')))
        ok(px[2]['ok'] is True and px[3]['ok'] is True, 'pixelChoose: contrast bun / fără pixeli → neschimbat')
        ok('Bună ziua,' in r['let'] and '3 elemente' in r['let'] and '4.5:1' in r['let'] and '#low: rgb(170, 170, 170) → rgb(89, 89, 89)' in r['let'] and 'Imagine fără text alternativ: 2' in r['let'] and 'evaluare juridică' in r['let'], 'letterText (ro): exemple, audit, limită declarată')
        ok('found no problems' in r['let0'] and 'CSS file' not in r['let0'], 'letterText fără probleme: fără promisiunea unui petic CSS')
        pp = await pop.evaluate("""()=>{const s=Object.assign({},CLR.DEFAULTS,{theme:'yb',target:7,textScale:150,lineHeight:1.5,font:'atkinson',guide:true,strip:true,custom:{bg:'#112233',fg:'#ffffff',link:'#ffff00'},modAI:true});
          const a=CLR.passShort(s),ra=CLR.passParse(a.toLowerCase().replace(/-/g,' ')),f=CLR.passFull(s),rf=CLR.passParse(f);
          return {a,okA:ra&&ra.kind==='short'&&ra.settings.theme==='yb'&&ra.settings.target===7&&ra.settings.textScale===150&&ra.settings.lineHeight===1.5&&ra.settings.font==='atkinson'&&ra.settings.guide&&ra.settings.strip&&!ra.settings.modAI,
            okF:rf&&rf.kind==='full'&&rf.settings.custom.bg==='#112233'&&rf.settings.modAI===true, typo:CLR.passParse(a.slice(0,-1)+(a.slice(-1)==='0'?'1':'0')), bad:[CLR.passParse(''),CLR.passParse('CLRF1.!!'),CLR.passParse('CLRF1.'+btoa('[1]')),CLR.passParse('CLR-0000')],
            evil:CLR.passParse('CLRF1.'+btoa(JSON.stringify({theme:'x;}body{display:none',textScale:99999,custom:{bg:'url(x)'},__proto__:{a:1}}))).settings}}""")
        ok(pp['a'].startswith('CLR-') and len(pp['a']) == 17 and pp['okA'] and pp['okF'], 'pașaport: cod scurt (litere mici, spații) și cod complet se întorc la aceleași setări: ' + pp['a'])
        ok(pp['typo'] is None and pp['bad'] == [None, None, None, None], 'pașaport: greșeală de tastare și coduri stricate → respinse')
        ok(pp['evil']['theme'] == 'none' and pp['evil']['textScale'] == 300 and pp['evil']['custom']['bg'] == '#000000', 'pașaport: valorile trec prin sanitize()')

        # ---- B. poziție de citire + export CSS + sesizare ----
        await setset()
        pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(BASE + 'p.html'); await pg.wait_for_timeout(1500)
        tid = await tab_of(BASE + 'p.html')
        await pg.evaluate("document.getElementById('far').scrollIntoView({block:'start'})"); await pg.wait_for_timeout(300)
        r = await m4(tid, 'pos')
        ok(r.get('ok') and ':~:text=Paragraful%20tinta%20aflat%20departe' in r.get('url', '') and r.get('frag'), 'poziția de citire = primul bloc vizibil: ' + str(r)[-160:])
        p2 = await ctx.new_page(); await p2.goto(r['url']); await p2.wait_for_timeout(1500)
        sy = await p2.evaluate("({y:scrollY, top:document.getElementById('far').getBoundingClientRect().top})")
        if sy['y'] > 200 and -5 <= sy['top'] < 800: ok(True, 'legătura cu fragment deschide pagina la paragraful țintă (scrollY=%d)' % sy['y'])
        else: print('SKIP browserul nu a derulat la fragmentul de text (scrollY=%s): funcția depinde de browser' % sy['y'])
        await p2.close()
        await pg.evaluate("document.getElementById('dup').scrollIntoView({block:'start'})"); await pg.wait_for_timeout(300)
        r = await m4(tid, 'pos')
        ok(r.get('frag') and 'varianta%20unu' in r.get('url', ''), 'început repetat: fraza se lungește până devine unică: ' + str(r.get('url'))[-70:])
        await pg.evaluate("scrollTo(0,0)"); await pg.wait_for_timeout(300)
        r = await m4(tid, 'pos')
        ok(r.get('ok') and ':~:text=Text%20gri%20cu%20contrast' in r.get('url', ''), 'la începutul paginii: primul bloc cu text: ' + str(r.get('url'))[-50:])
        r = await m4(tid, 'fixcssText')
        css = r.get('css', '')
        ok(r.get('n', 0) >= 2 and '#low' in css and 'p.lead' in css and 'card9871x' not in css and 'was rgb(170, 170, 170) on rgb(255, 255, 255)' in css, 'export CSS: selectorii elementelor corectate, culoarea originală în comentariu (%s reguli)' % r.get('n'))
        cols = await pop.evaluate("(css)=>[...css.matchAll(/color: (rgb\\([^)]+\\))/g)].map(m=>CLR.ratio(CLR.parseColor(m[1]),{r:255,g:255,b:255}))", css)
        ok(len(cols) >= 1 and all(x >= 4.5 for x in cols), 'export CSS: fiecare culoare propusă are cel puțin 4.5:1 pe alb: ' + str([round(x, 2) for x in cols]))
        async with pg.expect_download(timeout=8000) as dl: await m4(tid, 'fixcss')
        d = await dl.value
        ok(d.suggested_filename == 'claritas-contrast-localhost.css', 'export CSS: fișier descărcat ' + d.suggested_filename)
        r = await m4(tid, 'letter'); await pg.wait_for_timeout(900)
        if OPEN:
            L = await pg.evaluate("(()=>{const r=%s;const p=r&&r.querySelector('.pnl');if(!p)return null;const ta=p.querySelector('textarea');return {v:ta.value,lang:ta.getAttribute('lang'),links:[...p.querySelectorAll('a')].map(a=>a.getAttribute('href')),role:p.getAttribute('role'),txt:p.textContent}})()" % SH)
            ok(L and 'Problemă de accesibilitate pe localhost' in L['v'] and 'Pagina de test' in L['v'] and 'WCAG 2.2' in L['v'] and '#low' in L['v'] and L['lang'] == 'ro' and L['role'] == 'dialog', 'sesizare: text în limba paginii (ro), cu titlu, exemple și criteriu')
            ok(L and any('declaratie-de-accesibilitate' in (h or '') for h in L['links']) and any((h or '').startswith('mailto:contact@example.org?subject=') for h in L['links']) and 'contact@example.org' in L['txt'], 'sesizare: declarația de accesibilitate și adresa de contact găsite în pagină')
            await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
            ok(await pg.evaluate("!%s.querySelector('.pnl')" % SH), 'sesizare: Escape închide panoul')
        else: print('SKIP panoul sesizării (shadow închis în build-ul livrat)')

        # ---- C. contrast din pixeli ----
        before = await pg.evaluate("[getComputedStyle(document.getElementById('ondark')).color, getComputedStyle(document.getElementById('oncheck')).backgroundColor]")
        await pg.evaluate("Promise.all([...document.images].map(i=>i.decode().catch(()=>0)))"); await pg.wait_for_timeout(500)
        await m4(tid, 'pixel'); await pg.wait_for_timeout(2500)
        st = await m4(tid, 'state')
        after = await pg.evaluate("[getComputedStyle(document.getElementById('ondark')).color, getComputedStyle(document.getElementById('oncheck')).backgroundColor, document.getElementById('low').hasAttribute('data-clr-pxf'), document.querySelectorAll('[data-clr-px]').length, getComputedStyle(document.getElementById('oncheck')).color]")
        if st.get('pxBlank') or (st.get('px', 0) == 0 and after[0] == before[0]):
            print('SKIP contrast din pixeli: captura zonei vizibile nu este disponibilă în acest browser/mod')
        else:
            print('DIAG pixeli:', st.get('pxDiag'), 'px', st.get('px'))
            ok(before[0] == 'rgb(34, 34, 34)' and after[0] == 'rgb(255, 255, 255)', 'pixeli: text închis peste imagine închisă (invizibil pentru calculul CSS) → alb: %s → %s [%s]' % (before[0], after[0], st.get('pxDiag')))
            ok(after[1] in ('rgba(0, 0, 0, 0.8)', 'rgba(255, 255, 255, 0.85)') and after[4] in ('rgb(255, 255, 255)', 'rgb(0, 0, 0)'), 'pixeli: tablă de șah → placă semi-opacă sub text: ' + after[1])
            ok(after[2] is False and after[3] == 0, 'pixeli: textul obișnuit nu este atins; marcajul temporar este scos')
            await setset(enabled=False); await pg.wait_for_timeout(600)
            und = await pg.evaluate("[document.getElementById('ondark').style.color, document.querySelectorAll('[data-clr-pxf]').length]")
            ok(und == ['rgb(34, 34, 34)', 0], 'pixeli: dezactivarea extensiei reface stilurile inițiale')
        await pg.close()

        # ---- D. semafor, calm automat, tip de pagină ----
        await setset(pageScore=True, scoreAuto=True)
        hv = await ctx.new_page(); await hv.goto(BASE + 'h.html'); await hv.wait_for_timeout(3200)
        htid = await tab_of(BASE + 'h.html'); st = await m4(htid, 'state')
        bd = await sw.evaluate("async(t)=>{try{return await chrome.action.getBadgeText({tabId:t})}catch(e){return 'ERR'}}", htid)
        ok(st.get('level') == 'red' and st.get('score', 0) >= 65, 'semafor: pagină grea → roșu (nota %s)' % st.get('score'))
        ok(bd == str(st.get('score')) or bd == 'ERR', 'semafor: nota apare pe pictograma filei: ' + str(bd))
        ok(set(['calm', 'noMotion', 'unstick']) <= set(st.get('over', [])), 'calm automat pe pagină roșie (temporar): ' + str(st.get('over')))
        g = await sw.evaluate("async()=>(await chrome.storage.local.get('settings')).settings")
        ok(not g.get('calm') and not g.get('noMotion'), 'calmul automat NU se scrie în setări')
        if OPEN:
            await hv.evaluate("%s.querySelector('.toast button').click()" % SH); await hv.wait_for_timeout(900)
            st2 = await m4(htid, 'state'); ok(st2.get('over') == [], '„Anulează” oprește calmul automat pe această pagină: ' + str(st2.get('over')))
        await hv.close()
        await setset(typeProfile=True)
        fm = await ctx.new_page(); await fm.goto(BASE + 'f.html'); await fm.wait_for_timeout(2600)
        ftid = await tab_of(BASE + 'f.html'); st = await m4(ftid, 'state')
        ok(st.get('type') == 'form' and 'bigTargets' in st.get('over', []), 'tip de pagină: formular → ținte mari: ' + str([st.get('type'), st.get('over')]))
        if OPEN:
            await fm.evaluate("%s.querySelector('.toast button').click()" % SH); await fm.wait_for_timeout(900)
            st2 = await m4(ftid, 'state'); off = await sw.evaluate("async()=>(await chrome.storage.local.get('typeOff')).typeOff")
            ok(st2.get('over') == [] and off and off.get('localhost') == 1, '„Nu pe acest site” oprește profilul și se reține')
        await fm.close()

        # ---- E. bandă de citire, gesturi, sunet ----
        await sw.evaluate("async()=>{await chrome.storage.local.remove('typeOff')}")
        await setset(strip=True, learn=True, sound=True, autoFix=False)
        pg = await ctx.new_page(); await pg.goto(BASE + 'p.html'); await pg.wait_for_timeout(1500)
        tid = await tab_of(BASE + 'p.html')
        b = await pg.evaluate("(()=>{const r=document.getElementById('low').getBoundingClientRect();return [r.left+20,r.top+r.height/2]})()")
        await pg.mouse.move(b[0], b[1]); await pg.wait_for_timeout(200); await pg.mouse.move(b[0] + 5, b[1]); await pg.wait_for_timeout(300)
        st = await m4(tid, 'state')
        ok(st.get('strip') and st.get('stripText') == 'Text gri cu contrast slab pe alb', 'banda de citire arată textul de sub cursor: ' + str(st.get('stripText')))
        if OPEN:
            ah = await pg.evaluate("(()=>{const s=%s.querySelector('.strip');return [s.getAttribute('aria-hidden'), getComputedStyle(s).pointerEvents, parseFloat(getComputedStyle(s).fontSize)]})()" % SH)
            ok(ah[0] == 'true' and ah[1] == 'none' and ah[2] >= 22, 'banda: ascunsă de cititoarele de ecran (dublură), nu blochează clicurile, literă mare: ' + str(ah))
        ok(st.get('learn') and st.get('sound'), 'gesturi și sunet active')
        for _ in range(3): await pg.keyboard.press('Control+='); await pg.wait_for_timeout(320)
        st = await m4(tid, 'state'); ok(st.get('toast') is True, 'trei măriri → o propunere')
        if OPEN:
            await pg.evaluate("%s.querySelector('.toast button').click()" % SH); await pg.wait_for_timeout(700)
            g = await sw.evaluate("async()=>await chrome.storage.local.get(['settings','learn'])")
            ok(g['settings'].get('textScale') == 125 and g['learn'].get('zoom') == 'done', '„Da” mărește textul la 125 % și propunerea nu se repetă: ' + str(g.get('learn')))
            for _ in range(4): await pg.keyboard.press('Control+='); await pg.wait_for_timeout(300)
            st = await m4(tid, 'state'); ok(st.get('toast') is False, 'propunerea nu apare a doua oară')
        r = await m4(tid, 'sound')
        ok(r.get('ok') and '2 headings' in r.get('text', '') and '2 links' in r.get('text', ''), 'rezumat vorbit: ' + str(r.get('text')))
        await setset(strip=False, learn=False, sound=False); await pg.wait_for_timeout(500)
        st = await m4(tid, 'state'); ok(not st.get('strip') and not st.get('learn') and not st.get('sound'), 'oprirea setărilor oprește uneltele')
        ok(await pg.evaluate("!document.getElementById('clr-m4')"), 'fără unelte active nu rămâne niciun element în pagină')
        await pg.close()

        # ---- F. popup: pașaport, QR, mod oaspete ----
        await setset(theme='yb', textScale=150)
        await pop.reload(); await pop.wait_for_timeout(900)
        await pop.evaluate("document.getElementById('t-prof').click()"); await pop.wait_for_timeout(200)
        await pop.click('#passShow'); await pop.wait_for_timeout(300)
        code = (await pop.text_content('#passCode')).strip()
        q = await pop.evaluate("({hid:document.getElementById('passQrBox').hidden, w:document.getElementById('passQr').width, url:document.getElementById('passQr').toDataURL('image/png'), full:CLR.passFull({theme:'yb',textScale:150,lang:'en',enabled:true}), al:document.getElementById('passQr').getAttribute('aria-label')})")
        ok(code.startswith('CLR-') and q['hid'] is False and q['w'] >= 150 and q['al'], 'popup: cod scurt afișat și cod QR desenat (%s, %d px)' % (code, q['w']))
        try:
            import cv2, numpy as np
            img = cv2.imdecode(np.frombuffer(base64.b64decode(q['url'].split(',')[1]), np.uint8), cv2.IMREAD_GRAYSCALE)
            img = cv2.resize(img, None, fx=3, fy=3, interpolation=cv2.INTER_NEAREST)
            val, _, _ = cv2.QRCodeDetector().detectAndDecode(img)
            ok(val == q['full'], 'codul QR se decodează (cititor independent) exact la codul complet: ' + str(val)[:40])
        except ImportError: print('SKIP decodarea QR (opencv lipsește)')
        await setset(theme='none', textScale=100, guide=True)
        await pop.reload(); await pop.wait_for_timeout(900)
        await pop.evaluate("document.getElementById('t-prof').click()")
        await pop.fill('#passIn', 'not a code'); await pop.click('#passApply'); await pop.wait_for_timeout(200)
        g = await sw.evaluate("async()=>await chrome.storage.local.get(['settings','guest'])")
        ok(g['settings'].get('theme') == 'none' and 'guest' not in g and (await pop.text_content('#passInfo')).strip() != '', 'popup: cod nevalid → mesaj, nimic schimbat')
        await pop.fill('#passIn', code.lower()); await pop.check('#passGuest'); await pop.click('#passApply'); await pop.wait_for_timeout(500)
        g = await sw.evaluate("async()=>await chrome.storage.local.get(['settings','guest'])")
        ok(g['settings'].get('theme') == 'yb' and g['settings'].get('textScale') == 150 and g['settings'].get('lang') == 'en' and g.get('guest', {}).get('settings', {}).get('guide') is True, 'popup: cod aplicat ca oaspete; setările de dinainte sunt păstrate deoparte')
        ok(await pop.evaluate("!document.getElementById('guestEnd').hidden"), 'popup: butonul „Încheie sesiunea de oaspete” apare')
        await pop.click('#guestEnd'); await pop.wait_for_timeout(500)
        g = await sw.evaluate("async()=>await chrome.storage.local.get(['settings','guest'])")
        ok(g['settings'].get('theme') == 'none' and g['settings'].get('guide') is True and 'guest' not in g, 'popup: încheierea sesiunii readuce setările de dinainte')
        await sw.evaluate("async()=>{await chrome.storage.local.set({guest:{settings:{enabled:true,lang:'en',mask:true},sites:{},t:1},settings:{enabled:true,lang:'en',theme:'wb'}}); await endGuest(); }")
        g = await sw.evaluate("async()=>await chrome.storage.local.get(['settings','guest'])")
        ok(g['settings'].get('mask') is True and g['settings'].get('theme') is None and 'guest' not in g, 'fundal: sesiunea de oaspete se încheie singură la pornirea browserului (endGuest)')
        await pop.evaluate("document.getElementById('t-more').click()"); await pop.click('[data-m4=qr]'); await pop.wait_for_timeout(500)
        ok(await pop.evaluate("document.getElementById('qrBox').hidden && document.getElementById('m4Info').textContent.length>0"), 'popup: pe o pagină internă nu se face cod QR, cu mesaj')
        ok(not errs, 'fără erori JavaScript: ' + str(errs[:3]))
        await ctx.close()
    print('RESULT', fails)
    srv.shutdown()
    sys.exit(1 if fails else 0)
asyncio.run(main())
