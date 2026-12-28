import os; ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,base64,subprocess
from playwright.async_api import async_playwright
B=lambda p: base64.b64encode(open(p,'rb').read()).decode()
async def main():
    srv=subprocess.Popen(['python3','-m','http.server','8765','--bind','127.0.0.1'],cwd=ROOT+'/dist',stdout=-3,stderr=-3)
    async with async_playwright() as p:
      try:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome'); c=await b.new_context(viewport={'width':1440,'height':860}); g=await c.new_page(); errs=[]; g.on('pageerror',lambda e: errs.append((e.stack or str(e))[:300])); g.on('console',lambda m: errs.append(m.text[:200]) if m.type in('error','warning') else None); E=g.evaluate; W=g.wait_for_timeout
        await c.add_init_script("window.wr=async(b64,n='plan.pdf')=>{const r=await navigator.storage.getDirectory(),h=await r.getFileHandle(n,{create:true}),w=await h.createWritable();await w.write(Uint8Array.from(atob(b64),c=>c.charCodeAt(0)));await w.close();return h};window.showOpenFilePicker=async()=>[window.H]"); await g.goto('http://127.0.0.1:8765/MakeIt.html'); await W(1500); await g.click('.tc >> nth=12'); await W(600)
        await E("async b=>{window.H=await wr(b)}",B('/tmp/v1.pdf'))
        info="[...__mk.doc.pages[0].elements].filter(e=>e.pdf).map(e=>[e.type,e.x,e.w,e.h,e.fit,e.pdf.page+'/'+e.pdf.pages,__v12.lkState(e),e.asset])"
        # one image frame via file menu command
        id0=await E("__mk.doc.pages[0].elements.find(e=>e.type==='image').id"); await E(f"__mk.setSel(['{id0}'])"); await W(200)
        await g.keyboard.press('Control+Alt+i'); await W(1500); await g.screenshot(path='qa/38_dlg.png'); await g.click('.lkdlg .pp >> nth=1'); await g.select_option('#lkFit','contain'); await g.click('.lkdlg [data-x=ok]'); await W(1500); await g.screenshot(path='qa/38_placed.png'); print('placed',await E(info)); n0=await E("Object.keys(__mk.doc.assets).length")
        # external change -> automatic
        await W(1100); await E("b=>wr(b)",B('/tmp/v2.pdf')); await W(5000); await g.screenshot(path='qa/38_auto.png'); print('auto',await E(info),'assets',n0,await E("Object.keys(__mk.doc.assets).length"))
        # undo keeps the old picture and is not redone
        await E("__mk.undo()"); await W(4000); print('undo',await E(info), await E("[...document.querySelectorAll('#stage img')].every(i=>i.naturalWidth>0)"),'bar',await E("document.querySelector('#lkbar')?.innerText")); await g.screenshot(path='qa/38_undo.png'); await g.click('#lkbar .pri'); await W(1200); print('bar update',await E(info))
        # three shapes, consecutive pages
        ids=await E("""(()=>{const r=[];__mk.setSel([]);for(let i=0;i<3;i++){__mk.insertKind('rect');const e=__mk.doc.pages[0].elements.at(-1);Object.assign(e,{x:100+i*560,y:620,w:500,h:350,radius:24});r.push(e.id)}__mk.setSel(r.reverse());return r})()"""); await W(300)
        await g.keyboard.press('Control+Alt+i'); await W(1200); await g.screenshot(path='qa/38_dlg3.png'); await g.keyboard.press('Enter'); await W(1800); print('three',await E(info)); await E("document.querySelector('[data-menu=window]').click()"); await W(200); await g.screenshot(path='qa/38_menu.png'); await g.keyboard.press('Escape'); await g.mouse.click(700,840); 
        await g.evaluate("()=>{const b=document.querySelector('#rtabs [data-t=links]');b.click()}"); await W(700); await g.screenshot(path='qa/38_panel.png')
        # fewer pages: frame for page 3 keeps its picture
        await E("b=>wr(b)",B('/tmp/v3.pdf')); await W(4500); print('fewer',await E(info)); await g.screenshot(path='qa/38_fewer.png')
        # reload: handle and copy come back from storage
        await W(1200); d0=await E('JSON.stringify(__mk.doc)'); await g.reload(); await W(1500); print('start btns',await E("[...document.querySelectorAll('#start button')].map(b=>b.innerText).slice(0,14)"))
        d=d0
        await E("d=>{__mk.loadDoc(JSON.parse(d));document.querySelector('#start').classList.remove('on')}",d); await W(1500); print('reload',await E(info))
        # file deleted
        await E("navigator.storage.getDirectory().then(r=>r.removeEntry('plan.pdf'))"); await W(3600); print('gone',await E(info)); await g.evaluate("()=>document.querySelector('#rtabs [data-t=links]').click()"); await W(500); await g.screenshot(path='qa/38_gone.png')
        await E("async b=>{window.H=await wr(b,'other.pdf')}",B('/tmp/v1.pdf')); await g.click('#p-links [data-a=rel]'); await W(1800); print('relink',await E(info)); await g.screenshot(path='qa/38_relink.png')
        print('ERR',errs[:6])
        # file:// without the picker API: a saved copy
        c=await b.new_context(viewport={'width':1440,'height':860}); g=await c.new_page(); e2=[]; g.on('pageerror',lambda e: e2.append((e.stack or str(e))[:300])); E=g.evaluate; W=g.wait_for_timeout
        await c.add_init_script("delete window.showOpenFilePicker; delete Window.prototype.showOpenFilePicker"); await g.goto('file://'+ROOT+'/dist/MakeIt.html'); await W(1500); await g.click('.tc >> nth=12'); await W(600)
        id0=await E("__mk.doc.pages[0].elements.find(e=>e.type==='image').id"); await E(f"__mk.setSel(['{id0}'])"); await W(200)
        # drop on the frame
        dt=await E("""async b=>{const d=new DataTransfer();d.items.add(new File([Uint8Array.from(atob(b),c=>c.charCodeAt(0))],'one.pdf',{type:'application/pdf',lastModified:5}));const n=document.querySelector('#stage .el[data-id="'+__mk.sel[0]+'"]'),r=n.getBoundingClientRect(),o={bubbles:true,cancelable:true,dataTransfer:d,clientX:r.x+r.width/2,clientY:r.y+r.height/2};n.dispatchEvent(new DragEvent('dragover',o));n.dispatchEvent(new DragEvent('drop',o))}""",B('/tmp/one.pdf')); await W(1500); print('drop',await E(info)); await g.screenshot(path='qa/38_drop.png')
        # import as pages + page step
        await E("__mk.setSel([])");
        async with g.expect_file_chooser() as f: await g.keyboard.press('Control+Alt+i')
        await (await f.value).set_files('/tmp/v1.pdf'); await W(1200); await g.click('#dlg [data-x=ok]'); await W(2500); print('pages',await E("__mk.doc.pages.map(p=>p.elements.filter(e=>e.pdf).map(e=>e.pdf.page+' '+__v12.lkState(e)).join())"))
        await E("__v12.forget()"); await W(300); await E("__v12.setPdfPage(__mk.doc.pages[1].elements[0],1)"); await W(900); await E("(async()=>{const e=__v12.lkEls().find(e=>e.pdf.pages===4);await __v12.setPdfPage(e,3)})()"); await W(1200); print('step after restart',await E("__v12.lkEls().map(e=>e.pdf.page+' '+__v12.lkState(e))"))
        async with g.expect_download(timeout=90000) as d: await E("__ufq.runExport('html',[0,1])")
        await (await d.value).save_as('/tmp/l.html'); print('ERR2',e2[:5]); await b.close()
      finally: srv.kill()
asyncio.run(main())
