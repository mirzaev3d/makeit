/* ==================================================================
   MakeIt v6 · InDesign-style interface themes, page strip under the
   canvas, pages overview, image style presets
   ================================================================== */
/* ---------------- four interface brightness levels, as in InDesign ---------------- */
UITHEMES.length = 0; UITHEMES.push(['dark', '#171A21', '#E08E45'], ['mdark', '#232833', '#E08E45'], ['mlight', '#E6E2D8', '#B45309'], ['light', '#F7F5F0', '#B45309']);
if (!UITHEMES.some(x => x[0] === uiTheme)) uiTheme = 'light';
setUITheme(uiTheme);
uiThemeMenu = function(){ return UITHEMES.map(([k, bg]) => ({l: `<i class="sdot" style="background:${bg}"></i>${t('ui_' + k)}`, chk: uiTheme === k, a: () => { setUITheme(k); updUIButton(); }})); };
toggleUI = function(){ const i = UITHEMES.findIndex(x => x[0] === uiTheme); setUITheme(UITHEMES[(i + 1) % UITHEMES.length][0]); updUIButton(); };
updUIButton = function(){ const b = $('#bUI'); if (!b) return; b.innerHTML = `<span class="uisw">${UITHEMES.map(([k, bg]) => `<i style="background:${bg}" class="${uiTheme === k ? 'on' : ''}"></i>`).join('')}</span>`; b.dataset.tip = 'uiThemeTip'; };
$('#bUI').onclick = ev => { const r = $('#bUI').getBoundingClientRect(); showMenu([{h: t('uiTheme')}, ...uiThemeMenu()], r.right - 220, r.bottom + 4); };
updUIButton();

/* ---------------- page strip (filmstrip of all pages under / beside the canvas) ---------------- */
const STRIP = Object.assign({pos: 'bottom', size: 'm'}, (() => { try { return JSON.parse(localStorage.getItem('makeit-strip') || '{}'); } catch(e){ return {}; } })());
const STRIP_W = {s: 92, m: 132, l: 196};
$('#work').insertAdjacentHTML('beforeend', `<div id="pstrip"><div class="psh"><b>${t('pagesN')}</b><span class="psc"></span>
  <button data-sp="pos" data-tip="stripPos">${IC.sideR}</button><button data-sp="size" data-tip="stripSize">${IC.zoom || IC.plus}</button><button data-sp="ov" data-tip="pagesOverview">${IC.gallery}</button><button data-sp="add" data-tip="addPage">${IC.plus}</button><button data-sp="hide" data-tip="hideStrip">${IC.close}</button></div><div class="psl"></div></div>`);
const stripEl = $('#pstrip');
function applyStrip(){
  const w = $('#work'); w.classList.remove('strip-bottom', 'strip-right'); if (STRIP.pos !== 'off') w.classList.add('strip-' + STRIP.pos);
  const tw = STRIP_W[STRIP.size] || 132, th = Math.round(tw * doc.h / doc.w);
  w.style.setProperty('--sh', (STRIP.pos === 'bottom' ? th + 58 : 0) + 'px'); w.style.setProperty('--sw', (STRIP.pos === 'right' ? tw + 38 : 0) + 'px');
  try { localStorage.setItem('makeit-strip', JSON.stringify(STRIP)); } catch(e){}
  requestAnimationFrame(() => { layout(); }); renderStrip();
}
let stripT = null;
function renderStrip(){
  if (!doc || STRIP.pos === 'off') return; clearTimeout(stripT);
  stripT = setTimeout(() => {
    const L_ = stripEl.querySelector('.psl'), tw = STRIP_W[STRIP.size] || 132; L_.innerHTML = '';
    stripEl.querySelector('.psc').textContent = `${isMaster() ? 'A' : cur + 1} / ${doc.pages.length}`;
    doc.pages.forEach((pg, i) => { const it = document.createElement('div'); it.className = 'psi' + (i === cur ? ' on' : '') + (pg.hidden ? ' hid' : ''); it.draggable = true; it.dataset.i = i;
      it.appendChild(thumb(pg, tw)); it.insertAdjacentHTML('beforeend', `<span>${i + 1}${pg.transition && pg.transition.type ? ' ⇢' : ''}</span>`);
      it.onclick = () => goPage(i); it.ondblclick = () => setMode('preview', i);
      it.oncontextmenu = ev => { ev.preventDefault(); goPage(i); showMenu(pageMenu(i), ev.clientX, ev.clientY); };
      it.ondragstart = ev => { ev.dataTransfer.setData('text/x-page', i); ev.dataTransfer.effectAllowed = 'move'; };
      it.ondragover = ev => { if ([...ev.dataTransfer.types].includes('text/x-page')){ ev.preventDefault(); it.classList.add('dt'); } };
      it.ondragleave = () => it.classList.remove('dt');
      it.ondrop = ev => { ev.preventDefault(); it.classList.remove('dt'); const from = +ev.dataTransfer.getData('text/x-page'); if (!isNaN(from)) movePage(from, i); };
      L_.appendChild(it); });
    const on = L_.querySelector('.psi.on'); if (on) on.scrollIntoView({block: 'nearest', inline: 'nearest'});
  }, 60);
}
stripEl.addEventListener('click', ev => { const b = ev.target.closest('[data-sp]'); if (!b) return; const a = b.dataset.sp;
  if (a === 'pos'){ const r = b.getBoundingClientRect(); return showMenu([['bottom', t('stripBottom')], ['right', t('stripRight')], ['off', t('stripOff')]].map(([k, l]) => ({l, chk: STRIP.pos === k, a: () => { STRIP.pos = k; applyStrip(); }})), r.left - 120, r.bottom + 4); }
  if (a === 'size'){ STRIP.size = {s: 'm', m: 'l', l: 's'}[STRIP.size] || 'm'; return applyStrip(); }
  if (a === 'ov') return pagesOverview();
  if (a === 'add') return addPage();
  if (a === 'hide'){ STRIP.pos = 'off'; applyStrip(); toast(t('stripHint')); } });
