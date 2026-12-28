"""Retake the screenshots in docs/images and the AI-panel pictures in src/deckimg.

Usage: python3 src/build.py && python3 tools/screenshots.py   (needs playwright, reportlab and Google Chrome)
"""
import asyncio, os, subprocess, sys
from playwright.async_api import async_playwright
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APP, OUT, PDF = 'file://' + ROOT + '/dist/MakeIt.html', ROOT + '/docs/images/', '/tmp/Concept.pdf'

async def page(b, lang='en', tpl=12, scale=1.5):
    ctx = await b.new_context(viewport={'width': 1440, 'height': 810}, device_scale_factor=scale)
    await ctx.add_init_script(f"try{{localStorage.setItem('maket-ui-lang','{lang}')}}catch(e){{}}")
    pg = await ctx.new_page(); pg.errs = []; pg.on('pageerror', lambda e: pg.errs.append(str(e))); pg.set_default_timeout(15000)
    await pg.goto(APP); await pg.wait_for_timeout(1500)
    if tpl is not None: await pg.click(f'.tc >> nth={tpl}'); await pg.wait_for_timeout(900)
    return pg

async def shot(pg, name, **k):
    await pg.wait_for_timeout(400); await pg.screenshot(path=OUT + name + '.jpg', type='jpeg', quality=85, **k)

async def ltab(pg, t): await pg.click(f'#ltabs button[data-t={t}]'); await pg.wait_for_timeout(500)
async def rtab(pg, t): await pg.click(f'#rtabs button[data-t={t}]'); await pg.wait_for_timeout(500)

async def ai(b, lang):
    pg = await page(b, lang); await ltab(pg, 'ai')
    async with pg.expect_file_chooser() as fc: await pg.click('#aiDrop')
    await (await fc.value).set_files(PDF); await pg.wait_for_function("__v9.AI.files.length>0 && !document.querySelector('#busy.on')", timeout=60000)
    await pg.mouse.move(700, 400); await pg.wait_for_timeout(400)
    tmp = f'/tmp/{lang}_ai.png'; await pg.screenshot(path=tmp, clip={'x': 48, 'y': 86, 'width': 268, 'height': 696})
    Image.open(tmp).convert('RGB').save(ROOT + f'/src/deckimg/{lang}_aipanel.jpg', quality=80, optimize=True)
    if lang == 'en': await shot(pg, 'ai')
    return pg.errs

async def start(b):
    pg = await page(b, tpl=None); await shot(pg, 'start'); return pg.errs

async def editor(b):
    pg = await page(b); await pg.evaluate("__mk.setSel([__mk.doc.pages[0].elements[1].id])"); await shot(pg, 'editor')
    await rtab(pg, 'motion'); await shot(pg, 'motion')
    await pg.evaluate("__mk.setSel([__mk.doc.pages[0].elements.find(e => e.type === 'image').id])"); await pg.keyboard.press('Shift+R'); await shot(pg, 'replace'); await pg.keyboard.press('Escape')
    await pg.evaluate("__mk.setSel([])"); await ltab(pg, 'layers'); await rtab(pg, 'docu'); await shot(pg, 'document')
    return pg.errs

async def panels(b):
    pg = await page(b); await ltab(pg, 'insert'); await shot(pg, 'insert'); await ltab(pg, 'images'); await shot(pg, 'images')
    await pg.click('#bExport'); await pg.click('#dlg [data-f=html]'); await shot(pg, 'export'); return pg.errs

async def menu(pg, m, item): await pg.click(f'.mb[data-menu={m}]'); await pg.click(f'.menu .mi:has-text("{item}")')

async def dialogs(b):
    pg = await page(b); await menu(pg, 'page', 'Themes…'); await shot(pg, 'themes'); await pg.keyboard.press('Escape')
    await menu(pg, 'insert', 'Icon packs…'); await pg.wait_for_timeout(1500); await shot(pg, 'icons'); await pg.keyboard.press('Escape')
    await menu(pg, 'file', 'Page size and units…'); await shot(pg, 'page-size'); return pg.errs

async def preview(b):
    pg = await page(b); await pg.click('[data-mode=preview]'); await pg.wait_for_timeout(3000); await shot(pg, 'preview'); return pg.errs

async def main():
    subprocess.run([sys.executable, ROOT + '/tools/sample_pdf.py', PDF], check=True); os.makedirs(OUT, exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        for r in await asyncio.gather(ai(b, 'en'), ai(b, 'ru'), start(b), editor(b), panels(b), dialogs(b), preview(b), return_exceptions=True): print(repr(r)[:300])
        await b.close()
asyncio.run(main())
