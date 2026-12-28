/* ==================================================================
   MakeIt extensions: UI themes, panels, vector tools, imports, export
   ================================================================== */
const LOGO = $('#logo-src') ? $('#logo-src').textContent.trim() : '';
Object.assign(IC, {
  pen: P('<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/>'),
  penAdd: P('<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M5 20h6M8 17v6" transform="translate(-4 -6)"/>'),
  penDel: P('<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M1 14h6"/>'),
  penConv: P('<path d="M4 20 12 4l8 16"/><path d="M8 12h8"/><circle cx="12" cy="4" r="1.5"/>'),
  pencil: P('<path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z"/><path d="m15 5 4 4"/>'),
  eyedrop: P('<path d="m2 22 1-1h3l9-9"/><path d="M3 21v-3l9-9"/><path d="m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4z"/>'),
  gradient: P('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 21 21 3" stroke-dasharray="2 2"/><circle cx="7" cy="17" r="1.5" fill="currentColor"/><circle cx="17" cy="7" r="1.5"/>'),
  rotateT: P('<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>'),
  palette: P('<circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><path d="M12 2a10 10 0 0 0 0 20c.9 0 1.7-.8 1.7-1.7 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.8-1.7 1.7-1.7h2a5.6 5.6 0 0 0 5.6-5.6C22 6 17.5 2 12 2z"/>'),
  sideL: P('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18"/>'), sideR: P('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M15 3v18"/>'),
  focus: P('<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/>'), maxi: P('<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>'),
  chevL: P('<path d="m15 18-6-6 6-6"/>'), chevR: P('<path d="m9 18 6-6-6-6"/>'), crop: P('<path d="M6 2v14a2 2 0 0 0 2 2h14"/><path d="M18 22V8a2 2 0 0 0-2-2H2"/>'),
  magic: P('<path d="m21.6 2.4-1.2-1.2L2.4 19.2l1.2 1.2z"/><path d="M14 7l3 3M5 6v4M19 14v4M10 2v2M7 8H3M21 16h-4M11 3H9"/>'), mask: P('<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/>'),
  drive: P('<path d="M7.7 3h8.6l5.4 9.3-4.3 7.5H6.6L2.3 12.3z"/><path d="M7.7 3 12 10.5M16.3 3 8.6 16.3M2.3 12.3h15.1"/>'), zip: P('<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M10 3v2M10 7v2M10 11v2M10 15h0"/>'),
  pptx: P('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 16V8h3.5a2.5 2.5 0 0 1 0 5H8"/>'), search: P('<circle cx="11" cy="11" r="7"/><path d="m21 21-5-5"/>'), key2: P('<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3"/>'),
  bgset: P('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 15l5-5 4 4 3-3 6 6"/>'), restore: P('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'), info: P('<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>')
});

let __synthAt = () => 0;
vp.addEventListener('dblclick', ev => { if (performance.now() - __synthAt() < 800) ev.stopImmediatePropagation(); }, true);
/* ---------------- 1. interface themes ---------------- */
const UITHEMES = [['dark', '#111111', '#FFFFFF'], ['light', '#FFFFFF', '#111111']];
if (!UITHEMES.some(x => x[0] === uiTheme)) uiTheme = 'dark';
document.documentElement.dataset.ui = uiTheme;
function setUITheme(k){ uiTheme = k; document.documentElement.dataset.ui = k; try { localStorage.setItem('makeit-ui', k); } catch(e){} drawRulers(); renderToolbar(); }
toggleUI = function(){ const r = $('#tbUI')?.getBoundingClientRect() || {left: innerWidth - 260, bottom: 90}; showMenu(uiThemeMenu(), r.left - 120, r.bottom + 4); };
function uiThemeMenu(){ return UITHEMES.map(([k, bg, ac]) => ({l: `<span style="display:inline-flex;gap:4px;margin-right:8px;vertical-align:-2px"><i style="width:12px;height:12px;border-radius:50%;background:${bg};box-shadow:inset 0 0 0 1px rgba(128,128,128,.5)"></i><i style="width:12px;height:12px;border-radius:50%;background:${ac}"></i></span>${t('ui_' + k)}`, chk: uiTheme === k, a: () => setUITheme(k)})); }

/* ---------------- 2. panels: resize, collapse, focus ---------------- */
const UIZ = {v: 1}; let PANEL = {lw: 268, rw: 300, lmin: false, rmin: false, focus: false, thumbs: 200};
try { Object.assign(PANEL, JSON.parse(localStorage.getItem('makeit-panels') || '{}')); } catch(e){}
PANEL.focus = false;
function applyPanels(){
  const app = $('#app'), H = document.documentElement;
  app.style.setProperty('--lw', (PANEL.lmin || PANEL.focus ? 0 : PANEL.lw) + 'px'); app.style.setProperty('--rw', (PANEL.rmin || PANEL.focus ? 0 : PANEL.rw) + 'px');
  H.classList.toggle('lmin', PANEL.lmin || PANEL.focus); H.classList.toggle('rmin', PANEL.rmin || PANEL.focus); H.classList.toggle('focusm', PANEL.focus);
  try { localStorage.setItem('makeit-panels', JSON.stringify(Object.assign({}, PANEL, {focus: false}))); } catch(e){}
  requestAnimationFrame(() => { if (doc) layout(); });
}
function togglePanel(side){ if (PANEL.focus){ PANEL.focus = false; } PANEL[side] = !PANEL[side]; applyPanels(); }
function toggleFocus(){ PANEL.focus = !PANEL.focus; applyPanels(); if (PANEL.focus) toast(t('focusOn')); }
function appFullscreen(){ document.fullscreenElement ? document.exitFullscreen().catch(() => {}) : document.documentElement.requestFullscreen?.().catch(() => {}); }
(function initPanels(){
  const mk = (cls, host, side) => { const d = document.createElement('div'); d.className = 'splitter ' + cls; host.appendChild(d);
    d.addEventListener('pointerdown', ev => { ev.preventDefault(); d.setPointerCapture(ev.pointerId); const sx = ev.clientX, w0 = PANEL[side]; document.body.classList.add('resizing');
      const mv = e => { PANEL[side] = clamp(w0 + (side === 'lw' ? e.clientX - sx : sx - e.clientX) / UIZ.v, 200, 560); applyPanels(); };
      const up = () => { d.removeEventListener('pointermove', mv); d.removeEventListener('pointerup', up); document.body.classList.remove('resizing'); renderPages(); };
      d.addEventListener('pointermove', mv); d.addEventListener('pointerup', up); });
    d.ondblclick = () => { PANEL[side] = side === 'lw' ? 268 : 300; applyPanels(); renderPages(); }; };
  mk('sl', $('#left'), 'lw'); mk('sr', $('#insp'), 'rw');
  $('#ltabs').insertAdjacentHTML('beforeend', `<button class="pmin" data-pm="lmin" data-tip="collapsePanel">${IC.chevL}</button>`);
  $('#rtabs').insertAdjacentHTML('beforeend', `<button class="pmin" data-pm="rmin" data-tip="collapsePanel">${IC.chevR}</button>`);
  $('#work').insertAdjacentHTML('beforeend', `<button class="prest l" data-pm="lmin" data-tip="expandPanel">${IC.chevR}</button><button class="prest r" data-pm="rmin" data-tip="expandPanel">${IC.chevL}</button>`);
  $$('[data-pm]').forEach(b => b.onclick = ev => { ev.stopPropagation(); togglePanel(b.dataset.pm); });
  // collapsible inspector sections
  $('#insp').addEventListener('click', ev => { const h = ev.target.closest('.sec > .h5'); if (!h || ev.target.closest('button,input,select,.seg')) return;
    const key = h.textContent.trim().slice(0, 40); const s = h.parentElement; s.classList.toggle('min'); s.classList.contains('min') ? MINSECS.add(key) : MINSECS.delete(key); });
  applyPanels();
})();
const MINSECS = new Set();
const _renderInspector = renderInspector;
renderInspector = function(){ _renderInspector(); $$('#insp .sec').forEach(s => { const h = s.querySelector(':scope > .h5'); if (h && MINSECS.has(h.textContent.trim().slice(0, 40))) s.classList.add('min'); }); };

/* ---------------- 3. vector tools ---------------- */
const TOOLS2 = [['select', 'select', 'V'], ['direct', 'direct', 'A'], '-', ['@pen', ['pen', 'addA', 'delA', 'convA']], ['pencil', 'pencil', 'N'], ['text', 'text', 'T'], ['frame', 'frame', 'F'],
  ['rect', 'rect', 'M'], ['ellipse', 'ellipse', 'L'], ['poly', 'poly', 'Y'], ['line', 'line', '\\'], '-', ['rotate', 'rotateT', 'R'], ['gradient', 'gradient', 'G'], ['eyedrop', 'eyedrop', 'I'], '-', ['hand', 'hand', 'H'], ['zoom', 'zoom', 'Z']];
const PENTOOLS = {pen: ['pen', 'P'], addA: ['penAdd', '='], delA: ['penDel', '−'], convA: ['penConv', 'Shift+C']};
let penVariant = 'pen';
renderTools = function(){
  $('#tools').innerHTML = TOOLS2.map(x => {
    if (x === '-') return '<hr>';
    if (x[0] === '@pen'){ const on = PENTOOLS[tool] ? tool : penVariant; return `<button data-tool="${on}" data-grp="pen" class="sub ${PENTOOLS[tool] ? 'on' : ''}" data-tip="tool_${on}">${IC[PENTOOLS[on][0]]}</button>`; }
    return `<button data-tool="${x[0]}" class="${tool === x[0] ? 'on' : ''}${x[0] === 'poly' ? ' sub' : ''}" data-tip="tool_${x[0]}">${IC[x[1]]}</button>`;
  }).join('') + `<div class="tsp"></div><button data-pm2="lmin" data-tip="toggleLeft">${IC.sideL}</button><button data-pm2="rmin" data-tip="toggleRight">${IC.sideR}</button><button data-pm2="focus" data-tip="focusMode">${IC.focus}</button>`;
  $$('#tools [data-tool]').forEach(b => {
    let lp; const openGrp = () => { const r = b.getBoundingClientRect();
      if (b.dataset.grp === 'pen') showMenu(Object.entries(PENTOOLS).map(([k, [ic, key]]) => ({l: t('tool_' + k).replace(/\s*\(.*\)$/, ''), ic, k: key, chk: tool === k, a: () => { penVariant = k; setTool(k); }})), r.right + 6, r.top);
      else if (b.dataset.tool === 'poly') showMenu(['triangle', 'diamond', 'hexagon', 'star', 'arrow', 'chevron', 'parallelogram'].map(k => ({l: t('sh_' + k), chk: polyKind === k, a: () => { polyKind = k; setTool('poly'); }})), r.right + 6, r.top); };
    b.onclick = () => setTool(b.dataset.tool);
    if (b.classList.contains('sub')){ b.oncontextmenu = ev => { ev.preventDefault(); openGrp(); }; b.onpointerdown = () => { lp = setTimeout(openGrp, 420); }; b.onpointerup = b.onpointerleave = () => clearTimeout(lp); }
  });
  $$('#tools [data-pm2]').forEach(b => b.onclick = () => b.dataset.pm2 === 'focus' ? toggleFocus() : togglePanel(b.dataset.pm2));
};
const DRAWTOOLS = ['text', 'rect', 'ellipse', 'line', 'poly', 'frame', 'pen', 'pencil', 'addA', 'delA', 'convA', 'gradient'];
setTool = function(k){
  if (editingId) finishEdit();
  if (tool === 'pen' && k !== 'pen' && pen) finishPen(false);
  if (k !== 'eyedrop') eyeLoaded = false;
  if (cropId && k !== 'select') exitCrop();
  tool = k; if (PENTOOLS[k]) penVariant = k;
  renderTools();
  vp.classList.toggle('draw', DRAWTOOLS.includes(k)); vp.classList.toggle('hand', k === 'hand'); vp.classList.toggle('ztool', k === 'zoom');
  vp.classList.toggle('eyet', k === 'eyedrop'); vp.classList.toggle('rott', k === 'rotate');
  status(); drawOverlay();
};

/* path geometry helpers (normalized pts ↔ absolute doc coords) */
function tfp(e, x, y, inv){
  const cx = e.x + e.w / 2, cy = e.y + e.h / 2, a = (e.rot || 0) * Math.PI / 180 * (inv ? -1 : 1), c = Math.cos(a), s = Math.sin(a);
  let dx = x - cx, dy = y - cy;
  if (!inv){ if (e.flipX) dx = -dx; if (e.flipY) dy = -dy; return {x: cx + dx * c - dy * s, y: cy + dx * s + dy * c}; }
  let X = dx * c - dy * s, Y = dx * s + dy * c; if (e.flipX) X = -X; if (e.flipY) Y = -Y; return {x: cx + X, y: cy + Y};
}
function absPts(e){ return (e.pts || []).map(p => { const o = {s: p.s}; const A = tfp(e, e.x + p.x * e.w, e.y + p.y * e.h); o.x = A.x; o.y = A.y;
  if (p.ix != null){ const B = tfp(e, e.x + p.ix * e.w, e.y + p.iy * e.h); o.ix = B.x; o.iy = B.y; } if (p.ox != null){ const B = tfp(e, e.x + p.ox * e.w, e.y + p.oy * e.h); o.ox = B.x; o.oy = B.y; } return o; }); }
const bez = (p0, p1, p2, p3, t) => { const u = 1 - t; return u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3; };
function segs(pts, closed){ const out = []; for (let i = 1; i < pts.length; i++) out.push([i - 1, i]); if (closed && pts.length > 2) out.push([pts.length - 1, 0]); return out; }
function samplePts(pts, closed, n = 24){ const out = []; if (pts.length === 1) return [{x: pts[0].x, y: pts[0].y}];
  segs(pts, closed).forEach(([i, j]) => { const a = pts[i], b = pts[j]; for (let k = 0; k <= n; k++){ const tt = k / n; out.push({x: bez(a.x, a.ox ?? a.x, b.ix ?? b.x, b.x, tt), y: bez(a.y, a.oy ?? a.y, b.iy ?? b.y, b.y, tt), seg: i, t: tt}); } }); return out; }
