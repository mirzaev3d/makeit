import os; ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio, re, zipfile
from playwright.async_api import async_playwright
APP = 'file://' + ROOT + '/dist/MakeIt.html'
CONT = "(document.querySelector('.cont')||{}).innerText||''"
async def draft(b):
    """The draft of an edited document survives reopening MakeIt, templates and project files."""
    c = await b.new_context(); errs = []
    async def tab():
        g = await c.new_page(); g.on('pageerror', lambda e: errs.append(str(e))); await g.goto(APP); await g.wait_for_timeout(1000); return g
    g = await tab(); await g.click('.tc >> nth=12'); await g.wait_for_timeout(400); await g.evaluate("__mk.insertKind('heading')"); await g.wait_for_timeout(1300)
    n = await g.evaluate('__mk.doc.pages[0].elements.length')
    for _ in range(3): g = await tab(); await g.wait_for_timeout(1000); assert 'Business deck' in await g.evaluate(CONT)
    await g.click('.tc >> nth=15'); await g.wait_for_timeout(1300)                       # an untouched template
    g = await tab(); assert 'Business deck' in await g.evaluate(CONT)
    await g.set_input_files('#fOpen', {'name': 'x.json', 'mimeType': 'application/json', 'buffer': (await g.evaluate("JSON.stringify(Object.assign({}, __mk.DOC_TEMPLATES[4].make(), {title: 'Opened'}))")).encode()}); await g.wait_for_timeout(1300)
    assert await g.evaluate('__mk.doc.title') == 'Opened'
    g = await tab(); assert 'Business deck' in await g.evaluate(CONT)
    await g.click('.cont'); await g.wait_for_timeout(400); assert await g.evaluate('__mk.doc.pages[0].elements.length') == n
    g = await tab(); await g.click('.tc >> nth=15'); await g.wait_for_timeout(300); await g.evaluate("__mk.insertKind('heading')"); await g.wait_for_timeout(1300); name = await g.evaluate('__mk.doc.title')
    g = await tab(); assert name in await g.evaluate(CONT), 'an edit must replace the draft'
    print('draft ok', errs); assert not errs
async def charts(b):
    """Each chart kind becomes the same kind in PowerPoint."""
    c = await b.new_context(accept_downloads=True); g = await c.new_page(); errs = []; g.on('pageerror', lambda e: errs.append(str(e))); g.on('console', lambda m: errs.append(m.text) if 'pptx element' in m.text else None)
    await g.goto(APP); await g.wait_for_timeout(1000); await g.click('.tc >> nth=12'); await g.wait_for_timeout(400)
    await g.evaluate("""() => { const P = __mk.doc.pages; P.splice(1); P[0].elements = []; P[0].bg2 = null;
      [['chart',{}],['hchart',{}],['chart',{kind:'line'}],['chart',{kind:'area'}],['chart',{kind:'pie',colors:'multi',pct:true}],['chart',{kind:'donut',colors:'single',center:'74%'}]].forEach(([k, o], i) => { __mk.insertKind(k); Object.assign(P[0].elements.at(-1), o, {x: 40 + (i % 3) * 630, y: 40 + (i / 3 | 0) * 520, w: 580, h: 460, size: 20}); }); __mk.goPage(0); }""")
    await g.wait_for_timeout(500); await g.screenshot(path='qa/41_app.png')
    await g.click('#bExport'); await g.click('#dlg [data-f=pptx]')
    async with g.expect_download() as d: await g.click('#dlg .btn.pri')
    await (await d.value).save_as('qa/41.pptx'); z = zipfile.ZipFile('qa/41.pptx')
    k = sorted(re.findall(r'<c:(\w+Chart)>', z.read(n).decode())[0] for n in z.namelist() if re.search(r'charts/chart\d+\.xml$', n))
    for n in z.namelist():                                                          # PowerPoint repairs files with repeated series numbers
        if re.search(r'charts/chart\d+\.xml$', n): i = re.findall(r'<c:order val="(\d+)"/>', z.read(n).decode()); assert len(i) == len(set(i)), (n, i)
    print('charts', k, errs); assert k == ['areaChart', 'barChart', 'barChart', 'doughnutChart', 'lineChart', 'pieChart'] and not errs
async def main():
    os.makedirs('qa', exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome'); await asyncio.gather(draft(b), charts(b)); await b.close()
asyncio.run(main())