stripEl.querySelector('.psl').addEventListener('wheel', ev => { if (STRIP.pos === 'bottom' && Math.abs(ev.deltaY) > Math.abs(ev.deltaX)){ ev.currentTarget.scrollLeft += ev.deltaY; ev.preventDefault(); } }, {passive: false});
const _renderPages6 = renderPages; renderPages = function(){ _renderPages6(); renderStrip(); };
const _scheduleThumbs6 = scheduleThumbs; scheduleThumbs = function(){ _scheduleThumbs6(); renderStrip(); };
const _goPage6 = goPage; goPage = function(i){ _goPage6(i); renderStrip(); };
const _loadDoc6 = loadDoc; loadDoc = function(d){ _loadDoc6(d); applyStrip(); };
// keyboard: page navigation in the editor (PageUp/PageDown, Alt+←/→) and overview (Shift+O)
addEventListener('keydown', ev => {
  if (mode !== 'edit' || editingId || $('#dlg').classList.contains('on') || $('#start').classList.contains('on') || $('#present').classList.contains('on')) return;
  const a = document.activeElement; if (a && (['INPUT', 'SELECT', 'TEXTAREA'].includes(a.tagName) || a.isContentEditable)) return;
  const n = doc.pages.length, c0 = isMaster() ? 0 : cur;
  if (ev.key === 'PageDown' || (ev.altKey && ev.key === 'ArrowRight')){ ev.preventDefault(); goPage(Math.min(n - 1, c0 + 1)); }
  else if (ev.key === 'PageUp' || (ev.altKey && ev.key === 'ArrowLeft')){ ev.preventDefault(); goPage(Math.max(0, c0 - 1)); }
  else if (ev.key === 'Home' && ev.altKey){ ev.preventDefault(); goPage(0); } else if (ev.key === 'End' && ev.altKey){ ev.preventDefault(); goPage(n - 1); }
  else if ((ev.key === 'O' || ev.key === 'o') && ev.shiftKey && !ev.ctrlKey && !ev.metaKey){ ev.preventDefault(); pagesOverview(); }
}, true);
function pagesOverview(){
  let ov = $('#povr'); if (ov) ov.remove(); ov = document.createElement('div'); ov.id = 'povr';
  ov.innerHTML = `<div class="povh"><b>${t('pagesOverview')}</b><span>${doc.pages.length} ${t('pagesN')}</span><div class="seg">${[['s', 'S'], ['m', 'M'], ['l', 'L']].map(([k, l]) => `<button data-ovs="${k}" class="${(STRIP.ov || 'm') === k ? 'on' : ''}">${l}</button>`).join('')}</div><button class="xx" data-ovx>${IC.close}</button></div><div class="povg"></div>`;
  document.body.appendChild(ov); const g = ov.querySelector('.povg'), W_ = {s: 200, m: 300, l: 440}[STRIP.ov || 'm'];
  g.style.gridTemplateColumns = `repeat(auto-fill,minmax(${W_}px,1fr))`;
  doc.pages.forEach((pg, i) => { const it = document.createElement('button'); it.className = 'povi' + (i === cur ? ' on' : ''); it.appendChild(thumb(pg, W_)); it.insertAdjacentHTML('beforeend', `<span>${i + 1}</span>`);
    it.onclick = () => { ov.remove(); goPage(i); }; it.ondblclick = () => { ov.remove(); setMode('preview', i); }; g.appendChild(it); });
  ov.addEventListener('click', ev => { if (ev.target.closest('[data-ovx]') || ev.target === ov) ov.remove(); const s = ev.target.closest('[data-ovs]'); if (s){ STRIP.ov = s.dataset.ovs; applyStrip(); pagesOverview(); } });
  const k = ev => { if (ev.key === 'Escape'){ ov.remove(); removeEventListener('keydown', k, true); } }; addEventListener('keydown', k, true);
}
MENUS.view = (orig => () => { const m = orig(); m.splice(m.length - 3, 0, '-', {l: t('pageStrip'), ic: 'sideR', sub: [['bottom', t('stripBottom')], ['right', t('stripRight')], ['off', t('stripOff')]].map(([k, l]) => ({l, chk: STRIP.pos === k, a: () => { STRIP.pos = k; applyStrip(); }}))}, {l: t('pagesOverview'), ic: 'gallery', k: 'Shift+O', a: pagesOverview}, {l: t('nextPage'), k: 'PgDn', a: () => goPage(Math.min(doc.pages.length - 1, cur + 1))}, {l: t('prevPage'), k: 'PgUp', a: () => goPage(Math.max(0, cur - 1))}); return m; })(MENUS.view);
MENUS.window = (orig => () => orig().map(x => x && x.h === t('appInterface') ? x : x))(MENUS.window);
if (doc) applyStrip();