function setFromAbs(e, apts){
  // convert absolute points into the element's unrotated local frame, then fit the box
  const loc = apts.map(p => { const o = {s: p.s}; const A = tfp(e, p.x, p.y, true); o.x = A.x; o.y = A.y;
    if (p.ix != null){ const B = tfp(e, p.ix, p.iy, true); o.ix = B.x; o.iy = B.y; } if (p.ox != null){ const B = tfp(e, p.ox, p.oy, true); o.ox = B.x; o.oy = B.y; } return o; });
  const sm = samplePts(loc, e.closed); let x1 = Math.min(...sm.map(p => p.x)), y1 = Math.min(...sm.map(p => p.y)), x2 = Math.max(...sm.map(p => p.x)), y2 = Math.max(...sm.map(p => p.y));
  let w = x2 - x1, h = y2 - y1; if (w < 1){ x1 -= 0.5; w = 1; } if (h < 1){ y1 -= 0.5; h = 1; }
  const lc = {x: x1 + w / 2, y: y1 + h / 2}, ac = tfp(e, lc.x, lc.y); // new centre in absolute space
  const nx = ac.x - w / 2, ny = ac.y - h / 2, ox = lc.x - w / 2, oy = lc.y - h / 2;
  e.pts = loc.map(p => { const o = {x: (p.x - ox) / w, y: (p.y - oy) / h}; if (p.s) o.s = true; if (p.ix != null){ o.ix = (p.ix - ox) / w; o.iy = (p.iy - oy) / h; } if (p.ox != null){ o.ox = (p.ox - ox) / w; o.oy = (p.oy - oy) / h; } return o; });
  const R = v => Math.round(v * 100) / 100; e.x = R(nx); e.y = R(ny); e.w = R(w); e.h = R(h);
}
function makePath(apts, closed, opts){
  const e = base('path', Object.assign({x: 0, y: 0, w: 1, h: 1, pts: [], closed: !!closed, fill: closed ? 'accent' : null, stroke: 'text', strokeW: 4, cap: 'round', join: 'round'}, opts || {}));
  setFromAbs(e, apts); e.x = Math.round(e.x * 100) / 100; e.y = Math.round(e.y * 100) / 100; return e;
}
let pen = null, xdrag = null, pathEditId = null, eyeLoaded = false, cropId = null;
function finishPen(closed){
  if (!pen) return; const p = pen; pen = null;
  if (p.pts.length >= 2){ const e = makePath(p.pts, closed); els().push(e); renderStage(); setSel([e.id]); renderLayers(); commit(); pathEditId = null; }
  drawOverlay();
}
const near = (a, b, px = 9) => Math.hypot(a.x - b.x, a.y - b.y) * S < px;
function hitSegment(e, p){ const ap = absPts(e), sm = samplePts(ap, e.closed, 40); let best_ = null; sm.forEach(q => { const d = Math.hypot(q.x - p.x, q.y - p.y); if (!best_ || d < best_.d) best_ = {d, seg: q.seg, t: q.t}; }); return best_ && best_.d * S < 9 ? best_ : null; }
function splitAt(e, seg, tt){
  const ap = absPts(e), i = seg, j = (seg + 1) % ap.length, A = ap[i], B = ap[j];
  const P0 = {x: A.x, y: A.y}, P1 = {x: A.ox ?? A.x, y: A.oy ?? A.y}, P2 = {x: B.ix ?? B.x, y: B.iy ?? B.y}, P3 = {x: B.x, y: B.y}, L = (a, b) => ({x: a.x + (b.x - a.x) * tt, y: a.y + (b.y - a.y) * tt});
  const P01 = L(P0, P1), P12 = L(P1, P2), P23 = L(P2, P3), P012 = L(P01, P12), P123 = L(P12, P23), M = L(P012, P123);
  const curved = A.ox != null || B.ix != null;
  const np = {x: M.x, y: M.y}; if (curved){ A.ox = P01.x; A.oy = P01.y; B.ix = P23.x; B.iy = P23.y; np.ix = P012.x; np.iy = P012.y; np.ox = P123.x; np.oy = P123.y; np.s = true; }
  ap.splice(i + 1, 0, np); setFromAbs(e, ap);
}
function convertPoint(e, i){
  const ap = absPts(e), p = ap[i];
  if (p.ix != null || p.ox != null){ delete p.ix; delete p.iy; delete p.ox; delete p.oy; delete p.s; }
  else { const pr = ap[(i - 1 + ap.length) % ap.length], nx = ap[(i + 1) % ap.length]; const dx = (nx.x - pr.x) / 6, dy = (nx.y - pr.y) / 6; p.ix = p.x - dx; p.iy = p.y - dy; p.ox = p.x + dx; p.oy = p.y + dy; p.s = true; }
  setFromAbs(e, ap);
}
function pathTarget(){ const l = selEls(); return l.length === 1 && l[0].type === 'path' && !l[0].locked ? l[0] : null; }
function pathEditing(){ const e = pathTarget(); return e && (['direct', 'pen', 'addA', 'delA', 'convA'].includes(tool) || pathEditId === e.id) ? e : null; }
const _drawOverlay = drawOverlay;
drawOverlay = function(extra){
  _drawOverlay(extra);
  const parts = [], sw = 1.5 / S, r = 4.5 / S;
  const e = pathEditing();
  if (e && !pen){
    const ap = absPts(e);
    parts.push(`<path d="${MK.pathD(ap.map(p => ({x: p.x, y: p.y, ix: p.ix, iy: p.iy, ox: p.ox, oy: p.oy})), 1, 1, e.closed)}" fill="none" stroke="#3B9EFF" stroke-width="${sw}"/>`);
    ap.forEach((p, i) => {
      if (p.ix != null) parts.push(`<line x1="${p.x}" y1="${p.y}" x2="${p.ix}" y2="${p.iy}" stroke="#3B9EFF" stroke-width="${sw}"/><circle class="ph" data-i="${i}" data-k="i" cx="${p.ix}" cy="${p.iy}" r="${r}" fill="#fff" stroke="#3B9EFF" stroke-width="${sw}"/>`);
      if (p.ox != null) parts.push(`<line x1="${p.x}" y1="${p.y}" x2="${p.ox}" y2="${p.oy}" stroke="#3B9EFF" stroke-width="${sw}"/><circle class="ph" data-i="${i}" data-k="o" cx="${p.ox}" cy="${p.oy}" r="${r}" fill="#fff" stroke="#3B9EFF" stroke-width="${sw}"/>`);
      parts.push(`<rect class="pa" data-i="${i}" x="${p.x - r}" y="${p.y - r}" width="${2 * r}" height="${2 * r}" fill="${p.s ? '#fff' : '#3B9EFF'}" stroke="#3B9EFF" stroke-width="${sw}"/>`);
    });
  }
  if (pen && pen.pts.length){
    const P_ = pen.pts, last = P_[P_.length - 1];
    parts.push(`<path d="${MK.pathD(P_, 1, 1, false)}" fill="none" stroke="#3B9EFF" stroke-width="${2 * sw}"/>`);
    if (pen.hover && !xdrag) parts.push(`<path d="M${last.x} ${last.y} C${last.ox ?? last.x} ${last.oy ?? last.y} ${pen.hover.x} ${pen.hover.y} ${pen.hover.x} ${pen.hover.y}" fill="none" stroke="#3B9EFF" stroke-width="${sw}" stroke-dasharray="${4 / S} ${3 / S}"/>`);
    P_.forEach((p, i) => { if (p.ox != null) parts.push(`<line x1="${p.ix}" y1="${p.iy}" x2="${p.ox}" y2="${p.oy}" stroke="#3B9EFF" stroke-width="${sw}"/><circle cx="${p.ox}" cy="${p.oy}" r="${r * .8}" fill="#fff" stroke="#3B9EFF" stroke-width="${sw}"/>`);
      parts.push(`<rect x="${p.x - r}" y="${p.y - r}" width="${2 * r}" height="${2 * r}" fill="${i === 0 && pen.hover && near(pen.hover, p) ? '#FFB020' : '#fff'}" stroke="#3B9EFF" stroke-width="${sw}"/>`); });
  }
  if (xdrag && xdrag.svg) parts.push(xdrag.svg);
  if (parts.length) overlay.insertAdjacentHTML('beforeend', `<svg class="pov" width="${doc.w}" height="${doc.h}" viewBox="0 0 ${doc.w} ${doc.h}" style="position:absolute;left:0;top:0;overflow:visible">${parts.join('')}</svg>`);
  if (cropId){ const c = byId(cropId); if (c) overlay.insertAdjacentHTML('beforeend', `<div class="cropbox" style="left:${c.x}px;top:${c.y}px;width:${c.w}px;height:${c.h}px;${c.rot ? `transform:rotate(${c.rot}deg)` : ''}"></div><div class="dims" style="left:${c.x + c.w / 2}px;top:calc(${c.y + c.h}px + 12px / var(--s))">${t('cropHint')}</div>`); }
};
function rdp(pts, eps){ if (pts.length < 3) return pts; let dmax = 0, idx = 0; const a = pts[0], b = pts[pts.length - 1], L = Math.hypot(b.x - a.x, b.y - a.y) || 1e-9;
  for (let i = 1; i < pts.length - 1; i++){ const d = Math.abs((b.y - a.y) * pts[i].x - (b.x - a.x) * pts[i].y + b.x * a.y - b.y * a.x) / L; if (d > dmax){ dmax = d; idx = i; } }
  if (dmax > eps){ const l = rdp(pts.slice(0, idx + 1), eps), r = rdp(pts.slice(idx), eps); return l.slice(0, -1).concat(r); } return [a, b]; }
function smoothPts(P_, closed){ const n = P_.length, g = i => P_[closed ? (i + n) % n : clamp(i, 0, n - 1)];
  return P_.map((p, i) => { const a = g(i - 1), b = g(i + 1), o = {x: p.x, y: p.y, s: true}; if (closed || i > 0){ o.ix = p.x - (b.x - a.x) / 6; o.iy = p.y - (b.y - a.y) / 6; } if (closed || i < n - 1){ o.ox = p.x + (b.x - a.x) / 6; o.oy = p.y + (b.y - a.y) / 6; } return o; }); }
function applyStyleFrom(src, targets){ const st = {}; STYLEKEYS.forEach(k => { if (src[k] !== undefined && k !== 'styleId') st[k] = clone(src[k]); }); targets.forEach(e => { if (e.id === src.id) return; Object.assign(e, clone(st)); if (src.styleId && e.type === 'text') e.styleId = src.styleId; }); }

