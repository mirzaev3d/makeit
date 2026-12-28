import os; ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,base64,subprocess
from playwright.async_api import async_playwright
B=lambda p: base64.b64encode(open(p,'rb').read()).decode()
async def main():
    srv=subprocess.Popen(['python3','-m','http.server','8766','--bind','127.0.0.1'],cwd=ROOT+'/dist',stdout=-3,stderr=-3)
    async with async_playwright() as p:
      try:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome'); c=await b.new_context(viewport={'width':1440,'height':860}); g=await c.new_page(); g.on('pageerror',lambda e: print('E',(e.stack or str(e))[:300])); E=g.evaluate; W=g.wait_for_timeout
        await c.add_init_script("localStorage.setItem('maket-ui-lang','ru');localStorage.setItem('makeit-ui','dark');window.PERM='granted';window.wr=async(b64,n='plan.pdf')=>{const r=await navigator.storage.getDirectory(),h=await r.getFileHandle(n,{create:true}),w=await h.createWritable();await w.write(Uint8Array.from(atob(b64),c=>c.charCodeAt(0)));await w.close();return h};window.showOpenFilePicker=async()=>[window.H];FileSystemFileHandle.prototype.queryPermission=async()=>PERM;FileSystemFileHandle.prototype.requestPermission=async()=>PERM='granted'")
        await g.goto('http://127.0.0.1:8766/MakeIt.html'); await W(1500); await g.click('.tc >> nth=12'); await W(600); await E("async b=>{window.H=await wr(b)}",B('/tmp/v1.pdf'))
        await E("__mk.setSel([__mk.doc.pages[0].elements.find(e=>e.type==='image').id])"); await g.keyboard.press('Control+Alt+i'); await W(1000); await g.keyboard.press('Enter'); await W(1500)
        await E("PERM='prompt'"); await E("b=>wr(b)",B('/tmp/v2.pdf')); await W(3600); await E("()=>{const b=document.querySelector('#rtabs .tbm');b.click()}"); await W(200); await g.keyboard.press('Escape'); await E("()=>document.querySelector('#rtabs [data-t=links]').click()"); await W(400); await g.screenshot(path='qa/40_ask.png'); await g.click('#lkbar .pri'); await W(3800); await g.click('#p-links [data-e]'); await W(300); await g.click('.lkc'); await W(200); await g.screenshot(path='qa/40_ok.png'); print(await E("__v12.lkEls().map(e=>__v12.lkState(e))"))
        # replace window accepts a PDF
        await g.keyboard.press('Escape'); await E("async b=>{window.H=await wr(b,'one.pdf')}",B('/tmp/one.pdf')); await g.click('#p-links [data-e]'); await W(300); await g.click('#ctxbar [data-ca=relink]'); await W(300); await g.click('.rpbox [data-r=file]'); await W(1500); print(await E("__v12.lkEls().map(e=>[e.pdf.name,__v12.lkState(e)])"))
        # auto off -> only a notice
        await g.click('.lkauto input'); await W(1100); await E("b=>wr(b,'one.pdf')",B('/tmp/v3.pdf')); await W(4000); print('auto off',await E("[__v12.lkEls().map(e=>__v12.lkState(e)),document.querySelector('#lkbar').innerText]")); await b.close()
      finally: srv.kill()
asyncio.run(main())
