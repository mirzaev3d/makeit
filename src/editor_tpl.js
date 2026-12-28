/* ============ more layouts ============ */
const sub = (s, c = 'text2') => `<span style="font-size:20px;font-weight:400;color:var(--t-${c})">${s}</span>`;
LAYOUTS.splice(LAYOUTS.length - 1, 0,
  ['timeline', () => { const b = B(); b.T(104, 88, 800, 30, t('phKicker'), 'kicker'); b.anim(b.T(104, 130, 1500, 110, t('timelineTitle'), 'h2'), 'up');
    b.R(104, 598, 1712, 4, 'line', {radius: 2}); ['2022', '2023', '2024', '2025', '2026'].forEach((y, i) => { const x = 104 + i * 410; b.g(); const dot = b.R(x, 580, 40, 40, i === 4 ? 'accent' : 'inv', {shape: 'ellipse'}); b.T(x, 460, 360, 80, y, 'h2', {color: i === 4 ? 'accent' : 'text'}); b.T(x, 660, 330, 160, t('phFacts') + '. ' + t('tlStep'), 'body', {size: 22}); b.end(); b.anim(dot, 'zoom', 0.2 + i * 0.15); b.anim(b.L[b.L.length - 2], 'up', 0.25 + i * 0.15); b.anim(b.L[b.L.length - 1], 'fade', 0.3 + i * 0.15); }); return {bg: 'bg', L: b.L}; }],
  ['process', () => { const b = B(); b.T(104, 88, 800, 30, t('phKicker'), 'kicker'); b.anim(b.T(104, 130, 1500, 110, t('processTitle'), 'h2'), 'up');
    [0, 1, 2, 3].forEach(i => { const x = 104 + i * 434; b.g(); const c = b.R(x, 320, 400, 600, i === 0 ? 'inv' : 'surface', {radius: 28}); b.T(x + 40, 360, 320, 140, '0' + (i + 1), 'h1', {size: 120, color: i === 0 ? 'invAccent' : 'accent'}); b.T(x + 40, 620, 320, 60, t('step') + ' ' + (i + 1), 'h3', {color: i === 0 ? 'onInv' : 'text'}); b.T(x + 40, 690, 320, 180, t('phFacts') + '. ' + t('tlStep'), 'body', {size: 22, color: i === 0 ? 'onInv2' : 'text2'}); b.end(); b.anim(c, 'up', i * 0.12);
      if (i < 3) b.anim(b.icon(x + 392, 600, 48, 'arrowRight', {color: 'accent', pad: 6}), 'fade', 0.5 + i * 0.12); }); return {bg: 'bg', L: b.L}; }],
  ['pricing', () => { const b = B(); b.T(104, 88, 1712, 30, t('phKicker'), 'kicker', {align: 'center'}); b.anim(b.T(104, 130, 1712, 110, t('pricingTitle'), 'h2', {align: 'center'}), 'up');
    [['Start', '$19'], ['Pro', '$49'], ['Team', '$99']].forEach(([n, p], i) => { const x = 184 + i * 530, hl = i === 1; b.g(); const c = b.R(x, hl ? 290 : 320, 500, hl ? 700 : 640, hl ? 'inv' : 'surface', {radius: 32, shadow: hl ? {on: true, x: 0, y: 30, b: 60, c: 'rgba(0,0,0,0.25)'} : null});
      if (hl) b.pill(x + 40, 320, t('popular'), 220); b.T(x + 40, hl ? 400 : 360, 420, 50, n, 'h3', {color: hl ? 'onInv' : 'text'}); b.T(x + 40, hl ? 460 : 420, 420, 130, p + `<span style="font-size:28px;font-weight:500"> /${t('month')}</span>`, 'h1', {size: 96, color: hl ? 'invAccent' : 'text'});
      b.T(x + 40, hl ? 620 : 580, 420, 220, ['✓ ' + t('feat1'), '✓ ' + t('feat2'), '✓ ' + t('feat3')].join('<br>'), 'body', {size: 24, lh: 1.8, color: hl ? 'onInv2' : 'text2'}); b.btn(x + 40, hl ? 880 : 860, t('choose'), hl ? 'solid' : 'outline', {w: 420}); b.end(); b.anim(c, hl ? 'zoom' : 'up', 0.1 + i * 0.1); }); return {bg: 'bg', L: b.L}; }],
  ['agenda', () => { const b = B(); b.anim(b.T(104, 120, 700, 400, t('agendaTitle'), 'h1', {size: 110}), 'right'); b.anim(b.T(104, 560, 640, 200, t('phBody'), 'body'), 'fade', 0.2);
    ['09:00', '10:30', '12:00', '14:00', '16:30'].forEach((tm, i) => { const y = 140 + i * 170; b.g(); b.T(900, y, 200, 60, tm, 'h3', {color: 'accent'}); b.T(1120, y, 700, 60, t('agItem') + ' ' + (i + 1), 'h3'); b.T(1120, y + 60, 700, 40, t('phFacts'), 'body', {size: 22}); b.R(900, y + 130, 916, 2, 'line'); b.end(); b.anim(b.L[b.L.length - 3], 'left', 0.1 + i * 0.1); }); return {bg: 'bg', L: b.L}; }],
  ['twoCol', () => { const b = B(); b.T(104, 88, 1712, 30, t('phKicker'), 'kicker', {align: 'center'}); b.T(104, 130, 1712, 110, t('compareCols'), 'h2', {align: 'center'});
    [['A', 'surface', 'text'], ['B', 'inv', 'onInv']].forEach(([k, bg, c], i) => { const x = 104 + i * 880; b.g(); const card = b.R(x, 300, 832, 640, bg, {radius: 32}); b.pill(x + 48, 340, t('option') + ' ' + k, 220, i ? {} : {fill: 'surface2', color: 'text'});
      b.T(x + 48, 430, 740, 80, t('phSub'), 'h2', {size: 52, color: c}); b.T(x + 48, 540, 740, 340, ['• ' + t('feat1'), '• ' + t('feat2'), '• ' + t('feat3'), '• ' + t('phFacts')].join('<br>'), 'body', {size: 26, lh: 1.9, color: i ? 'onInv2' : 'text2'}); b.end(); b.anim(card, i ? 'left' : 'right', 0.1); });
    b.anim(b.T(912, 572, 96, 96, 'VS', 'h3', {fill: 'accent', color: 'onAccent', radius: 48, align: 'center', valign: 'middle', size: 30, styleId: null}), 'bounce', 0.5); return {bg: 'bg', L: b.L}; }],
  ['bigNumber', () => { const b = B(); b.T(104, 160, 1712, 40, t('phKicker'), 'kicker', {align: 'center'}); const c = b.counter(104, 260, 1712, 420, 856, '+', {align: 'center', size: 380, color: 'accent'}); b.anim(c, 'zoom');
    b.anim(b.T(360, 720, 1200, 70, t('bigLabel'), 'h2', {align: 'center', size: 52}), 'up', 0.3); b.anim(b.T(460, 820, 1000, 100, t('phBody'), 'body', {align: 'center'}), 'fade', 0.45); return {bg: 'surface', L: b.L}; }],
  ['testimonial', () => { const b = B(); b.anim(b.I(104, 240, 520, 600, 'gr_aurora', {radius: 300, hover: 'tilt'}), 'zoom'); [0, 1, 2, 3, 4].forEach(i => b.anim(b.icon(720 + i * 64, 250, 52, 'star', {color: 'accent', pad: 4}), 'zoom', 0.3 + i * 0.07));
    b.anim(b.T(720, 340, 1100, 380, t('testi'), 'quote', {size: 54}), 'up', 0.2); b.anim(b.T(720, 760, 900, 50, t('person'), 'h3'), 'fade', 0.4); b.T(720, 815, 900, 40, t('role'), 'body'); return {bg: 'bg', L: b.L}; }],
  ['features', () => { const b = B(); b.T(104, 88, 800, 30, t('phKicker'), 'kicker'); b.anim(b.T(104, 130, 1500, 110, t('featuresTitle'), 'h2'), 'up');
    ['bolt', 'shield', 'globe', 'chart', 'users', 'award'].forEach((ic, i) => { const x = 104 + (i % 3) * 579, y = 300 + Math.floor(i / 3) * 340; b.g(); const c = b.R(x, y, 555, 310, 'surface', {radius: 28, hover: 'lift'}); b.icon(x + 40, y + 40, 80, ic, {fill: 'surface2', radius: 22, pad: 18});
      b.T(x + 40, y + 150, 470, 50, t('feat' + (i % 3 + 1)), 'h3', {size: 28}); b.T(x + 40, y + 215, 470, 80, t('phFacts') + '. ' + t('tlStep'), 'body', {size: 21}); b.end(); b.anim(c, 'up', 0.08 * i); }); return {bg: 'bg', L: b.L}; }],
  ['thanks', () => { const b = B(); b.anim(b.I(1100, 140, 800, 800, 'gr_candy', {radius: 400}), 'rotate', 0, {dur: 1.2}); b.anim(b.T(104, 300, 1000, 260, t('thanksTitle'), 'h1', {size: 150}), 'up', 0.1);
    b.anim(b.T(110, 600, 900, 80, t('thanksSub'), 'body', {size: 30}), 'fade', 0.3); b.anim(b.btn(110, 740, 'hello@example.com', 'outline', {icon: 'mail', iconPos: 'left', w: 420, link: {type: 'url', value: 'mailto:hello@example.com'}}), 'up', 0.45); return {bg: 'bg', L: b.L}; }]
);