/* ---------------- image style presets (one click) ---------------- */
const IMG_STYLES = {
  original: {filters: {}, tint: null, vignette: 0},
  bw: {filters: {s: 0, c: 115}, tint: null},
  warm: {filters: {s: 115, b: 104, h: -8}, tint: '#FF9A3C', tintO: 0.14, tintBlend: 'soft-light'},
  cool: {filters: {s: 95, h: 8}, tint: '#3C8CFF', tintO: 0.16, tintBlend: 'soft-light'},
  vintage: {filters: {sep: 45, c: 92, b: 106, s: 80}, vignette: 0.45},
  fade: {filters: {c: 82, b: 112, s: 85}, tint: '#FFFFFF', tintO: 0.12, tintBlend: 'screen'},
  dramatic: {filters: {c: 135, s: 120, b: 92}, vignette: 0.55},
  duotone: {filters: {s: 0, c: 110}, tint: 'accent', tintO: 1, tintBlend: 'color'},
  noir: {filters: {s: 0, c: 160, b: 85}, vignette: 0.6},
  vivid: {filters: {s: 150, c: 110}},
  soft: {filters: {blur: 0, b: 108, c: 90}, tint: '#FFE8D6', tintO: 0.18, tintBlend: 'soft-light'},
  invert: {filters: {inv: 100}}
};
const _renderDesign6 = renderDesign;
renderDesign = function(){
  _renderDesign6(); const list = selEls(); if (!list.length || !list.every(e => e.type === 'image')) return; const p = $('#p-design'), e = list[0];
  const sec = document.createElement('div'); sec.className = 'sec'; const u = e.asset ? MK.url(e.asset) : null;
  sec.innerHTML = `<div class="h5">${t('imgStyles')}</div><div class="istyles">${Object.keys(IMG_STYLES).map(k => `<button data-is="${k}">${u ? `<img src="${u}" style="${styleCSS(IMG_STYLES[k])}">` : ''}<span>${t('is_' + k)}</span></button>`).join('')}</div>`;
  p.insertBefore(sec, p.children[1] || null);
  sec.querySelectorAll('[data-is]').forEach(b => b.onclick = () => { const s = IMG_STYLES[b.dataset.is]; selEls().forEach(x => { x.filters = clone(s.filters || {}); x.tint = s.tint || null; x.tintO = s.tintO; x.tintBlend = s.tintBlend; x.vignette = s.vignette || 0; }); renderStage(); commit(); renderInspector(); });
};
function styleCSS(s){ const f = s.filters || {}, parts = [];
  if (f.b != null) parts.push(`brightness(${f.b / 100})`); if (f.c != null) parts.push(`contrast(${f.c / 100})`); if (f.s != null) parts.push(`saturate(${f.s / 100})`);
  if (f.h) parts.push(`hue-rotate(${f.h}deg)`); if (f.sep) parts.push(`sepia(${f.sep / 100})`); if (f.inv) parts.push(`invert(${f.inv / 100})`); return parts.length ? `filter:${parts.join(' ')}` : ''; }
