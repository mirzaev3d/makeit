import os; ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,os,re,zipfile
from playwright.async_api import async_playwright
F=ROOT+'/node_modules/@fontsource-variable/onest/files/onest-%s-wght-normal.woff2'
R={'cyrillic-ext':'U+0460-052F','cyrillic':'U+0301,U+0400-045F','latin-ext':'U+0100-02BA','latin':'U+0000-00FF'}
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        for md in ['ok','nofetch']:
            c=await b.new_context(viewport={'width':1440,'height':860},accept_downloads=True); g=await c.new_page(); errs=[]; g.on('pageerror',lambda e: errs.append((e.stack or str(e))[:300])); E=g.evaluate; W=g.wait_for_timeout
            async def r(rt):
                u=rt.request.url
                if md=='nofetch' and rt.request.resource_type=='fetch': return await rt.abort()
                if 'googleapis' in u:
                    if 'Onest' not in u: return await rt.abort()
                    css=''.join(f"/* {s} */\n@font-face {{\n  font-family: 'Onest';\n  font-style: normal;\n  font-weight: {w};\n  src: url(https://fonts.gstatic.com/s/onest/{s}.woff2) format('woff2');\n  unicode-range: {R[s]};\n}}\n" for w in (300,400,700,900) for s in R)
                    return await rt.fulfill(body=css,headers={'content-type':'text/css','access-control-allow-origin':'*'})
                await rt.fulfill(path=F%u.split('/')[-1][:-6],headers={'access-control-allow-origin':'*','content-type':'font/woff2'})
            await c.route('**/fonts.g*/**',r)
            await g.goto('file://'+ROOT+'/dist/MakeIt.html'); await W(1200); await g.click('.tc >> nth=12'); await W(500)
            await E("__mk.setSel([__mk.doc.pages[0].elements[1].id])"); await W(200); await g.click('#toolbar select[data-qk=font]'); await W(200); await g.click('[data-fc="0"]'); await g.select_option('#fpA','2'); await g.fill('#fpQ','ones'); await W(400); await g.screenshot(path=f'qa/37_{md}_pick.png'); await g.keyboard.press('Enter'); await W(900)
            print(md,await E("[__mk.doc.pages[0].elements[1].font,document.querySelector('#toolbar select[data-qk=font]').value,document.fonts.check(\"700 20px 'Onest'\"),getComputedStyle(document.querySelector('#stage .t-text .tx, #stage .el .tx')).fontFamily]")); await g.screenshot(path=f'qa/37_{md}.png')
            async with g.expect_download(timeout=90000) as d: await E("__ufq.runExport('html',[0,1])")
            await (await d.value).save_as(f'/tmp/f_{md}.html'); s=open(f'/tmp/f_{md}.html').read(); print('html',len(s),'embedded',len(re.findall(r"font-family:'Onest'",s)),'import',s.count("@import url('https://fonts"),re.findall(r"font-family:'Onest';font-style:\w+;font-weight:[\d ]+",s)[:2])
            if md=='ok':
                async with g.expect_download(timeout=90000) as d: await E("__ufq.runExport('pptx',[0])")
                await (await d.value).save_as('/tmp/f.pptx'); z=zipfile.ZipFile('/tmp/f.pptx'); x=z.read('ppt/slides/slide1.xml').decode(); print('pptx faces',set(re.findall(r'typeface="([^"]+)"',x)))
                async with g.expect_download(timeout=90000) as d: await E("__ufq.runExport('png',[0])")
                await (await d.value).save_as('/tmp/f.png')
                # offline export opens with the font
                c2=await b.new_context(offline=True); h=await c2.new_page(); await h.goto('file:///tmp/f_ok.html'); await h.wait_for_timeout(1500); print('offline font',await h.evaluate("[...document.fonts].filter(f=>f.family.includes('Onest')&&f.status=='loaded').length"))
                # replace with a sticker
                await E("__mk.setSel([__mk.doc.pages[0].elements.find(e=>e.type=='image').id])"); await g.click('[data-q=repl]'); await g.click('[data-tb=icon]'); await g.select_option('#rpSet','d2st'); await W(900); print(await E("[...document.querySelectorAll('#rpSet option')].map(o=>o.textContent).join(' | ')")); await g.screenshot(path='qa/37_rep.png'); await g.click('[data-ri] >> nth=8'); await W(300); await g.screenshot(path='qa/37_st.png')
                # drag from the Insert panel
                await g.click('#ltabs button[data-t=insert]'); await W(600); n=await E("__mk.doc.pages[0].elements.length"); await g.locator('.d2grid.st button').nth(5).drag_to(g.locator('#viewport')); await W(400); print('drag',await E("__mk.doc.pages[0].elements.length")-n)
                async with g.expect_download(timeout=90000) as d: await E("__ufq.runExport('project',[0])")
                await (await d.value).save_as('/tmp/proj.html'); h=await c.new_page(); h.on('pageerror',lambda e: errs.append('P '+str(e))); await h.goto('file:///tmp/proj.html'); await h.wait_for_timeout(2500); print('project',await h.evaluate("[__mk.doc.pages[0].elements.length,__mk.doc.pages[0].elements[1].font,document.fonts.check(\"700 20px 'Onest'\")]"),os.path.getsize('/tmp/proj.html')/1e6)
            print(errs)
        await b.close()
asyncio.run(main())