/* ============ dedicated templates for non-16:9 formats ============ */
function inDoc(d, fn){ const prev = doc; doc = d; try { fn(); } finally { doc = prev; } return d; }
function tplMenu(){ const d = newDoc(1240, 1754, 'forest', t('tpl_menu')); return inDoc(d, () => { const b = B();
  b.I(0, 0, 1240, 620, 'gr_sunset', {radius: 0, overlay: '#000000', overlayO: 0.45}); b.T(90, 300, 1060, 160, t('menuTitle'), 'h1', {size: 140, color: '#FFFFFF'}); b.T(94, 470, 900, 50, t('menuSub'), 'body', {color: '#FFFFFF', size: 28});
  [[t('menuS1'), 700], [t('menuS2'), 1170]].forEach(([s, y]) => { b.T(90, y, 1060, 60, s, 'kicker', {size: 26}); b.R(90, y + 56, 1060, 2, 'line');
    for (let i = 0; i < 3; i++){ const yy = y + 90 + i * 120; b.g(); b.T(90, yy, 820, 50, t('dish') + ' ' + (i + 1), 'h3'); b.T(90, yy + 50, 820, 40, t('dishDesc'), 'body', {size: 20}); b.T(950, yy, 200, 50, (35 + i * 12) + ' 000', 'h3', {align: 'right', color: 'accent'}); b.end(); } });
  b.T(90, 1660, 1060, 40, t('city') + ' · +998 90 000 00 00', 'small', {align: 'center'});
  d.pages = [{id: uid('p'), bg: 'bg', elements: b.L}]; }); }
