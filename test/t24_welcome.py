"""Prima rulare: panoul de bun venit cu profile (dislexie, vedere slabă, daltonism, ADHD); apare o singură dată; „Nu acum” nu schimbă setările."""
import os, asyncio, pathlib, sys
from playwright.async_api import async_playwright
EXT = str(pathlib.Path(__file__).resolve().parent.parent / 'dist' / 'chromium')
fails = []
LAUNCH = {'executable_path': os.environ['CHROME_PATH']} if os.environ.get('CHROME_PATH') else {'channel': 'chrome'}
def ok(c, m):
    print(('PASS ' if c else 'FAIL ') + m)
    if not c: fails.append(m)
async def open_popup(ctx, eid):
    page = await ctx.new_page(); errs = []
    page.on('pageerror', lambda e: errs.append(str(e)))
    await page.goto(f'chrome-extension://{eid}/popup.html'); await page.wait_for_timeout(1200)
    return page, errs
async def run(skip):
    async with async_playwright() as p:
        ctx = await p.chromium.launch_persistent_context('/tmp/prof24' + ('s' if skip else 'p'), **LAUNCH, headless=True,
            args=[f'--disable-extensions-except={EXT}', f'--load-extension={EXT}', '--headless=new', '--no-sandbox'])
        sw = ctx.service_workers[0] if ctx.service_workers else await ctx.wait_for_event('serviceworker', timeout=30000)
        eid = sw.url.split('/')[2]
        page, errs = await open_popup(ctx, eid)
        ok(await page.evaluate("!document.getElementById('welcome').hidden"), 'instalare nouă: panoul de bun venit este vizibil')
        ok(await page.evaluate("document.querySelectorAll('#welcome [data-profile]').length") == 4, 'patru profile de pornire')
        txt = await page.evaluate("document.getElementById('welcomeT').textContent")
        ok(len(txt) > 5, 'titlu tradus: %r' % txt)
        if skip:
            await page.click('#welcomeSkip')
            st = await page.evaluate("chrome.storage.local.get(['settings','welcomeDone'])")
            ok(st.get('welcomeDone') is True and not st.get('settings'), '„Nu acum”: marcat ca terminat, fără setări schimbate')
        else:
            await page.click('#welcome [data-profile=dyslexia]'); await page.wait_for_timeout(500)
            st = await page.evaluate("chrome.storage.local.get(['settings','welcomeDone'])")
            ok(st.get('welcomeDone') is True, 'profil ales: welcomeDone=true')
            ok(bool(st.get('settings')), 'profilul dislexie a salvat setări')
        ok(await page.evaluate("document.getElementById('welcome').hidden"), 'panoul se ascunde după alegere')
        await page.close()
        page, errs = await open_popup(ctx, eid)
        ok(await page.evaluate("document.getElementById('welcome').hidden"), 'la a doua deschidere panoul nu mai apare')
        ok(not errs, 'fără erori JS %s' % errs[:3])
        await ctx.close()
asyncio.run(run(True)); asyncio.run(run(False))
sys.exit(1 if fails else 0)
