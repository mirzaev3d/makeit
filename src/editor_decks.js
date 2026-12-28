/* ======================= the MakeIt presentation, as an editable template in three languages ======================= */
function mkDeck(L){
  const T = MKDECK[L], im = n => `mk_${L === 'ru' ? 'ru' : 'en'}_${n}`, d = newDoc(1920, 1080, 'alabaster', T.title); d.transition = 'fade'; d.lang = L;
  return inDoc(d, () => {
    const P_ = []; let b;
    const start = bg => { b = B(); b.bg = bg; b.dk = bg === 'inv'; }, end = () => P_.push({id: uid('p'), bg: b.bg, elements: b.L});
    const tx = (x, y, w, h, s, size, o) => b.T(x, y, w, h, esc(s), 'body', Object.assign({styleId: null, size, weight: 400, lh: 1.42, ls: 0, font: 'body', color: b.dk ? 'onInv2' : 'text2'}, o || {}));
    const H = {font: 'head', weight: 500, lh: 1.12, ls: -0.025}, col = () => b.dk ? 'onInv' : 'text', acc = () => b.dk ? 'invAccent' : 'accent';
    const lines = (s, w, size) => Math.ceil(String(s).length * size * .5 / w);
    const head = (s, w = 1664) => { const n = Math.max(1, Math.ceil(s.length * 34 / w)); b.anim(tx(128, 118, w, 78 * n + 6, s, 68, Object.assign({}, H, {color: col()})), 'fade', 0); return 118 + 78 * n; };
    const rule = (x, y, w, c, t_ = 3) => b.R(x, y, w, t_, c || acc(), {radius: 0});
    const pic = (n, x, y, w, h, alt, o) => b.anim(b.I(x, y, w, h, im(n), Object.assign({radius: 0, fit: 'cover', px: 0, py: 0, caption: '', name: alt, stroke: 'line', strokeW: b.dk ? 0 : 1, shadow: b.dk ? null : {on: true, x: 0, y: 24, b: 60, c: 'rgba(20,21,26,0.16)'}}, o || {})), 'fade', .15);
    const items = (A, y, w, gap) => A.forEach(([a, c], i) => { const n = lines(c, w, 28); b.g(); b.anim(tx(128, y, w, 44, a, 32, {weight: 700, color: col(), lh: 1.3}), 'up', .1 + i * .1); tx(128, y + 48, w, n * 40 + 4, c, 28); b.end(); y += 48 + n * 40 + gap; });
    let c, y;
    // 1 cover
    c = T.cover; start('inv'); b.anim(tx(128, 116, 640, 170, 'MakeIt', 148, Object.assign({}, H, {color: 'onInv', lh: 1, ls: -0.02})), 'up'); b.anim(tx(128, 306, 640, 240, c[0], 32, {color: 'onInv'}), 'up', .15); tx(128, 906, 600, 44, c[1], 28, {weight: 600, color: 'invAccent'}); pic('editor', 840, 128, 1080, 824, c[2]); end();
    // 2 one file
    c = T.one; start('surface2'); y = head(c[0]); tx(128, y + 26, 1240, 96, c[1], 32); c[2].forEach(([a, s], i) => { const x = 128 + i * 574; b.g(); b.anim(rule(x, 666, 516), 'up', .1 + i * .1); tx(x, 684, 570, 170, a.replace(' ', '\u00a0'), 140, Object.assign({}, H, {color: 'text', lh: 1.05, ls: -0.04})); tx(x, 866, 500, 90, s, 28); b.end(); }); end();
    // 3 editor, 4 formats
    c = T.ed; start('bg'); y = head(c[0]); items(c[1], y + 60, 504, 46); pic('editor', 704, y + 60, 1088, 612, c[2]); end();
    c = T.fm; start('surface2'); y = head(c[0]); items(c[1], y + 60, 690, 46); pic('start', 892, y + 60, 900, 581, c[2]); end();
    // 5 AI
    c = T.ai; start('bg'); y = head(c[0], 1220); tx(128, y + 26, 1220, 96, c[1], 32); { const rows = c[3].map(([a, s]) => [a, s, Math.max(lines(a, 330, 28), lines(s, 850, 28))]), tot = rows.reduce((q, r) => q + r[2] * 40 + 30, 0); let yy = 952 - tot; tx(128, yy - 52, 340, 36, c[2][0], 24, {weight: 600}); tx(488, yy - 52, 860, 36, c[2][1], 24, {weight: 600}); rule(128, yy - 4, 1220, 'text', 2);
      rows.forEach(([a, s, n]) => { b.g(); tx(128, yy + 14, 340, n * 40, a, 28, {weight: 700, color: 'text'}); tx(488, yy + 14, 860, n * 40, s, 28); yy += n * 40 + 30; rule(128, yy - 1, 1220, 'line', 1); b.end(); }); } pic('aipanel', 1475, 128, 317, 824, c[4]); end();
    // 6 elements
    c = T.kit; start('surface2'); head(c[0]); c[1].forEach(([a, s], i) => { const x = 128 + (i % 4) * 426, yy = 440 + Math.floor(i / 4) * 172; b.g(); b.anim(rule(x, yy, 386, 'text3', 1), 'up', Math.floor(i / 4) * .1); tx(x, yy + 20, 386, 44, a, 32, {weight: 700, color: 'text', lh: 1.3}); tx(x, yy + 68, 386, 72, s, 24, {lh: 1.4}); b.end(); }); end();
    // 7 motion, with live counters
    c = T.mo; start('inv'); head(c[0], 1160); c[1].forEach(([a, s], i) => { const x = 128 + (i % 2) * 638, yy = 306 + Math.floor(i / 2) * 278; b.g(); rule(x, yy, 582); b.anim(b.counter(x, yy + 20, 582, 160, +a, '', {size: 148, weight: 500, color: 'onInv', lh: 1.05, ls: -0.04}), 'up', i * .08); tx(x, yy + 184, 560, 44, s, 28); b.end(); }); tx(128, 906, 1200, 44, c[2], 28); pic('motion', 1440, 128, 352, 824, c[3]); end();
    // 8 architects
    c = T.ar; start('bg'); head(c[0]); { const rows = c[1].map(([a, s]) => [a, s, lines(s, 1220, 28)]), tot = rows.reduce((q, r) => q + r[2] * 40 + 42, 0); let yy = 952 - tot; rows.forEach(([a, s, n], i) => { b.g(); b.anim(tx(128, yy + 20, 420, 40, a, 28, {weight: 700, color: 'text'}), 'up', i * .06); tx(568, yy + 20, 1224, n * 40, s, 28); yy += n * 40 + 42; rule(128, yy - 1, 1664, 'line', 1); b.end(); }); } end();
    // 9 export
    c = T.ex; start('surface2'); y = head(c[0]) + 48; c[1].forEach(([a, s], i) => { const yy = y + i * 114; b.g(); b.anim(tx(128, yy + 8, 742, 42, a, 28, {weight: 700, color: 'text'}), 'up', i * .06); tx(128, yy + 49, 742, 42, s, 28); rule(128, yy + 107, 742, 'line', 1); b.end(); }); pic('export', 942, y + 10, 850, L === 'ru' ? 706 : 683, c[2]); end();
    // 10 offline / online
    c = T.li; start('bg'); y = head(c[0]) + 64; [[c[1], c[2]], [c[3], c[4]]].forEach(([h, l], k) => { const x = 128 + k * 868; b.g(); b.anim(rule(x, y, 796, 'text'), 'up', k * .1); tx(x, y + 30, 796, 46, h, 32, {weight: 700, color: 'text', lh: 1.3}); l.forEach((s, i) => { b.R(x, y + 124 + i * 68, 12, 12, 'accent', {shape: 'rect'}); tx(x + 34, y + 108 + i * 68, 762, 44, s, 28); }); b.end(); }); tx(128, 906, 1500, 44, c[5], 28); end();
    // 11 start
    c = T.st; start('inv'); head(c[0]); c[1].forEach(([a, s], i) => { const x = 128 + i * 574; b.g(); b.anim(rule(x, 420, 516), 'up', i * .12); tx(x, 440, 516, 80, String(i + 1), 68, Object.assign({}, H, {color: 'invAccent'})); tx(x, 536, 516, 44, a, 32, {weight: 700, color: 'onInv', lh: 1.3}); tx(x, 590, 506, 130, s, 28); b.end(); }); tx(128, 906, 1500, 44, c[2], 28); end();
    d.pages = P_; });
}
DOC_TEMPLATES.splice(0, 0, ...['en', 'ru', 'uz'].map(l => ({k: 'tpl_mk_' + l, preset: 'alabaster', cat: 'pres', make: () => mkDeck(l)})));