function tplCV(){ const d = newDoc(1240, 1754, 'mono', t('tpl_cv')); return inDoc(d, () => { const b = B();
  b.R(0, 0, 420, 1754, 'inv'); b.I(80, 100, 260, 260, 'gr_aurora', {radius: 999}); b.T(60, 420, 300, 40, t('contacts'), 'kicker', {color: 'invAccent'});
  b.T(60, 480, 300, 260, 'hello@example.com<br>+998 90 000 00 00<br>' + t('city') + '<br>linkedin.com/in/name', 'body', {color: 'onInv2', size: 20, lh: 1.9});
  b.T(60, 800, 300, 40, t('skills'), 'kicker', {color: 'invAccent'}); ['Figma', 'InDesign', 'HTML / CSS', 'Branding'].forEach((s, i) => { b.T(60, 860 + i * 80, 300, 30, s, 'body', {color: 'onInv', size: 20}); b.R(60, 896 + i * 80, 300, 6, 'onInv2', {radius: 3}); b.R(60, 896 + i * 80, 300 * (0.95 - i * 0.12), 6, 'invAccent', {radius: 3}); });
  b.T(500, 100, 680, 220, t('person'), 'h1', {size: 96}); b.T(504, 330, 680, 40, t('cvRole'), 'kicker', {size: 22}); b.T(500, 400, 680, 140, t('cvAbout'), 'body', {size: 22});
  b.T(500, 600, 680, 50, t('experience'), 'h3'); [0, 1, 2].forEach(i => { const y = 680 + i * 250; b.T(500, y, 180, 40, `${2024 - i * 3} — ${i ? 2024 - i * 3 + 3 : t('now')}`, 'small', {weight: 700}); b.T(700, y, 480, 50, t('jobTitle') + ' · ' + t('company'), 'h3', {size: 26}); b.T(700, y + 50, 480, 150, t('phFacts') + '. ' + t('tlStep'), 'body', {size: 20}); });
  b.T(500, 1460, 680, 50, t('education'), 'h3'); b.T(500, 1530, 680, 100, t('eduLine'), 'body', {size: 22});
  d.pages = [{id: uid('p'), bg: 'bg', elements: b.L}]; }); }
