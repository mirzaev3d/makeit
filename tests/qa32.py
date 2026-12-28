import os; ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome'); c=await b.new_context(viewport={'width':1440,'height':860}); g=await c.new_page(); errs=[]; g.on('pageerror',lambda e: errs.append((e.stack or str(e))[:300]))
        await g.goto('file://'+ROOT+'/dist/MakeIt.html'); await g.wait_for_timeout(1500); await g.screenshot(path='qa/32_start.png'); print('templates',await g.evaluate('__mk.DOC_TEMPLATES.length'))
        await g.click('.tc >> nth=9'); await g.wait_for_timeout(700); await g.screenshot(path='qa/32_ed.png')
        for l,i in [('en',0),('ru',1),('uz',2)]:
            await g.evaluate(f"__mk.loadDoc(__mk.DOC_TEMPLATES[{i+7}].make())")
            for k in range(11):
                await g.evaluate(f"__mk.goPage({k})"); await g.wait_for_timeout(60)
                # text overflow check
                o=await g.evaluate("""[...document.querySelectorAll('#stage .t-text')].map(n=>{const t=n.querySelector('.tx');return [t.textContent.slice(0,30),t.scrollHeight-n.offsetHeight,t.scrollWidth-n.offsetWidth]}).filter(x=>x[1]>14||x[2]>2)""")
                if o: print(l,k+1,o)
                await (await g.query_selector('#canvas')).screenshot(path=f'qa/32_{l}_{k+1}.png')
        print(errs[:3]); await b.close()
asyncio.run(main())