/* capture-phase pointer handling for the new tools */
vp.addEventListener('pointerdown', ev => {
  if (mode !== 'edit' || ev.button !== 0 || spaceDown) return;
  const p = toDoc(ev), n = elAt(ev), hitA = ev.target.closest && ev.target.closest('.pa'), hitH = ev.target.closest && ev.target.closest('.ph');
  const stop = () => { ev.stopImmediatePropagation(); ev.preventDefault(); vp.setPointerCapture(ev.pointerId); closeMenus(); };
  if (editingId && !(n && n.dataset.id === editingId)) finishEdit();
  // crop mode
  if (cropId){ const c = byId(cropId); if (n && n.dataset.id === cropId){ stop(); xdrag = {kind: 'crop', start: p, px: c.px ?? 50, py: c.py ?? 50}; return; } exitCrop(); }
  // anchor / handle editing on a path
  const pe = pathEditing();
  if (pe && (hitA || hitH)){
    stop(); const i = +(hitA || hitH).dataset.i;
    if (hitA && (tool === 'delA' || (tool === 'pen' && !pen))){ const ap = absPts(pe); if (ap.length > 2){ ap.splice(i, 1); setFromAbs(pe, ap); renderStage(); commit(); } return; }
    if (hitA && tool === 'convA'){ xdrag = {kind: 'conv', e: pe, i, start: p, moved: false}; return; }
    xdrag = {kind: hitA ? 'anchor' : 'handle', e: pe, i, k: hitH ? hitH.dataset.k : null, start: p, ap: absPts(pe)}; return;
  }
  if (pe && (tool === 'addA' || (tool === 'pen' && !pen))){ const h = hitSegment(pe, p); if (h){ stop(); splitAt(pe, h.seg, h.t); renderStage(); commit(); return; } if (tool === 'addA'){ stop(); return; } }
  if (tool === 'delA' || tool === 'convA' || tool === 'addA'){ stop(); if (n){ const e = byId(n.dataset.id); if (e && e.type === 'path'){ setSel([e.id]); } } return; }
  if (tool === 'pen'){
    stop(); let q = {x: p.x, y: p.y};
    if (pen && ev.shiftKey){ const l = pen.pts[pen.pts.length - 1], a = Math.round(Math.atan2(q.y - l.y, q.x - l.x) / (Math.PI / 4)) * Math.PI / 4, d = Math.hypot(q.x - l.x, q.y - l.y); q = {x: l.x + Math.cos(a) * d, y: l.y + Math.sin(a) * d}; }
    if (pen && pen.pts.length >= 2 && near(q, pen.pts[0])){ xdrag = {kind: 'penClose'}; return; }
    if (!pen){ pen = {pts: []}; setSel([]); }
    pen.pts.push(q); xdrag = {kind: 'penHandle', pt: q, start: q}; drawOverlay(); return;
  }
  if (tool === 'pencil'){ stop(); xdrag = {kind: 'pencil', pts: [p]}; return; }
  if (tool === 'gradient'){ stop(); if (!sel.length && n) setSel(expandGroups([n.dataset.id])); if (!sel.length) return; xdrag = {kind: 'grad', start: p}; return; }
  if (tool === 'rotate'){ stop(); if (!sel.length && n) setSel(expandGroups([n.dataset.id])); const list = selEls().filter(e => !e.locked); if (!list.length) return; const b = bbox(list);
    xdrag = {kind: 'rot', c: {x: b.x + b.w / 2, y: b.y + b.h / 2}, a0: Math.atan2(p.y - b.y - b.h / 2, p.x - b.x - b.w / 2), orig: clone(list)}; return; }
  if (tool === 'eyedrop'){ stop(); if (!n) { eyeLoaded = false; STYLECLIP = null; toast(t('eyeCleared')); return; } const src = byId(n.dataset.id); if (!src) return;
    if (eyeLoaded && STYLECLIP){ const tg = byId(n.dataset.id); Object.assign(tg, clone(STYLECLIP)); renderStage(); commit(); return; }
    if (sel.length && !sel.includes(src.id)){ applyStyleFrom(src, selEls()); renderStage(); renderInspector(); commit(); toast(t('styleApplied')); return; }
    STYLECLIP = {}; STYLEKEYS.forEach(k => { if (src[k] !== undefined && k !== 'styleId') STYLECLIP[k] = clone(src[k]); }); eyeLoaded = true; toast(t('styleLoaded')); return; }
  if (tool === 'select' && pathEditId && !(n && n.dataset.id === pathEditId)) { pathEditId = null; }
}, true);
vp.addEventListener('pointermove', ev => {
  if (mode !== 'edit') return; const p = toDoc(ev);
  if (tool === 'pen' && pen && !xdrag){ pen.hover = p; drawOverlay(); return; }
  if (!xdrag) return; ev.stopImmediatePropagation();
  const x = xdrag, dx = p.x - (x.start?.x || 0), dy = p.y - (x.start?.y || 0);
  if (x.kind === 'penHandle'){ if (Math.hypot(dx, dy) * S > 3){ const q = x.pt; q.ox = p.x; q.oy = p.y; q.ix = 2 * q.x - p.x; q.iy = 2 * q.y - p.y; q.s = true; } drawOverlay(); }
  else if (x.kind === 'pencil'){ const l = x.pts[x.pts.length - 1]; if (Math.hypot(p.x - l.x, p.y - l.y) * S > 2) x.pts.push(p); x.svg = `<polyline points="${x.pts.map(q => q.x + ',' + q.y).join(' ')}" fill="none" stroke="#3B9EFF" stroke-width="${2 / S}"/>`; drawOverlay(); }
  else if (x.kind === 'grad'){ x.svg = `<line x1="${x.start.x}" y1="${x.start.y}" x2="${p.x}" y2="${p.y}" stroke="#FF3EA5" stroke-width="${2 / S}"/><circle cx="${x.start.x}" cy="${x.start.y}" r="${5 / S}" fill="#fff" stroke="#FF3EA5"/><circle cx="${p.x}" cy="${p.y}" r="${5 / S}" fill="#FF3EA5"/>`; x.end = p; drawOverlay(); }
  else if (x.kind === 'rot'){ let d = (Math.atan2(p.y - x.c.y, p.x - x.c.x) - x.a0) * 180 / Math.PI; if (ev.shiftKey) d = Math.round(d / 15) * 15; const r = d * Math.PI / 180;
    x.orig.forEach(o => { const e = byId(o.id), cx = o.x + o.w / 2 - x.c.x, cy = o.y + o.h / 2 - x.c.y; e.x = Math.round(x.c.x + cx * Math.cos(r) - cy * Math.sin(r) - o.w / 2); e.y = Math.round(x.c.y + cx * Math.sin(r) + cy * Math.cos(r) - o.h / 2); let a = Math.round((o.rot || 0) + d) % 360; if (a > 180) a -= 360; if (a < -180) a += 360; e.rot = a; });
    renderStage(); drawOverlay(`<div class="dims" style="left:${x.c.x}px;top:${x.c.y}px">${Math.round(d)}°</div>`); }
  else if (x.kind === 'anchor' || x.kind === 'handle'){
    const ap = clone(x.ap), q = ap[x.i];
    if (x.kind === 'anchor'){ q.x += dx; q.y += dy; if (q.ix != null){ q.ix += dx; q.iy += dy; } if (q.ox != null){ q.ox += dx; q.oy += dy; } }
    else { const k = x.k; q[k + 'x'] = p.x; q[k + 'y'] = p.y; if (q.s && !ev.altKey){ const o = k === 'i' ? 'o' : 'i'; if (q[o + 'x'] != null){ const L = Math.hypot(q[o + 'x'] - q.x, q[o + 'y'] - q.y), a = Math.atan2(q.y - p.y, q.x - p.x); q[o + 'x'] = q.x + Math.cos(a) * L; q[o + 'y'] = q.y + Math.sin(a) * L; } } else if (ev.altKey) delete q.s; }
    const e = x.e; const keep = {x: e.x, y: e.y, w: e.w, h: e.h, pts: e.pts}; setFromAbs(e, ap); renderStage(); x.dirty = true; }
  else if (x.kind === 'conv'){ if (Math.hypot(dx, dy) * S > 3){ x.moved = true; const ap = absPts(x.e), q = ap[x.i]; q.ox = p.x; q.oy = p.y; q.ix = 2 * q.x - p.x; q.iy = 2 * q.y - p.y; q.s = true; setFromAbs(x.e, ap); renderStage(); } }
  else if (x.kind === 'crop'){ const c = byId(cropId); const k = 100 / Math.max(40, Math.min(c.w, c.h)) * 1.2; c.px = clamp(Math.round(x.px - dx * k * 100 / (c.zoom || 100)), 0, 100); c.py = clamp(Math.round(x.py - dy * k * 100 / (c.zoom || 100)), 0, 100); renderStage(); }
}, true);
vp.addEventListener('pointerup', ev => {
  if (!xdrag) return; ev.stopImmediatePropagation(); const x = xdrag; xdrag = null;
  if (x.kind === 'penClose'){ finishPen(true); return; }
  if (x.kind === 'penHandle'){ drawOverlay(); return; }
  if (x.kind === 'pencil'){ if (x.pts.length < 2){ drawOverlay(); return; } let s_ = rdp(x.pts, 2.2 / S); const closed = s_.length > 3 && near(s_[0], s_[s_.length - 1], 14); if (closed) s_ = s_.slice(0, -1);
    const e = makePath(smoothPts(s_, closed), closed, {fill: null, stroke: 'text', strokeW: 5}); els().push(e); renderStage(); setSel([e.id]); renderLayers(); commit(); return; }
  if (x.kind === 'grad'){ if (x.end && Math.hypot(x.end.x - x.start.x, x.end.y - x.start.y) * S > 8){ const a = Math.round(Math.atan2(x.end.y - x.start.y, x.end.x - x.start.x) * 180 / Math.PI + 90);
      selEls().forEach(e => { if (e.type === 'text' && !e.fill) e.gradText = {on: true, c1: e.gradText?.c1 || 'accent', c2: e.gradText?.c2 || 'accent2', a}; else { e.fill = e.fill || 'accent'; e.fill2 = e.fill2 || 'accent2'; e.gAngle = (a + 360) % 360; } }); renderStage(); renderInspector(); commit(); }
    drawOverlay(); return; }
  if (x.kind === 'conv'){ if (!x.moved){ convertPoint(x.e, x.i); } renderStage(); commit(); return; }
  if (x.kind === 'crop'){ commit(); renderInspector(); return; }
  renderStage(); renderInspector(); renderToolbar(); commit();
}, true);
vp.addEventListener('dblclick', ev => {
  if (mode !== 'edit') return;
  if (tool === 'pen' && pen){ ev.stopImmediatePropagation(); if (pen.pts.length > 1) pen.pts.pop(); finishPen(false); return; }
  const n = elAt(ev), e = n && byId(n.dataset.id);
  if (e && e.type === 'path' && !e.locked){ ev.stopImmediatePropagation(); setSel([e.id]); pathEditId = e.id; drawOverlay(); toast(t('pathEditHint')); }
  if (e && e.type === 'image' && ev.altKey){ ev.stopImmediatePropagation(); enterCrop(e.id); }
}, true);
vp.addEventListener('wheel', ev => { if (!cropId) return; const n = elAt(ev); if (!n || n.dataset.id !== cropId) return; ev.preventDefault(); ev.stopImmediatePropagation(); const c = byId(cropId); c.zoom = clamp((c.zoom || 100) + (ev.deltaY < 0 ? 6 : -6), 100, 400); renderStage(); commitSoon(); }, {passive: false, capture: true});
function enterCrop(id){ cropId = id; setSel([id]); toast(t('cropHint')); drawOverlay(); }
function exitCrop(){ if (!cropId) return; cropId = null; renderInspector(); drawOverlay(); }

/* keyboard: new shortcuts (capture so they win over the older map) */
addEventListener('keydown', ev => {
  if (ev.shiftKey && ev.code === 'KeyR') return;
  if ($('#present').classList.contains('on') || $('#dlg').classList.contains('on') || $('#start').classList.contains('on') || mode !== 'edit') return;
  const a = document.activeElement; if (editingId || (a && (['INPUT', 'SELECT', 'TEXTAREA'].includes(a.tagName) || a.isContentEditable))) return;
  const mod = ev.ctrlKey || ev.metaKey, k = ev.key;
  const H = () => { ev.preventDefault(); ev.stopImmediatePropagation(); };
  if (pen && (k === 'Enter' || k === 'Escape')){ H(); finishPen(false); return; }
  if (cropId && (k === 'Enter' || k === 'Escape')){ H(); exitCrop(); return; }
  if (pathEditId && k === 'Escape'){ H(); pathEditId = null; drawOverlay(); return; }
  if (eyeLoaded && k === 'Escape'){ H(); eyeLoaded = false; STYLECLIP = null; toast(t('eyeCleared')); return; }
  if (k === 'Tab' && !mod){ H(); ev.shiftKey ? togglePanel('rmin') : toggleFocus(); return; }
  if (k === 'F11'){ H(); appFullscreen(); return; }
  if (mod && (k === 'e' || k === 'E')){ H(); openExport(); return; }
  if (mod && ev.altKey && (k === 'i' || k === 'I')){ H(); pickPDF(); return; }
  if (mod) return;
  const map = {p: 'pen', P: 'pen', n: 'pencil', N: 'pencil', i: 'eyedrop', I: 'eyedrop', g: 'gradient', G: 'gradient', r: 'rotate', R: 'rotate', y: 'poly', Y: 'poly', '=': 'addA', '+': 'addA', '-': 'delA', '_': 'delA'};
  if (ev.shiftKey && (k === 'C' || k === 'c')){ H(); setTool('convA'); return; }
  if (map[k]){ H(); setTool(map[k]); }
}, true);