function tplPoster(){ const d = newDoc(1240, 1754, 'neon', t('tpl_poster')); d.dark = true; return inDoc(d, () => { const b = B();
  b.anim(b.I(0, 0, 1240, 1754, 'gr_candy', {radius: 0}), 'kenburns', 0, {dur: 14}); b.anim(b.T(80, 120, 700, 40, '12 — 14 · 06 · 2027', 'kicker', {size: 30, color: '#FFFFFF'}), 'fade');
  b.anim(b.T(70, 200, 1100, 700, t('posterTitle'), 'h1', {size: 210, lh: 0.9, color: '#FFFFFF'}), 'up', 0.1); b.anim(b.I(620, 900, 540, 540, 'gr_ocean', {radius: 999, stroke: '#FFFFFF', strokeW: 8}), 'zoom', 0.3);
  b.T(80, 1000, 500, 200, t('posterSub'), 'body', {color: '#FFFFFF', size: 30}); b.anim(b.btn(80, 1300, t('register'), 'glow', {w: 420, h: 88, size: 28}), 'bounce', 0.5); b.T(80, 1620, 1080, 50, t('city') + ' · Expo Center', 'body', {color: '#FFFFFF', size: 26});
  d.pages = [{id: uid('p'), bg: '#0B0614', elements: b.L}]; }); }
function tplCert(){ const d = newDoc(1754, 1240, 'luxury', t('tpl_cert')); return inDoc(d, () => { const b = B();
  b.R(50, 50, 1654, 1140, null, {stroke: 'accent', strokeW: 6, fill: null}); b.R(80, 80, 1594, 1080, null, {stroke: 'accent', strokeW: 1.5, fill: null}); b.icon(817, 140, 120, 'award', {color: 'accent', strokeW: 1.5});
  b.T(177, 300, 1400, 140, t('certTitle'), 'h1', {size: 120, align: 'center', ls: 0.08, upper: true}); b.T(177, 470, 1400, 40, t('certGiven'), 'kicker', {align: 'center', size: 24});
  b.T(177, 540, 1400, 150, t('person'), 'quote', {size: 110, align: 'center', color: 'accent'}); b.R(477, 700, 800, 2, 'accent'); b.T(277, 740, 1200, 140, t('certText'), 'body', {align: 'center', size: 28});
  [[300, t('signDirector')], [1104, t('signDate')]].forEach(([x, l]) => { b.R(x, 1000, 350, 2, 'text'); b.T(x, 1020, 350, 40, l, 'small', {align: 'center'}); });
  d.pages = [{id: uid('p'), bg: 'bg', elements: b.L}]; }); }
