"""Butonul „Caută versiune nouă”: nicio cerere fără apăsare, apoi fiecare rezultat, cu GitHub simulat (fără rețea)."""
import asyncio, json, pathlib, tempfile
from playwright.async_api import async_playwright
EXT = str(pathlib.Path('../dist/chromium').resolve())
VER = json.loads((pathlib.Path(EXT) / 'manifest.json').read_text(encoding='utf-8'))['version']
TMP = tempfile.gettempdir().replace('\\', '/')
fails = []
def ok(c, m):
    print(('PASS ' if c else 'FAIL ') + m, flush=True)
    if not c: fails.append(m)
async def main():
    async with async_playwright() as p:
        ctx = await p.chromium.launch_persistent_context(TMP + '/prof26', channel='chrome', headless=True,
            args=[f'--disable-extensions-except={EXT}', f'--load-extension={EXT}', '--headless=new', '--no-sandbox'])
        sw = ctx.service_workers[0] if ctx.service_workers else await ctx.wait_for_event('serviceworker', timeout=30000)
        eid = sw.url.split('/')[2]; errs = []; seen = []; mode = {'v': 'newer'}
        async def gh(route):
            seen.append(route.request.url)
            if mode['v'] == 'down': await route.abort('internetdisconnected'); return
            body = [{'tag_name': 'v99.0.0', 'draft': True}, {'tag_name': 'engine-v100', 'draft': False},
                    {'tag_name': 'v' + ('9.9.9' if mode['v'] == 'newer' else VER), 'draft': False, 'prerelease': False}]
            await route.fulfill(status=403 if mode['v'] == 'limit' else 200, content_type='application/json',
                                headers={'access-control-allow-origin': '*'}, body=json.dumps(body))
        await ctx.route('https://api.github.com/**', gh)
        await sw.evaluate("async()=>{await chrome.storage.local.clear();await chrome.storage.local.set({settings:{enabled:true,lang:'en'}})}")
        pop = await ctx.new_page(); pop.on('pageerror', lambda e: errs.append(str(e)))
        await pop.goto(f'chrome-extension://{eid}/popup.html'); await pop.wait_for_timeout(2000)
        ok(seen == [], f'fără nicio cerere la deschiderea popup-ului {seen}')
        ok((await pop.text_content('#updBtn')) == 'Check for a new version', 'butonul e tradus')
        hint = await pop.text_content('#updHint')
        ok('api.github.com' in hint and 'IP address' in hint, 'lângă buton: gazda contactată și adresa IP')
        async def press(want):
            await pop.click('#updBtn')
            try: await pop.wait_for_function("(w)=>document.getElementById('updStatus').textContent.includes(w)", arg=want, timeout=15000)
            except Exception: pass
            return await pop.text_content('#updStatus')
        s = await press('9.9.9')
        ok('Version 9.9.9 is available' in s, f'versiune mai nouă: {s}')
        href = await pop.evaluate("(document.querySelector('#updStatus a')||{}).href")
        ok(href == 'https://github.com/chiuta/Claritas/releases', f'link spre release-uri: {href}')
        ok(len(seen) == 1 and seen[0].endswith('/repos/chiuta/Claritas/releases?per_page=20'), f'o singură cerere, la apăsare {seen}')
        mode['v'] = 'same'; s = await press('latest')
        ok(s == f'You have the latest version ({VER}).', f'aceeași versiune: {s}')
        mode['v'] = 'down'; s = await press('reach')
        ok('Could not reach api.github.com' in s, f'fără rețea: {s}')
        mode['v'] = 'limit'; s = await press('403')
        ok('HTTP 403' in s, f'limită GitHub: {s}')
        ok(await pop.evaluate("document.activeElement.id") == 'updBtn', 'focusul rămâne pe buton')
        ok(not errs, f'fără erori de pagină {errs[:2]}')
        await ctx.close()
    print('EȘECURI:', fails or 'niciunul')
    if fails: raise SystemExit(1)
asyncio.run(main())