/* ---------------- 4. image extras ---------------- */
async function loadImg(src){ return new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = src; }); }
async function removeBg(e, tol){
  const im = await loadImg(MK.url(e.asset)); const c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight; const g = c.getContext('2d'); g.drawImage(im, 0, 0);
  const W = c.width, H = c.height, d = g.getImageData(0, 0, W, H), px = d.data, seen = new Uint8Array(W * H), q = [];
  const corners = [[0, 0], [W - 1, 0], [0, H - 1], [W - 1, H - 1]].map(([x, y]) => (y * W + x) * 4); const ref = [0, 1, 2].map(k => corners.reduce((s, i) => s + px[i + k], 0) / 4);
  const ok = i => { const o = i * 4; return Math.hypot(px[o] - ref[0], px[o + 1] - ref[1], px[o + 2] - ref[2]) <= tol; };
  for (let x = 0; x < W; x++){ q.push(x, (H - 1) * W + x); } for (let y = 0; y < H; y++){ q.push(y * W, y * W + W - 1); }
  while (q.length){ const i = q.pop(); if (seen[i] || !ok(i)) continue; seen[i] = 1; px[i * 4 + 3] = 0; const x = i % W, y = (i / W) | 0; if (x > 0) q.push(i - 1); if (x < W - 1) q.push(i + 1); if (y > 0) q.push(i - W); if (y < H - 1) q.push(i + W); }
  for (let i = 0; i < W * H; i++){ if (seen[i]) continue; const x = i % W, y = (i / W) | 0; let n = 0; if (x > 0 && seen[i - 1]) n++; if (x < W - 1 && seen[i + 1]) n++; if (y > 0 && seen[i - W]) n++; if (y < H - 1 && seen[i + W]) n++; if (n) px[i * 4 + 3] = Math.round(px[i * 4 + 3] * (1 - n * 0.2)); }
  g.putImageData(d, 0, 0); const id = uid('a'), du = c.toDataURL('image/png'); doc.assets[id] = du; MK.addAsset(id, du); e.origAsset = e.origAsset || e.asset; e.asset = id; e.fit = 'contain'; renderStage(); commit(); renderInspector(); renderImages();
}
function setAsBackground(e){ Object.assign(e, {x: 0, y: 0, w: doc.w, h: doc.h, rot: 0, radius: 0, mask: null, locked: true}); const P_ = page(); P_.elements = [e, ...P_.elements.filter(x => x.id !== e.id)]; renderStage(); renderLayers(); commit(); }
async function assetInfo(id){ const d = allAssets()[id] || ''; const im = await loadImg(MK.url(id)).catch(() => null); return {w: im ? im.naturalWidth : 0, h: im ? im.naturalHeight : 0, kb: Math.round(d.length * 0.75 / 1024)}; }
function downloadAsset(id, name){ const d = allAssets()[id]; if (!d) return; fetch(MK.url(id)).then(r => r.blob()).then(b => download((name || 'image') + (b.type.includes('png') ? '.png' : b.type.includes('svg') ? '.svg' : '.jpg'), b)); }
const _renderDesign = renderDesign;
renderDesign = function(){
  _renderDesign();
  const list = selEls(); if (list.length !== 1) return; const e = list[0], p = $('#p-design');
  if (e.type === 'image'){
    const sec = document.createElement('div'); sec.className = 'sec';
    sec.innerHTML = `<div class="h5">${t('imgTools')}</div>
      <div class="r"><label>${t('mask')}</label></div><div class="grid g6 maskg">${['', 'circle', 'rounded', 'arch', 'hexagon', 'triangle', 'diamond', 'star', 'leaf', 'blob'].map(m => `<button class="pb ${(e.mask || '') === m ? 'on' : ''}" data-mask="${m}" data-tip="mask_${m || 'none'}"><span style="width:15px;height:15px;background:currentColor;${m ? `clip-path:${MK.MASK[m]}` : 'opacity:.35'}"></span></button>`).join('')}</div>
      <div class="grid g2" style="margin-top:8px"><button class="pb" data-ia="crop">${IC.crop}${t('cropMode')}</button><button class="pb" data-ia="bg">${IC.bgset}${t('setAsBg')}</button>
      <button class="pb" data-ia="rmbg">${IC.magic}${t('removeBg')}</button>${e.origAsset ? `<button class="pb" data-ia="orig">${IC.restore}${t('restoreOrig')}</button>` : `<button class="pb" data-ia="save">${IC.download}${t('saveImg')}</button>`}</div>
      <div class="r" style="margin-top:8px"><label>${t('bgTol')}</label><input type="range" id="rmTol" min="5" max="120" value="40"><span class="rv" id="rmTolV">40</span></div>
      <div class="r"><label>${t('sepia')}</label>${rng('f_sep', (e.filters || {}).sep || 0, 0, 100, 1)}</div><div class="r"><label>${t('invert')}</label>${rng('f_inv', (e.filters || {}).inv || 0, 0, 100, 1)}</div>
      <div class="r"><label>${t('vignette')}</label>${rng('vignette', e.vignette || 0, 0, 0.9, 0.01)}</div>
      <div class="r"><label>${t('tint')}</label></div>${sw('tint', e.tint, true)}${e.tint ? `<div class="r" style="margin-top:8px"><label>${t('tintMode')}</label>${sel_('tintBlend', e.tintBlend || 'color', [['color', 'Duotone'], ['multiply', 'Multiply'], ['screen', 'Screen'], ['overlay', 'Overlay'], ['soft-light', 'Soft light']])}</div><div class="r"><label>${t('opacity')}</label>${rng('tintO', e.tintO ?? 1, 0, 1, 0.01)}</div>` : ''}
      <p class="hint" id="imgInfo" style="margin-top:8px"></p>`;
    const anchor = [...p.querySelectorAll('.sec')].find(s => s.querySelector('.thumbp')); (anchor || p.firstElementChild).after(sec);
    bindInsp(sec, 'el');
    sec.querySelectorAll('[data-mask]').forEach(b => b.onclick = () => { e.mask = b.dataset.mask || null; renderStage(); commit(); renderInspector(); });
    const tol = sec.querySelector('#rmTol'); tol.oninput = () => sec.querySelector('#rmTolV').textContent = tol.value;
    sec.querySelectorAll('[data-ia]').forEach(b => b.onclick = async () => { const a = b.dataset.ia;
      if (a === 'crop') enterCrop(e.id); if (a === 'bg') setAsBackground(e); if (a === 'save') downloadAsset(e.asset, e.name || 'image');
      if (a === 'orig'){ e.asset = e.origAsset; delete e.origAsset; renderStage(); commit(); renderInspector(); }
      if (a === 'rmbg'){ busy(true, t('removeBg')); try { await removeBg(e, +tol.value); } catch(err){ toast(t('exportFail')); } busy(false); } });
    if (e.asset) assetInfo(e.asset).then(i => { const el = $('#imgInfo'); if (el) el.textContent = `${i.w} × ${i.h} px · ${i.kb} KB${e.caption ? ' · ' + e.caption : ''}`; });
  }
  if (e.type === 'path'){
    const sec = document.createElement('div'); sec.className = 'sec';
    sec.innerHTML = `<div class="h5">${t('vectorPath')}<span style="text-transform:none;letter-spacing:0">${(e.pts || []).length} ${t('points')}</span></div>
      <div class="r">${seg('closed', !!e.closed, [[false, t('openPath')], [true, t('closedPath')]])}</div>
      <div class="r"><label>${t('lineCap')}</label>${seg('cap', e.cap || 'round', [['butt', 'Butt'], ['round', 'Round'], ['square', 'Square']])}</div>
      <div class="r"><label>${t('lineJoin')}</label>${seg('join', e.join || 'round', [['miter', 'Miter'], ['round', 'Round'], ['bevel', 'Bevel']])}</div>
      <div class="r"><label>${t('dash')}</label>${seg('dash', e.dash || '', [['', '——'], ['dash', '- - -'], ['dot', '· · ·']])}</div>
      <div class="grid g2" style="margin-top:6px"><button class="pb" data-pa="edit">${IC.direct}${t('editPoints')}</button><button class="pb" data-pa="smooth">${IC.pencil}${t('smoothPath')}</button><button class="pb" data-pa="corner">${IC.poly}${t('cornerPath')}</button><button class="pb" data-pa="simplify">${IC.magic}${t('simplifyPath')}</button></div>
      <p class="hint" style="margin-top:8px">${t('pathHint')}</p>`;
    p.children[1] ? p.children[1].after(sec) : p.appendChild(sec);
    sec.querySelectorAll('.seg button[data-k]').forEach(b => b.onclick = () => { const k = b.dataset.k, v = b.dataset.v; e[k] = k === 'closed' ? v === 'true' : (v || null); if (k === 'closed' && e.closed && !e.fill) e.fill = 'accent'; renderStage(); commit(); renderInspector(); });
    sec.querySelectorAll('input[type=range]').forEach(i => { i.oninput = () => { e[i.dataset.k] = +i.value; renderStage(); sec.querySelector(`[data-rv="${i.dataset.k}"]`).textContent = i.value; }; i.onchange = commit; });
    sec.querySelectorAll('[data-pa]').forEach(b => b.onclick = () => { const a = b.dataset.pa, ap = absPts(e);
      if (a === 'edit'){ pathEditId = e.id; setTool('direct'); return; }
      if (a === 'smooth') setFromAbs(e, smoothPts(ap.map(q => ({x: q.x, y: q.y})), e.closed));
      if (a === 'corner') setFromAbs(e, ap.map(q => ({x: q.x, y: q.y})));
      if (a === 'simplify'){ const s_ = rdp(samplePts(ap, false, 8), 3); setFromAbs(e, smoothPts(s_.map(q => ({x: q.x, y: q.y})), false)); }
      renderStage(); commit(); renderInspector(); });
  }
};
// eyedropper buttons next to every swatch row
const _sw = sw;
sw = function(key, val, none, extra){ const h = _sw(key, val, none, extra); return window.EyeDropper ? h.replace(/<\/div>$/, `<button class="ey" data-ey="${key}" data-tip="pickColor">${IC.eyedrop}</button></div>`) : h; };
document.addEventListener('click', async ev => { const b = ev.target.closest('[data-ey]'); if (!b) return; ev.stopPropagation();
  try { const r = await new window.EyeDropper().open(); const k = b.dataset.ey; if (b.closest('#p-docu')) docProp(k, r.sRGBHex); else { setProp(k, r.sRGBHex); commit(); renderInspector(); } } catch(e){} }, true);

/* multi-image placement */
async function placeImages(added, at){
  if (added.length <= 1){ if (added.length) addEls([mkImage(added[0].id, fitBox(added[0].w, added[0].h, at))]); return; }
  const how = await choose(t('placeImages').replace('{n}', added.length), [['grid', t('pl_grid')], ['pages', t('pl_pages')], ['carousel', t('pl_carousel')], ['stack', t('pl_stack')]]);
  if (!how) return;
  if (how === 'stack') addEls(added.map((a, i) => { const b = fitBox(a.w, a.h, at ? {x: at.x + i * 30, y: at.y + i * 30} : null); b.x += at ? 0 : i * 30; b.y += at ? 0 : i * 30; return mkImage(a.id, b); }));
  if (how === 'carousel'){ const c = mkCarousel(); c.assets = added.map(a => a.id); addEls([c]); }
  if (how === 'grid'){ const G = doc.grid, n = added.length, cols = Math.ceil(Math.sqrt(n * doc.w / doc.h)), rows = Math.ceil(n / cols), gap = 24, W = doc.w - G.left - G.right, H = doc.h - G.top - G.bottom;
    const cw = (W - gap * (cols - 1)) / cols, ch = (H - gap * (rows - 1)) / rows; addEls(added.map((a, i) => mkImage(a.id, {x: G.left + (i % cols) * (cw + gap), y: G.top + Math.floor(i / cols) * (ch + gap), w: cw, h: ch}))); }
  if (how === 'pages'){ const at0 = isMaster() ? doc.pages.length : cur + 1; added.forEach((a, i) => { const e = mkImage(a.id, {x: 0, y: 0, w: doc.w, h: doc.h}); e.radius = 0; doc.pages.splice(at0 + i, 0, {id: uid('p'), bg: 'bg', elements: [e]}); }); cur = at0; sel = []; renderAll(); commit(); }
}
function choose(title, opts){ return new Promise(res => { const d = $('#dlg'), b = d.querySelector('.box');
  b.innerHTML = `<h3>${esc(title)}</h3><div class="chlist">${opts.map(([k, l]) => `<button class="btn" data-c="${k}">${l}</button>`).join('')}</div><div class="acts"><button class="btn" data-c="">${t('cancel')}</button></div>`; d.classList.add('on');
  b.onclick = ev => { const x = ev.target.closest('[data-c]'); if (!x) return; d.classList.remove('on'); res(x.dataset.c || null); }; d.onclick = ev => { if (ev.target === d){ d.classList.remove('on'); res(null); } }; }); }
// override file input + drop to support PDF and multi-image placement
$('#fImg').setAttribute('accept', 'image/*,application/pdf,video/*');
$('#fImg').addEventListener('change', async ev => {
  const files = [...ev.target.files]; const pdfs = files.filter(f => f.type === 'application/pdf' || /\.pdf$/i.test(f.name)), vids = files.filter(f => f.type.startsWith('video/'));
  const tgt = pickCtx?.id ? byId(pickCtx.id) : null;
  if (tgt && (pdfs.length || vids.length || tgt.type === 'video')){ ev.stopImmediatePropagation(); pickCtx = null; if (pdfs.length) await relinkPDF(tgt, pdfs[0]); else if (vids.length) await importVideo(vids[0], null, tgt); else if (files[0]) await videoToImage(tgt, files[0]); return; }
  if (vids.length){ ev.stopImmediatePropagation(); pickCtx = null; for (const f of vids) await importVideo(f); return; }
  if (!pdfs.length && (files.length < 2 || pickCtx?.id)) return; // original handler covers single image / frame fill
  ev.stopImmediatePropagation(); for (const f of pdfs) await importPDF(f);
  const imgs = files.filter(f => f.type.startsWith('image/')); const added = []; for (const f of imgs){ const a = await ingest(f); if (a) added.push(a); } pickCtx = null; await placeImages(added); renderImages();
}, true);
vp.addEventListener('dragover', ev => { const ty = [...ev.dataTransfer.types]; if (ty.includes('text/x-remote')){ ev.preventDefault(); vp.classList.add('drop'); } }, true);
vp.addEventListener('drop', async ev => {
  const ty = [...ev.dataTransfer.types]; const p = toDoc(ev);
  if (ty.includes('text/x-remote')){ ev.preventDefault(); ev.stopImmediatePropagation(); vp.classList.remove('drop'); const r = JSON.parse(ev.dataTransfer.getData('text/x-remote')); const n = elAt(ev), te = n && byId(n.dataset.id); await importRemote(r, p, te && ['image', 'carousel', 'compare'].includes(te.type) ? te : null); return; }
  const files = [...ev.dataTransfer.files]; if (!files.length) return;
  const pdfs = files.filter(f => f.type === 'application/pdf'), imgs = files.filter(f => f.type.startsWith('image/')), vids = files.filter(f => f.type.startsWith('video/'));
  if (vids.length){ ev.preventDefault(); ev.stopImmediatePropagation(); vp.classList.remove('drop'); $$('.dropt').forEach(x => x.classList.remove('dropt'));
    const n0 = elAt(ev), te = n0 && byId(n0.dataset.id);
    if (te && ['carousel', 'compare', 'gallery'].includes(te.type)){ for (const f of vids){ const id = await ingestVideoAsset(f); if (id) assignAsset(te, id, te.type === 'compare' ? (p.x - te.x < te.w / 2 ? 'a' : 'b') : null); } setSel([te.id]); }
    else if (te && (te.type === 'video' || te.type === 'image')) await importVideo(vids[0], null, te);
    else for (const f of vids) await importVideo(f, p);
    if (!pdfs.length && !imgs.length) return; }
  if (pdfs.length || imgs.length > 1){ ev.preventDefault(); ev.stopImmediatePropagation(); vp.classList.remove('drop'); $$('.dropt').forEach(x => x.classList.remove('dropt'));
    for (const f of pdfs) await importPDF(f); const added = []; for (const f of imgs){ const a = await ingest(f); if (a) added.push(a); } await placeImages(added, p); renderImages(); }
}, true);
// image import quality
let IMGQ = {max: 2400, q: 0.88}; try { Object.assign(IMGQ, JSON.parse(localStorage.getItem('makeit-imgq') || '{}')); } catch(e){}
ingest = function(file){
  return new Promise(res => {
    if (!file.type.startsWith('image/')) return res(null);
    const r = new FileReader();
    r.onload = () => { const im = new Image(); im.onload = () => {
      if (file.type === 'image/svg+xml' || file.type === 'image/gif'){ const id = uid('a'); doc.assets[id] = r.result; MK.addAsset(id, r.result); return res({id, w: im.width || 800, h: im.height || 600}); }
      const max = IMGQ.max || 99999, sc = Math.min(1, max / Math.max(im.width, im.height));
      const c = document.createElement('canvas'); c.width = Math.round(im.width * sc); c.height = Math.round(im.height * sc); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
      let d = (file.type === 'image/png' || file.type === 'image/webp') ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', IMGQ.q); if (d.length > 6e6) d = c.toDataURL('image/jpeg', IMGQ.q);
      const id = uid('a'); doc.assets[id] = d; MK.addAsset(id, d); res({id, w: c.width, h: c.height}); };
      im.onerror = () => res(null); im.src = r.result; };
    r.readAsDataURL(file);
  });
};

