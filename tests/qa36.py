import os; ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome'); c=await b.new_context(viewport={'width':1440,'height':860}); g=await c.new_page(); errs=[]; g.on('pageerror',lambda e: errs.append((e.stack or str(e))[:400])); E=g.evaluate; W=g.wait_for_timeout
        await g.goto('file://'+ROOT+'/dist/MakeIt.html'); await W(1500); print(errs); await g.screenshot(path='qa/36_start.png')
        await g.click('#stThemes'); await W(500); await g.screenshot(path='qa/36_themes.png'); await g.keyboard.press('Escape'); await W(200)
        await g.click('.tc >> nth=12'); await W(700); await E("__mk.setSel([__mk.doc.pages[0].elements[1].id])"); await W(300); await g.screenshot(path='qa/36_ed.png')
        await g.click('#ltabs button[data-t=insert]'); await W(900); await E("document.querySelector('.d2g').scrollIntoView()"); await W(200); await g.screenshot(path='qa/36_ins.png')
        n=await E("__mk.doc.pages[0].elements.length"); await g.click('.d2grid.st button >> nth=3'); await W(300); print('added',await E("__mk.doc.pages[0].elements.length")-n)
        await g.click('[data-all=st]'); await W(700); await g.screenshot(path='qa/36_lib.png'); await g.click('[data-ip=sol]'); await W(700); await g.click('[data-is=bold-duotone]'); await W(600); await g.screenshot(path='qa/36_lib2.png'); await g.fill('#ilQ','rocket'); await W(200); print('rocket',await E("document.querySelectorAll('.ilg button').length")); await g.click('.ilg button'); await W(300)
        await E("__mk.setSel([__mk.doc.pages[0].elements[1].id])"); await W(200); await g.click('#toolbar select[data-qk=font]'); await W(500); await g.screenshot(path='qa/36_font.png'); await g.keyboard.press('Escape')
        await g.click('#tbTheme'); await W(300); await g.click('[data-tc=trend]'); await W(200); await g.click('[data-thk=mocha]'); await W(400); print('theme',await E("__mk.doc.theme")); await g.click('#rtabs button[data-t=docu]'); await W(300); await g.screenshot(path='qa/36_docu.png')
        await E("__v11.setTheme('midnight');__v10.setUITheme('dark')"); await W(400); await g.screenshot(path='qa/36_dark.png'); await g.click('#bUI'); await W(200); await g.screenshot(path='qa/36_ui.png'); await g.click('[data-ut=own]'); await g.click('[data-uk=acc] >> nth=4'); await W(200); print(await E("localStorage.getItem('makeit-ui')")); await g.screenshot(path='qa/36_own.png')
        print(errs); await b.close()
asyncio.run(main())
