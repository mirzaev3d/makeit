import os; ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
"""Nuxt style templates (text fits in both languages, exports), interface colours and the command palette."""
import asyncio, zipfile
from playwright.async_api import async_playwright
APP = 'file://' + ROOT + '/dist/MakeIt.html'
async def tab(b, lang):
    c = await b.new_context(viewport={'width': 1440, 'height': 810}, accept_downloads=True); await c.add_init_script(f"localStorage.setItem('maket-ui-lang','{lang}')")
    g = await c.new_page(); g.errs = []; g.on('pageerror', lambda e: g.errs.append(str(e))); g.on('console', lambda m: g.errs.append(m.text) if 'pptx element' in m.text else None); await g.goto(APP); await g.wait_for_function('window.__v13'); await g.wait_for_timeout(500); return g
FIT = """async i => { const d = __mk.DOC_TEMPLATES[i].make(), bad = [], W = document.createElement('div'); W.style.cssText = 'position:fixed;left:0;top:0;width:1920px;height:1080px;z-index:99999'; document.body.appendChild(W);
  for (const [n, p] of d.pages.entries()){ const s = document.createElement('div'); s.className = 'mk-stage'; W.replaceChildren(s); MK.applyTheme(W, d, !!d.dark); MK.renderPage(p, d, s, {mode: 'thumb', pageNo: n + 1, pages: d.pages.length}); await document.fonts.ready; await new Promise(r => setTimeout(r, 60));
    for (const e of p.elements){ if (!['text', 'counter', 'button', 'table'].includes(e.type)) continue; const n1 = W.querySelector(`[data-id="${e.id}"]`), r = (n1.querySelector('.tx,table,span') || n1).getBoundingClientRect(); if (r.height > e.h + 3 || r.width > e.w + 3 || r.right > 1921 || r.bottom > 1081) bad.push([d.title, n + 1, String(e.html || e.value || e.type).slice(0, 40), Math.round(r.width) + '>' + e.w, Math.round(r.height) + '>' + e.h]); }
    for (const e of p.elements) if (e.link && e.link.type === 'page' && !(e.link.value >= 1 && e.link.value <= d.pages.length)) bad.push([d.title, n + 1, 'link']); }
  W.remove(); return bad; }"""
async def fit(b, lang):
    g = await tab(b, lang); bad = []; n = await g.evaluate("__mk.DOC_TEMPLATES.filter(x => x.nx).length")
    for i in range(n): bad += await g.evaluate(FIT, i)
    print('fit', lang, n, bad, g.errs); assert n == 7 and not bad and not g.errs
async def export(b):
    g = await tab(b, 'en')
    for i in (0, 1, 2):
        await g.evaluate("i => { __mk.loadDoc(__mk.DOC_TEMPLATES[i].make()); __mk.closeStart(); }", i); await g.click('#bExport'); await g.click('#dlg [data-f=pptx]')
        async with g.expect_download() as d: await g.click('#dlg .btn.pri')
        await (await d.value).save_as(f'qa/42_{i}.pptx'); n = sum(x.startswith('ppt/slides/slide') for x in zipfile.ZipFile(f'qa/42_{i}.pptx').namelist()); assert n == await g.evaluate('__mk.doc.pages.length')
        await g.wait_for_timeout(400)
    await g.click('#bExport'); await g.click('#dlg [data-f=html]')
    async with g.expect_download() as d: await g.click('#dlg .btn.pri')
    await (await d.value).save_as('qa/42.html'); h = await g.context.new_page(); h.on('pageerror', lambda e: g.errs.append(str(e))); await h.goto('file://' + ROOT + '/tests/qa/42.html'); await h.wait_for_timeout(1500); await h.screenshot(path='qa/42_player.png')
    print('export', g.errs); assert not g.errs
async def ui(b):
    g = await tab(b, 'en'); E = g.evaluate; await g.click('[data-cat=nuxt]'); assert await g.locator('.tc').count() == 7; await g.click('.tc >> nth=1'); await g.wait_for_timeout(400)
    acc = "getComputedStyle(document.documentElement).getPropertyValue('--u-acc').trim()"; assert await E(acc) == '#007F45'
    bad = await E("""(() => { const L = h => { const v = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(x => x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; }, C = (a, b) => { const x = L(a), y = L(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); }, out = [], o = Object.assign({}, __v13.NUI);
      for (const p in __v13.NPRI) for (const n in __v13.NGR) for (const m of ['light', 'dark']){ __v13.NUI.pri = p; __v13.NUI.neu = n; const v = __v13.nuiVars(m); [['--u-fg', '--u-panel', 7], ['--u-mute', '--u-panel', 4.5], ['--u-mute', '--u-hover', 4.5], ['--u-acc-fg', '--u-acc', 4.5], ['--u-acc', '--u-panel', 4.5]].forEach(([a, b, k]) => { if (C(v[a], v[b]) < k) out.push([p, n, m, a, b, C(v[a], v[b]).toFixed(2)]); }); } Object.assign(__v13.NUI, o); return out; })()"""); print('contrast', bad); assert not bad
    await g.click('#bUI'); await g.click('[data-nu=pri][data-nv=violet]'); await g.click('[data-nu=rad][data-nv="8"]'); assert await E(acc) == '#6D28D9'; await g.reload(); await g.wait_for_function('window.__v13'); await g.wait_for_timeout(300); assert await E(acc) == '#6D28D9', await E("localStorage.getItem('makeit-nui')")
    await g.click('.tc >> nth=1'); await g.wait_for_timeout(300); await g.click('#bUI'); await g.click('[data-ux=nreset]'); assert await E(acc) == '#007F45'; await g.keyboard.press('Escape'); await g.mouse.click(350, 640)
    n = await E('__mk.doc.pages.length'); await g.keyboard.press('Control+k'); await g.keyboard.type('questions and'); await g.screenshot(path='qa/42_cmd.png'); await g.keyboard.press('Enter'); await g.wait_for_timeout(300); assert await E('__mk.doc.pages.length') == n + 1
    await g.keyboard.press('Control+k'); await g.keyboard.type('zzz'); assert 'zzz' in await g.inner_text('.cke'); await g.keyboard.press('Escape'); assert not await g.locator('#cmdk').count()
    print('ui', g.errs); assert not g.errs
async def main():
    os.makedirs('qa', exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome'); await asyncio.gather(fit(b, 'en'), fit(b, 'ru'), export(b), ui(b)); await b.close()
asyncio.run(main())