/* ---------------- 5. PDF import (pdf.js) ---------------- */
let pdfReady = false; const PDFCACHE = {};
function ensurePdf(){ if (pdfReady) return; const w = $('#js-pdfworker'); pdfjsLib.GlobalWorkerOptions.workerSrc = URL.createObjectURL(new Blob([w.textContent], {type: 'text/javascript'})); pdfReady = true; }
function pickPDF(){ const i = document.createElement('input'); i.type = 'file'; i.accept = 'application/pdf'; i.onchange = () => { if (i.files[0]) importPDF(i.files[0]); }; i.click(); }
async function importPDF(file){
  if (!window.pdfjsLib){ toast(t('pdfFail')); return; }
  busy(true, t('pdfReading'));
  let pdf; try { ensurePdf(); pdf = await pdfjsLib.getDocument({data: await file.arrayBuffer()}).promise; } catch(err){ console.error(err); busy(false); toast(t('pdfFail')); return; }
  const lid = await regLink(file); PDFS[lid].pdf = pdf; let qx = {}; const pmeta = n => linkMeta(lid, file, pdf, n, qx);
  busy(false);
  const N = pdf.numPages, d = $('#dlg'), b = d.querySelector('.box'); b.classList.add('wide');
  b.innerHTML = `<h3>${esc(file.name)} · ${N} ${t('pagesN')}</h3><p style="margin-bottom:10px">${t('pdfIntro')}</p>
    <div class="r"><button class="btn" data-x="all">${t('selAll')}</button><button class="btn" data-x="none">${t('selNone')}</button><input class="in-t" id="pdfRange" placeholder="1-3, 5" style="max-width:150px"></div>
    <div class="pgpick" id="pdfThumbs">${Array.from({length: N}, (_, i) => `<label class="pp"><input type="checkbox" value="${i + 1}" ${i < 30 ? 'checked' : ''}><canvas width="10" height="10"></canvas><span>${i + 1}</span></label>`).join('')}</div>
    <div class="grid g2" style="margin-top:12px;gap:10px">
      <div><div class="h5">${t('pdfPlace')}</div>${[['pages-fit', t('pdf_pagesFit')], ['pages-fill', t('pdf_pagesFill')], ['here', t('pdf_here')], ['grid', t('pdf_grid')]].map(([k, l], i) => `<label class="rad"><input type="radio" name="pdfp" value="${k}" ${i ? '' : 'checked'}>${l}</label>`).join('')}</div>
      <div><div class="h5">${t('quality')}</div>${[['1.5', t('q_std')], ['2.5', t('q_high')], ['4', t('q_max')]].map(([k, l], i) => `<label class="rad"><input type="radio" name="pdfq" value="${k}" ${i === 1 ? 'checked' : ''}>${l}</label>`).join('')}
        <label class="rad"><input type="checkbox" id="pdfPng">${t('pdfPng')}</label><label class="rad"><input type="checkbox" id="pdfText">${t('pdfText')}</label></div></div>
    <div class="acts"><button class="btn" data-x="cancel">${t('cancel')}</button><button class="btn pri" data-x="ok">${t('importBtn')}</button></div>`;
  d.classList.add('on');
  const boxes = [...b.querySelectorAll('.pp input')];
  (async () => { for (let i = 1; i <= Math.min(N, 60); i++){ if (!d.classList.contains('on')) break; const pg = await pdf.getPage(i), v = pg.getViewport({scale: 1}), sc = 120 / v.width, vv = pg.getViewport({scale: sc}); const c = b.querySelectorAll('.pp canvas')[i - 1]; if (!c) break; c.width = vv.width; c.height = vv.height; await pg.render({canvasContext: c.getContext('2d'), viewport: vv}).promise; } })();
  b.querySelector('#pdfRange').oninput = ev => { const set = parseRange(ev.target.value, N); if (set) boxes.forEach((x, i) => x.checked = set.has(i + 1)); };
  const res = await new Promise(r => { b.onclick = ev => { const x = ev.target.closest('[data-x]'); if (!x) return; if (x.dataset.x === 'all') boxes.forEach(c => c.checked = true); else if (x.dataset.x === 'none') boxes.forEach(c => c.checked = false); else r(x.dataset.x); }; });
  const pages = boxes.filter(c => c.checked).map(c => +c.value), place = b.querySelector('[name=pdfp]:checked').value, q = +b.querySelector('[name=pdfq]:checked').value, png = b.querySelector('#pdfPng').checked, withText = b.querySelector('#pdfText').checked;
  d.classList.remove('on'); b.classList.remove('wide'); qx = Object.assign({q}, png ? {png: true} : {});
  if (res !== 'ok' || !pages.length) return;
  const items = [];
  for (let k = 0; k < pages.length; k++){
    busy(true, `PDF → ${k + 1} / ${pages.length}`, k / pages.length);
    const pg = await pdf.getPage(pages[k]), v1 = pg.getViewport({scale: 1}), sc = Math.min(q, 3840 / Math.max(v1.width, v1.height)), v = pg.getViewport({scale: sc});
    const c = document.createElement('canvas'); c.width = Math.round(v.width); c.height = Math.round(v.height); const g = c.getContext('2d'); if (!png){ g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); }
    await pg.render({canvasContext: g, viewport: v, background: png ? 'rgba(0,0,0,0)' : undefined}).promise;
    const du = png ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', 0.9), id = uid('pdf'); doc.assets[id] = du; MK.addAsset(id, du);
    let text = ''; if (withText){ const tc = await pg.getTextContent(); let lastY = null; tc.items.forEach(it => { const y = Math.round(it.transform[5]); if (lastY != null && Math.abs(y - lastY) > 2) text += '\n'; text += it.str; lastY = y; }); text = xmlSafe(text); }
    items.push({id, w: c.width, h: c.height, n: pages[k], text});
  }
  busy(false);
  const mkTxt = (it, box) => { if (!it.text.trim()) return null; const e = mkText('body', box); e.html = esc(it.text).replace(/\n{2,}/g, '<br><br>').replace(/\n/g, '<br>'); e.size = 18; e.name = 'PDF ' + it.n + ' · text'; return e; };
  if (place === 'here' || place === 'grid'){
    if (place === 'grid' && items.length > 1){ await placeImages(items.map(i => ({id: i.id, w: i.w, h: i.h})).map(x => x), null); const by = Object.fromEntries(items.map(i => [i.id, i.n])); eachEl(e => { if (e.type === 'image' && by[e.asset] && !e.pdf) e.pdf = pmeta(by[e.asset]); }); commit(); }
    else { const list = items.map((it, i) => { const e = mkImage(it.id, fitBox(it.w, it.h)); e.x += i * 30; e.y += i * 30; e.radius = 0; e.fit = 'contain'; e.name = 'PDF ' + it.n; e.pdf = pmeta(it.n); e.shadow = {on: true, x: 0, y: 12, b: 30, c: 'rgba(0,0,0,0.18)'}; return e; }); addEls(list); }
    const txt = items.map(it => mkTxt(it, {x: doc.w - 700, y: 80, w: 600, h: doc.h - 160})).filter(Boolean); if (txt.length) addEls(txt);
  } else {
    const at0 = isMaster() ? doc.pages.length : cur + 1;
    items.forEach((it, i) => { const r = it.w / it.h; let box;
      if (place === 'pages-fill') box = {x: 0, y: 0, w: doc.w, h: doc.h}; else { let w = doc.w, h = w / r; if (h > doc.h){ h = doc.h; w = h * r; } box = {x: (doc.w - w) / 2, y: (doc.h - h) / 2, w, h}; }
      const e = mkImage(it.id, box); e.radius = 0; e.fit = place === 'pages-fill' ? 'cover' : 'contain'; e.name = 'PDF ' + it.n; e.pdf = pmeta(it.n); ['x', 'y', 'w', 'h'].forEach(k => e[k] = Math.round(e[k]));
      const pgEls = [e]; const tx = mkTxt(it, {x: 60, y: 60, w: doc.w - 120, h: doc.h - 120}); if (tx){ tx.hidden = true; pgEls.push(tx); }
      doc.pages.splice(at0 + i, 0, {id: uid('p'), bg: '#FFFFFF', elements: pgEls, useMaster: false}); });
    cur = at0; sel = []; renderAll(); commit();
  }
  renderImages(); renderLinks(); toast(t('pdfDone').replace('{n}', items.length));
}
function parseRange(s, N){ if (!s.trim()) return null; const set = new Set(); s.split(/[,;\s]+/).forEach(part => { const m = part.match(/^(\d+)(?:-(\d+))?$/); if (!m) return; const a = +m[1], b = m[2] ? +m[2] : a; for (let i = Math.min(a, b); i <= Math.max(a, b); i++) if (i >= 1 && i <= N) set.add(i); }); return set; }