function tplYT(){ const d = newDoc(1280, 720, 'brutal', t('tpl_yt')); return inDoc(d, () => { const b = B();
  b.I(560, 0, 720, 720, 'gr_ice', {radius: 0}); b.R(0, 0, 640, 720, 'surface2', {fill2: 'accent', gAngle: 120}); b.T(50, 80, 620, 420, t('ytTitle'), 'h1', {size: 104, lh: 0.95, upper: true});
  b.T(50, 560, 330, 90, t('newBadge'), 'h3', {fill: 'text', color: 'surface2', radius: 12, align: 'center', valign: 'middle', size: 40, styleId: null, rot: -4}); b.icon(1120, 40, 120, 'play', {fill: 'accent', color: '#FFFFFF', radius: 999, pad: 30, strokeW: 0});
  d.pages = [{id: uid('p'), bg: 'bg', elements: b.L}]; }); }
function tplInsta(){ const d = newDoc(1080, 1350, 'pastel', t('tpl_insta')); return inDoc(d, () => {
  const p1 = B(); p1.R(0, 0, 1080, 1350, 'bg', {fill2: 'accent2', gAngle: 160}); p1.pill(80, 100, t('phKicker'), 280); p1.anim(p1.T(80, 220, 920, 560, t('instaTitle'), 'h1', {size: 120}), 'up'); p1.T(80, 1180, 600, 60, t('swipe') + ' →', 'h3', {color: 'accent'}); p1.I(640, 860, 360, 360, 'gr_peach', {radius: 999});
  const p2 = B(); p2.T(80, 100, 920, 60, '01', 'h1', {size: 140, color: 'accent'}); p2.T(80, 300, 920, 200, t('phSub'), 'h2', {size: 72}); p2.T(80, 520, 920, 300, t('lorem'), 'body', {size: 32}); p2.I(80, 860, 920, 400, 'gr_violet', {radius: 32});
  const p3 = B(); p3.T(80, 300, 920, 400, t('instaCta'), 'h1', {size: 110, align: 'center'}); p3.btn(290, 800, t('follow'), 'solid', {w: 500, h: 100, size: 32, icon: 'heart', iconPos: 'left'}); p3.T(80, 1180, 920, 50, '@yourbrand', 'h3', {align: 'center'});
  d.pages = [p1, p2, p3].map(x => ({id: uid('p'), bg: 'bg', elements: x.L})); }); }

/* ============ template catalogue with categories ============ */
const CAT = {tpl_business: 'pres', tpl_arch: 'pres', tpl_portfolio: 'pres', tpl_pitch: 'pres', tpl_sunset: 'pres', tpl_glass: 'pres', tpl_report: 'doc', tpl_social: 'social'};
DOC_TEMPLATES.forEach(x => x.cat = CAT[x.k] || 'pres');
DOC_TEMPLATES.splice(0, 0,
  {k: 'tpl_ufq', preset: 'ufq', cat: 'pres', make: () => { const d = docFromLayouts(t('tpl_ufq'), 'ufq', ['cover', 'process', 'features', 'bigNumber', 'testimonial', 'thanks']); d.transition = 'slide'; return d; }},
  {k: 'tpl_launch', preset: 'brutal', cat: 'pres', make: () => { const d = docFromLayouts(t('tpl_launch'), 'brutal', ['cover', 'features', 'bigNumber', 'pricing', 'testimonial', 'thanks']); d.transition = 'cover'; return d; }});
