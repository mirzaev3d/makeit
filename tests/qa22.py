import os; ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio, os
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        ctx=await b.new_context(viewport={'width':1440,'height':860},accept_downloads=True); pg=await ctx.new_page(); errs=[]
        pg.on('pageerror',lambda e: errs.append(str(e))); pg.on('console',lambda m: m.type=='error' and errs.append('C:'+m.text[:160]))
        await pg.goto('file://'+ROOT+'/dist/MakeIt.html'); await pg.wait_for_timeout(1500)
        await pg.screenshot(path='qa/200_start.png')
        await pg.click('.tc >> nth=2'); await pg.wait_for_timeout(800)
        await pg.screenshot(path='qa/201_dark.png')
        for k in ['mdark','mlight','light']:
            await pg.evaluate(f"__ufq.setUITheme('{k}')"); await pg.wait_for_timeout(200); await pg.screenshot(path=f'qa/202_{k}.png')
        await pg.evaluate("__ufq.setUITheme('dark')")
        # motion: select heading
        eid=await pg.evaluate("__mk.doc.pages[0].elements.find(e=>e.type==='text' && e.size>=60).id")
        await pg.evaluate(f"__mk.setSel(['{eid}'])"); await pg.click('#rtabs button[data-t=motion]'); await pg.wait_for_timeout(300)
        await pg.screenshot(path='qa/203_motion.png')
        await pg.click('[data-mcat=text]'); await pg.wait_for_timeout(200); await pg.click('[data-mp=wordUp]'); await pg.wait_for_timeout(250)
        print('wordUp anims', await pg.evaluate(f"document.querySelector('#stage [data-id=\"{eid}\"] .in').getAnimations({{subtree:true}}).length"), await pg.evaluate(f"JSON.stringify(__mk.doc.pages[0].elements.find(e=>e.id==='{eid}').anim)"))
        await pg.screenshot(path='qa/204_motion_text.png')
        await pg.wait_for_timeout(1500)
        print('restored', await pg.evaluate(f"document.querySelector('#stage [data-id=\"{eid}\"] .in').querySelectorAll('span[style*=inline-block]').length"))
        await pg.click('[data-mtab=loop]'); await pg.wait_for_timeout(200); await pg.click('[data-ml=pulse]'); await pg.wait_for_timeout(300)
        print('emph', await pg.evaluate(f"JSON.stringify(__mk.doc.pages[0].elements.find(e=>e.id==='{eid}').emph)"))
        await pg.screenshot(path='qa/205_emph.png')
        # page mode
        await pg.evaluate("__mk.setSel([])"); await pg.wait_for_timeout(300)
        await pg.click('[data-mtr=cube]'); await pg.wait_for_timeout(200)
        await pg.click('[data-mpt=editorial]'); await pg.wait_for_timeout(400)
        print('page tr', await pg.evaluate("JSON.stringify(__mk.doc.pages[0].transition)"), 'animated', await pg.evaluate("__mk.doc.pages[0].elements.filter(e=>e.anim).length"))
        await pg.screenshot(path='qa/206_pagemode.png')
        # strip
        print('strip items', await pg.locator('#pstrip .psi').count())
        await pg.click('#pstrip .psi >> nth=2'); await pg.wait_for_timeout(300); print('cur', await pg.evaluate("__mk.cur"))
        await pg.keyboard.press('Shift+O'); await pg.wait_for_timeout(400); await pg.screenshot(path='qa/207_overview.png'); await pg.keyboard.press('Escape')
        # preview with transitions
        await pg.evaluate("__mk.goPage(0)"); await pg.keyboard.press('Control+p'); await pg.wait_for_timeout(500); await pg.screenshot(path='qa/208_prev_a.png')
        await pg.wait_for_timeout(1800); await pg.screenshot(path='qa/208_prev_b.png')
        print('prev opacity', await pg.evaluate("[...document.querySelectorAll('#preview .mkp-pg .in')].slice(0,6).map(n=>getComputedStyle(n).opacity).join(',')"))
        await pg.keyboard.press('ArrowRight'); await pg.wait_for_timeout(350); await pg.screenshot(path='qa/209_cube_mid.png'); await pg.wait_for_timeout(1200)
        print('pgs', await pg.evaluate("document.querySelectorAll('#preview .mkp-pg').length"))
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(300)
        # image style
        iid=await pg.evaluate("(__mk.doc.pages.flatMap(p=>p.elements).find(e=>e.type==='image')||{}).id")
        pidx=await pg.evaluate(f"__mk.doc.pages.findIndex(p=>p.elements.some(e=>e.id==='{iid}'))")
        await pg.evaluate(f"__mk.goPage({pidx}); __mk.setSel(['{iid}'])"); await pg.click('#rtabs button[data-t=design]'); await pg.wait_for_timeout(300)
        await pg.click('[data-is=vintage]'); await pg.wait_for_timeout(300); await pg.screenshot(path='qa/210_imgstyle.png')
        print('filters', await pg.evaluate(f"JSON.stringify(__mk.doc.pages[{pidx}].elements.find(e=>e.id==='{iid}').filters)"))
        async with pg.expect_download(timeout=60000) as dl: await pg.evaluate("__ufq.runExport('html',[0,1,2])")
        d=await dl.value; await d.save_as('qa/v5.html')
        p2=await ctx.new_page(); p2.on('pageerror',lambda e: errs.append('X:'+str(e))); await p2.goto('file://'+ROOT+'/tests/qa/v5.html'); await p2.wait_for_timeout(2500)
        await p2.keyboard.press('ArrowRight'); await p2.wait_for_timeout(400); await p2.screenshot(path='qa/211_export_tr.png'); await p2.wait_for_timeout(1500); await p2.screenshot(path='qa/212_export_p2.png')
        print(errs); await b.close()
asyncio.run(main())
