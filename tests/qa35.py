import os; ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        for md in ['fetch','script','offline']:
            c=await b.new_context(viewport={'width':1440,'height':860}); g=await c.new_page(); errs=[]; g.on('pageerror',lambda e: errs.append(str(e)[:300])); E=g.evaluate; W=g.wait_for_timeout
            async def r(rt):
                u=rt.request.url
                if md=='offline' or (md=='script' and rt.request.resource_type!='script') : return await rt.abort()
                await rt.fulfill(path=ROOT+'/node_modules/react-icons/'+u.split('react-icons@5/')[1],headers={'access-control-allow-origin':'*','content-type':'application/javascript'})
            await c.route('**/react-icons@5/**',r)
            await g.goto('file://'+ROOT+'/dist/MakeIt.html'); await W(1000); await g.click('.tc >> nth=12'); await W(400)
            await E("__mk.setSel([__mk.doc.pages[0].elements.find(e=>e.type=='image').id])"); await g.click('[data-q=repl]'); await g.click('[data-tb=icon]'); await W(200)
            N=lambda: E("document.querySelectorAll('.rpi button').length")
            n0=await N(); await E("document.querySelector('#rpG').scrollTop=1e5"); await W(150); print(md,'all',n0,'after scroll',await N())
            for s in (['fa6','md','si','tb'] if md!='offline' else ['fa6']):
                await g.select_option('#rpSet',s); await W(1500); print(s,await N(),await E("(document.querySelector('.rpi .hint')||{}).textContent"))
            if md=='offline': await g.select_option('#rpSet','lu')
            else: await g.select_option('#rpSet','fa6')
            await g.fill('#rpQ','house' ); await W(300); print('house',await N()); await g.screenshot(path=f'qa/35_{md}.png')
            await g.click('[data-ri] >> nth=0');
            await W(200); await g.click('.icp button >> nth=10'); await W(200); print('panel icon',await E("(()=>{const e=__mk.doc.pages[0].elements.find(e=>e.type=='icon');return [e.icon,!!e.svg]})()")); await E("__mk.undo()")
            await E("__mk.setSel([__mk.doc.pages[0].elements.find(e=>e.type=='button').id])"); await g.keyboard.press('Shift+R'); await W(500); await g.click('[data-ri] >> nth=1'); await W(200); print('btn',await E("(()=>{const e=__mk.doc.pages[0].elements.find(e=>e.type=='button');return [e.icon,!!e.iconSvg]})()")); await W(300); print(await E("(()=>{const e=__mk.doc.pages[0].elements.find(e=>e.svg);return [e.type,e.name,e.w,e.h]})()"), await E("[typeof module, typeof require]"),errs); await g.screenshot(path=f'qa/35_{md}_a.png')
        await b.close()
asyncio.run(main())