DOC_TEMPLATES.push(
  {k: 'tpl_corp', preset: 'corporate', cat: 'pres', make: () => docFromLayouts(t('tpl_corp'), 'corporate', ['cover', 'stats', 'chart', 'timeline', 'twoCol', 'thanks'])},
  {k: 'tpl_edu', preset: 'pastel', cat: 'pres', make: () => { const d = docFromLayouts(t('tpl_edu'), 'pastel', ['section', 'agenda', 'titleText', 'process', 'list', 'quote', 'thanks']); d.transition = 'zoom'; return d; }},
  {k: 'tpl_realty', preset: 'luxury', cat: 'pres', make: () => { const d = docFromLayouts(t('tpl_realty'), 'luxury', ['fullImage', 'gallery3', 'features', 'twoCol', 'contact']); d.dark = true; d.transition = 'fade'; return d; }},
  {k: 'tpl_event', preset: 'ocean', cat: 'pres', make: () => { const d = docFromLayouts(t('tpl_event'), 'ocean', ['cover', 'agenda', 'timeline', 'team', 'contact']); d.transition = 'cube'; return d; }},
  {k: 'tpl_minimal', preset: 'mono', cat: 'pres', make: () => docFromLayouts(t('tpl_minimal'), 'mono', ['section', 'titleText', 'bigNumber', 'quote', 'thanks'])},
  {k: 'tpl_eco', preset: 'forest', cat: 'pres', make: () => docFromLayouts(t('tpl_eco'), 'forest', ['fullImage', 'imageText', 'timeline', 'gallery3', 'thanks'])},
  {k: 'tpl_menu', preset: 'forest', cat: 'doc', make: tplMenu}, {k: 'tpl_cv', preset: 'mono', cat: 'doc', make: tplCV}, {k: 'tpl_poster', preset: 'neon', cat: 'doc', make: tplPoster},
  {k: 'tpl_cert', preset: 'luxury', cat: 'doc', make: tplCert}, {k: 'tpl_yt', preset: 'brutal', cat: 'social', make: tplYT}, {k: 'tpl_insta', preset: 'pastel', cat: 'social', make: tplInsta});