/* ---------------- 6. online sources: Unsplash & Iconify ---------------- */
let imgTab = 'lib', unsQ = '', unsPage = 1, unsRes = [], icoQ = '', icoRes = [], icoSet = '', icoColor = '', icoSize = 256, icoFmt = 'png';
const LS = (k, v) => { try { if (v === undefined) return localStorage.getItem(k) || ''; localStorage.setItem(k, v); } catch(e){ return ''; } };
async function fetchJSON(u){ const r = await fetch(u); if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }
function blobToDataURL(b){ return new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(b); }); }
async function importRemote(r, at, target){
  busy(true, t('downloading'));
  try {
    let a;
    if (r.kind === 'icon'){ a = await iconAsset(r.name); }
    else { const b = await (await fetch(r.url)).blob(); a = await ingest(new File([b], 'unsplash.jpg', {type: b.type || 'image/jpeg'})); if (r.dl){ fetch(r.dl + (r.dl.includes('?') ? '&' : '?') + 'client_id=' + encodeURIComponent(LS('makeit-unsplash-key'))).catch(() => {}); } }
    busy(false); if (!a) throw 0;
    if (target){ assignAsset(target, a.id, 'b'); setSel([target.id]); if (r.credit) target.caption = r.credit; }
    else { const e = mkImage(a.id, r.kind === 'icon' ? fitBox(a.w, a.h, at || null) : fitBox(a.w, a.h, at)); if (r.kind === 'icon'){ e.fit = 'contain'; e.radius = 0; e.name = r.name; const s = 220; Object.assign(e, at ? {x: Math.round(at.x - s / 2), y: Math.round(at.y - s / 2)} : center(s, s), {w: s, h: Math.round(s * a.h / a.w)}); } if (r.credit) e.caption = r.credit; addEls([e]); }
    renderImages(); renderInspector();
  } catch(err){ busy(false); toast(t('netFail')); }
}
async function iconAsset(name){
  const [pfx, nm] = name.split(':'); const color = icoColor || MK.palette(doc, view.dark).accent;
  const txt = await (await fetch(`https://api.iconify.design/${pfx}/${nm}.svg?height=${icoSize}&color=${encodeURIComponent(color)}`)).text();
  const svgUrl = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(txt)));
  if (icoFmt === 'svg'){ const id = uid('ic'); doc.assets[id] = svgUrl; MK.addAsset(id, svgUrl); const im = await loadImg(svgUrl); return {id, w: im.naturalWidth || icoSize, h: im.naturalHeight || icoSize}; }
  const im = await loadImg(svgUrl), r = (im.naturalWidth || 1) / (im.naturalHeight || 1), c = document.createElement('canvas'); c.width = r >= 1 ? icoSize : Math.round(icoSize * r); c.height = r >= 1 ? Math.round(icoSize / r) : icoSize;
  c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); const du = c.toDataURL('image/png'), id = uid('ic'); doc.assets[id] = du; MK.addAsset(id, du); return {id, w: c.width, h: c.height};
}
async function searchUnsplash(more){
  const key = LS('makeit-unsplash-key'); if (!more){ unsPage = 1; unsRes = []; } else unsPage++;
  const box = $('#unsRes'); if (box && !more) box.innerHTML = `<p class="hint">${t('searching')}</p>`;
  try {
    let j;
    if (key) j = await fetchJSON(`https://api.unsplash.com/search/photos?query=${encodeURIComponent(unsQ)}&per_page=24&page=${unsPage}&client_id=${encodeURIComponent(key)}`);
    else j = await fetchJSON(`https://unsplash.com/napi/search/photos?query=${encodeURIComponent(unsQ)}&per_page=24&page=${unsPage}`);
    unsRes = unsRes.concat((j.results || []).map(x => ({thumb: x.urls.small, url: x.urls.regular, dl: x.links && x.links.download_location, credit: `Photo: ${x.user ? x.user.name : ''} / Unsplash`})));
  } catch(err){ if (box) box.innerHTML = `<p class="hint warn">${key ? t('netFail') : t('unsNeedKey')}</p>`; return; }
  renderImages();
}
async function searchIcons(){
  const box = $('#icoRes'); if (box) box.innerHTML = `<p class="hint">${t('searching')}</p>`;
  try { const j = await fetchJSON(`https://api.iconify.design/search?query=${encodeURIComponent(icoQ)}&limit=120${icoSet ? '&prefixes=' + icoSet : ''}`); icoRes = j.icons || []; }
  catch(err){ if (box) box.innerHTML = `<p class="hint warn">${t('netFail')}</p>`; return; }
  renderImages();
}
renderImages = function(){
  const p = $('#p-images'); if (!p || !doc) return;
  p.innerHTML = `<div class="seg" style="margin-bottom:10px">${[['lib', t('it_lib')], ['uns', 'Unsplash'], ['ico', t('it_ico')], ['pdf', 'PDF']].map(([k, l]) => `<button data-it="${k}" class="${imgTab === k ? 'on' : ''}">${l}</button>`).join('')}</div><div id="imgPane"></div>`;
  p.querySelectorAll('[data-it]').forEach(b => b.onclick = () => { imgTab = b.dataset.it; renderImages(); });
  const q = $('#imgPane');
  const grid = (items, cls) => { const g = document.createElement('div'); g.className = 'imgs ' + (cls || ''); items.forEach(it => { const d = document.createElement('div'); d.className = 'im'; d.draggable = true; d.innerHTML = `<img src="${it.src}" alt="" loading="lazy">`; if (it.tip) d.dataset.tip = it.tip;
      d.addEventListener('dragstart', ev => it.drag(ev)); d.onclick = it.click; g.appendChild(d); }); return g; };
  if (imgTab === 'lib'){
    q.innerHTML = `<button class="up" id="upBtn">${IC.upload}<span>${t('uploadImg')}</span></button><div class="urlrow"><input id="urlIn" placeholder="https://…/image.jpg"><button class="btn" id="urlAdd">${IC.plus}</button></div>
      <div class="r"><label>${t('maxSize')}</label>${sel_('imgMax', IMGQ.max, [[1600, '1600 px'], [2400, '2400 px'], [3600, '3600 px'], [99999, t('original')]])}</div>
      <div class="r"><label>${t('jpgQ')}</label>${sel_('imgQ', IMGQ.q, [[0.7, '70%'], [0.8, '80%'], [0.88, '88%'], [0.95, '95%']])}</div><p class="hint">${t('imgHint')}</p>`;
    q.querySelectorAll('select').forEach(s => s.onchange = () => { IMGQ[s.dataset.k === 'imgMax' ? 'max' : 'q'] = +s.value; LS('makeit-imgq', JSON.stringify(IMGQ)); });
    const sect = (title, ids) => { if (!ids.length) return; q.insertAdjacentHTML('beforeend', `<div class="h5">${title}</div>`);
      q.appendChild(grid(ids.map(id => ({src: MK.url(id), drag: ev => { ev.dataTransfer.setData('text/x-asset', id); ev.dataTransfer.effectAllowed = 'copy'; },
        click: async () => { const s = selEls(); if (s.length === 1 && ['image', 'carousel', 'compare'].includes(s[0].type)) assignAsset(s[0], id, 'b'); else { const n = await natSize(id); addEls([mkImage(id, fitBox(n.w, n.h))]); } renderInspector(); }})))); q.lastChild.style.marginBottom = '12px'; };
    sect(t('myImages'), Object.keys(doc.assets).reverse()); sect(t('artPresets'), Object.keys(LIB).filter(k => k.startsWith('art_'))); sect(t('photos'), Object.keys(LIB).filter(k => !/^(art|mk)_/.test(k)));
    $('#upBtn').onclick = () => pickImage(null);
    $('#urlAdd').onclick = async () => { const u = $('#urlIn').value.trim(); if (!/^https?:\/\//i.test(u)) return toast(t('badUrl')); await importRemote({url: u}, null, null); $('#urlIn').value = ''; };
  }
  if (imgTab === 'uns'){
    q.innerHTML = `<div class="urlrow"><input id="unsQ" placeholder="${t('searchPh')}" value="${esc(unsQ)}"><button class="btn" id="unsGo">${IC.search}</button></div>
      <details class="keybox" ${LS('makeit-unsplash-key') ? '' : 'open'}><summary>${IC.key2}${t('unsKey')}</summary><input class="in-t" id="unsKey" placeholder="Access Key" value="${esc(LS('makeit-unsplash-key'))}"><p class="hint" style="margin-top:6px">${t('unsKeyHint')}</p></details>
      <div id="unsRes"></div>`;
    const go = () => { unsQ = $('#unsQ').value.trim(); if (unsQ) searchUnsplash(false); };
    $('#unsGo').onclick = go; $('#unsQ').onkeydown = ev => { if (ev.key === 'Enter') go(); }; $('#unsKey').onchange = ev => LS('makeit-unsplash-key', ev.target.value.trim());
    const box = $('#unsRes');
    if (unsRes.length){ box.appendChild(grid(unsRes.map(r => ({src: r.thumb, tip: r.credit, drag: ev => { ev.dataTransfer.setData('text/x-remote', JSON.stringify(r)); ev.dataTransfer.effectAllowed = 'copy'; },
        click: () => { const s = selEls(); importRemote(r, null, s.length === 1 && ['image', 'carousel', 'compare'].includes(s[0].type) ? s[0] : null); }}))));
      box.insertAdjacentHTML('beforeend', `<button class="addpg" id="unsMore">${t('loadMore')}</button><p class="hint" style="margin-top:8px">${t('unsCredit')}</p>`); $('#unsMore').onclick = () => searchUnsplash(true); }
    else box.innerHTML = `<p class="hint">${t('unsIntro')}</p>`;
  }
  if (imgTab === 'ico'){
    const pal = MK.palette(doc, view.dark);
    q.innerHTML = `<div class="urlrow"><input id="icoQ" placeholder="${t('searchIco')}" value="${esc(icoQ)}"><button class="btn" id="icoGo">${IC.search}</button></div>
      <div class="r">${sel_('icoSet', icoSet, [['', t('allSets')], ['mdi', 'Material Design'], ['ph', 'Phosphor'], ['tabler', 'Tabler'], ['lucide', 'Lucide'], ['solar', 'Solar'], ['ri', 'Remix'], ['fluent-emoji-flat', 'Fluent Emoji'], ['logos', 'Logos'], ['flag', 'Flags'], ['noto', 'Noto Emoji']])}</div>
      <div class="r"><label>${t('color')}</label><input type="color" id="icoColor" value="${(icoColor || pal.accent).slice(0, 7)}" style="width:40px;height:28px;border:0;background:none">${seg('icoFmt', icoFmt, [['png', 'PNG'], ['svg', 'SVG']])}</div>
      <div class="r"><label>${t('size')}</label>${seg('icoSize', icoSize, [[128, '128'], [256, '256'], [512, '512'], [1024, '1024']])}</div><div id="icoRes"></div>`;
    const go = () => { icoQ = $('#icoQ').value.trim(); if (icoQ) searchIcons(); };
    $('#icoGo').onclick = go; $('#icoQ').onkeydown = ev => { if (ev.key === 'Enter') go(); };
    q.querySelector('select').onchange = ev => { icoSet = ev.target.value; if (icoQ) searchIcons(); };
    $('#icoColor').oninput = ev => icoColor = ev.target.value;
    q.querySelectorAll('.seg button').forEach(b => b.onclick = () => { if (b.dataset.k === 'icoFmt') icoFmt = b.dataset.v; else icoSize = +b.dataset.v; renderImages(); });
    const box = $('#icoRes');
    if (icoRes.length) box.appendChild(grid(icoRes.map(n => { const [pf, nm] = n.split(':'); const r = {kind: 'icon', name: n};
      return {src: `https://api.iconify.design/${pf}/${nm}.svg?height=48&color=${encodeURIComponent(icoColor || pal.accent)}`, tip: n, drag: ev => { ev.dataTransfer.setData('text/x-remote', JSON.stringify(r)); ev.dataTransfer.effectAllowed = 'copy'; }, click: () => importRemote(r, null, null)}; }), 'icons6'));
    else box.innerHTML = `<p class="hint">${t('icoIntro')}</p>`;
  }
  if (imgTab === 'pdf'){
    q.innerHTML = `<button class="up" id="pdfBtn">${IC.pdf}<span>${t('importPdf')}</span></button><p class="hint">${t('pdfPanelHint')}</p>`;
    $('#pdfBtn').onclick = pickPDF;
    const pdfIds = Object.keys(doc.assets).filter(k => k.startsWith('pdf')).reverse();
    if (pdfIds.length){ q.insertAdjacentHTML('beforeend', `<div class="h5">${t('pdfPages')}</div>`); q.appendChild(grid(pdfIds.map(id => ({src: MK.url(id), drag: ev => { ev.dataTransfer.setData('text/x-asset', id); }, click: async () => { const n = await natSize(id); const e = mkImage(id, fitBox(n.w, n.h)); e.fit = 'contain'; e.radius = 0; addEls([e]); }})))); }
  }
};

/* ---------------- 7. export dialog: formats, page selection, Google Drive ---------------- */
const EXPF = [['pdf', 'PDF', 'pdf'], ['png', 'PNG', 'png'], ['jpg', 'JPG', 'png'], ['pptx', 'PPTX', 'pptx'], ['html', t('fmt_html'), 'html'], ['project', t('fmt_project'), 'save'], ['json', 'JSON', 'file']];
let EXP = {fmt: 'pdf', pages: 'all', picked: null, scale: 1, zip: true, dest: 'local', slides: true, jq: 0.92};
function openExport(fmt){
  if (editingId) finishEdit(); if (fmt) EXP.fmt = fmt; if (!EXP.picked || EXP.picked.length !== doc.pages.length) EXP.picked = doc.pages.map(() => true);
  const d = $('#dlg'), b = d.querySelector('.box'); b.classList.add('wide');
  const draw = () => {
    const F = EXP.fmt, multi = !['project', 'json'].includes(F), img = F === 'png' || F === 'jpg', cid = LS('makeit-gclient');
    b.innerHTML = `<h3>${IC.download}${t('export')}</h3>
      <div class="fmtrow">${EXPF.map(([k, l, ic]) => `<button class="fmtb ${F === k ? 'on' : ''}" data-f="${k}">${IC[ic] || ''}<span>${l}</span></button>`).join('')}</div>
      <p class="hint" style="margin:8px 0 12px">${t('fx_' + F)}</p>
      ${multi ? `<div class="h5">${t('pagesToExport')}</div><div class="seg" style="margin-bottom:8px">${[['all', t('pg_all') + ` (${doc.pages.length})`], ['current', t('pg_current') + ` (${isMaster() ? 1 : cur + 1})`], ['pick', t('pg_pick')]].map(([k, l]) => `<button data-pg="${k}" class="${EXP.pages === k ? 'on' : ''}">${l}</button>`).join('')}</div>
        ${EXP.pages === 'pick' ? `<div class="r"><button class="btn" data-x="all">${t('selAll')}</button><button class="btn" data-x="none">${t('selNone')}</button><input class="in-t" id="expRange" placeholder="1-3, 5" style="max-width:150px"><span class="hint" id="expCount" style="margin:0"></span></div><div class="pgpick" id="expThumbs"></div>` : ''}` : ''}
      ${img ? `<div class="r" style="margin-top:10px"><label>${t('resolution')}</label>${seg2('scale', EXP.scale, [[0.5, '0.5×'], [1, '1× · ' + doc.w + 'px'], [2, '2×'], [3, '3×']])}</div><div class="r"><label>${t('severalFiles')}</label>${seg2('zip', EXP.zip, [[true, 'ZIP'], [false, t('separate')]])}</div>` : ''}
      ${F === 'pdf' ? `<div class="r" style="margin-top:10px"><label>${t('quality')}</label>${seg2('scale', EXP.scale, [[1, t('q_std')], [2, t('q_high')], [3, t('q_max')]])}</div>` : ''}
      <div class="h5" style="margin-top:14px">${t('destination')}</div>
      <div class="seg">${[['local', t('dest_local')], ['drive', 'Google Drive']].map(([k, l]) => `<button data-dest="${k}" class="${EXP.dest === k ? 'on' : ''}">${k === 'drive' ? IC.drive : IC.download}${l}</button>`).join('')}</div>
      ${EXP.dest === 'drive' ? `<div class="drivebox">${F === 'pptx' ? `<label class="rad"><input type="checkbox" id="toSlides" ${EXP.slides ? 'checked' : ''}>${t('toSlides')}</label>` : ''}
        <div class="r"><label>Client ID</label><input class="in-t" id="gcid" placeholder="xxxx.apps.googleusercontent.com" value="${esc(cid)}"></div><p class="hint">${t('driveHint')}</p></div>` : ''}
      <div class="acts"><button class="btn" data-x="cancel">${t('cancel')}</button><button class="btn pri" data-x="go">${IC.download}${t('exportBtn')}</button></div>`;
    if (EXP.pages === 'pick' && multi){ const tb = b.querySelector('#expThumbs');
      doc.pages.forEach((pg, i) => { const l = document.createElement('label'); l.className = 'pp'; l.innerHTML = `<input type="checkbox" ${EXP.picked[i] ? 'checked' : ''}><span>${i + 1}</span>`; const th = thumb(pg, 132); l.insertBefore(th, l.lastChild); l.querySelector('input').onchange = ev => { EXP.picked[i] = ev.target.checked; cnt(); }; tb.appendChild(l); });
      const cnt = () => b.querySelector('#expCount').textContent = EXP.picked.filter(Boolean).length + ' ' + t('pagesN'); cnt();
      b.querySelector('#expRange').oninput = ev => { const s = parseRange(ev.target.value, doc.pages.length); if (!s) return; EXP.picked = doc.pages.map((_, i) => s.has(i + 1)); tb.querySelectorAll('input').forEach((c, i) => c.checked = EXP.picked[i]); cnt(); }; }
  };
  const seg2 = (k, v, opts) => `<div class="seg">${opts.map(([val, l]) => `<button data-o="${k}" data-v="${val}" class="${String(v) === String(val) ? 'on' : ''}">${l}</button>`).join('')}</div>`;
  draw(); d.classList.add('on');
  b.onclick = async ev => {
    const x = ev.target.closest('[data-f],[data-pg],[data-o],[data-dest],[data-x]'); if (!x) return;
    if (x.dataset.f){ EXP.fmt = x.dataset.f; if (EXP.fmt === 'pdf' && EXP.scale < 1) EXP.scale = 1; return draw(); }
    if (x.dataset.pg){ EXP.pages = x.dataset.pg; return draw(); }
    if (x.dataset.o){ const v = x.dataset.v; EXP[x.dataset.o] = v === 'true' ? true : v === 'false' ? false : +v; return draw(); }
    if (x.dataset.dest){ EXP.dest = x.dataset.dest; return draw(); }
    if (x.dataset.x === 'all' || x.dataset.x === 'none'){ EXP.picked = doc.pages.map(() => x.dataset.x === 'all'); return draw(); }
    if (x.dataset.x === 'cancel'){ d.classList.remove('on'); b.classList.remove('wide'); return; }
    if (x.dataset.x === 'go'){
      const gc = b.querySelector('#gcid'); if (gc) LS('makeit-gclient', gc.value.trim()); const ts = b.querySelector('#toSlides'); if (ts) EXP.slides = ts.checked;
      const idx = EXP.pages === 'all' ? doc.pages.map((_, i) => i) : EXP.pages === 'current' ? [isMaster() ? 0 : cur] : EXP.picked.map((v, i) => v ? i : -1).filter(i => i >= 0);
      if (!idx.length) return toast(t('noPagesPicked'));
      d.classList.remove('on'); b.classList.remove('wide'); runExport(EXP.fmt, idx);
    }
  };
  d.onclick = ev => { if (ev.target === d){ d.classList.remove('on'); b.classList.remove('wide'); } };
}
async function deliver(name, blob, mime, convertTo){
  if (EXP.dest !== 'drive') return download(name, blob);
  try { await driveUpload(name, blob, mime, convertTo); }
  catch(err){ console.warn(err); await download(name, blob); const a = document.createElement('a'); a.href = 'https://drive.google.com/drive/my-drive'; a.target = '_blank'; a.rel = 'noopener'; document.body.appendChild(a); a.click(); a.remove();
    await ask(t('driveFallback') + (err && err.message ? '\n\n(' + err.message + ')' : ''), [t('ok')]); }
}
function loadScript(src){ return new Promise((res, rej) => { if ([...document.scripts].some(s => s.src === src)) return res(); const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error('script')); document.head.appendChild(s); }); }
let gToken = null, gTokenExp = 0;
async function driveUpload(name, blob, mime, convertTo){
  const cid = LS('makeit-gclient'); if (!cid) throw new Error(t('needClientId'));
  if (!/^https?:$/.test(location.protocol)) throw new Error(t('needHttps'));
  await loadScript('https://accounts.google.com/gsi/client');
  if (!gToken || Date.now() > gTokenExp){
    gToken = await new Promise((res, rej) => { const tc = google.accounts.oauth2.initTokenClient({client_id: cid, scope: 'https://www.googleapis.com/auth/drive.file', callback: r => r.error ? rej(new Error(r.error)) : res(r.access_token), error_callback: e => rej(new Error(e.type || 'auth'))}); tc.requestAccessToken(); });
    gTokenExp = Date.now() + 50 * 60 * 1000;
  }
  busy(true, 'Google Drive…');
  const meta = {name, mimeType: convertTo || mime}; const form = new FormData(); form.append('metadata', new Blob([JSON.stringify(meta)], {type: 'application/json'})); form.append('file', new Blob([blob], {type: mime}));
  const r = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,webViewLink', {method: 'POST', headers: {Authorization: 'Bearer ' + gToken}, body: form});
  const j = await r.json(); busy(false); if (!r.ok) throw new Error((j.error && j.error.message) || 'Drive');
  if (j.webViewLink){ const a = document.createElement('a'); a.href = j.webViewLink; a.target = '_blank'; a.rel = 'noopener'; document.body.appendChild(a); a.click(); a.remove(); }
  toast(t('driveDone'));
}
function subDoc(idx, withAssets){ const d = exportDoc(withAssets); d.pages = idx.map(i => d.pages[i]); if (withAssets){ const used = usedAssetIds(d); Object.keys(d.assets).forEach(k => { if (!used.has(k)) delete d.assets[k]; }); } return d; }
async function runExport(F, idx){
  const name = ext => fname(idx.length < doc.pages.length && idx.length === 1 ? `_${idx[0] + 1}${ext}` : ext);
  try {
    if (F === 'pdf'){ const {jsPDF} = window.jspdf, ori = doc.w >= doc.h ? 'landscape' : 'portrait'; const pdf = new jsPDF({orientation: ori, unit: 72 / (doc.dpi || 96), format: [doc.w, doc.h], hotfixes: ['px_scaling'], compress: true}); pdf.setProperties({title: doc.title});
      const pr = Math.max(1, 1920 / Math.max(doc.w, doc.h)) * (EXP.scale || 1) / (EXP.scale >= 2 ? 1.3 : 1);
      for (let k = 0; k < idx.length; k++){ busy(true, `PDF · ${k + 1} / ${idx.length}`, k / idx.length); const u = await renderToImage(doc.pages[idx[k]], idx[k], pr, 'jpg'); if (k) pdf.addPage([doc.w, doc.h], ori); pdf.addImage(u, 'JPEG', 0, 0, doc.w, doc.h, undefined, 'FAST'); }
      busy(false); await deliver(name('.pdf'), pdf.output('blob'), 'application/pdf'); }
    else if (F === 'png' || F === 'jpg'){
      const files = [];
      for (let k = 0; k < idx.length; k++){ busy(true, `${F.toUpperCase()} · ${k + 1} / ${idx.length}`, k / idx.length); const u = await renderToImage(doc.pages[idx[k]], idx[k], EXP.scale || 1, F === 'png' ? 'png' : 'jpg'); files.push({n: `${fname('')}_${String(idx[k] + 1).padStart(2, '0')}.${F}`, b: await (await fetch(u)).blob()}); }
      busy(false);
      if (files.length === 1) await deliver(files[0].n, files[0].b, F === 'png' ? 'image/png' : 'image/jpeg');
      else if (EXP.zip){ const z = new JSZip(); files.forEach(f => z.file(f.n, f.b)); busy(true, 'ZIP'); const zb = await z.generateAsync({type: 'blob'}); busy(false); await deliver(fname('_' + F + '.zip'), zb, 'application/zip'); }
      else for (const f of files){ await deliver(f.n, f.b, F === 'png' ? 'image/png' : 'image/jpeg'); await new Promise(r => setTimeout(r, 350)); } }
    else if (F === 'pptx'){ const blob = await buildPPTX(idx); await deliver(name('.pptx'), blob, 'application/vnd.openxmlformats-officedocument.presentationml.presentation', EXP.dest === 'drive' && EXP.slides ? 'application/vnd.google-apps.presentation' : null); }
    else if (F === 'html'){ const blob = buildHTML(subDoc(idx, true)); await deliver(name('.html'), blob, 'text/html'); }
    else if (F === 'project'){ const open = '<script id="project" type="application/json">', close = '</' + 'script>', i = PRISTINE.indexOf(open), j = PRISTINE.indexOf(close, i); const d = clone(doc); d.dark = view.dark; d.savedAt = Date.now();
      await deliver(fname('_ufq.html'), new Blob([PRISTINE.slice(0, i + open.length) + safeJSON(d) + PRISTINE.slice(j)], {type: 'text/html'}), 'text/html'); }
    else if (F === 'json'){ const d = clone(doc); d.dark = view.dark; await deliver(fname('.json'), new Blob([JSON.stringify(d)], {type: 'application/json'}), 'application/json'); }
  } catch(err){ console.error(err); busy(false); toast(t('exportFail')); }
  $('#rend').innerHTML = '';
}
function buildHTML(d){
  const title = esc(d.title || 'Presentation');
  const boot = `(function(){var d=JSON.parse(document.getElementById('doc').textContent);MK.setAssets(d.assets);var s=parseInt(location.hash.slice(1))||1;new MKPlayer.Player(document.getElementById('app'),d,{start:s-1,pdf:true,hash:true,dark:!!d.dark,t:${JSON.stringify(playerT())}});})();`;
  const S_ = '</' + 'script>';
  const html = `<!DOCTYPE html>\n<html lang="${UL}">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>${title}</title>\n<meta name="generator" content="MakeIt">\n${LOGO ? `<link rel="icon" href="${LOGO}">` : ''}\n<style>${fontCSSFor(d)}\n${$('#css-core').textContent}\nhtml,body{margin:0;height:100%;overflow:hidden;background:#0B0C0A}#app{position:fixed;inset:0}</style>\n</head>\n<body>\n<div id="app"></div>\n<script type="application/json" id="doc">${safeJSON(d)}${S_}\n<script>${$('#js-core').textContent}${S_}\n<script>${$('#js-player').textContent}${S_}\n<script>${$('#js-h2i').textContent}${S_}\n<script>${$('#js-jspdf').textContent}${S_}\n<script>${boot}${S_}\n</body>\n</html>`;
  return new Blob([html], {type: 'text/html'});
}
exportHTML = () => openExport('html');
exportPDF = () => openExport('pdf');
exportPNG = () => openExport('png');
$('#bExport').onclick = () => openExport();

const xmlSafe = s => s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, '').replace(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/g, '');
function cleanText(root){ const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())){ const v = xmlSafe(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; } }
/* big photos make html-to-image fail: downscale them to what the export needs */
async function shrinkImgs(root, pr){
  for (const im of root.querySelectorAll('img')){
    try { if (!im.complete) await new Promise(r => { im.onload = im.onerror = r; }); if (!im.naturalWidth) continue;
      const need = Math.max(im.offsetWidth, im.offsetHeight, 400) * pr * 1.25, nat = Math.max(im.naturalWidth, im.naturalHeight);
      if (nat <= need * 1.3) continue; const k = need / nat, c = document.createElement('canvas'); c.width = Math.max(1, Math.round(im.naturalWidth * k)); c.height = Math.max(1, Math.round(im.naturalHeight * k));
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); const src = c.toDataURL('image/webp', 0.92); await new Promise(r => { im.onload = im.onerror = r; im.src = src; }); } catch(e){}
  }
}
renderToImage = async function(pg, i, pr, fmt){
  const host = $('#rend'); host.innerHTML = ''; host.style.width = doc.w + 'px'; host.style.height = doc.h + 'px'; MK.applyTheme(host, doc, view.dark);
  const st = document.createElement('div'); st.className = 'mk-stage'; host.appendChild(st);
  MK.renderPage(pg, doc, st, {mode: 'static', pageNo: i + 1, pages: doc.pages.length});
  await shrinkImgs(st, pr); cleanText(st);
  await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  const opts = {width: doc.w, height: doc.h, pixelRatio: pr, fontEmbedCSS: await fontEmbed(), style: {left: '0', top: '0', position: 'relative', transform: 'none'}};
  return fmt === 'png' ? htmlToImage.toPng(st, opts) : htmlToImage.toJpeg(st, Object.assign({quality: 0.93}, opts));
};

