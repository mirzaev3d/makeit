import os; ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome'); c=await b.new_context(viewport={'width':1440,'height':860},accept_downloads=True); g=await c.new_page(); errs=[]; g.on('pageerror',lambda e: errs.append((e.stack or str(e))[:400])); E=g.evaluate; W=g.wait_for_timeout
        await g.goto('file://'+ROOT+'/dist/MakeIt.html'); await W(1200); await g.click('.tc >> nth=2'); await W(400)
        await E("__v10.setUITheme('sand');__v10.setUIC('acc','#2563EB')"); await g.reload(); await W(1200); print('persist',await E("[document.documentElement.style.getPropertyValue('--u-acc'),localStorage.getItem('makeit-ui')]"))
        await g.click('.tc >> nth=2'); await W(500)
        print('tool',await E("(()=>{const s=document.querySelector('#tools button.on svg');const n=s.querySelector('*');return [getComputedStyle(s).stroke,getComputedStyle(s).fill,getComputedStyle(n).fill,getComputedStyle(n).stroke,getComputedStyle(s.parentElement).color,s.outerHTML.slice(0,160)]})()"))
        # contrast of every theme and of extreme custom colours
        print(await E("""(()=>{const L=h=>{const v=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(x=>x<=.03928?x/12.92:((x+.055)/1.055)**2.4);return .2126*v[0]+.7152*v[1]+.0722*v[2]},C=(a,b)=>{const x=L(a),y=L(b);return +((Math.max(x,y)+.05)/(Math.min(x,y)+.05)).toFixed(1)};
         return [...Object.values(__v10.UIB),{panel:'#FFFF00',acc:'#FFFF00',canvas:'#FF0000'},{panel:'#808080',acc:'#808080',canvas:'#808080'},{panel:'#0000FF',acc:'#FF0000',canvas:'#000000'}].map(c=>{const v=__v10.uiVars(c);return ['fg',C(v['--u-fg'],v['--u-panel']),'mute',C(v['--u-mute'],v['--u-panel']),'acc',C(v['--u-acc'],v['--u-panel']),'btn',C(v['--u-acc-fg'],v['--u-acc'])].join(' ')})})()"""))
        # interactive HTML export of the Uzbek deck, played
        async with g.expect_download(timeout=60000) as d: await E("__ufq.runExport('html',[...Array(11).keys()])")
        await (await d.value).save_as('/tmp/uz.html'); import os; print('html MB',os.path.getsize('/tmp/uz.html')/1e6)
        async with g.expect_download(timeout=90000) as d: await E("__ufq.runExport('pptx',[...Array(11).keys()])")
        await (await d.value).save_as('/tmp/uz.pptx'); print('pptx',os.path.getsize('/tmp/uz.pptx'))
        h=await c.new_page(); h.on('pageerror',lambda e: errs.append('OUT '+str(e))); await h.goto('file:///tmp/uz.html'); await h.wait_for_timeout(2500); await h.screenshot(path='qa/34_p1.png'); await h.keyboard.press('ArrowRight'); await h.wait_for_timeout(2500); await h.screenshot(path='qa/34_p2.png')
        for _ in range(5): await h.keyboard.press('ArrowRight'); await h.wait_for_timeout(900)
        await h.wait_for_timeout(2500); await h.screenshot(path='qa/34_p7.png'); print('fonts',await h.evaluate("[...document.fonts].filter(f=>f.status=='loaded').map(f=>f.family+f.weight)"))
        await g.click('#ltabs button[data-t=images]'); await W(300); print('mk_ in library',await E("document.querySelectorAll('#p-images [data-l^=mk_]').length"))
        print(errs); await b.close()
asyncio.run(main())