let startCat = 'all';
openStart = function(){
  const L = $('#startL'), R = $('#startR');
  L.innerHTML = `<h1>${MKLOGO}MakeIt</h1><p class="sub">${t('startSub')}</p><div id="contSlot"></div><h2>${t('newDoc')}</h2>
    ${FORMATS.map(f => `<div class="fmt" data-f="${f.w}x${f.h}"><div class="rt"><i style="width:${f.w >= f.h ? 34 : 34 * f.w / f.h}px;height:${f.w >= f.h ? 34 * f.h / f.w : 34}px"></i></div><div><b>${t(f.k)}</b><span>${f.w} × ${f.h}</span></div></div>`).join('')}
    <div class="cust"><input id="cw" type="number" value="1920"><span>×</span><input id="ch" type="number" value="1080"><button class="btn" id="cgo">${t('create')}</button></div>
    <h2 style="margin-top:16px">${t('or')}</h2><button class="btn" id="sOpen" style="width:100%;justify-content:center">${IC.folder}${t('openFile')}</button>
    <button class="btn" id="sPdf" style="width:100%;justify-content:center;margin-top:6px">${IC.pdf}${t('newFromPdf')}</button>
    ${doc ? `<button class="btn" id="sClose" style="width:100%;justify-content:center;margin-top:6px">${IC.x}${t('backToDoc')}</button>` : ''}`;
  const list = DOC_TEMPLATES.filter(x => startCat === 'all' || x.cat === startCat);
  R.innerHTML = `<div class="sthead"><h2 style="margin:0">${t('templates')} · ${DOC_TEMPLATES.length}</h2><div class="chips">${[['all', t('cat_all')], ['pres', t('cat_pres')], ['doc', t('cat_doc')], ['social', t('cat_social')]].map(([k, l]) => `<button class="chip ${startCat === k ? 'on' : ''}" data-cat="${k}">${l}</button>`).join('')}</div></div>
    <div class="thpick">${Object.entries(MK.THEMES).map(([k, v]) => `<button class="chip ${startTheme === k ? 'on' : ''}" data-sth="${k}"><span style="width:12px;height:12px;border-radius:50%;background:${v.light.accent};box-shadow:inset 0 0 0 1px rgba(0,0,0,.2)"></span>${v.name}</button>`).join('')}<button class="chip ${!startTheme ? 'on' : ''}" data-sth="">${t('tplOwnTheme')}</button></div><div class="tgal" id="tgal"></div>`;
  const gal = $('#tgal');
  list.forEach(tp => {
    const d = tp.make(); if (startTheme) d.theme = {preset: startTheme};
    const c = document.createElement('div'); c.className = 'tc';
    const tt = document.createElement('div'); tt.className = 'tt'; const maxH = 170, w = Math.min(260, maxH * d.w / d.h), hh = Math.round(w * d.h / d.w); tt.style.width = w + 'px'; tt.style.height = hh + 'px';
    const prevDoc = doc; doc = d; const st = document.createElement('div'); st.className = 'mk-stage'; st.style.transform = `scale(${w / d.w})`; MK.applyTheme(tt, d, !!d.dark); MK.renderPage(d.pages[0], d, st, {mode: 'thumb', pageNo: 1, pages: d.pages.length}); doc = prevDoc;
    tt.appendChild(st); const wrap = document.createElement('div'); wrap.className = 'ttw'; wrap.appendChild(tt); c.appendChild(wrap);
    c.insertAdjacentHTML('beforeend', `<b>${t(tp.k)}</b><span>${d.pages.length} ${t('pagesN')} · ${d.w}×${d.h} · ${MK.THEMES[d.theme.preset].name}</span>`);
    c.onclick = () => { const nd = tp.make(); if (startTheme) nd.theme = {preset: startTheme}; loadDoc(nd); closeStart(); };
    gal.appendChild(c);
  });
  L.querySelectorAll('.fmt').forEach(f => f.onclick = () => { const [w, h] = f.dataset.f.split('x').map(Number); loadDoc(newDoc(w, h, startTheme || 'ufq')); closeStart(); });
  $('#cgo').onclick = () => { loadDoc(newDoc(clamp(+$('#cw').value || 1920, 100, 8000), clamp(+$('#ch').value || 1080, 100, 8000), startTheme || 'ufq')); closeStart(); };
  $('#sOpen').onclick = () => { $('#fOpen').value = ''; $('#fOpen').click(); };
  $('#sPdf').onclick = () => { const i = document.createElement('input'); i.type = 'file'; i.accept = 'application/pdf'; i.onchange = async () => { if (!i.files[0]) return; loadDoc(newDoc(1920, 1080, startTheme || 'ufq', i.files[0].name.replace(/\.pdf$/i, ''))); closeStart(); const n0 = doc.pages.length; await importPDF(i.files[0]); if (doc.pages.length > n0 && !doc.pages[0].elements.length){ doc.pages.splice(0, 1); cur = 0; renderAll(); commit(); } }; i.click(); };
  if ($('#sClose')) $('#sClose').onclick = closeStart;
  R.querySelectorAll('[data-sth]').forEach(b => b.onclick = () => { startTheme = b.dataset.sth || null; openStart(); });
  R.querySelectorAll('[data-cat]').forEach(b => b.onclick = () => { startCat = b.dataset.cat; openStart(); });
  idbGet('draft').then(s => { if (!s) return; try { const d = JSON.parse(s); if (!d.pages) return; const slot = $('#contSlot'); if (!slot) return;
    slot.innerHTML = `<div class="cont"><b>${t('continue')}</b><span>${esc(d.title || '')} · ${d.pages.length} ${t('pagesN')} · ${new Date(d.savedAt || Date.now()).toLocaleString()}</span></div>`;
    slot.querySelector('.cont').onclick = () => { loadDoc(normalize(d)); closeStart(); }; } catch(e){} });
  $('#start').classList.add('on');
};