async function assetData(id){ const d = allAssets()[id]; if (!d) return null; if (d.startsWith('data:')) return d; const b = await (await fetch(MK.url(id))).blob(); return blobToDataURL(b); }
/* PPTX builder (PptxGenJS) */
let PXD = 144; const PX = v => v / PXD;
function colorOf(c){
  if (!c) return null; const pal = MK.palette(doc, view.dark); let v = c[0] === '#' || c.startsWith('rgb') ? c : (pal[c] || '#000000');
  if (v.startsWith('rgb')){ const m = v.match(/[\d.]+/g).map(Number); return {hex: m.slice(0, 3).map(x => Math.round(x).toString(16).padStart(2, '0')).join('').toUpperCase(), a: m[3] ?? 1}; }
  v = v.replace('#', ''); if (v.length === 3) v = v.split('').map(x => x + x).join(''); return {hex: v.slice(0, 6).toUpperCase(), a: v.length === 8 ? parseInt(v.slice(6), 16) / 255 : 1};
}
const FACE = f => { const fo = MK.fontsOf(doc); const k = f === 'head' ? fo.head : (!f || f === 'body') ? fo.body : f; return ({system: 'Arial', mono: 'Courier New'})[k] || famOf(k) || 'Inter'; };
function runsFromHTML(html, e){
  const box = document.createElement('div'); box.innerHTML = html; const runs = [];
  const walk = (node, st) => { node.childNodes.forEach(ch => {
    if (ch.nodeType === 3){ let tx = ch.textContent.replace(/\s+/g, ' '); if (!tx) return; if (e.upper) tx = tx.toUpperCase(); runs.push({text: tx, options: Object.assign({}, st)}); }
    else if (ch.nodeType === 1){ if (ch.tagName === 'BR'){ if (runs.length) runs[runs.length - 1].options.breakLine = true; else runs.push({text: '', options: {breakLine: true}}); return; }
      const s2 = Object.assign({}, st), cs = ch.style; if (ch.tagName === 'B' || ch.tagName === 'STRONG' || +cs.fontWeight >= 600) s2.bold = true; if (ch.tagName === 'I' || ch.tagName === 'EM' || cs.fontStyle === 'italic') s2.italic = true; if (ch.tagName === 'U' || cs.textDecoration.includes('underline')) s2.underline = true;
      if (cs.fontSize) s2.fontSize = parseFloat(cs.fontSize) * (72 / PXD); if (cs.fontWeight && +cs.fontWeight < 600) s2.bold = false;
      const cv = ch.getAttribute('style') || ''; const m = cv.match(/color:\s*var\(--t-([\w-]+)\)/) || cv.match(/(?:^|;)\s*color:\s*(#[0-9a-fA-F]{3,8}|rgba?\([^)]*\))/); if (m){ const c = colorOf(m[1]); if (c) s2.color = c.hex; }
      walk(ch, s2); if (getComputedStyle(document.body) && ['DIV', 'P'].includes(ch.tagName) && runs.length) runs[runs.length - 1].options.breakLine = true; } }); };
  walk(box, {}); return runs.length ? runs : [{text: ' '}];
}
async function rasterEl(node, e, pgBg){
  const tf = [e.flipX ? 'scaleX(-1)' : '', e.flipY ? 'scaleY(-1)' : ''].join(' ').trim() || 'none';
  const pr = clamp(1920 / Math.max(e.w, e.h, 1), 1, 2), photo = ['image', 'carousel', 'compare'].includes(e.type);
  const o = {width: e.w, height: e.h, pixelRatio: pr, fontEmbedCSS: await fontEmbed(), style: {left: '0', top: '0', transform: tf, opacity: '1'}};
  // photos: JPEG with the page colour behind rounded corners / masks keeps the file small
  if (photo && pgBg) return htmlToImage.toJpeg(node, Object.assign({quality: 0.88, backgroundColor: '#' + pgBg}, o));
  return htmlToImage.toPng(node, o);
}
async function buildPPTX(idx){
  const pptx = new PptxGenJS(); pptx.defineLayout({name: 'UFQ', width: PX(doc.w), height: PX(doc.h)}); pptx.layout = 'UFQ'; pptx.title = doc.title; pptx.author = 'MakeIt';
  const host = $('#rend'); host.innerHTML = ''; host.style.width = doc.w + 'px'; host.style.height = doc.h + 'px'; MK.applyTheme(host, doc, view.dark);
  const st = document.createElement('div'); st.className = 'mk-stage'; host.appendChild(st);
  const SHAPE = {rect: 'rect', ellipse: 'ellipse', triangle: 'triangle', diamond: 'diamond', hexagon: 'hexagon', star: 'star5', arrow: 'rightArrow', chevron: 'chevron', parallelogram: 'parallelogram'};
  for (let k = 0; k < idx.length; k++){
    busy(true, `PPTX · ${k + 1} / ${idx.length}`, k / idx.length);
    const pg = doc.pages[idx[k]], slide = wrapSlide(pptx.addSlide());
    MK.renderPage(pg, doc, st, {mode: 'static', pageNo: idx[k] + 1, pages: doc.pages.length});
    await shrinkImgs(st, 1.5); cleanText(st);
    if (pg.bg2){ const c = document.createElement('canvas'); c.width = 480; c.height = Math.round(480 * doc.h / doc.w); const g = c.getContext('2d'), a = ((pg.bgAngle ?? 135) - 90) * Math.PI / 180, L = c.width;
      const gr = g.createLinearGradient(c.width / 2 - Math.cos(a) * L / 2, c.height / 2 - Math.sin(a) * L / 2, c.width / 2 + Math.cos(a) * L / 2, c.height / 2 + Math.sin(a) * L / 2); gr.addColorStop(0, '#' + colorOf(pg.bg).hex); gr.addColorStop(1, '#' + colorOf(pg.bg2).hex); g.fillStyle = gr; g.fillRect(0, 0, c.width, c.height); slide.background = {data: c.toDataURL('image/png')}; }
    else slide.background = {color: colorOf(pg.bg || 'bg').hex};
    const list = [...(doc.master && pg.useMaster !== false ? doc.master.elements : []), ...pg.elements].filter(e => !e.hidden);
    for (const e of list){ slide.__cur = 'mk_' + e.id;
      const node = st.querySelector(`[data-id="${e.id}"]`); if (!node) continue;
      const box = {x: PX(e.x), y: PX(e.y), w: PX(e.w), h: PX(e.h), rotate: e.rot || 0}; const tr = e.opacity != null && e.opacity < 1 ? Math.round((1 - e.opacity) * 100) : 0;
      const fillC = e.fill ? colorOf(e.fill) : null; const fill = fillC ? {color: fillC.hex, transparency: Math.max(tr, Math.round((1 - fillC.a) * 100))} : undefined;
      const native = e.type === 'video' || (e.type === 'text' && !e.fill2 && !e.glass && !(e.gradText && e.gradText.on) && !(e.cols > 1) && !e.mask) || (e.type === 'counter') || (e.type === 'shape' && SHAPE[e.shape] && !e.fill2 && !e.glass) || (e.type === 'button' && !e.fill2 && (e.variant || 'solid') !== 'glow') || e.type === 'table' || e.type === 'chart';
      try {
        if (!native){ const data = await rasterEl(node, e, pg.bg2 ? null : colorOf(pg.bg || 'bg').hex); slide.addImage(Object.assign({data, transparency: tr || undefined}, box)); continue; }
        if (e.type === 'text' || e.type === 'counter'){
          const runs = e.type === 'counter' ? [{text: (e.prefix || '') + MK.fmtNum(e.value, e.dec, e.sep) + (e.suffix || '')}] : runsFromHTML(e.html || '', e);
          const c = colorOf(e.color || 'text');
          slide.addText(runs, Object.assign({}, box, {fontFace: FACE(e.font), fontSize: Math.max(1, (e.size || 20) * (72 / PXD)), color: c.hex, bold: +e.weight >= 600, italic: !!e.italic, underline: e.underline ? {style: 'sng'} : undefined, align: e.align === 'justify' ? 'justify' : (e.align || 'left'),
            valign: {top: 'top', middle: 'middle', bottom: 'bottom'}[e.valign || (e.type === 'counter' ? 'middle' : 'top')], margin: (e.pad || 0) * (72 / PXD), lineSpacingMultiple: Math.max(0.5, e.lh || 1.2), charSpacing: (e.ls || 0) * (e.size || 20) * (72 / PXD),
            fill, rectRadius: e.radius && fill ? Math.min(PX(e.radius), PX(Math.min(e.w, e.h) / 2)) : undefined, shape: e.radius && fill ? pptx.ShapeType.roundRect : undefined, transparency: tr || undefined, fit: 'none', paraSpaceBefore: 0, paraSpaceAfter: 0}));
        } else if (e.type === 'shape'){
          const sh = e.shape === 'rect' && e.radius ? 'roundRect' : SHAPE[e.shape]; const ln = e.stroke && e.strokeW ? {color: colorOf(e.stroke).hex, width: e.strokeW * (72 / PXD)} : {type: 'none'};
          slide.addShape(pptx.ShapeType[sh] || sh, Object.assign({}, box, {fill: fill || {type: 'none'}, line: ln, rectRadius: sh === 'roundRect' ? Math.min(PX(e.radius), PX(Math.min(e.w, e.h) / 2)) : undefined}));
        } else if (e.type === 'button'){
          const c = colorOf(e.color || 'onAccent'), v = e.variant || 'solid', fc = colorOf(e.fill || 'accent');
          slide.addText([{text: (e.html || '').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ')}], Object.assign({}, box, {fontFace: FACE(e.font), fontSize: (e.size || 22) * (72 / PXD), color: c.hex, bold: +e.weight >= 600, align: e.align || 'center', valign: 'middle',
            shape: pptx.ShapeType.roundRect, rectRadius: Math.min(PX(e.radius ?? 999), PX(Math.min(e.w, e.h) / 2)), fill: v === 'solid' ? {color: fc.hex} : {type: 'none'}, line: v === 'outline' ? {color: fc.hex, width: (e.strokeW || 2) * (72 / PXD)} : {type: 'none'}}));
        } else if (e.type === 'table'){
          const R0 = e.rows || [], nc = Math.max(1, ...R0.map(r => r.length)), cover = new Set(), mAt = {};
          (e.merge || []).forEach(m => { mAt[m.r + ',' + m.c] = m; for (let r = m.r; r < m.r + m.rs; r++) for (let c = m.c; c < m.c + m.cs; c++) if (r !== m.r || c !== m.c) cover.add(r + ',' + c); });
          const lc = colorOf(e.lineColor || 'line').hex, lw = Math.max(0.25, (e.lineW ?? 1) * (72 / PXD)), B = e.borders || 'rows', none = {type: 'none'}, ln = {type: 'solid', pt: lw, color: lc};
          const rows = R0.map((r, ri) => { const out = []; const isH = ri === 0 && e.header, isF = e.footer && ri === R0.length - 1 && R0.length > 1;
            for (let ci = 0; ci < nc; ci++){ const k = ri + ',' + ci; if (cover.has(k)) continue; const o = {valign: e.vcell === 'middle' ? 'middle' : e.vcell === 'bottom' ? 'bottom' : 'top', align: (e.colAlign && e.colAlign[ci]) || (ci > 0 && e.numRight ? 'right' : 'left')};
              if (isH){ o.bold = true; const hf = colorOf(e.headFill || 'inv'); if (hf.a > 0.05) o.fill = {color: hf.hex}; o.color = colorOf(e.headColor || 'onInv').hex; }
              else if (isF){ o.bold = true; if (e.footFill) o.fill = {color: colorOf(e.footFill).hex}; }
              else if (e.stripe && ri % 2 === (e.header ? 0 : 1)) o.fill = {color: colorOf(e.stripeFill || 'surface2').hex}; else if (e.fill) o.fill = {color: colorOf(e.fill).hex};
              if (e.firstCol && ci === 0 && !isH) o.bold = true;
              const cs = e.cells && e.cells[k]; if (cs){ if (cs.fill) o.fill = {color: colorOf(cs.fill).hex}; if (cs.color) o.color = colorOf(cs.color).hex; if (cs.bold) o.bold = true; if (cs.italic) o.italic = true; if (cs.align) o.align = cs.align; }
              const m = mAt[k]; if (m){ if (m.rs > 1) o.rowspan = m.rs; if (m.cs > 1) o.colspan = m.cs; }
              const bt = B === 'all' || (B === 'outer' && ri === 0) || (isF), bb = B === 'all' || B === 'rows' || (B === 'head' && isH) || (B === 'outer' && ri === R0.length - 1), bl = B === 'all' || (B === 'outer' && ci === 0), br = B === 'all' || (B === 'cols' && ci < nc - 1) || (B === 'outer' && ci === nc - 1);
              o.border = [bt ? ln : none, br ? ln : none, bb ? ln : none, bl ? ln : none];
              out.push({text: String(r[ci] ?? '').replace(/<br\s*\/?>/g, '\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>'), options: o}); }
            return out; });
          const sum = (e.colW && e.colW.length === nc) ? e.colW.reduce((a, b) => a + (+b || 1), 0) : nc, cw = Array.from({length: nc}, (_, i) => PX(e.w) * ((e.colW && e.colW.length === nc ? (+e.colW[i] || 1) : 1) / sum));
          const pad = e.cpad != null ? e.cpad * (72 / PXD) / 72 : (e.size || 20) * 0.4 / 72;
          slide.addTable(rows, Object.assign({}, box, {fontFace: FACE(e.font), fontSize: (e.size || 20) * (72 / PXD), color: colorOf(e.color || 'text').hex, colW: cw, autoPage: false, margin: pad}));
        } else if (e.type === 'video'){
          const cover = e.poster ? await assetData(e.poster) : null, emb = e.embed ? MK.embedOf(e.embed, {}) : null;
          if (emb && emb.iframe) slide.addMedia(Object.assign({type: 'online', link: emb.kind === 'youtube' ? `https://www.youtube.com/embed/${emb.id}` : emb.src, cover: cover || undefined}, box));
          else if (e.asset){ const data = await assetData(e.asset); slide.addMedia(Object.assign({type: 'video', data, cover: cover || undefined}, box)); }
          else if (cover) slide.addImage(Object.assign({data: cover}, box));
        } else if (e.type === 'chart'){
          const data = e.data || [], pal = MK.palette(doc, view.dark), multi = e.colors === 'multi';
          const cols = multi ? ['accent', 'accent2', 'text', 'text3', 'invAccent', 'text2'].map(k => colorOf(k).hex) : data.map((_, i) => colorOf(i === e.hl ? (e.hlColor || 'accent2') : (e.barColor || 'accent')).hex);
          const rows = [{name: doc.title || 'Data', labels: data.map(d => String(d.l)), values: data.map(d => +d.v || 0)}], ink = colorOf(e.color || 'text').hex, fz = (e.size || 20) * (72 / PXD), mainC = colorOf(e.barColor || 'accent').hex;
          const unit = e.unit ? `"${(e.unit === '%' ? '' : ' ') + String(e.unit).replace(/"/g, '')}"` : '', fmt = '#,##0' + (e.dec ? '.' + '0'.repeat(e.dec) : '') + unit;
          if (e.kind === 'pie' || e.kind === 'donut'){
            const donut = e.kind === 'donut', S2 = colorOf('surface2').hex, A = colorOf('accent').hex, hx = (h, k) => parseInt(h.slice(k, k + 2), 16);
            const shade = i => { const q = 1 - (i % 6) * 0.14; return [0, 2, 4].map(k => Math.round(hx(A, k) * q + hx(S2, k) * (1 - q)).toString(16).padStart(2, '0')).join('').toUpperCase(); };
            const many = ['accent', 'accent2', 'text', 'text3', 'invAccent', 'text2'].map(k => colorOf(k).hex), pie = data.map((_, i) => e.colors === 'single' ? shade(i) : many[i % many.length]);
            const lum = h => 0.3 * hx(h, 0) + 0.59 * hx(h, 2) + 0.11 * hx(h, 4), tot = data.reduce((a, d) => a + Math.max(0, +d.v || 0), 0) || 1, light = data.reduce((a, d, i) => a + Math.max(0, +d.v || 0) / tot * lum(pie[i]), 0) > 150;
            const side = Math.min(box.w * 0.55, box.h * 0.96), L = {x: 0.01, y: (box.h - side) / 2 / box.h, w: side / box.w, h: side / box.h};
            slide.addChart(donut ? pptx.ChartType.doughnut : pptx.ChartType.pie, rows, Object.assign({}, box, {chartColors: pie, layout: L, holeSize: Math.round((e.hole ?? 0.58) * 100), dataBorder: {pt: 1.5, color: colorOf('bg').hex}, showTitle: false,
              showLegend: true, legendPos: 'r', legendColor: ink, legendFontSize: fz * 0.9, legendFontFace: FACE(e.font), showValue: e.showV !== false && !e.pct, showPercent: e.showV !== false && !!e.pct, showLabel: false, showLeaderLines: false,
              dataLabelPosition: donut ? undefined : 'inEnd', dataLabelFormatCode: e.pct ? '0%' : fmt, dataLabelColor: light ? '14151A' : 'FFFFFF', dataLabelFontSize: fz * 0.75, dataLabelFontBold: true, dataLabelFontFace: FACE(e.font)}));
            if (donut && e.center) slide.addText(String(e.center), {x: box.x + box.w * L.x, y: box.y + box.h * L.y, w: side, h: side, align: 'center', valign: 'middle', margin: 0, fontFace: FACE(e.font), fontSize: fz * 1.8, bold: true, color: ink});
          } else if (e.kind === 'line' || e.kind === 'area'){
            const line = {chartColors: [mainC], lineSize: (e.lineW || 5) * (72 / PXD), lineSmooth: e.smooth !== false && data.length > 2, lineDataSymbol: 'circle', lineDataSymbolSize: 9,
              showValue: e.showV !== false, dataLabelPosition: 't', dataLabelFormatCode: fmt, dataLabelColor: ink, dataLabelFontSize: fz, dataLabelFontFace: FACE(e.font)};
            const axes = {valAxisMinVal: 0, valAxisHidden: true, valAxisLineShow: false, valGridLine: e.grid === false ? {style: 'none'} : {color: colorOf('line').hex, size: 0.75}, catGridLine: {style: 'none'}, catAxisLabelColor: ink, catAxisLabelFontSize: fz, catAxisLabelFontFace: FACE(e.font), showLegend: false};
            /* an area chart has no line or markers of its own in PowerPoint, so the line is drawn over it */
            if (e.kind === 'area') slide.addChart([{type: pptx.ChartType.area, data: rows, options: {chartColors: [mainC], chartColorsOpacity: 30, showValue: false}}, {type: pptx.ChartType.line, data: rows.map(o => ({...o})), options: Object.assign({}, line, {lineSmooth: false})}], Object.assign({}, box, axes));
            else slide.addChart(pptx.ChartType.line, rows, Object.assign({}, box, line, axes));
          } else
          slide.addChart(pptx.ChartType.bar, rows, Object.assign({}, box, {barDir: e.kind === 'hbar' ? 'bar' : 'col', chartColors: cols, showValue: e.showV !== false, dataLabelColor: colorOf(e.color || 'text').hex,
            dataLabelFontSize: (e.size || 20) * 0.4, catAxisLabelColor: colorOf(e.color || 'text').hex, catAxisLabelFontSize: (e.size || 20) * 0.4, catAxisLabelFontFace: FACE(e.font), valAxisHidden: true, valGridLine: {style: 'none'}, catGridLine: {style: 'none'}, barGapWidthPct: 60, showLegend: false, valAxisLineShow: false}));
        }
      } catch(err){ console.warn('pptx element', e.type, err); try { const data = await rasterEl(node, e, null); slide.addImage(Object.assign({data}, box)); } catch(e2){} }
    }
  }
  busy(true, 'PPTX…'); const blob = await pptx.write({outputType: 'blob'}); busy(false); host.innerHTML = ''; return blob;
}
