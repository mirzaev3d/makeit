(function(){
'use strict';
const PRISTINE = '<!DOCTYPE html>\n' + document.documentElement.outerHTML;
/* claude.ai sahifasi fetch('data:…') ni taqiqlaydi: bunday manzillar tarmoqsiz ochiladi, qolgani odatdagidek. */
const fetch = (u, o) => { if (typeof u !== 'string' || !u.startsWith('data:')) return window.fetch(u, o);
  return new Promise(res => { const i = u.indexOf(','), meta = u.slice(5, i), b64 = /;base64$/i.test(meta), raw = b64 ? atob(u.slice(i + 1)) : decodeURIComponent(u.slice(i + 1));
    res(new Response(b64 ? Uint8Array.from(raw, c => c.charCodeAt(0)) : raw, {headers: {'content-type': meta.replace(/;base64$/i, '') || 'text/plain'}})); }); };
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const LIB = JSON.parse($('#library').textContent);
const esc = MK.esc;
const uid = (p = 'e') => p + Math.random().toString(36).slice(2, 9);
const clone = o => JSON.parse(JSON.stringify(o));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/* ============ i18n ============ */
let UL = 'en'; try { UL = localStorage.getItem('maket-ui-lang') || 'en'; } catch(e){} if (UL !== 'ru' && UL !== 'en') UL = 'en';
const t = k => { const r = window.MKL[k]; if (!r) return k; return r[{ru: 1, en: 2}[UL] ?? 2] ?? r[2] ?? r[0]; };

/* ============ icons ============ */
const P = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const IC = {
  select: P('<path d="m4 3 7 17 2.5-7.5L21 10z"/>'), direct: P('<path d="m4 3 7 17 2.5-7.5L21 10z" fill="currentColor"/>'), text: P('<path d="M4 7V4h16v3M9 20h6M12 4v16"/>'),
  rect: P('<rect x="4" y="5" width="16" height="14" rx="1.5"/>'), ellipse: P('<ellipse cx="12" cy="12" rx="8.5" ry="7"/>'), line: P('<path d="M5 19 19 5"/>'), poly: P('<path d="m12 3 9 16H3z"/>'),
  frame: P('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="m3 3 18 18M21 3 3 21"/>'), hand: P('<path d="M18 11V6a2 2 0 0 0-4 0v5M14 10V4a2 2 0 0 0-4 0v6M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.4l-3.6-3.6a2 2 0 0 1 2.8-2.8L7 15"/>'),
  zoom: P('<circle cx="11" cy="11" r="7"/><path d="m21 21-5-5M11 8v6M8 11h6"/>'), undo: P('<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>'), redo: P('<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>'),
  plus: P('<path d="M12 5v14M5 12h14"/>'), minus: P('<path d="M5 12h14"/>'), play: P('<path d="M7 4v16l13-8z" fill="currentColor"/>'), eye: P('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
  eyeoff: P('<path d="M17.9 17.9A10 10 0 0 1 12 19c-6.4 0-10-7-10-7a18 18 0 0 1 4.2-5.1M9.9 5.2A9 9 0 0 1 12 5c6.4 0 10 7 10 7a18 18 0 0 1-2.2 3.2M14.1 14.1a3 3 0 1 1-4.2-4.2M2 2l20 20"/>'),
  pencil: P('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'), lock: P('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'), unlock: P('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-2"/>'),
  copy: P('<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>'), cut: P('<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12"/>'),
  paste: P('<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>'), trash: P('<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>'),
  front: P('<rect x="8" y="8" width="12" height="12" rx="2" fill="currentColor"/><path d="M4 16V5a1 1 0 0 1 1-1h11"/>'), back: P('<rect x="4" y="4" width="12" height="12" rx="2"/><path d="M8 20h11a1 1 0 0 0 1-1V8"/>'),
  up: P('<path d="m6 15 6-6 6 6"/>'), down: P('<path d="m6 9 6 6 6-6"/>'), right: P('<path d="m9 6 6 6-6 6"/>'), group: P('<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/><path d="M11 7h4a2 2 0 0 1 2 2v4"/>'),
  ungroup: P('<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/>'), al: P('<path d="M4 3v18M8 7h12M8 17h7"/>'), ach: P('<path d="M12 3v18M6 7h12M8 17h8"/>'), ar: P('<path d="M20 3v18M4 7h12M9 17h7"/>'),
  at: P('<path d="M3 4h18M7 8v12M17 8v7"/>'), acv: P('<path d="M3 12h18M7 6v12M17 8v8"/>'), ab: P('<path d="M3 20h18M7 4v12M17 9v7"/>'), dh: P('<path d="M4 4v16M20 4v16M10 8h4v8h-4z"/>'), dv: P('<path d="M4 4h16M4 20h16M8 10v4h8v-4z"/>'),
  tl: P('<path d="M4 6h16M4 12h10M4 18h13"/>'), tc: P('<path d="M4 6h16M7 12h10M5.5 18h13"/>'), tr: P('<path d="M4 6h16M10 12h10M7 18h13"/>'), tj: P('<path d="M4 6h16M4 12h16M4 18h16"/>'),
  vt: P('<path d="M4 4h16M12 8v12M8 12l4-4 4 4"/>'), vm: P('<path d="M4 12h16M12 3v5M12 16v5"/>'), vb: P('<path d="M4 20h16M12 4v12M8 12l4 4 4-4"/>'),
  bold: P('<path d="M7 5h6a3.5 3.5 0 0 1 0 7H7zM7 12h7a3.5 3.5 0 0 1 0 7H7z"/>'), italic: P('<path d="M10 5h8M6 19h8M14 5l-4 14"/>'), under: P('<path d="M7 4v7a5 5 0 0 0 10 0V4M5 20h14"/>'), clear: P('<path d="M4 7V4h16v3M5 20h6M13 4 8 20M15 15l5 5M20 15l-5 5"/>'),
  flipH: P('<path d="M12 3v18M16 7l4 5-4 5zM8 7l-4 5 4 5z"/>'), flipV: P('<path d="M3 12h18M7 8l5-4 5 4zM7 16l5 4 5-4z"/>'), image: P('<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>'),
  upload: P('<path d="M12 21V9M7 14l5-5 5 5M5 3h14"/>'), download: P('<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>'), pages: P('<rect x="4" y="3" width="13" height="16" rx="2"/><path d="M8 21h10a2 2 0 0 0 2-2V7"/>'),
  layers: P('<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>'), grid: P('<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>'),
  sparkle: P('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>'), wand: P('<path d="m15 4 5 5L9 20H4v-5zM13 6l5 5"/>'), sun: P('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  moon: P('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>'), globe: P('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'), ruler: P('<path d="M3 17 17 3l4 4L7 21z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/>'),
  magnet: P('<path d="M6 15V9a6 6 0 0 1 12 0v6M6 15a6 6 0 0 0 12 0M6 11h3M15 11h3"/>'), guides: P('<path d="M3 8h18M3 16h18M8 3v18M16 3v18" stroke-dasharray="2 3"/>'), master: P('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>'),
  link: P('<path d="M10 14a5 5 0 0 0 7.1 0l3-3a5 5 0 0 0-7.1-7.1l-1 1M14 10a5 5 0 0 0-7.1 0l-3 3a5 5 0 0 0 7.1 7.1l1-1"/>'), more: P('<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>'),
  file: P('<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/>'), folder: P('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'), save: P('<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/>'),
  html: P('<path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 4l-4 16"/>'), pdf: P('<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M9 15h6"/>'), png: P('<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/>'),
  key: P('<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>'), brush: P('<path d="M9.06 11.9 17 4a2.1 2.1 0 0 1 3 3l-7.9 7.94M7 14a3 3 0 0 0-3 3c0 1.5-1 2-2 2 2 2 6 2 7-1a3 3 0 0 0-2-4z"/>'),
  fit: P('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'), x: P('<path d="M18 6 6 18M6 6l12 12"/>'), check: P('<path d="m5 12 5 5L20 7"/>'), new: P('<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M12 11v6M9 14h6"/>'),
  table: P('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 4v16"/>'), chart: P('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'), counter: P('<path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/>'),
  car: P('<rect x="2" y="6" width="14" height="12" rx="2"/><path d="M19 8v8M22 10v4"/>'), compare: P('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M12 2v20"/><path d="m9 10-2 2 2 2M15 10l2 2-2 2"/>'), button: P('<rect x="3" y="7" width="18" height="10" rx="5"/><path d="M8 12h8"/>'),
  star: P('<path d="m12 3 2.8 5.8 6.2.9-4.5 4.4 1 6.2L12 17.4 6.5 20.3l1-6.2L3 9.7l6.2-.9z"/>'), shapes: P('<rect x="3" y="3" width="10" height="10" rx="2"/><circle cx="16.5" cy="16.5" r="4.5"/>'), motion: P('<path d="M5 12h4M3 7h6M5 17h4"/><circle cx="16" cy="12" r="5"/>'),
  doc: P('<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>'), design: P('<path d="M12 22a10 10 0 1 1 10-10c0 2.8-2.2 4-4 4h-2a2 2 0 0 0-1.4 3.4A1.9 1.9 0 0 1 12 22z"/><circle cx="7.5" cy="10.5" r="1"/><circle cx="12" cy="7.5" r="1"/><circle cx="16.5" cy="10.5" r="1"/>')
};

/* ============ state ============ */
let doc = null, cur = 0, sel = [], tool = 'select', editingId = null, mode = 'edit', S = 1, zoomMode = 'fit', zoomV = 1;
let view = {rulers: true, guides: true, grid: false, snap: true, dark: false};
try { Object.assign(view, JSON.parse(localStorage.getItem('maket-view') || '{}')); } catch(e){}
const saveView = () => { try { localStorage.setItem('maket-view', JSON.stringify(view)); } catch(e){} };
let uiTheme = 'light'; try { uiTheme = localStorage.getItem('makeit-ui') || 'light'; } catch(e){}
const UI0 = uiTheme; document.documentElement.dataset.ui = uiTheme;
const isMaster = () => cur === 'M';
const page = () => isMaster() ? doc.master : doc.pages[cur];
const els = () => page().elements;
const byId = id => els().find(e => e.id === id);
const selEls = () => sel.map(byId).filter(Boolean);

/* ============ assets ============ */
function allAssets(){ return Object.assign({}, LIB, doc ? doc.assets : {}); }
function syncAssets(){ MK.setAssets(allAssets()); }

/* ============ history ============ */
let hist = [], hpos = -1;
const SNAPKEYS = ['title', 'w', 'h', 'theme', 'pages', 'master', 'styles', 'guides', 'grid', 'transition', 'trans', 'nav'];
function snap(){ const o = {}; SNAPKEYS.forEach(k => o[k] = doc[k]); o._cur = cur; return JSON.stringify(o); }
function resetHist(){ hist = [snap()]; hpos = 0; updUndo(); }
function commit(){ const s = snap(); if (hist[hpos] === s) return; hist = hist.slice(0, hpos + 1); hist.push(s); if (hist.length > 200) hist.shift(); hpos = hist.length - 1; updUndo(); autosave(); scheduleThumbs(); }
function restore(i, at){ const o = JSON.parse(hist[i]); if (at != null) o._cur = at; SNAPKEYS.forEach(k => doc[k] = o[k]); cur = o._cur === 'M' ? 'M' : Math.min(o._cur, doc.pages.length - 1); hpos = i; sel = sel.filter(id => byId(id)); $('#title').value = doc.title; renderAll(); updUndo(); autosave(); }
function undo(){ if (editingId) finishEdit(); if (hpos > 0) restore(hpos - 1, JSON.parse(hist[hpos])._cur); /* stay on the page where the change was made */ }
function redo(){ if (hpos < hist.length - 1) restore(hpos + 1); }
function updUndo(){ const u = $('#tbUndo'), r = $('#tbRedo'); if (u) u.disabled = hpos <= 0; if (r) r.disabled = hpos >= hist.length - 1; }
let cT; const commitSoon = () => { clearTimeout(cT); cT = setTimeout(commit, 400); };

/* ============ autosave (IndexedDB) ============ */
let asT;
function idb(){ return new Promise((res, rej) => { const r = indexedDB.open('maket-studio', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); }
async function idbGet(k){ try { const db = await idb(); return await new Promise(r => { const q = db.transaction('kv').objectStore('kv').get(k); q.onsuccess = () => r(q.result); q.onerror = () => r(null); }); } catch(e){ return null; } }
async function idbSet(k, v){ try { const db = await idb(); db.transaction('kv', 'readwrite').objectStore('kv').put(v, k); } catch(e){} }
function autosave(){ clearTimeout(asT); asT = setTimeout(() => { if (!doc) return; doc.savedAt = Date.now(); idbSet('draft', JSON.stringify(doc)); }, 800); }

/* ============ document factory ============ */
function defaults(){ return {grid: {top: 80, bottom: 80, left: 100, right: 100, cols: 12, gutter: 24}, guides: {x: [], y: []}, styles: defaultStyles(), transition: 'fade', master: {bg: 'bg', elements: []}, assets: {}, dark: false}; }
function defaultStyles(){ return [
  {id: 'h1', name: 'Heading 1', font: 'head', size: 96, weight: 900, lh: 0.98, ls: -0.02, color: 'text'},
  {id: 'h2', name: 'Heading 2', font: 'head', size: 56, weight: 800, lh: 1.05, ls: -0.01, color: 'text'},
  {id: 'h3', name: 'Heading 3', font: 'head', size: 34, weight: 700, lh: 1.15, ls: 0, color: 'text'},
  {id: 'body', name: 'Body', font: 'body', size: 26, weight: 400, lh: 1.5, ls: 0, color: 'text2'},
  {id: 'small', name: 'Caption', font: 'body', size: 18, weight: 500, lh: 1.4, ls: 0, color: 'text3'},
  {id: 'kicker', name: 'Kicker', font: 'body', size: 20, weight: 700, lh: 1.2, ls: 0.12, color: 'accent', upper: true},
  {id: 'quote', name: 'Quote', font: 'head', size: 54, weight: 700, lh: 1.15, ls: -0.01, color: 'text', italic: true}]; }
function newDoc(w, h, preset, title){ return Object.assign(defaults(), {id: uid('d'), title: title || t('untitled'), w, h, theme: {preset: preset || 'lime'}, pages: [{id: uid('p'), bg: 'bg', elements: [], transition: null}]}); }
function normalize(d){
  const base = defaults(); for (const k in base) if (d[k] == null) d[k] = base[k];
  d.id = d.id || uid('d'); d.theme = d.theme || {preset: 'lime'}; d.pages = d.pages || []; if (!d.pages.length) d.pages.push({id: uid('p'), bg: 'bg', elements: []});
  if (!d.master.elements) d.master.elements = [];
  return d;
}

/* ============ rendering ============ */
const stage = $('#stage'), canvas = $('#canvas'), vp = $('#viewport'), scroller = $('#scroller'), overlay = $('#overlay'), guideL = $('#guideL'), gridL = $('#gridL');
function ctxFor(i){ return {mode: i === 'M' ? 'master' : 'edit', pageNo: i === 'M' ? '#' : i + 1, pages: doc.pages.length, phText: t('dropImage')}; }
function renderStage(){
  if (editingId) return;
  MK.applyTheme(canvas, doc, view.dark);
  const pg = page();
  MK.renderPage(isMaster() ? {bg: doc.master.bg || 'bg', elements: doc.master.elements, useMaster: false} : pg, doc, stage, ctxFor(cur));
  stage.querySelectorAll('.el').forEach(n => { const e = byId(n.dataset.id); if (e && e.locked) n.classList.add('locked'); });
  drawGrid(); drawGuides(); drawOverlay(); status();
}
function renderAll(){ renderStage(); renderPages(); renderLayers(); renderInspector(); renderToolbar(); }
function thumb(pg, w, master){
  const th = document.createElement('div'); th.className = 'th'; const h = Math.round(w * doc.h / doc.w); th.style.width = w + 'px'; th.style.height = h + 'px';
  const st = document.createElement('div'); st.className = 'mk-stage'; st.style.transform = `scale(${w / doc.w})`; MK.applyTheme(th, doc, view.dark);
  MK.renderPage(master ? {bg: doc.master.bg || 'bg', elements: doc.master.elements, useMaster: false} : pg, doc, st, {mode: 'thumb', pageNo: master ? '#' : doc.pages.indexOf(pg) + 1, pages: doc.pages.length, phText: ''});
  th.appendChild(st); return th;
}

/* ============ layout / zoom ============ */
function layout(){
  const vw = vp.clientWidth, vh = vp.clientHeight, pad = 60;
  const fit = Math.min((vw - pad * 2) / doc.w, (vh - pad * 2) / doc.h);
  S = zoomMode === 'fit' ? Math.max(0.05, fit) : zoomV;
  const cw = doc.w * S, ch = doc.h * S, sw = Math.max(vw, cw + pad * 2), sh = Math.max(vh, ch + pad * 2);
  scroller.style.width = sw + 'px'; scroller.style.height = sh + 'px';
  canvas.style.left = (sw - cw) / 2 + 'px'; canvas.style.top = (sh - ch) / 2 + 'px';
  canvas.style.width = doc.w + 'px'; canvas.style.height = doc.h + 'px';
  canvas.style.transform = `scale(${S})`; canvas.style.setProperty('--s', S);
  [gridL, guideL, overlay].forEach(x => { x.style.width = doc.w + 'px'; x.style.height = doc.h + 'px'; });
  const z = $('#zoomv'); if (z) z.textContent = Math.round(S * 100) + '%';
  drawRulers();
}
function setZoom(z, anchor){
  const old = S; zoomMode = 'manual'; zoomV = clamp(z, 0.05, 8);
  const r = vp.getBoundingClientRect(), ax = anchor ? anchor.x - r.left : vp.clientWidth / 2, ay = anchor ? anchor.y - r.top : vp.clientHeight / 2;
  const sx = (vp.scrollLeft + ax - canvas.offsetLeft) / old, sy = (vp.scrollTop + ay - canvas.offsetTop) / old;
  layout(); vp.scrollLeft = canvas.offsetLeft + sx * S - ax; vp.scrollTop = canvas.offsetTop + sy * S - ay;
}
function zoomFit(){ zoomMode = 'fit'; layout(); }
new ResizeObserver(() => { if (doc) layout(); }).observe(vp);
vp.addEventListener('scroll', drawRulers);
vp.addEventListener('wheel', ev => { if (ev.ctrlKey || ev.metaKey){ ev.preventDefault(); setZoom(S * (ev.deltaY < 0 ? 1.1 : 1 / 1.1), {x: ev.clientX, y: ev.clientY}); } }, {passive: false});
const toDoc = ev => { const r = canvas.getBoundingClientRect(); return {x: (ev.clientX - r.left) / S, y: (ev.clientY - r.top) / S}; };

/* ============ rulers & guides & grid ============ */
function drawRulers(){
  if (!doc) return;
  $('#work').classList.toggle('norulers', !view.rulers); if (!view.rulers) return;
  const dpr = devicePixelRatio || 1, cs = getComputedStyle(document.documentElement);
  const fg = cs.getPropertyValue('--u-mute').trim() || '#888', bg = cs.getPropertyValue('--u-panel').trim() || '#161b22';
  const cr = canvas.getBoundingClientRect();
  [['rulerX', 'x'], ['rulerY', 'y']].forEach(([id, ax]) => {
    const c = $('#' + id), r = c.getBoundingClientRect(); c.width = r.width * dpr; c.height = r.height * dpr;
    const g = c.getContext('2d'); g.scale(dpr, dpr); g.fillStyle = bg; g.fillRect(0, 0, r.width, r.height);
    g.strokeStyle = fg; g.fillStyle = fg; g.font = '9px Inter,sans-serif'; g.lineWidth = 1; g.globalAlpha = .9;
    const origin = ax === 'x' ? cr.left - r.left : cr.top - r.top, len = ax === 'x' ? r.width : r.height;
    const steps = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000]; const major = steps.find(s => s * S >= 70) || 1000, minor = major / (major % 5 === 0 ? 5 : 4);
    const startU = Math.floor((-origin) / S / minor) * minor, endU = (len - origin) / S;
    g.beginPath();
    for (let u = startU; u <= endU; u += minor){
      const p = Math.round(origin + u * S) + .5, isM = Math.abs(u / major - Math.round(u / major)) < 1e-6, l = isM ? 20 : 5;
      if (ax === 'x'){ g.moveTo(p, 20 - l); g.lineTo(p, 20); if (isM) g.fillText(String(Math.round(u)), p + 3, 9); }
      else { g.moveTo(20 - l, p); g.lineTo(20, p); if (isM){ g.save(); g.translate(9, p + 3); g.rotate(-Math.PI / 2); g.fillText(String(Math.round(u)), 0, 0); g.restore(); } }
    }
    g.stroke();
    // selection extent
    const els_ = selEls(); if (els_.length){ const b = bbox(els_); g.globalAlpha = .25; g.fillStyle = '#3B9EFF';
      if (ax === 'x') g.fillRect(origin + b.x * S, 0, b.w * S, 20); else g.fillRect(0, origin + b.y * S, 20, b.h * S); }
  });
}
function drawGrid(){
  gridL.innerHTML = ''; if (!view.grid) return; const G = doc.grid;
  const iw = doc.w - G.left - G.right, cw = (iw - G.gutter * (G.cols - 1)) / G.cols;
  let h = `<div class="mrg" style="left:${G.left}px;top:${G.top}px;width:${iw}px;height:${doc.h - G.top - G.bottom}px"></div>`;
  for (let i = 0; i < G.cols; i++) h += `<div class="colb" style="left:${G.left + i * (cw + G.gutter)}px;width:${cw}px"></div>`;
  gridL.innerHTML = h;
}
function drawGuides(){
  guideL.innerHTML = ''; if (!view.guides) return;
  doc.guides.x.forEach((v, i) => guideL.insertAdjacentHTML('beforeend', `<div class="gd x" data-ax="x" data-i="${i}" style="left:${v}px"></div>`));
  doc.guides.y.forEach((v, i) => guideL.insertAdjacentHTML('beforeend', `<div class="gd y" data-ax="y" data-i="${i}" style="top:${v}px"></div>`));
}
function guideDrag(ax, i, ev){
  const rulerRect = $(ax === 'x' ? '#rulerY' : '#rulerX').getBoundingClientRect();
  const mv = e => { const p = toDoc(e); let v = Math.round(ax === 'x' ? p.x : p.y); doc.guides[ax][i] = v; drawGuides(); drawOverlay(`<div class="dims" style="left:${ax === 'x' ? v : doc.w / 2}px;top:${ax === 'x' ? doc.h / 2 : v}px">${v}</div>`); };
  const up = e => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up);
    const outX = ax === 'x' ? e.clientX < rulerRect.right + 2 : false, outY = ax === 'y' ? e.clientY < rulerRect.bottom + 2 : false;
    if (outX || outY) doc.guides[ax].splice(i, 1); drawGuides(); drawOverlay(); commit(); };
  addEventListener('pointermove', mv); addEventListener('pointerup', up); ev.preventDefault();
}
['rulerX', 'rulerY'].forEach(id => $('#' + id).addEventListener('pointerdown', ev => {
  if (!view.guides){ view.guides = true; saveView(); }
  const ax = id === 'rulerX' ? 'y' : 'x'; const p = toDoc(ev); doc.guides[ax].push(Math.round(ax === 'x' ? p.x : p.y)); drawGuides(); guideDrag(ax, doc.guides[ax].length - 1, ev);
}));
guideL.addEventListener('pointerdown', ev => { const g = ev.target.closest('.gd'); if (!g) return; ev.stopPropagation(); guideDrag(g.dataset.ax, +g.dataset.i, ev); });
$('#corner').onclick = () => { doc.guides = {x: [], y: []}; drawGuides(); commit(); toast(t('guidesCleared')); };

/* ============ selection overlay ============ */
function rotBox(e){
  if (!e.rot) return {x1: e.x, y1: e.y, x2: e.x + e.w, y2: e.y + e.h};
  const a = e.rot * Math.PI / 180, c = Math.abs(Math.cos(a)), s = Math.abs(Math.sin(a)), w = e.w * c + e.h * s, h = e.w * s + e.h * c, cx = e.x + e.w / 2, cy = e.y + e.h / 2;
  return {x1: cx - w / 2, y1: cy - h / 2, x2: cx + w / 2, y2: cy + h / 2};
}
function bbox(list){ let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity; list.forEach(e => { const r = rotBox(e); x1 = Math.min(x1, r.x1); y1 = Math.min(y1, r.y1); x2 = Math.max(x2, r.x2); y2 = Math.max(y2, r.y2); }); return {x: x1, y: y1, w: x2 - x1, h: y2 - y1}; }
const HANDLES = [['nw', -1, -1], ['n', 0, -1], ['ne', 1, -1], ['e', 1, 0], ['se', 1, 1], ['s', 0, 1], ['sw', -1, 1], ['w', -1, 0]];
const CURS = {nw: 'nwse-resize', se: 'nwse-resize', ne: 'nesw-resize', sw: 'nesw-resize', n: 'ns-resize', s: 'ns-resize', e: 'ew-resize', w: 'ew-resize'};
function drawOverlay(extra){
  overlay.innerHTML = '';
  const list = selEls();
  if (list.length && mode === 'edit'){
    const single = list.length === 1, e = list[0], locked = list.some(x => x.locked);
    const b = single ? {x: e.x, y: e.y, w: e.w, h: e.h} : bbox(list);
    const box = document.createElement('div'); box.className = 'selbox' + (single ? '' : ' multi') + (locked ? ' lk' : '');
    Object.assign(box.style, {left: b.x + 'px', top: b.y + 'px', width: b.w + 'px', height: b.h + 'px'}); if (single && e.rot) box.style.transform = `rotate(${e.rot}deg)`;
    if (!editingId && !locked){
      HANDLES.forEach(([k, dx, dy]) => { const h = document.createElement('div'); h.className = 'h'; h.dataset.h = k; h.style.left = (dx + 1) * 50 + '%'; h.style.top = (dy + 1) * 50 + '%'; h.style.cursor = CURS[k]; box.appendChild(h); });
      { const r = document.createElement('div'); r.className = 'h rot'; r.dataset.h = 'rot'; r.style.left = '50%'; r.style.top = 'calc(-30px / var(--s,1))'; box.appendChild(r); }
    }
    overlay.appendChild(box);
    if (!editingId && !drag){
      const bb = bbox(list), q = document.createElement('div'); q.className = 'qbar';
      q.style.left = (bb.x + bb.w / 2) + 'px'; q.style.top = `calc(${bb.y}px - ${single && !e.rot ? 44 : 14}px / var(--s,1))`;
      if (bb.y * S < 70) { q.style.top = `calc(${bb.y + bb.h}px + 52px / var(--s,1))`; }
      q.innerHTML = [['dup', 'copy', 'duplicate'], ['fwd', 'up', 'forward'], ['bwd', 'down', 'backward'], ['anim', 'sparkle', 'addAnim'], ['test', 'play', 'testAnim'], ['lock', locked ? 'unlock' : 'lock', locked ? 'unlock' : 'lock'], ['del', 'trash', 'delete'], ['more', 'more', 'more']]
        .map(([a, ic, tip]) => `<button data-q="${a}" data-tip="${tip}" class="${a === 'del' ? 'dg' : ''}">${IC[ic]}</button>`).join('');
      overlay.appendChild(q);
    }
  }
  if (extra) overlay.insertAdjacentHTML('beforeend', extra);
  if (view.rulers) drawRulers();
}
overlay.addEventListener('pointerdown', ev => { if (ev.target.closest('.qbar')) ev.stopPropagation(); });
overlay.addEventListener('click', ev => {
  const b = ev.target.closest('.qbar button'); if (!b) return; ev.stopPropagation();
  const a = b.dataset.q;
  ({dup: duplicateSel, fwd: () => arrange('forward'), bwd: () => arrange('backward'), anim: () => { rtab('motion'); }, test: testAnim, lock: toggleLock, del: deleteSel,
    group: () => groupSel(), ungroup: () => ungroupSel(), repl: () => replaceDialog(),
    more: () => { const r = b.getBoundingClientRect(); showMenu(elementMenu(), r.left, r.bottom + 4); }})[a]();
});

/* ============ selection helpers ============ */
function expandGroups(ids){ const out = new Set(ids); ids.forEach(id => { const e = byId(id); if (e && e.gid) els().forEach(x => { if (x.gid === e.gid) out.add(x.id); }); }); return [...out]; }
function setSel(ids){ sel = ids.filter(id => byId(id)); drawOverlay(); renderInspector(); highlightLayers(); renderToolbar(); status(); }
function selectAll(){ setSel(els().filter(e => !e.hidden).map(e => e.id)); }

/* ============ pointer: select / move / resize / rotate / draw / hand ============ */
let drag = null, spaceDown = false;
function elAt(ev){ return document.elementsFromPoint(ev.clientX, ev.clientY).find(x => x.classList && x.classList.contains('el') && x.parentElement === stage && !x.classList.contains('ms')); }
vp.addEventListener('pointerdown', ev => {
  if (mode !== 'edit' || ev.button === 2) return;
  closeMenus();
  if (ev.button === 1 || spaceDown || tool === 'hand'){ startPan(ev); return; }
  if (tool === 'zoom'){ setZoom(S * (ev.altKey ? 1 / 1.4 : 1.4), {x: ev.clientX, y: ev.clientY}); return; }
  const handle = ev.target.closest('.h');
  const n = elAt(ev);
  if (editingId){ if (n && n.dataset.id === editingId) return; finishEdit(); }
  const p = toDoc(ev);
  if (['text', 'rect', 'ellipse', 'line', 'poly', 'frame'].includes(tool)){ drag = {mode: 'draw', start: p, cur: p}; vp.setPointerCapture(ev.pointerId); return; }
  if (handle){ const list = selEls(); drag = {mode: handle.dataset.h === 'rot' ? 'rotate' : 'resize', h: handle.dataset.h, start: p, orig: clone(list), bb: list.length > 1 ? bbox(list) : null}; vp.setPointerCapture(ev.pointerId); ev.stopPropagation(); return; }
  if (n){
    const id = n.dataset.id, direct = tool === 'direct' || ev.altKey; let ids;
    if (ev.shiftKey){ const g = direct ? [id] : expandGroups([id]); ids = sel.includes(id) ? sel.filter(x => !g.includes(x)) : [...new Set([...sel, ...g])]; }
    else if (sel.includes(id) && !direct) ids = sel; else ids = direct ? [id] : expandGroups([id]);
    setSel(ids);
    if (!ids.includes(id) || selEls().some(x => x.locked)) return;
    if (ev.altKey && ev.ctrlKey){ duplicateSel(0); }
    drag = {mode: 'move', start: p, orig: selEls().map(x => ({id: x.id, x: x.x, y: x.y})), moved: false, bb: bbox(selEls())};
    vp.setPointerCapture(ev.pointerId); return;
  }
  if (!ev.shiftKey) setSel([]);
  drag = {mode: 'marquee', start: p, base: ev.shiftKey ? [...sel] : []}; vp.setPointerCapture(ev.pointerId);
});
function startPan(ev){ const sx = ev.clientX, sy = ev.clientY, l = vp.scrollLeft, tp = vp.scrollTop; vp.classList.add('down');
  const mv = e => { vp.scrollLeft = l - (e.clientX - sx); vp.scrollTop = tp - (e.clientY - sy); }; const up = () => { vp.classList.remove('down'); removeEventListener('pointermove', mv); removeEventListener('pointerup', up); };
  addEventListener('pointermove', mv); addEventListener('pointerup', up); ev.preventDefault(); }
vp.addEventListener('pointermove', ev => {
  if (mode !== 'edit') return;
  const p = toDoc(ev); $('#stXY') && ($('#stXY').textContent = `${Math.round(p.x)}, ${Math.round(p.y)}`);
  if (!drag) return;
  const dx = p.x - drag.start.x, dy = p.y - drag.start.y;
  if (drag.mode === 'move'){
    if (!drag.moved && Math.hypot(dx, dy) * S < 3) return;
    if (!drag.moved){ drag.moved = true; canvas.classList.add('drag'); }
    let mx = dx, my = dy; const gl = [];
    if (view.snap && !ev.ctrlKey){ const b = drag.bb, L = snapLines(), th = 6 / S;
      const fx = best([b.x + dx, b.x + dx + b.w / 2, b.x + dx + b.w], L.x, th), fy = best([b.y + dy, b.y + dy + b.h / 2, b.y + dy + b.h], L.y, th);
      if (fx){ mx += fx.d; gl.push(`<div class="guide" style="left:${fx.l}px;top:0;width:calc(1px / var(--s));height:${doc.h}px"></div>`); }
      if (fy){ my += fy.d; gl.push(`<div class="guide" style="top:${fy.l}px;left:0;height:calc(1px / var(--s));width:${doc.w}px"></div>`); } }
    if (ev.shiftKey){ if (Math.abs(mx) > Math.abs(my)) my = 0; else mx = 0; }
    drag.orig.forEach(o => { const e = byId(o.id); e.x = Math.round(o.x + mx); e.y = Math.round(o.y + my); const n = stage.querySelector(`[data-id="${o.id}"]`); if (n){ n.style.left = e.x + 'px'; n.style.top = e.y + 'px'; } });
    const b2 = bbox(selEls()); gl.push(`<div class="dims" style="left:${b2.x + b2.w / 2}px;top:calc(${b2.y + b2.h}px + 10px / var(--s))">X ${Math.round(b2.x)}  Y ${Math.round(b2.y)}</div>`);
    drawOverlay(gl.join(''));
  } else if (drag.mode === 'resize') doResize(p, ev.shiftKey, ev.altKey);
  else if (drag.mode === 'rotate'){
    if (drag.orig.length > 1){ const b = drag.bb, cx = b.x + b.w / 2, cy = b.y + b.h / 2; let d = (Math.atan2(p.y - cy, p.x - cx) - Math.atan2(drag.start.y - cy, drag.start.x - cx)) * 180 / Math.PI; d = ((d + 540) % 360) - 180; d = ev.shiftKey ? Math.round(d / 15) * 15 : Math.round(d); const r = d * Math.PI / 180, cs = Math.cos(r), sn = Math.sin(r);
      drag.orig.forEach(o => { const e = byId(o.id), ox = o.x + o.w / 2 - cx, oy = o.y + o.h / 2 - cy; e.x = Math.round(cx + ox * cs - oy * sn - o.w / 2); e.y = Math.round(cy + ox * sn + oy * cs - o.h / 2); let a = ((o.rot || 0) + d) % 360; if (a > 180) a -= 360; if (a < -180) a += 360; e.rot = a; const n = stage.querySelector(`[data-id="${o.id}"]`); if (n) Object.assign(n.style, {left: e.x + 'px', top: e.y + 'px', transform: elTransform(e)}); });
      drawOverlay(`<div class="dims" style="left:${cx}px;top:calc(${b.y + b.h}px + 16px / var(--s))">${d}°</div>`); return; }
    const o = drag.orig[0], cx = o.x + o.w / 2, cy = o.y + o.h / 2; let a = Math.atan2(p.y - cy, p.x - cx) * 180 / Math.PI + 90;
    if (ev.shiftKey) a = Math.round(a / 15) * 15; else { const m = ((a % 90) + 90) % 90; if (m < 3 || m > 87) a = Math.round(a / 90) * 90; }
    a = ((Math.round(a) % 360) + 360) % 360; if (a > 180) a -= 360; const e = byId(o.id); e.rot = a;
    stage.querySelector(`[data-id="${o.id}"]`).style.transform = elTransform(e);
    drawOverlay(`<div class="dims" style="left:${cx}px;top:calc(${o.y + o.h}px + 16px / var(--s))">${a}°</div>`);
  } else if (drag.mode === 'marquee'){
    const x = Math.min(p.x, drag.start.x), y = Math.min(p.y, drag.start.y), w = Math.abs(dx), h = Math.abs(dy);
    const hit = els().filter(e => !e.hidden && !e.locked).filter(e => { const r = rotBox(e); return r.x1 < x + w && r.x2 > x && r.y1 < y + h && r.y2 > y; }).map(e => e.id);
    sel = [...new Set([...drag.base, ...expandGroups(hit)])];
    drawOverlay(`<div class="marq" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"></div>`);
  } else if (drag.mode === 'draw'){
    let x = Math.min(p.x, drag.start.x), y = Math.min(p.y, drag.start.y), w = Math.abs(dx), h = Math.abs(dy);
    if (ev.shiftKey){ const m = Math.max(w, h); w = h = m; if (p.x < drag.start.x) x = drag.start.x - m; if (p.y < drag.start.y) y = drag.start.y - m; }
    drag.rect = {x, y, w, h}; drawOverlay(`<div class="drawbox" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"></div><div class="dims" style="left:${x + w / 2}px;top:calc(${y + h}px + 10px / var(--s))">${Math.round(w)} × ${Math.round(h)}</div>`);
  }
});
vp.addEventListener('pointerup', ev => {
  if (!drag) return; const d = drag; drag = null; canvas.classList.remove('drag');
  if (d.mode === 'marquee'){ setSel(sel); return; }
  if (d.mode === 'draw'){ finishDraw(d); return; }
  if (d.mode === 'move' && !d.moved){ drawOverlay(); return; }
  renderStage(); renderInspector(); renderToolbar(); commit();
});
const elTransform = e => [e.rot ? `rotate(${e.rot}deg)` : '', e.flipX ? 'scaleX(-1)' : '', e.flipY ? 'scaleY(-1)' : ''].join(' ').trim();
vp.addEventListener('dblclick', ev => {
  if (mode !== 'edit') return; const n = elAt(ev); if (!n) return; const e = byId(n.dataset.id); if (!e || e.locked) return;
  if (['text', 'button', 'counter', 'table'].includes(e.type)) startEdit(e.id, ev);
  else if (e.type === 'image' || e.type === 'carousel' || e.type === 'compare'){ setSel([e.id]); pickImage(e.id, e.type === 'compare' ? (toDoc(ev).x - e.x < e.w / 2 ? 'a' : 'b') : null); }
});
function snapLines(){
  const xs = [0, doc.w / 2, doc.w], ys = [0, doc.h / 2, doc.h];
  els().forEach(e => { if (sel.includes(e.id) || e.hidden) return; const r = rotBox(e); xs.push(r.x1, (r.x1 + r.x2) / 2, r.x2); ys.push(r.y1, (r.y1 + r.y2) / 2, r.y2); });
  if (view.guides){ xs.push(...doc.guides.x); ys.push(...doc.guides.y); }
  if (view.grid){ const G = doc.grid, iw = doc.w - G.left - G.right, cw = (iw - G.gutter * (G.cols - 1)) / G.cols; xs.push(G.left, doc.w - G.right); ys.push(G.top, doc.h - G.bottom);
    for (let i = 0; i < G.cols; i++){ xs.push(G.left + i * (cw + G.gutter), G.left + i * (cw + G.gutter) + cw); } }
  return {x: xs, y: ys};
}
function best(vals, lines, th){ let b = null; vals.forEach(v => lines.forEach(l => { const d = l - v; if (Math.abs(d) <= th && (!b || Math.abs(d) < Math.abs(b.d))) b = {d, l}; })); return b; }
function doResize(p, shift, alt){
  const [, hx, hy] = HANDLES.find(h => h[0] === drag.h), corner = hx && hy;
  if (drag.orig.length === 1){
    const o = drag.orig[0], e = byId(o.id), a = (o.rot || 0) * Math.PI / 180, cos = Math.cos(a), sin = Math.sin(a);
    const mx = p.x - drag.start.x, my = p.y - drag.start.y, lx = mx * cos + my * sin, ly = -mx * sin + my * cos;
    const k = alt ? 2 : 1;
    let w = Math.max(6, o.w + hx * lx * k), h = Math.max(6, o.h + hy * ly * k);
    const keep = corner && (['image', 'icon', 'compare', 'carousel'].includes(o.type) !== shift);
    if (keep){ const r = o.w / o.h; if (Math.abs(lx * hx) / o.w > Math.abs(ly * hy) / o.h) h = w / r; else w = h * r; }
    if (!o.rot && !keep && view.snap && !alt){ const L = snapLines(), th = 6 / S;
      if (hx){ const edge = hx > 0 ? o.x + w : o.x + o.w - w, f = best([edge], L.x, th); if (f) w += hx > 0 ? f.d : -f.d; }
      if (hy){ const edge = hy > 0 ? o.y + h : o.y + o.h - h, f = best([edge], L.y, th); if (f) h += hy > 0 ? f.d : -f.d; } }
    const dcx = alt ? 0 : hx * (w - o.w) / 2, dcy = alt ? 0 : hy * (h - o.h) / 2;
    const cx = o.x + o.w / 2 + dcx * cos - dcy * sin, cy = o.y + o.h / 2 + dcx * sin + dcy * cos;
    e.w = Math.round(w); e.h = Math.round(h); e.x = Math.round(cx - w / 2); e.y = Math.round(cy - h / 2);
    if (o.type === 'icon' || o.type === 'counter' || o.type === 'button') { /* geometry only */ }
    const n = stage.querySelector(`[data-id="${o.id}"]`); Object.assign(n.style, {left: e.x + 'px', top: e.y + 'px', width: e.w + 'px', height: e.h + 'px'});
    drawOverlay(`<div class="dims" style="left:${e.x + e.w / 2}px;top:calc(${e.y + e.h}px + 16px / var(--s))">${e.w} × ${e.h}</div>`);
  } else {
    const b = drag.bb, mx = p.x - drag.start.x, my = p.y - drag.start.y;
    let w = Math.max(10, b.w + hx * mx), h = Math.max(10, b.h + hy * my); const keep = corner && !shift;
    if (keep){ const r = b.w / b.h; if (Math.abs(mx) / b.w > Math.abs(my) / b.h) h = w / r; else w = h * r; }
    const sx = w / b.w, sy = h / b.h, nx = hx < 0 ? b.x + b.w - w : b.x, ny = hy < 0 ? b.y + b.h - h : b.y, fs = keep ? Math.min(sx, sy) : 1;
    drag.orig.forEach(o => { const e = byId(o.id); e.x = Math.round(nx + (o.x - b.x) * sx); e.y = Math.round(ny + (o.y - b.y) * sy); e.w = Math.max(1, Math.round(o.w * sx)); e.h = Math.max(1, Math.round(o.h * sy));
      if (keep){ if (o.size) e.size = Math.round(o.size * fs * 10) / 10; if (o.pad) e.pad = Math.round(o.pad * fs); if (o.radius) e.radius = Math.round(o.radius * fs); if (o.html) e.html = o.html.replace(/font-size:\s*([\d.]+)px/g, (m, v) => `font-size:${Math.round(v * fs * 10) / 10}px`); } });
    MK.renderPage(isMaster() ? {bg: doc.master.bg, elements: doc.master.elements, useMaster: false} : page(), doc, stage, ctxFor(cur));
    drawOverlay(`<div class="dims" style="left:${nx + w / 2}px;top:calc(${ny + h}px + 16px / var(--s))">${Math.round(w)} × ${Math.round(h)}</div>`);
  }
}
function finishDraw(d){
  const r = d.rect && d.rect.w > 4 && d.rect.h > 4 ? d.rect : null, p = d.start;
  let e;
  if (tool === 'text') e = mkText('body', r ? {x: r.x, y: r.y, w: r.w, h: r.h} : {x: p.x, y: p.y});
  else if (tool === 'rect') e = mkShape('rect', r || {x: p.x - 150, y: p.y - 100, w: 300, h: 200});
  else if (tool === 'ellipse') e = mkShape('ellipse', r || {x: p.x - 120, y: p.y - 120, w: 240, h: 240});
  else if (tool === 'poly') e = mkShape(polyKind, r || {x: p.x - 120, y: p.y - 120, w: 240, h: 240});
  else if (tool === 'line'){ const dx = d.cur ? 0 : 0; const L = r ? Math.hypot(r.w, r.h) : 400; const ang = r ? Math.atan2((d.rect.h) * Math.sign(1), d.rect.w) : 0;
    e = mkShape('line', {x: (r ? r.x + r.w / 2 : p.x) - L / 2, y: (r ? r.y + r.h / 2 : p.y) - 2, w: L, h: 4}); if (r) e.rot = Math.round(Math.atan2(r.h, r.w) * 180 / Math.PI) * (drag_signFlip(d) ? -1 : 1); }
  else if (tool === 'frame') e = mkImage(null, r || {x: p.x - 300, y: p.y - 200, w: 600, h: 400});
  setTool('select');
  if (e){ addEls([e]); if (e.type === 'text') startEdit(e.id); }
  else drawOverlay();
}
const drag_signFlip = d => (d.rect && ((d.start.x > d.rect.x + 1) !== (d.start.y > d.rect.y + 1)));
let polyKind = 'triangle';

/* ============ text editing ============ */
function startEdit(id, ev){
  setSel([id]); const e = byId(id), n = stage.querySelector(`[data-id="${id}"]`); if (!n) return;
  editingId = id; n.classList.add('editing');
  let target;
  if (e.type === 'table'){ target = n.querySelector('table'); target.contentEditable = 'true'; }
  else if (e.type === 'button'){ target = n.querySelector('.in span'); target.contentEditable = 'true'; }
  else if (e.type === 'counter'){ target = n.querySelector('.cv'); target.contentEditable = 'true'; }
  else { target = n.querySelector('.tx'); target.contentEditable = 'true'; }
  target.spellcheck = false; target.focus(); document.execCommand('styleWithCSS', false, true);
  let placed = false;
  if (ev && document.caretRangeFromPoint){ const r = document.caretRangeFromPoint(ev.clientX, ev.clientY); if (r && target.contains(r.startContainer)){ const s = getSelection(); s.removeAllRanges(); s.addRange(r); placed = true; } }
  if (!placed){ const r = document.createRange(); r.selectNodeContents(target); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }
  drawOverlay(); showFmt(n, e);
}
function finishEdit(){
  if (!editingId) return;
  const id = editingId, e = byId(id), n = stage.querySelector(`[data-id="${id}"]`); editingId = null; $('#fmt').classList.remove('on');
  if (e && n){
    if (e.type === 'table'){ n.querySelectorAll('td[data-r]').forEach(td => { const r = +td.dataset.r, c = +td.dataset.c; td.classList.remove('csel'); if (e.rows[r]) e.rows[r][c] = td.innerHTML.replace(/^<br>$/, ''); }); }
    else if (e.type === 'counter'){ const v = parseFloat(n.querySelector('.cv').textContent.replace(/[\s ]/g, '').replace(',', '.')); if (!isNaN(v)) e.value = v; }
    else { const tg = e.type === 'button' ? n.querySelector('.in span') : n.querySelector('.tx');
      e.html = (tg.innerHTML.replace(/<div>/g, '<br>').replace(/<\/div>/g, '').replace(/^(<br>)+/, '').replace(/(<br>)+$/, '')) || '&nbsp;'; }
  }
  getSelection().removeAllRanges(); renderStage(); renderInspector(); renderLayers(); commit();
}
function showFmt(n, e){
  const f = $('#fmt'); if (!['text', 'button'].includes(e.type)){ f.classList.remove('on'); return; }
  const pal = MK.palette(doc, view.dark);
  f.innerHTML = [['bold', 'bold'], ['italic', 'italic'], ['underline', 'under']].map(([c, ic]) => `<button data-c="${c}" data-tip="${c}">${IC[ic]}</button>`).join('') + '<i class="vs"></i>' +
    ['text', 'text2', 'accent', 'accent2', 'invAccent'].map(k => `<button data-col="${pal[k]}" data-tip="${k}"><i class="c" style="background:${pal[k]}"></i></button>`).join('') + '<i class="vs"></i>' +
    `<button data-c="justifyLeft">${IC.tl}</button><button data-c="justifyCenter">${IC.tc}</button><button data-c="justifyRight">${IC.tr}</button><i class="vs"></i><button data-sz="-1">A−</button><button data-sz="1">A+</button><button data-c="removeFormat" data-tip="clearFmt">${IC.clear}</button>`;
  const r = n.getBoundingClientRect(); f.classList.add('on'); f.style.left = clamp(r.left, 8, innerWidth - f.offsetWidth - 8) + 'px'; f.style.top = Math.max(90, r.top - 52) + 'px';
}
$('#fmt').addEventListener('mousedown', ev => ev.preventDefault());
$('#fmt').addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b || !editingId) return; const e = byId(editingId);
  if (b.dataset.c){ if (b.dataset.c.startsWith('justify')){ e.align = {justifyLeft: 'left', justifyCenter: 'center', justifyRight: 'right'}[b.dataset.c]; const tx = stage.querySelector(`[data-id="${editingId}"] .tx`); if (tx) tx.style.textAlign = e.align; } else document.execCommand(b.dataset.c); }
  if (b.dataset.col) document.execCommand('foreColor', false, b.dataset.col);
  if (b.dataset.sz){ e.size = Math.max(6, Math.round(e.size * (b.dataset.sz > 0 ? 1.1 : 1 / 1.1))); const tx = stage.querySelector(`[data-id="${editingId}"] .tx, [data-id="${editingId}"] .in`); if (tx) tx.style.fontSize = e.size + 'px'; }
});

/* ============ element factories ============ */
const base = (type, g) => Object.assign({id: uid(), type, x: 0, y: 0, w: 300, h: 200, rot: 0, opacity: 1}, g);
const center = (w, h) => ({x: Math.round((doc.w - w) / 2), y: Math.round((doc.h - h) / 2), w, h});
function applyStyleProps(e, st){ ['font', 'size', 'weight', 'lh', 'ls', 'color', 'upper', 'italic'].forEach(k => e[k] = st[k] ?? (k === 'upper' || k === 'italic' ? false : e[k])); e.styleId = st.id; }
function mkText(kind, g){
  const st = doc.styles.find(s => s.id === ({heading: 'h1', sub: 'h2', h3: 'h3', body: 'body', small: 'small', kicker: 'kicker', quote: 'quote'}[kind] || kind)) || doc.styles[3];
  const txt = {heading: t('phHeading'), sub: t('phSub'), h3: t('phSub'), body: t('phBody'), small: t('phCaption'), kicker: t('phKicker'), quote: t('phQuote')}[kind] || t('phBody');
  const sz = {heading: [1000, 200], sub: [900, 140], h3: [700, 90], body: [700, 160], small: [500, 60], kicker: [600, 36], quote: [1200, 200]}[kind] || [700, 160];
  const e = base('text', Object.assign(g.w ? g : {x: g.x, y: g.y, w: sz[0], h: sz[1]}, {html: txt, align: 'left', valign: 'top', fill: null, radius: 0, pad: 0}));
  applyStyleProps(e, st); return e;
}
function mkPill(g){ const e = mkText('kicker', g || center(320, 56)); Object.assign(e, {html: t('phKicker'), fill: 'accent', color: 'onAccent', radius: 28, align: 'center', valign: 'middle', pad: 0, ls: 0.04, styleId: null, size: 20}); return e; }
function mkShape(shape, g){ return base('shape', Object.assign({}, g, {shape: shape === 'line' ? 'rect' : shape, fill: shape === 'line' ? 'text' : 'accent', radius: shape === 'line' ? 2 : 0, name: shape === 'line' ? 'Line' : null})); }
function mkImage(asset, g){ return base('image', Object.assign({}, g, {asset, fit: 'cover', px: 50, py: 50, radius: 20, filters: {}})); }
function mkButton(variant, g){ return base('button', Object.assign(g || center(300, 72), {html: t('phButton'), variant, fill: variant === 'ghost' ? null : 'accent', color: variant === 'solid' || variant === 'glow' ? 'onAccent' : 'text', font: 'body', size: 22, weight: 700, radius: 999, pad: 30, icon: 'arrowRight', iconPos: 'right', link: {type: 'next'}, hover: 'lift'})); }
function mkIcon(name, g){ return base('icon', Object.assign(g || center(120, 120), {icon: name || 'star', color: 'accent', strokeW: 2, fill: null, radius: 24, pad: 18})); }
function mkCounter(g){ return base('counter', Object.assign(g || center(520, 200), {value: 1250, prefix: '', suffix: '+', dec: 0, sep: 'space', font: 'head', size: 150, weight: 900, color: 'text', lh: 1, ls: -0.02, align: 'left', valign: 'middle', anim: {type: 'up', dur: 0.8, delay: 0, ease: 'out', trigger: 'enter'}})); }
function mkChart(kind, g){ return base('chart', Object.assign(g || center(900, 520), {kind, data: [{l: '2022', v: 42}, {l: '2023', v: 58}, {l: '2024', v: 71}, {l: '2025', v: 96}, {l: '2026', v: 120}], barColor: 'accent', hl: 4, hlColor: 'accent2', colors: 'single', size: 22, font: 'body', color: 'text', showV: true, dec: 0, barRadius: 12, track: 'surface2'})); }
function mkTable(g){ return base('table', Object.assign(g || center(1000, 360), {rows: [[t('tCol1'), t('tCol2'), t('tCol3')], ['A', '120', '18%'], ['B', '86', '12%'], ['C', '240', '34%']], header: true, stripe: true, numRight: true, font: 'body', size: 22, weight: 500, color: 'text', lh: 1.3, headFill: 'inv', headColor: 'onInv', stripeFill: 'surface2', lineColor: 'line', radius: 16, fill: 'surface'})); }
function mkCarousel(g){ return base('carousel', Object.assign(g || center(1100, 620), {assets: ['gr_sunset', 'gr_ocean', 'gr_violet'], interval: 4, auto: true, dots: true, arrows: true, trans: 'slide', fit: 'cover', radius: 24})); }
function mkCompare(g){ return base('compare', Object.assign(g || center(1100, 620), {a: 'gr_mono', b: 'gr_coral', pos: 50, la: t('before'), lb: t('after'), radius: 24})); }
function insertKind(k, at){
  let e; const g = w => w;
  const place = (o) => { if (at){ o.x = Math.round(at.x - o.w / 2); o.y = Math.round(at.y - o.h / 2); } return o; };
  switch (k){
    case 'heading': case 'sub': case 'h3': case 'body': case 'small': case 'kicker': case 'quote': e = mkText(k, {x: 0, y: 0}); Object.assign(e, place({x: e.x, y: e.y, w: e.w, h: e.h}), at ? {} : center(e.w, e.h)); break;
    case 'pill': e = mkPill(); place(e); break;
    case 'btn-solid': case 'btn-outline': case 'btn-glow': case 'btn-ghost': e = mkButton(k.slice(4)); place(e); break;
    case 'rect': case 'rounded': case 'ellipse': case 'triangle': case 'diamond': case 'hexagon': case 'star': case 'arrow': case 'chevron': case 'parallelogram':
      e = mkShape(k === 'rounded' ? 'rect' : k, center(k === 'rect' || k === 'rounded' ? 420 : 260, 260)); if (k === 'rounded'){ e.radius = 32; e.fill = 'surface'; } place(e); break;
    case 'line': e = mkShape('line', center(600, 4)); place(e); break;
    case 'glass': e = mkShape('rect', center(560, 360)); Object.assign(e, {fill: 'rgba(255,255,255,0.18)', radius: 28, glass: 18, stroke: 'rgba(255,255,255,0.45)', strokeW: 1.5, shadow: {on: true, x: 0, y: 20, b: 50, c: 'rgba(0,0,0,0.18)'}}); place(e); break;
    case 'image': e = mkImage(null, center(800, 520)); place(e); break;
    case 'avatar': e = mkImage('gr_aurora', center(240, 240)); e.radius = 999; place(e); break;
    case 'mockup': e = mkImage('gr_sunset', center(820, 520)); Object.assign(e, {radius: 28, rot: -4, shadow: {on: true, x: 0, y: 30, b: 70, c: 'rgba(0,0,0,0.35)'}, hover: 'tilt', anim: {type: 'float', dur: 3}}); place(e); break;
    case 'carousel': e = mkCarousel(); place(e); break;
    case 'compare': e = mkCompare(); place(e); break;
    case 'counter': e = mkCounter(); place(e); break;
    case 'chart': e = mkChart('bar'); place(e); break;
    case 'hchart': e = mkChart('hbar'); place(e); break;
    case 'table': e = mkTable(); place(e); break;
    case 'pdf': pickPDF(); return null;
    default: if (k.startsWith('icon:')){ e = mkIcon(k.slice(5)); place(e); }
  }
  if (e){ if (!at){ let guard = 0; while (els().some(o => Math.abs(o.x - e.x) < 8 && Math.abs(o.y - e.y) < 8) && guard++ < 20){ e.x += 32; e.y += 32; } } addEls([e]); }
  return e;
}
function addEls(list){ list.forEach(e => ['x', 'y', 'w', 'h'].forEach(k => e[k] = Math.round(e[k]))); els().push(...list); renderStage(); setSel(list.map(e => e.id)); renderLayers(); commit(); }

/* ============ operations ============ */
function deleteSel(){ if (!sel.length) return; const ids = new Set(sel.filter(id => !byId(id)?.locked)); page().elements = els().filter(e => !ids.has(e.id)); sel = []; renderStage(); renderInspector(); renderLayers(); commit(); }
let CLIP = null, STYLECLIP = null;
const regroup = (e, gm) => { const m = g => gm[g] || (gm[g] = uid('g')); if (e.gid) e.gid = m(e.gid); if (e.gs) e.gs = e.gs.map(m); };
function copySel(){ if (sel.length) CLIP = clone(selEls()); try { navigator.clipboard && navigator.clipboard.writeText && 0; } catch(e){} }
function cutSel(){ copySel(); deleteSel(); }
function paste(off = 30, at){
  if (!CLIP) return; const gm = {}; const b = bbox(CLIP);
  const list = CLIP.map(e => { const c = clone(e); c.id = uid(); c.locked = false; regroup(c, gm);
    if (at){ c.x = Math.round(at.x + (e.x - b.x) - b.w / 2); c.y = Math.round(at.y + (e.y - b.y) - b.h / 2); } else { c.x += off; c.y += off; } return c; });
  CLIP = clone(list); addEls(list);
}
function duplicateSel(off = 30){ if (!sel.length) return; const keep = CLIP; copySel(); paste(off); CLIP = keep; }
function arrange(kind){
  const P = page(), ids = new Set(sel), picked = P.elements.filter(e => ids.has(e.id)), rest = P.elements.filter(e => !ids.has(e.id)), a = P.elements;
  if (kind === 'front') P.elements = [...rest, ...picked]; else if (kind === 'back') P.elements = [...picked, ...rest];
  else if (kind === 'forward') { for (let i = a.length - 2; i >= 0; i--) if (ids.has(a[i].id) && !ids.has(a[i + 1].id)) [a[i], a[i + 1]] = [a[i + 1], a[i]]; }
  else { for (let i = 1; i < a.length; i++) if (ids.has(a[i].id) && !ids.has(a[i - 1].id)) [a[i], a[i - 1]] = [a[i - 1], a[i]]; }
  renderStage(); renderLayers(); commit();
}
function alignSel(k){
  const list = selEls().filter(e => !e.locked); if (!list.length) return;
  const oneUnit = list.length === 1 || (list[0].gid && list.every(e => e.gid === list[0].gid));
  const R = oneUnit ? {x: 0, y: 0, w: doc.w, h: doc.h} : bbox(list);
  const mv = (items, b) => { const d = {l: [R.x - b.x, 0], ch: [R.x + R.w / 2 - b.x - b.w / 2, 0], r: [R.x + R.w - b.x - b.w, 0], t: [0, R.y - b.y], cv: [0, R.y + R.h / 2 - b.y - b.h / 2], b: [0, R.y + R.h - b.y - b.h]}[k]; items.forEach(e => { e.x = Math.round(e.x + d[0]); e.y = Math.round(e.y + d[1]); }); };
  if (oneUnit) mv(list, bbox(list)); else list.forEach(e => mv([e], bbox([e])));
  renderStage(); commit();
}
function distribute(ax){
  const list = selEls().filter(e => !e.locked); if (list.length < 3) return;
  const k = ax === 'h' ? 'x' : 'y', sz = ax === 'h' ? 'w' : 'h'; list.sort((a, b) => a[k] - b[k]);
  const first = list[0], last = list[list.length - 1], total = list.reduce((s, e) => s + e[sz], 0), gap = (last[k] + last[sz] - first[k] - total) / (list.length - 1);
  let pos = first[k]; list.forEach(e => { e[k] = Math.round(pos); pos += e[sz] + gap; }); renderStage(); commit();
}
function groupSel(){ if (sel.length < 2) return; const g = uid('g'); selEls().forEach(e => e.gid = g); renderLayers(); renderInspector(); commit(); toast(t('grouped')); }
function ungroupSel(){ selEls().forEach(e => delete e.gid); renderLayers(); renderInspector(); commit(); }
function toggleLock(){ const v = !selEls().every(e => e.locked); selEls().forEach(e => e.locked = v); renderStage(); renderLayers(); renderInspector(); commit(); }
function toggleHide(ids){ const list = (ids || sel).map(byId).filter(Boolean); const v = !list.every(e => e.hidden); list.forEach(e => e.hidden = v); if (v) sel = sel.filter(id => !list.some(e => e.id === id)); renderStage(); renderLayers(); renderInspector(); commit(); }
function flip(ax){ selEls().forEach(e => e[ax] = !e[ax]); renderStage(); commit(); }
function nudge(dx, dy){ selEls().filter(e => !e.locked).forEach(e => { e.x += dx; e.y += dy; }); renderStage(); renderInspector(); commitSoon(); }
const STYLEKEYS = ['fill', 'fill2', 'gAngle', 'color', 'font', 'size', 'weight', 'lh', 'ls', 'upper', 'italic', 'underline', 'radius', 'pad', 'stroke', 'strokeW', 'shadow', 'opacity', 'glass', 'filters', 'anim', 'hover', 'variant', 'blend', 'styleId'];
function copyStyle(){ const e = selEls()[0]; if (!e) return; STYLECLIP = {}; STYLEKEYS.forEach(k => { if (e[k] !== undefined) STYLECLIP[k] = clone(e[k]); }); toast(t('styleCopied')); }
function pasteStyle(){ if (!STYLECLIP) return; selEls().forEach(e => Object.assign(e, clone(STYLECLIP))); renderStage(); renderInspector(); commit(); }
function testAnim(){
  const AN = MKPlayer.groupAnims(els()), list = selEls().filter(e => AN[e.id] && AN[e.id].type && AN[e.id].type !== 'none'); if (!list.length){ rtab('motion'); return; }
  list.forEach(e => { const A = AN[e.id], n = stage.querySelector(`[data-id="${e.id}"] .in`); if (!n) return; MKPlayer.playAnim(n, A, 0);
    const d = ((A.dur ?? 0.8) + 0.1) * 1000; if (!MKPlayer.LOOP[A.type] && A.type !== 'kenburns') setTimeout(() => n.classList.remove('a-run'), d); else setTimeout(() => n.classList.remove('a-loop', 'a-kb'), 3000); });
}

/* ============ pages ============ */
function goPage(i){ if (editingId) finishEdit(); cur = i; sel = []; renderAll(); }
function addPage(pg, at){ pg = pg || {id: uid('p'), bg: 'bg', elements: []}; pg.id = pg.id || uid('p'); at = at ?? (isMaster() ? doc.pages.length : cur + 1); doc.pages.splice(at, 0, pg); cur = at; sel = []; renderAll(); commit(); }
function dupPage(i){ const c = clone(doc.pages[i]); c.id = uid('p'); const gm = {}; c.elements.forEach(e => { e.id = uid(); regroup(e, gm); }); addPage(c, i + 1); }
async function delPage(i){ if (doc.pages.length <= 1) return; if (!await ask(t('confirmDelPage'))) return; doc.pages.splice(i, 1); cur = Math.min(typeof cur === 'number' ? cur : 0, doc.pages.length - 1); sel = []; renderAll(); commit(); }
function movePage(from, to){ if (from === to) return; const [p] = doc.pages.splice(from, 1); doc.pages.splice(to, 0, p); cur = to; renderAll(); commit(); }
let dragPg = null;
function renderPages(){
  const p = $('#p-pages'); p.innerHTML = `<div class="h5"><span>${t('master')}</span></div>`;
  const W = 200;
  const mrow = document.createElement('div'); mrow.className = 'pgi master' + (isMaster() ? ' on' : ''); mrow.innerHTML = '<div class="no">A</div>';
  const mt = thumb(null, W, true); mt.insertAdjacentHTML('beforeend', `<span class="tag">${IC.master}${t('masterPage')}</span>`); mrow.appendChild(mt); mt.onclick = () => goPage('M');
  mrow.oncontextmenu = ev => { ev.preventDefault(); showMenu([{l: t('editMaster'), ic: 'pencil', a: () => goPage('M')}, {l: t('clearMaster'), ic: 'trash', a: () => { doc.master.elements = []; renderAll(); commit(); }}], ev.clientX, ev.clientY); };
  p.appendChild(mrow);
  p.insertAdjacentHTML('beforeend', `<div class="h5" style="margin-top:12px"><span>${t('pages')} · ${doc.pages.length}</span><button data-a="add" data-tip="addPage">${IC.plus}</button></div>`);
  p.querySelector('[data-a=add]').onclick = () => addPage();
  doc.pages.forEach((pg, i) => {
    const row = document.createElement('div'); row.className = 'pgi' + (i === cur ? ' on' : ''); row.draggable = true; row.dataset.i = i;
    row.innerHTML = `<div class="no">${i + 1}</div>`;
    const th = thumb(pg, W); row.appendChild(th);
    const tags = []; if (pg.transition && pg.transition.type) tags.push(IC.motion); if (pg.elements.some(e => e.anim && e.anim.type && e.anim.type !== 'none')) tags.push(IC.sparkle); if (pg.useMaster === false) tags.push('⊘');
    if (tags.length) th.insertAdjacentHTML('beforeend', `<span class="tag">${tags.join('')}</span>`);
    th.onclick = () => goPage(i);
    row.oncontextmenu = ev => { ev.preventDefault(); goPage(i); showMenu(pageMenu(i), ev.clientX, ev.clientY); };
    row.addEventListener('dragstart', ev => { dragPg = i; ev.dataTransfer.effectAllowed = 'move'; ev.dataTransfer.setData('text/x-page', String(i)); row.style.opacity = .4; });
    row.addEventListener('dragend', () => { dragPg = null; $$('.pgi').forEach(r => { r.style.opacity = ''; r.classList.remove('drop-a', 'drop-b'); }); });
    row.addEventListener('dragover', ev => { if (dragPg == null) return; ev.preventDefault(); const r = row.getBoundingClientRect(), a = ev.clientY > r.top + r.height / 2; $$('.pgi').forEach(x => x.classList.remove('drop-a', 'drop-b')); row.classList.add(a ? 'drop-a' : 'drop-b'); });
    row.addEventListener('drop', ev => { if (dragPg == null) return; ev.preventDefault(); const r = row.getBoundingClientRect(), a = ev.clientY > r.top + r.height / 2; let to = i + (a ? 1 : 0); if (to > dragPg) to--; movePage(dragPg, to); });
    p.appendChild(row);
  });
  const add = document.createElement('button'); add.className = 'addpg'; add.innerHTML = IC.plus + `<span>${t('addPage')}</span>`; add.onclick = ev => { const r = add.getBoundingClientRect(); showMenu(layoutMenu(), r.left, r.top - 8, true); }; p.appendChild(add);
  const on = p.querySelector('.pgi.on:not(.master)'); if (on) on.scrollIntoView({block: 'nearest'});
}
let thT; function scheduleThumbs(){ clearTimeout(thT); thT = setTimeout(renderPages, 300); }
function pageMenu(i){
  const pg = doc.pages[i];
  return [{l: t('addPage'), ic: 'plus', a: () => addPage(null, i + 1)}, {l: t('fromLayout'), ic: 'grid', sub: layoutMenu(i + 1)}, {l: t('dupPage'), ic: 'copy', a: () => dupPage(i)}, {l: t('delPage'), ic: 'trash', a: () => delPage(i), dis: doc.pages.length <= 1, dgr: true}, '-',
    {l: t('moveUp'), ic: 'up', a: () => movePage(i, i - 1), dis: i === 0}, {l: t('moveDown'), ic: 'down', a: () => movePage(i, i + 1), dis: i === doc.pages.length - 1}, '-',
    {l: t('applyMaster'), ic: 'master', chk: pg.useMaster !== false, a: () => { pg.useMaster = pg.useMaster === false; renderAll(); commit(); }},
    {l: t('transition'), ic: 'motion', sub: TRANS.map(([k]) => ({l: t('tr_' + k), chk: ((pg.transition && pg.transition.type) || '') === k, a: () => { pg.transition = k ? {type: k, dur: (pg.transition && pg.transition.dur) || 0.7} : null; renderAll(); commit(); }}))},
    {l: t('previewFrom'), ic: 'play', a: () => setMode('preview', i)}];
}
function layoutMenu(at){ return LAYOUTS.map(([k, fn]) => ({l: t('lay_' + k), ic: 'grid', a: () => addPage(scaledLayout(fn), at)})); }

/* ============ layers ============ */
let dragLy = null;
const typeIcon = e => ({text: 'text', image: 'image', shape: e.shape === 'ellipse' ? 'ellipse' : 'rect', button: 'button', icon: 'star', counter: 'counter', chart: 'chart', table: 'table', carousel: 'car', compare: 'compare', path: 'pen', video: 'video', gallery: 'gallery', model: 'box3d', audio: 'music', widget: 'code', map: 'map'}[e.type] || 'rect');
const elName = e => e.name || (e.type === 'text' ? (e.html || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 40) || t('el_text') : t('el_' + (e.type === 'shape' ? (e.shape === 'ellipse' ? 'ellipse' : 'shape') : e.type)));
function renderLayers(){
  const p = $('#p-layers'); p.innerHTML = `<div class="h5"><span>${isMaster() ? t('masterPage') : t('page') + ' ' + (cur + 1)} · ${els().length}</span></div>`;
  if (!els().length){ p.insertAdjacentHTML('beforeend', `<div class="empty">${t('noLayers')}</div>`); return; }
  [...els()].reverse().forEach(e => {
    const r = document.createElement('div'); r.className = 'ly' + (sel.includes(e.id) ? ' on' : '') + (e.hidden ? ' hidden' : ''); r.dataset.id = e.id; r.draggable = true;
    r.innerHTML = `<i class="g${e.gid ? ' on' : ''}"></i><span class="ic">${IC[typeIcon(e)]}</span><span class="nm">${esc(elName(e))}</span>${e.anim && e.anim.type && e.anim.type !== 'none' ? `<span class="ic" style="color:var(--u-acc)">${IC.sparkle}</span>` : ''}<button data-a="hide" class="${e.hidden ? 'act' : ''}">${e.hidden ? IC.eyeoff : IC.eye}</button><button data-a="lock" class="${e.locked ? 'act' : ''}">${e.locked ? IC.lock : IC.unlock}</button>`;
    r.onclick = ev => { const a = ev.target.closest('button')?.dataset.a;
      if (a === 'hide') return toggleHide([e.id]); if (a === 'lock'){ e.locked = !e.locked; renderStage(); renderLayers(); commit(); return; }
      if (ev.shiftKey) setSel(sel.includes(e.id) ? sel.filter(x => x !== e.id) : [...sel, e.id]); else setSel([e.id]); };
    r.ondblclick = ev => { if (ev.target.closest('button')) return; const nm = r.querySelector('.nm'); nm.innerHTML = `<input value="${esc(elName(e))}">`; const i = nm.querySelector('input'); i.focus(); i.select();
      const done = () => { e.name = i.value.trim() || null; renderLayers(); commit(); }; i.onblur = done; i.onkeydown = k => { if (k.key === 'Enter') i.blur(); if (k.key === 'Escape'){ i.value = elName(e); i.blur(); } }; };
    r.oncontextmenu = ev => { ev.preventDefault(); if (!sel.includes(e.id)) setSel([e.id]); showMenu(elementMenu(), ev.clientX, ev.clientY); };
    r.addEventListener('dragstart', ev => { dragLy = e.id; ev.dataTransfer.effectAllowed = 'move'; ev.dataTransfer.setData('text/x-layer', e.id); });
    r.addEventListener('dragend', () => { dragLy = null; $$('.ly').forEach(x => x.classList.remove('drop-a', 'drop-b')); });
    r.addEventListener('dragover', ev => { if (!dragLy) return; ev.preventDefault(); const b = r.getBoundingClientRect(), a = ev.clientY > b.top + b.height / 2; $$('.ly').forEach(x => x.classList.remove('drop-a', 'drop-b')); r.classList.add(a ? 'drop-a' : 'drop-b'); });
    r.addEventListener('drop', ev => { if (!dragLy || dragLy === e.id) return; ev.preventDefault(); const b = r.getBoundingClientRect(), below = ev.clientY > b.top + b.height / 2;
      const arr = page().elements, from = arr.findIndex(x => x.id === dragLy), [m] = arr.splice(from, 1); let to = arr.findIndex(x => x.id === e.id); if (!below) to += 1; arr.splice(to, 0, m); renderStage(); renderLayers(); commit(); });
    p.appendChild(r);
  });
}
function highlightLayers(){ $$('#p-layers .ly').forEach(r => r.classList.toggle('on', sel.includes(r.dataset.id))); }

/* ============ insert panel ============ */
const ICONLIST = Object.keys(MK.ICONS).filter(k => !['plus', 'x'].includes(k));
function renderInsert(){
  const p = $('#p-insert'); const it = (k, ic, lb, extra) => `<button draggable="true" data-ins="${k}" data-tip="${lb}">${extra || IC[ic]}<span>${t(lb)}</span></button>`;
  const sh = (k, clip, r) => `<button draggable="true" data-ins="${k}"><span class="sw" style="background:var(--u-acc);${clip ? `clip-path:${clip};` : ''}${r ? `border-radius:${r}` : ''}"></span><span>${t('sh_' + k)}</span></button>`;
  p.innerHTML = `<p class="hint">${t('insertHint')}</p>
  <div class="h5">${t('textEls')}</div><div class="ins txt" style="grid-template-columns:1fr">
    <button draggable="true" data-ins="heading"><b style="font-size:22px;font-weight:900">${t('heading')}</b></button>
    <button draggable="true" data-ins="sub"><b style="font-size:16px;font-weight:800">${t('subheading')}</b></button>
    <button draggable="true" data-ins="body"><span style="font-size:12px">${t('paragraph')}</span></button>
    <button draggable="true" data-ins="kicker"><span style="font-size:11px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--u-acc)">${t('kicker')}</span></button>
    <button draggable="true" data-ins="quote"><i style="font-size:15px;font-weight:700">“${t('quote')}”</i></button>
  </div>
  <div class="ins">${it('pill', 'button', 'pill', `<span style="background:var(--u-acc);color:var(--u-acc-fg);border-radius:99px;padding:3px 10px;font-weight:800;font-size:10px">TAG</span>`)}${it('counter', 'counter', 'counterEl')}${it('icon:star', 'star', 'iconEl')}</div>
  <div class="h5">${t('buttons')}</div><div class="ins c2">
    ${['solid', 'outline', 'glow', 'ghost'].map(v => `<button draggable="true" data-ins="btn-${v}"><span style="padding:5px 12px;border-radius:99px;font-weight:700;font-size:11px;${v === 'solid' ? 'background:var(--u-acc);color:var(--u-acc-fg)' : v === 'outline' ? 'box-shadow:inset 0 0 0 1.5px var(--u-acc)' : v === 'glow' ? 'background:var(--u-acc);color:var(--u-acc-fg);box-shadow:0 0 14px var(--u-acc)' : 'text-decoration:underline'}">${t('btn_' + v)}</span></button>`).join('')}</div>
  <div class="h5">${t('shapes')}</div><div class="ins">${sh('rect')}${sh('rounded', '', '8px')}${sh('ellipse', '', '50%')}${sh('triangle', MK.CLIP.triangle)}${sh('diamond', MK.CLIP.diamond)}${sh('hexagon', MK.CLIP.hexagon)}${sh('star', MK.CLIP.star)}${sh('arrow', MK.CLIP.arrow)}${sh('chevron', MK.CLIP.chevron)}${sh('parallelogram', MK.CLIP.parallelogram)}
    <button draggable="true" data-ins="line">${IC.line}<span>${t('sh_line')}</span></button><button draggable="true" data-ins="glass"><span class="sw" style="background:rgba(255,255,255,.18);box-shadow:inset 0 0 0 1px rgba(255,255,255,.5);border-radius:6px"></span><span>${t('sh_glass')}</span></button></div>
  <div class="h5">${t('media')}</div><div class="ins">${it('image', 'frame', 'imageFrame')}${it('avatar', 'ellipse', 'avatar')}${it('mockup', 'image', 'mockup')}${it('carousel', 'car', 'carousel')}${it('compare', 'compare', 'compareEl')}${it('pdf', 'pdf', 'importPdf')}</div>
  <div class="h5">${t('data')}</div><div class="ins">${it('chart', 'chart', 'chartCol')}${it('hchart', 'chart', 'chartBar')}${it('table', 'table', 'tableEl')}</div>
  <div class="h5">${t('icons')}</div><div class="ins icons">${ICONLIST.map(k => `<button draggable="true" data-ins="icon:${k}" data-tip="${k}">${MK.icon(k)}</button>`).join('')}</div>`;
  p.querySelectorAll('[data-ins]').forEach(b => {
    b.onclick = () => insertKind(b.dataset.ins);
    b.addEventListener('dragstart', ev => { ev.dataTransfer.setData('text/x-insert', b.dataset.ins); ev.dataTransfer.effectAllowed = 'copy'; });
  });
}

/* ============ images ============ */
let pickCtx = null;
function pickImage(targetId, slot){ pickCtx = {id: targetId, slot}; $('#fImg').value = ''; $('#fImg').click(); }
$('#fImg').addEventListener('change', async ev => {
  const files = [...ev.target.files]; if (!files.length) return;
  const added = []; for (const f of files){ const a = await ingest(f); if (a) added.push(a); }
  if (!added.length) return;
  const c = pickCtx; pickCtx = null;
  if (c && c.id){ const e = byId(c.id); if (e) assignAsset(e, added[0].id, c.slot, added.slice(1).map(a => a.id)); }
  else { const list = added.map((a, i) => { const e = mkImage(a.id, fitBox(a.w, a.h)); e.x += i * 30; e.y += i * 30; return e; }); addEls(list); }
  renderImages(); renderInspector();
});
function assignAsset(e, id, slot, more){
  if (e.type === 'image') e.asset = id;
  else if (e.type === 'carousel'){ e.assets = [...(e.assets || []), id, ...(more || [])]; }
  else if (e.type === 'compare') e[slot || 'b'] = id;
  renderStage(); commit();
}
function fitBox(w, h, at){ const r = w / h; let W = Math.min(doc.w * 0.6, w), H = W / r; if (H > doc.h * 0.7){ H = doc.h * 0.7; W = H * r; } return {x: Math.round((at ? at.x : doc.w / 2) - W / 2), y: Math.round((at ? at.y : doc.h / 2) - H / 2), w: Math.round(W), h: Math.round(H)}; }
function ingest(file){
  return new Promise(res => {
    if (!file.type.startsWith('image/')) return res(null);
    const r = new FileReader();
    r.onload = () => { const im = new Image(); im.onload = () => {
      const max = 2400, sc = Math.min(1, max / Math.max(im.width, im.height));
      if (file.type === 'image/svg+xml'){ const id = uid('a'); doc.assets[id] = r.result; MK.addAsset(id, r.result); return res({id, w: im.width || 800, h: im.height || 600}); }
      const c = document.createElement('canvas'); c.width = Math.round(im.width * sc); c.height = Math.round(im.height * sc); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
      let d = file.type === 'image/png' ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', 0.88); if (d.length > 3.5e6) d = c.toDataURL('image/jpeg', 0.85);
      const id = uid('a'); doc.assets[id] = d; MK.addAsset(id, d); res({id, w: c.width, h: c.height}); };
      im.onerror = () => res(null); im.src = r.result; };
    r.readAsDataURL(file);
  });
}
function natSize(id){ return new Promise(r => { const im = new Image(); im.onload = () => r({w: im.naturalWidth || 800, h: im.naturalHeight || 600}); im.onerror = () => r({w: 800, h: 600}); im.src = MK.url(id); }); }
function renderImages(){
  const p = $('#p-images');
  p.innerHTML = `<button class="up" id="upBtn">${IC.upload}<span>${t('uploadImg')}</span></button><div class="urlrow"><input id="urlIn" placeholder="https://…/image.jpg"><button class="btn" id="urlAdd">${IC.plus}</button></div><p class="hint">${t('imgHint')}</p>`;
  const sect = (title, ids) => { if (!ids.length) return; p.insertAdjacentHTML('beforeend', `<div class="h5">${title}</div>`); const g = document.createElement('div'); g.className = 'imgs'; g.style.marginBottom = '12px';
    ids.forEach(id => { const d = document.createElement('div'); d.className = 'im'; d.draggable = true; d.innerHTML = `<img src="${MK.url(id)}" alt="">`;
      d.addEventListener('dragstart', ev => { ev.dataTransfer.setData('text/x-asset', id); ev.dataTransfer.effectAllowed = 'copy'; });
      d.onclick = async () => { const s = selEls(); if (s.length === 1 && ['image', 'carousel', 'compare'].includes(s[0].type)) assignAsset(s[0], id, 'b'); else { const n = await natSize(id); addEls([mkImage(id, fitBox(n.w, n.h))]); } renderInspector(); };
      g.appendChild(d); }); p.appendChild(g); };
  sect(t('myImages'), Object.keys(doc.assets).reverse());
  sect(t('artPresets'), Object.keys(LIB).filter(k => k.startsWith('art_')));
  sect(t('photos'), Object.keys(LIB).filter(k => !/^(art|mk)_/.test(k)));
  $('#upBtn').onclick = () => pickImage(null);
  $('#urlAdd').onclick = async () => { const u = $('#urlIn').value.trim(); if (!/^https?:\/\//i.test(u)) return toast(t('badUrl')); const id = uid('u'); doc.assets[id] = u; MK.addAsset(id, u); const n = await natSize(id); addEls([mkImage(id, fitBox(n.w, n.h))]); renderImages(); $('#urlIn').value = ''; };
}
/* drag & drop onto canvas */
let dropHL = null;
vp.addEventListener('dragover', ev => {
  const ty = [...ev.dataTransfer.types]; if (!ty.some(x => ['Files', 'text/x-asset', 'text/x-insert'].includes(x))) return;
  ev.preventDefault(); ev.dataTransfer.dropEffect = 'copy'; vp.classList.add('drop');
  const n = ty.includes('text/x-insert') ? null : elAt(ev), e = n && byId(n.dataset.id), ok = e && ['image', 'carousel', 'compare', 'gallery', 'video'].includes(e.type) ? n : null;
  if (dropHL && dropHL !== ok) dropHL.classList.remove('dropt'); if (ok) ok.classList.add('dropt'); dropHL = ok;
});
vp.addEventListener('dragleave', ev => { if (!vp.contains(ev.relatedTarget)){ vp.classList.remove('drop'); if (dropHL) dropHL.classList.remove('dropt'); dropHL = null; } });
vp.addEventListener('drop', async ev => {
  ev.preventDefault(); vp.classList.remove('drop'); const tgt = dropHL; if (dropHL) dropHL.classList.remove('dropt'); dropHL = null; const p = toDoc(ev);
  const ins = ev.dataTransfer.getData('text/x-insert'); if (ins){ insertKind(ins, p); return; }
  const te = tgt && byId(tgt.dataset.id); const slot = te && te.type === 'compare' ? (p.x - te.x < te.w / 2 ? 'a' : 'b') : null;
  const aid = ev.dataTransfer.getData('text/x-asset');
  if (aid){ if (te) { assignAsset(te, aid, slot); setSel([te.id]); } else { const n = await natSize(aid); addEls([mkImage(aid, fitBox(n.w, n.h, p))]); } return; }
  const files = [...ev.dataTransfer.files].filter(f => f.type.startsWith('image/')); const added = [];
  for (const f of files){ const a = await ingest(f); if (a) added.push(a); }
  if (!added.length) return;
  if (te){ assignAsset(te, added[0].id, slot, added.slice(1).map(a => a.id)); setSel([te.id]); }
  else addEls(added.map((a, i) => { const b = fitBox(a.w, a.h, {x: p.x + i * 30, y: p.y + i * 30}); return mkImage(a.id, b); }));
  renderImages();
});
addEventListener('paste', async ev => {
  const a = document.activeElement; if (editingId || (a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA' || a.isContentEditable)) || mode !== 'edit') return;
  const files = [...(ev.clipboardData?.files || [])].filter(f => f.type.startsWith('image/'));
  if (files.length){ ev.preventDefault(); const list = []; for (const f of files){ const x = await ingest(f); if (x) list.push(mkImage(x.id, fitBox(x.w, x.h))); } if (list.length) addEls(list); renderImages(); return; }
  if (CLIP){ ev.preventDefault(); paste(); return; }
  const txt = ev.clipboardData?.getData('text/plain'); if (txt){ ev.preventDefault(); const e = mkText('body', {x: 0, y: 0}); Object.assign(e, center(e.w, e.h)); e.html = esc(txt).replace(/\n/g, '<br>'); addEls([e]); }
});

/* ============ inspector ============ */
const TOK = ['bg', 'surface', 'surface2', 'text', 'text2', 'text3', 'accent', 'accent2', 'onAccent', 'inv', 'invAccent', 'line'];
function sw(key, val, none, extra){
  const pal = MK.palette(doc, view.dark);
  let h = `<div class="sws">`; if (none) h += `<button class="no${!val ? ' on' : ''}" data-k="${key}" data-v="" data-tip="none"></button>`;
  TOK.forEach(c => h += `<button style="background:${pal[c]}" class="${val === c ? 'on' : ''}" data-k="${key}" data-v="${c}" data-tip="${c}"></button>`);
  (extra || ['#FFFFFF', '#000000']).forEach(c => h += `<button style="background:${c}" class="${val === c ? 'on' : ''}" data-k="${key}" data-v="${c}"></button>`);
  const cu = val && (val[0] === '#' || val.startsWith('rgb')) && !['#FFFFFF', '#000000'].includes(val);
  return h + `<button class="cu${cu ? ' on' : ''}" data-tip="custom"><input type="color" data-k="${key}" value="${cu && val[0] === '#' ? val.slice(0, 7) : '#9fe870'}"></button></div>`;
}
const num = (k, v, lb, st = 1) => `<div class="f"><b>${lb}</b><input class="in-n" type="number" data-k="${k}" value="${v ?? ''}" step="${st}"></div>`;
const rng = (k, v, a, b, st, fmt) => `<input type="range" data-k="${k}" min="${a}" max="${b}" step="${st}" value="${v}"><span class="rv" data-rv="${k}">${fmt ? fmt(v) : v}</span>`;
const seg = (k, v, opts) => (opts.length === 2 && opts[0][0] === true && opts[1][0] === false && opts[0][1] === t('on')) ? `<div class="seg swt"><button data-k="${k}" data-v="${String(v) !== 'true'}" class="sw2 ${String(v) === 'true' ? 'on' : ''}" role="switch" aria-checked="${String(v) === 'true'}"><i></i></button></div>` : `<div class="seg">${opts.map(([val, lb, tip]) => `<button data-k="${k}" data-v="${val}" class="${String(v) === String(val) ? 'on' : ''}" ${tip ? `data-tip="${tip}"` : ''}>${IC[lb] || lb}</button>`).join('')}</div>`;
const sel_ = (k, v, opts) => `<select class="in-s" data-k="${k}">${opts.map(([val, lb]) => `<option value="${val}" ${String(v) === String(val) ? 'selected' : ''}>${lb}</option>`).join('')}</select>`;
let FONTOPT = () => [['head', t('fontHead')], ['body', t('fontBody')], ['inter', 'Inter'], ['playfair', 'Playfair Display'], ['unbounded', 'Unbounded'], ['montserrat', 'Montserrat'], ['lora', 'Lora'], ['manrope', 'Manrope'], ['system', 'System'], ['mono', 'Monospace']];
const WEIGHTS = [[400, 'Regular'], [500, 'Medium'], [600, 'Semibold'], [700, 'Bold'], [800, 'Extrabold'], [900, 'Black']];
function rtab(k){ $$('#rtabs button').forEach(b => b.classList.toggle('on', b.dataset.t === k)); $$('#insp .pane').forEach(p => p.classList.toggle('on', p.id === 'p-' + k)); renderInspector(); }
function ltab(k){ $$('#ltabs button').forEach(b => b.classList.toggle('on', b.dataset.t === k)); $$('#left .pane').forEach(p => p.classList.toggle('on', p.id === 'p-' + k)); }
$$('#rtabs button').forEach(b => b.onclick = () => rtab(b.dataset.t)); $$('#ltabs button').forEach(b => b.onclick = () => ltab(b.dataset.t));
function curTab(){ return $('#rtabs .on')?.dataset.t || 'design'; }
function renderInspector(){
  if (!doc) return; const tab = curTab();
  if (tab === 'design') renderDesign(); else if (tab === 'motion') renderMotion(); else renderDocu();
}
function renderDesign(){
  const p = $('#p-design'), list = selEls();
  if (!list.length){
    const pg = page();
    p.innerHTML = `<div class="sec"><div class="h5">${isMaster() ? t('masterPage') : t('page') + ' ' + (cur + 1)}</div>
      <div class="r"><label>${t('background')}</label></div>${sw('bg', pg.bg || 'bg', false)}
      <div class="r" style="margin-top:8px"><label>${t('gradientTo')}</label></div>${sw('bg2', pg.bg2, true)}
      ${pg.bg2 ? `<div class="r" style="margin-top:8px"><label>${t('angle')}</label>${rng('bgAngle', pg.bgAngle ?? 135, 0, 360, 1, v => v + '°')}</div>` : ''}
      ${!isMaster() ? `<div class="r" style="margin-top:10px"><label>${t('applyMaster')}</label>${seg('useMaster', pg.useMaster !== false, [[true, t('yes')], [false, t('no')]])}</div>` : ''}</div>
      ${!isMaster() ? `<div class="sec"><div class="grid g2"><button class="pb" data-act="dupPage">${IC.copy}${t('dupPage')}</button><button class="pb dg" data-act="delPage">${IC.trash}${t('delPage')}</button></div></div>` : ''}
      <div class="empty">${t('noSelHint')}</div>`;
    bindInsp(p, 'page'); return;
  }
  const e = list[0], single = list.length === 1, types = new Set(list.map(x => x.type)), one = types.size === 1 ? e.type : null;
  let h = '';
  if (!single) h += `<div class="sec"><div class="h5">${list.length} ${t('nSelected')}</div><div class="grid g6">${[['l', 'al'], ['ch', 'ach'], ['r', 'ar'], ['t', 'at'], ['cv', 'acv'], ['b', 'ab']].map(([k, ic]) => `<button class="pb" data-align="${k}" data-tip="al_${k}">${IC[ic]}</button>`).join('')}</div>
    <div class="grid g2" style="margin-top:6px"><button class="pb" data-act="dh">${IC.dh}${t('distH')}</button><button class="pb" data-act="dv">${IC.dv}${t('distV')}</button>
    ${isOneGroup() ? `<button class="pb full" data-act="ungroup">${IC.ungroup}${t('ungroup')}</button>` : `<button class="pb full" data-act="group">${IC.group}${t('group')}</button>`}</div></div>`;
  if (single) h += `<div class="sec"><div class="h5">${t('position')}<span style="text-transform:none;letter-spacing:0">${esc(elName(e))}</span></div>
    <div class="r">${num('x', e.x, 'X')}${num('y', e.y, 'Y')}</div><div class="r">${num('w', e.w, 'W')}${num('h', e.h, 'H')}</div>
    <div class="r">${num('rot', e.rot || 0, '°')}<div class="seg" style="flex:1"><button data-act="flipX" class="${e.flipX ? 'on' : ''}" data-tip="flipH">${IC.flipH}</button><button data-act="flipY" class="${e.flipY ? 'on' : ''}" data-tip="flipV">${IC.flipV}</button><button data-act="lock" class="${e.locked ? 'on' : ''}" data-tip="lock">${IC.lock}</button></div></div>
    <div class="grid g6" style="margin-top:6px">${[['l', 'al'], ['ch', 'ach'], ['r', 'ar'], ['t', 'at'], ['cv', 'acv'], ['b', 'ab']].map(([k, ic]) => `<button class="pb" data-align="${k}" data-tip="al_${k}">${IC[ic]}</button>`).join('')}</div></div>`;
  if (one === 'text' || one === 'button' || one === 'counter' || one === 'table' || one === 'chart'){
    const styles = doc.styles.map(s => [s.id, s.name]);
    h += `<div class="sec"><div class="h5">${t('typography')}</div>
      ${one === 'text' ? `<div class="r"><label>${t('paraStyle')}</label>${sel_('styleId', e.styleId || '', [['', '—'], ...styles])}</div>` : ''}
      <div class="r">${sel_('font', e.font || 'body', FONTOPT())}</div>
      <div class="r">${num('size', e.size, 'Px')}${sel_('weight', e.weight || 400, WEIGHTS)}</div>
      ${one !== 'chart' ? `<div class="r">${seg('align', e.align || (one === 'button' ? 'center' : 'left'), [['left', 'tl'], ['center', 'tc'], ['right', 'tr'], ...(one === 'text' ? [['justify', 'tj']] : [])])}${one === 'text' || one === 'counter' ? seg('valign', e.valign || 'top', [['top', 'vt'], ['middle', 'vm'], ['bottom', 'vb']]) : ''}</div>` : ''}
      ${one === 'text' || one === 'table' || one === 'counter' ? `<div class="r"><label>${t('lineH')}</label>${rng('lh', e.lh ?? 1.2, 0.7, 2.4, 0.02)}</div>` : ''}
      <div class="r"><label>${t('letterS')}</label>${rng('ls', e.ls || 0, -0.08, 0.4, 0.005, v => (+v).toFixed(2))}</div>
      <div class="r"><div class="seg"><button data-tog="upper" class="${e.upper ? 'on' : ''}">AA</button><button data-tog="italic" class="${e.italic ? 'on' : ''}">${IC.italic}</button><button data-tog="underline" class="${e.underline ? 'on' : ''}">${IC.under}</button></div></div>
      <div class="r"><label>${t('color')}</label></div>${sw('color', e.color, false)}
      ${one === 'text' ? `<div class="r" style="margin-top:10px"><label>${t('columns')}</label>${rng('cols', e.cols || 1, 1, 4, 1)}</div>${(e.cols || 1) > 1 ? `<div class="r"><label>${t('colGap')}</label>${rng('colGap', e.colGap ?? 40, 0, 160, 2)}</div>` : ''}
        <div class="r"><label>${t('gradText')}</label>${seg('gradText', !!(e.gradText && e.gradText.on), [[true, t('on')], [false, t('off')]])}</div>` : ''}
      ${one === 'text' ? `<div class="grid g2" style="margin-top:8px"><button class="pb" data-act="newStyle">${IC.plus}${t('saveAsStyle')}</button>${e.styleId ? `<button class="pb" data-act="updStyle">${IC.check}${t('updateStyle')}</button>` : ''}</div>` : ''}</div>`;
  }
  if (one === 'button') h += `<div class="sec"><div class="h5">${t('button')}</div><div class="r"><input class="in-t" data-k="label" value="${esc((e.html || '').replace(/<[^>]+>/g, ''))}"></div>
    <div class="r">${seg('variant', e.variant || 'solid', [['solid', t('btn_solid')], ['outline', t('btn_outline')], ['glow', t('btn_glow')], ['ghost', t('btn_ghost')]])}</div>
    <div class="r"><label>${t('icon')}</label>${sel_('icon', e.icon || '', [['', '—'], ...ICONLIST.map(k => [k, k])])}${seg('iconPos', e.iconPos || 'left', [['left', 'tl'], ['right', 'tr']])}</div>
    <div class="r"><label>${t('padding')}</label>${rng('pad', e.pad ?? 28, 0, 80, 1)}</div></div>`;
  if (one === 'counter') h += `<div class="sec"><div class="h5">${t('counterEl')}</div><div class="r">${num('value', e.value, '#', 0.1)}${num('dec', e.dec || 0, '.')}</div>
    <div class="r"><div class="f"><b>A</b><input class="in-t" data-k="prefix" value="${esc(e.prefix || '')}" placeholder="${t('prefix')}"></div><div class="f"><b>Z</b><input class="in-t" data-k="suffix" value="${esc(e.suffix || '')}" placeholder="${t('suffix')}"></div></div>
    <div class="r"><label>${t('separator')}</label>${seg('sep', e.sep || 'space', [['space', '1 000'], ['comma', '1,000'], ['none', '1000']])}</div>
    <div class="r"><label>${t('countDur')}</label>${rng('countDur', e.countDur ?? 1.6, 0.3, 5, 0.1, v => v + 's')}</div></div>`;
  if (one === 'chart') h += `<div class="sec"><div class="h5">${t('chartData')}</div><div class="r">${seg('kind', e.kind || 'bar', [['bar', t('chartCol')], ['hbar', t('chartBar')]])}</div>
    <textarea class="in-a" data-k="dataText">${esc((e.data || []).map(d => `${d.l}; ${d.v}`).join('\n'))}</textarea><p class="hint" style="margin-top:6px">${t('chartHint')}</p>
    <div class="r"><label>${t('barColor')}</label></div>${sw('barColor', e.barColor, false)}<div class="r" style="margin-top:8px"><label>${t('highlight')}</label>${num('hl', e.hl ?? -1, '#')}</div>
    <div class="r"><label>${t('highlight')}</label></div>${sw('hlColor', e.hlColor || 'accent2', false)}
    <div class="r" style="margin-top:8px"><label>${t('values')}</label>${seg('showV', e.showV !== false, [[true, t('on')], [false, t('off')]])}</div>
    <div class="r"><label>${t('palette')}</label>${seg('colors', e.colors || 'single', [['single', t('single')], ['multi', t('multi')]])}</div></div>`;
  if (one === 'table') h += `<div class="sec"><div class="h5">${t('tableEl')}</div><div class="grid g2"><button class="pb" data-act="row+">${IC.plus}${t('row')}</button><button class="pb" data-act="row-">${IC.minus}${t('row')}</button><button class="pb" data-act="col+">${IC.plus}${t('col')}</button><button class="pb" data-act="col-">${IC.minus}${t('col')}</button></div>
    <div class="r" style="margin-top:8px"><label>${t('headerRow')}</label>${seg('header', !!e.header, [[true, t('on')], [false, t('off')]])}</div>
    <div class="r"><label>${t('stripes')}</label>${seg('stripe', !!e.stripe, [[true, t('on')], [false, t('off')]])}</div>
    <div class="r"><label>${t('numRight')}</label>${seg('numRight', !!e.numRight, [[true, t('on')], [false, t('off')]])}</div>
    <div class="r"><label>${t('headFill')}</label></div>${sw('headFill', e.headFill, false)}<p class="hint" style="margin-top:8px">${t('tableHint')}</p></div>`;
  if (one === 'icon') h += `<div class="sec"><div class="h5">${t('icon')}</div><div class="icp">${ICONLIST.map(k => `<button data-k="icon" data-v="${k}" class="${e.icon === k ? 'on' : ''}" data-tip="${k}">${MK.icon(k)}</button>`).join('')}</div>
    <div class="r" style="margin-top:8px"><label>${t('stroke')}</label>${rng('strokeW', e.strokeW || 2, 0.5, 4, 0.25)}</div><div class="r"><label>${t('color')}</label></div>${sw('color', e.color, false)}
    <div class="r" style="margin-top:8px"><label>${t('padding')}</label>${rng('pad', e.pad ?? 18, 0, 80, 1)}</div></div>`;
  if (one === 'image' && single) {
    const f = e.filters || {};
    h += `<div class="sec"><div class="h5">${t('imageStudio')}<button data-act="lbPrev" data-tip="previewFull">${IC.fit}</button></div>
    <div class="thumbp">${e.asset && MK.url(e.asset) ? `<img src="${MK.url(e.asset)}" style="object-fit:${e.fit || 'cover'};object-position:${e.px ?? 50}% ${e.py ?? 50}%">` : ''}</div>
    <div class="grid g2"><button class="pb" data-act="replace">${IC.upload}${t('replace')}</button><button class="pb" data-act="fitFrame">${IC.fit}${t('fitFrame')}</button></div>
    <div class="r" style="margin-top:8px">${seg('fit', e.fit || 'cover', [['cover', t('fill')], ['contain', t('fitIn')], ['fill', t('stretch')]])}</div>
    <div class="r"><label>${t('aspect')}</label><div class="seg">${[['1', '1:1'], ['1.7778', '16:9'], ['1.3333', '4:3'], ['0.75', '3:4'], ['0', t('free')]].map(([v, l]) => `<button data-aspect="${v}">${l}</button>`).join('')}</div></div>
    <div class="r"><label>${t('focusX')}</label>${rng('px', e.px ?? 50, 0, 100, 1, v => v + '%')}</div><div class="r"><label>${t('focusY')}</label>${rng('py', e.py ?? 50, 0, 100, 1, v => v + '%')}</div>
    <div class="r"><label>${t('zoomImg')}</label>${rng('zoom', e.zoom ?? 100, 100, 300, 1, v => v + '%')}</div>
    <div class="r"><label>${t('caption')}</label><input class="in-t" data-k="caption" value="${esc(e.caption || '')}"></div></div>
    <div class="sec"><div class="h5">${t('filters')}<button data-act="resetFilters" data-tip="reset">${IC.undo}</button></div>
    ${[['b', t('brightness'), 0, 200, 100], ['c', t('contrast'), 0, 200, 100], ['s', t('saturation'), 0, 200, 100], ['g', t('grayscale'), 0, 100, 0], ['blur', t('blur'), 0, 20, 0], ['h', t('hue'), 0, 360, 0]].map(([k, l, a, b, d]) => `<div class="r"><label>${l}</label>${rng('f_' + k, f[k] ?? d, a, b, 1)}</div>`).join('')}
    <div class="r"><label>${t('overlay')}</label></div>${sw('overlay', e.overlay, true)}${e.overlay ? `<div class="r" style="margin-top:8px"><label>${t('opacity')}</label>${rng('overlayO', e.overlayO ?? 0.4, 0, 1, 0.01)}</div>` : ''}</div>`;
  }
  if (one === 'carousel' && single) h += `<div class="sec"><div class="h5">${t('carousel')}</div><div class="carl">${(e.assets || []).map((a, i) => `<div><img src="${MK.url(a) || ''}"><button data-rmimg="${i}">×</button></div>`).join('')}</div>
    <div class="grid g2"><button class="pb" data-act="addSlideImg">${IC.plus}${t('addImage')}</button><button class="pb" data-act="prevCar">${IC.right}${t('nextImg')}</button></div>
    <div class="r" style="margin-top:8px"><label>${t('transition')}</label>${seg('trans', e.trans || 'slide', [['slide', t('tr_slide')], ['fade', t('tr_fade')]])}</div>
    <div class="r"><label>${t('autoplay')}</label>${seg('auto', e.auto !== false, [[true, t('on')], [false, t('off')]])}</div><div class="r"><label>${t('interval')}</label>${rng('interval', e.interval || 4, 1, 12, 0.5, v => v + 's')}</div>
    <div class="r"><label>${t('dots')}</label>${seg('dots', e.dots !== false, [[true, t('on')], [false, t('off')]])}</div><div class="r"><label>${t('arrows')}</label>${seg('arrows', e.arrows !== false, [[true, t('on')], [false, t('off')]])}</div>
    <div class="r"><label>${t('fit')}</label>${seg('fit', e.fit || 'cover', [['cover', t('fill')], ['contain', t('fitIn')]])}</div></div>`;
  if (one === 'compare' && single) h += `<div class="sec"><div class="h5">${t('compareEl')}</div><div class="grid g2"><button class="pb" data-act="cmpA">${IC.upload}${t('before')}</button><button class="pb" data-act="cmpB">${IC.upload}${t('after')}</button></div>
    <div class="r" style="margin-top:8px"><label>${t('split')}</label>${rng('pos', e.pos ?? 50, 0, 100, 1, v => v + '%')}</div>
    <div class="r"><div class="f"><b>A</b><input class="in-t" data-k="la" value="${esc(e.la || '')}"></div><div class="f"><b>B</b><input class="in-t" data-k="lb" value="${esc(e.lb || '')}"></div></div></div>`;
  if (one === 'shape') h += `<div class="sec"><div class="h5">${t('shape')}</div><div class="grid g6">${['rect', 'ellipse', 'triangle', 'diamond', 'hexagon', 'star', 'arrow', 'chevron', 'parallelogram'].map(k => `<button class="pb ${e.shape === k ? 'on' : ''}" data-k="shape" data-v="${k}" data-tip="sh_${k}"><span style="width:14px;height:14px;background:currentColor;${k === 'ellipse' ? 'border-radius:50%;' : ''}${MK.CLIP[k] ? `clip-path:${MK.CLIP[k]}` : ''}"></span></button>`).join('')}</div></div>`;
  // fill & stroke
  if (['text', 'shape', 'button', 'icon', 'chart', 'table', 'carousel', 'path'].includes(one) || (!one && !types.has('image'))){
    h += `<div class="sec"><div class="h5">${t('fillStroke')}</div><div class="r"><label>${t('fill')}</label></div>${sw('fill', e.fill, true, ['#FFFFFF', '#000000', 'rgba(255,255,255,0.18)'])}
      ${one !== 'chart' && one !== 'table' ? `<div class="r" style="margin-top:8px"><label>${t('gradientTo')}</label></div>${sw('fill2', e.fill2, true)}${e.fill2 ? `<div class="r" style="margin-top:8px"><label>${t('angle')}</label>${rng('gAngle', e.gAngle ?? 135, 0, 360, 1, v => v + '°')}</div>` : ''}` : ''}
      ${['shape', 'text', 'image', 'button', 'path'].includes(one) ? `<div class="r" style="margin-top:8px"><label>${t('stroke')}</label></div>${sw('stroke', e.stroke, true)}${e.stroke ? `<div class="r" style="margin-top:8px"><label>${t('strokeW')}</label>${rng('strokeW', e.strokeW || 2, 0, 20, 0.5)}</div>` : ''}` : ''}
      ${one === 'text' ? `<div class="r" style="margin-top:8px"><label>${t('padding')}</label>${rng('pad', e.pad || 0, 0, 120, 1)}</div>` : ''}</div>`;
  }
  if (one === 'image') h += `<div class="sec"><div class="h5">${t('stroke')}</div>${sw('stroke', e.stroke, true)}${e.stroke ? `<div class="r" style="margin-top:8px"><label>${t('strokeW')}</label>${rng('strokeW', e.strokeW || 2, 0, 20, 0.5)}</div>` : ''}</div>`;
  const sh = e.shadow || {};
  h += `<div class="sec"><div class="h5">${t('appearance')}</div>
    ${!['icon', 'counter', 'chart'].includes(one) || one === 'icon' ? `<div class="r"><label>${t('radius')}</label>${rng('radius', e.radius || 0, 0, 400, 1)}</div>` : ''}
    <div class="r"><label>${t('opacity')}</label>${rng('opacity', e.opacity ?? 1, 0, 1, 0.01, v => Math.round(v * 100) + '%')}</div>
    <div class="r"><label>${t('blend')}</label>${sel_('blend', e.blend || 'normal', ['normal', 'multiply', 'screen', 'overlay', 'darken', 'lighten', 'soft-light', 'difference', 'luminosity'].map(x => [x, x]))}</div>
    <div class="r"><label>${t('glass')}</label>${rng('glass', e.glass || 0, 0, 40, 1, v => v + 'px')}</div>
    <div class="r"><label>${t('shadow')}</label>${seg('shadowOn', !!sh.on, [[true, t('on')], [false, t('off')]])}</div>
    ${sh.on ? `<div class="r">${num('shX', sh.x || 0, 'X')}${num('shY', sh.y ?? 12, 'Y')}${num('shB', sh.b ?? 30, 'B')}</div>${sw('shC', sh.c || 'rgba(0,0,0,0.25)', false, ['rgba(0,0,0,0.25)', 'rgba(0,0,0,0.5)'])}` : ''}</div>
    <div class="sec"><div class="grid g3"><button class="pb" data-act="dup">${IC.copy}</button><button class="pb" data-act="front" data-tip="front">${IC.front}</button><button class="pb" data-act="back" data-tip="back">${IC.back}</button>
    <button class="pb" data-act="copyStyle" data-tip="copyStyle">${IC.brush}</button><button class="pb" data-act="pasteStyle" data-tip="pasteStyle" ${STYLECLIP ? '' : 'disabled'}>${IC.paste}</button><button class="pb dg" data-act="delete">${IC.trash}</button></div></div>`;
  p.innerHTML = h; bindInsp(p, 'el');
}
function setProp(k, v, live){
  if (editingId) finishEdit();
  const list = selEls(); const N = x => { const n = parseFloat(x); return isNaN(n) ? null : n; };
  if (!list.length){ const pg = page(); if (k === 'useMaster') pg.useMaster = v === 'true' || v === true; else if (k === 'bgAngle') pg.bgAngle = N(v); else pg[k] = v === '' ? null : v; renderStage(); return; }
  list.forEach(e => {
    if (['x', 'y', 'w', 'h', 'rot', 'size', 'lh', 'ls', 'radius', 'pad', 'px', 'py', 'opacity', 'strokeW', 'gAngle', 'cols', 'colGap', 'zoom', 'overlayO', 'glass', 'interval', 'pos', 'value', 'dec', 'hl', 'countDur', 'vignette', 'tintO', 'lineW', 'cpad'].includes(k)){ const n = N(v); if (n == null) return; e[k] = n; if (k === 'size' || k === 'lh' || k === 'ls') e.styleId && (e._ov = true); }
    else if (k === 'weight') e.weight = +v;
    else if (k.startsWith('f_')){ e.filters = e.filters || {}; e.filters[k.slice(2)] = N(v); }
    else if (k === 'shadowOn'){ e.shadow = Object.assign({x: 0, y: 16, b: 40, c: 'rgba(0,0,0,0.25)'}, e.shadow, {on: v === 'true' || v === true}); }
    else if (k === 'shX' || k === 'shY' || k === 'shB'){ e.shadow = e.shadow || {on: true}; e.shadow[{shX: 'x', shY: 'y', shB: 'b'}[k]] = N(v); }
    else if (k === 'shC'){ e.shadow = e.shadow || {on: true}; e.shadow.c = v; }
    else if (['header', 'stripe', 'numRight', 'auto', 'dots', 'arrows', 'showV', 'footer', 'firstCol', 'autoplay', 'loop', 'muted', 'controls'].includes(k)) e[k] = v === 'true' || v === true;
    else if (k === 'gradText') e.gradText = {on: v === 'true' || v === true, c1: 'accent', c2: 'accent2', a: 90};
    else if (k === 'label') e.html = esc(v);
    else if (k === 'dataText') e.data = String(v).split('\n').map(l => l.split(/[;\t]/)).filter(x => x[0] && x[0].trim()).map(([l, val]) => ({l: l.trim(), v: parseFloat(String(val || '0').replace(',', '.')) || 0}));
    else if (k === 'styleId'){ const st = doc.styles.find(s => s.id === v); if (st) applyStyleProps(e, st); else e.styleId = null; }
    else e[k] = v === '' ? null : v;
  });
  renderStage(); if (!live) renderLayers();
}
function bindInsp(p, ctx){
  p.querySelectorAll('input.in-n, select.in-s, input.in-t, textarea.in-a').forEach(i => { i.addEventListener('input', () => { if (i.tagName !== 'SELECT' && i.tagName !== 'TEXTAREA') setProp(i.dataset.k, i.value, true); });
    i.addEventListener('change', () => { setProp(i.dataset.k, i.value); commit(); renderInspector(); renderToolbar(); }); });
  p.querySelectorAll('input[type=range]').forEach(i => { i.addEventListener('input', () => { setProp(i.dataset.k, i.value, true); const rv = p.querySelector(`[data-rv="${i.dataset.k}"]`); if (rv) rv.textContent = i.nextElementSibling?.textContent && i.dataset.k ? fmtRv(i.dataset.k, i.value) : i.value; }); i.addEventListener('change', () => { commit(); renderInspector(); }); });
  p.querySelectorAll('.sws button[data-k], .seg button[data-k], .grid button[data-k], .icp button[data-k]').forEach(b => b.onclick = () => { setProp(b.dataset.k, b.dataset.v); commit(); renderInspector(); renderToolbar(); });
  p.querySelectorAll('.sws input[type=color]').forEach(i => { i.addEventListener('input', () => setProp(i.dataset.k, i.value, true)); i.addEventListener('change', () => { commit(); renderInspector(); }); });
  p.querySelectorAll('[data-tog]').forEach(b => b.onclick = () => { const k = b.dataset.tog, v = !selEls().every(e => e[k]); selEls().forEach(e => e[k] = v); renderStage(); commit(); renderInspector(); });
  p.querySelectorAll('[data-align]').forEach(b => b.onclick = () => { alignSel(b.dataset.align); renderInspector(); });
  p.querySelectorAll('[data-aspect]').forEach(b => b.onclick = () => { const r = +b.dataset.aspect; if (!r) return; selEls().forEach(e => { e.h = Math.round(e.w / r); }); renderStage(); commit(); renderInspector(); });
  p.querySelectorAll('[data-rmimg]').forEach(b => b.onclick = () => { const e = selEls()[0]; e.assets.splice(+b.dataset.rmimg, 1); renderStage(); commit(); renderInspector(); });
  p.querySelectorAll('[data-act]').forEach(b => b.onclick = () => act(b.dataset.act));
}
const fmtRv = (k, v) => ({opacity: Math.round(v * 100) + '%', px: v + '%', py: v + '%', zoom: v + '%', pos: v + '%', gAngle: v + '°', bgAngle: v + '°', interval: v + 's', countDur: v + 's', glass: v + 'px', ls: (+v).toFixed(2)})[k] || v;
function act(a){
  const e = selEls()[0];
  const A = {
    dupPage: () => dupPage(cur), delPage: () => delPage(cur), dup: () => duplicateSel(), front: () => arrange('front'), back: () => arrange('back'), delete: deleteSel,
    group: () => groupSel(), ungroup: () => ungroupSel(), dh: () => distribute('h'), dv: () => distribute('v'), flipX: () => flip('flipX'), flipY: () => flip('flipY'), lock: toggleLock,
    copyStyle, pasteStyle, replace: () => replaceDialog(e.id), addSlideImg: () => pickImage(e.id), cmpA: () => replaceDialog(e.id, 'a'), cmpB: () => replaceDialog(e.id, 'b'),
    resetFilters: () => { e.filters = {}; renderStage(); commit(); renderInspector(); },
    fitFrame: async () => { if (!e.asset) return; const n = await natSize(e.asset); e.h = Math.round(e.w * n.h / n.w); renderStage(); commit(); renderInspector(); },
    lbPrev: () => { if (e.asset) lightbox(MK.url(e.asset), e.caption); },
    prevCar: () => { const n = stage.querySelector(`[data-id="${e.id}"] .mk-car`); if (!n) return; e._v = ((e._v || 0) + 1) % (e.assets.length || 1); n.style.transform = `translateX(${-100 * e._v}%)`; },
    'row+': () => { e.rows.push(e.rows[0].map(() => '')); renderStage(); commit(); }, 'row-': () => { if (e.rows.length > 1) e.rows.pop(); renderStage(); commit(); },
    'col+': () => { e.rows.forEach(r => r.push('')); renderStage(); commit(); }, 'col-': () => { if (e.rows[0].length > 1) e.rows.forEach(r => r.pop()); renderStage(); commit(); },
    newStyle: async () => { const name = await prompt_(t('styleName'), t('style') + ' ' + (doc.styles.length + 1)); if (!name) return; const st = {id: uid('s'), name}; ['font', 'size', 'weight', 'lh', 'ls', 'color', 'upper', 'italic'].forEach(k => st[k] = e[k]); doc.styles.push(st); e.styleId = st.id; commit(); renderInspector(); toast(t('styleSaved')); },
    updStyle: () => { const st = doc.styles.find(s => s.id === e.styleId); if (!st) return; ['font', 'size', 'weight', 'lh', 'ls', 'color', 'upper', 'italic'].forEach(k => st[k] = e[k]); propagateStyle(st); toast(t('styleUpdated')); },
    'test': testAnim
  }; if (A[a]) A[a]();
}
function propagateStyle(st){ const all = [...doc.pages.flatMap(p => p.elements), ...doc.master.elements]; all.forEach(x => { if (x.styleId === st.id) applyStyleProps(x, st); }); renderStage(); renderPages(); commit(); }

/* ============ motion tab ============ */
const ANIMS = [['none', 'mk-fade'], ['fade', 'mk-fade'], ['up', 'mk-up'], ['down', 'mk-down'], ['left', 'mk-left'], ['right', 'mk-right'], ['zoom', 'mk-zoom'], ['zoomout', 'mk-zoomout'], ['rotate', 'mk-rotate'], ['blur', 'mk-blur'], ['flip', 'mk-flip'], ['flipy', 'mk-flipy'],
  ['wipe', 'mk-wipe'], ['wipeup', 'mk-wipeup'], ['wipediag', 'mk-wipediag'], ['iris', 'mk-iris'], ['bounce', 'mk-bounce'], ['drop', 'mk-drop']];
const LOOPS = [['pulse', 'mk-pulse'], ['float', 'mk-float'], ['spin', 'mk-spin'], ['swing', 'mk-swing'], ['kenburns', 'mk-pulse']];
const HOVERS = ['none', 'lift', 'zoom', 'glow', 'tilt', 'magnetic', 'shimmer', 'dim'];
const TRANS = [['', ''], ['none'], ['fade'], ['slide'], ['cover'], ['zoom'], ['cube'], ['flip'], ['wipe'], ['iris'], ['blinds']];
function renderMotion(){
  const p = $('#p-motion'), list = selEls(), e = list[0];
  if (!list.length){
    const pg = isMaster() ? null : page(), tr = (pg && pg.transition) || {};
    const anims = pg ? pg.elements.filter(x => x.anim && x.anim.type && x.anim.type !== 'none') : [];
    p.innerHTML = pg ? `<div class="sec"><div class="h5">${t('pageTransition')} · ${cur + 1}</div><div class="grid g3">${TRANS.slice(1).map(([k]) => `<button class="ab ${(tr.type || '') === k ? 'on' : ''}" data-tr="${k}"><i style="--pv:${k === 'none' ? 'none' : 'mk-' + ({slide: 'left', cover: 'left', cube: 'flipy', flip: 'flipy', wipe: 'wipe', iris: 'iris', blinds: 'wipeup', zoom: 'zoom', fade: 'fade'}[k])}"></i>${t('tr_' + k)}</button>`).join('')}
      <button class="ab ${!tr.type ? 'on' : ''}" data-tr=""><i style="--pv:mk-fade;opacity:.4"></i>${t('docDefault')}</button></div>
      <div class="r" style="margin-top:10px"><label>${t('duration')}</label>${rng('trDur', tr.dur || 0.7, 0.2, 2.5, 0.05, v => v + 's')}</div>
      <div class="grid g2" style="margin-top:6px"><button class="pb" data-act2="trAll">${IC.check}${t('applyAll')}</button><button class="pb" data-act2="prevPage">${IC.play}${t('previewPage')}</button></div>
      <div class="r" style="margin-top:10px"><label>${t('docTransition')}</label>${sel_('docTr', doc.transition || 'fade', TRANS.slice(1).map(([k]) => [k, t('tr_' + k)]))}</div></div>
      <div class="sec"><div class="h5">${t('animOrder')} · ${anims.length}</div>${anims.length ? `<div class="alist">${anims.map((x, i) => `<div class="ai" data-id="${x.id}"><b>${x.anim.trigger === 'click' ? '⦿' : i + 1}</b><span>${esc(elName(x))}</span><em>${t('an_' + x.anim.type)}${x.anim.delay ? ' +' + x.anim.delay + 's' : ''}</em></div>`).join('')}</div>` : `<p class="hint">${t('noAnims')}</p>`}
      <div class="grid g2" style="margin-top:8px"><button class="pb" data-act2="autoStagger">${IC.wand}${t('autoAnimate')}</button><button class="pb dg" data-act2="clearAnims">${IC.x}${t('clearAnims')}</button></div></div>` : `<div class="empty">${t('masterNoMotion')}</div>`;
  } else {
    const a = e.anim || {}, ty = a.type || 'none';
    p.innerHTML = `<div class="sec"><div class="h5">${t('entrance')}<button data-act2="test" data-tip="testAnim">${IC.play}</button></div><div class="grid g3">${ANIMS.map(([k, kf]) => `<button class="ab ${ty === k ? 'on' : ''}" data-an="${k}"><i style="--pv:${k === 'none' ? 'none' : kf}"></i>${t('an_' + k)}</button>`).join('')}</div></div>
      <div class="sec"><div class="h5">${t('loopFx')}</div><div class="grid g3">${LOOPS.filter(([k]) => k !== 'kenburns' || e.type === 'image').map(([k, kf]) => `<button class="ab ${ty === k ? 'on' : ''}" data-an="${k}"><i style="--pv:${kf}"></i>${t('an_' + k)}</button>`).join('')}</div></div>
      ${ty !== 'none' ? `<div class="sec"><div class="h5">${t('timing')}</div>
      <div class="r"><label>${t('duration')}</label>${rng('aDur', a.dur ?? (MKPlayer.LOOP[ty] ? 2 : ty === 'kenburns' ? 9 : 0.8), 0.2, ty === 'kenburns' ? 20 : 4, 0.1, v => v + 's')}</div>
      <div class="r"><label>${t('delay')}</label>${rng('aDelay', a.delay || 0, 0, 5, 0.1, v => v + 's')}</div>
      ${!MKPlayer.LOOP[ty] && ty !== 'kenburns' ? `<div class="r"><label>${t('easing')}</label>${sel_('aEase', a.ease || 'out', [['out', 'Ease out'], ['inout', 'Ease in-out'], ['spring', 'Spring'], ['back', 'Bounce / back'], ['ease', 'Ease'], ['linear', 'Linear']])}</div>
      <div class="r"><label>${t('trigger')}</label>${seg('aTrig', a.trigger || 'enter', [['enter', t('onEnter')], ['click', t('onClick')]])}</div>` : ''}</div>` : ''}
      <div class="sec"><div class="h5">${t('hoverFx')}</div><div class="chips">${HOVERS.map(k => `<button class="chip ${(e.hover || 'none') === k ? 'on' : ''}" data-hv="${k}">${t('hv_' + k)}</button>`).join('')}</div></div>
      <div class="sec"><div class="h5">${t('interaction')}</div><div class="r">${sel_('lType', (e.link && e.link.type) || 'none', [['none', t('ln_none')], ['next', t('ln_next')], ['prev', t('ln_prev')], ['page', t('ln_page')], ['url', t('ln_url')], ['lightbox', t('ln_lightbox')]])}</div>
      ${e.link && e.link.type === 'page' ? `<div class="r">${sel_('lVal', e.link.value || 1, doc.pages.map((_, i) => [i + 1, t('page') + ' ' + (i + 1)]))}</div>` : ''}
      ${e.link && e.link.type === 'url' ? `<div class="r"><input class="in-t" data-k2="lVal" value="${esc(e.link.value || '')}" placeholder="https://"></div>` : ''}
      <p class="hint" style="margin-top:6px">${t('interactionHint')}</p></div>`;
  }
  p.querySelectorAll('[data-an]').forEach(b => b.onclick = () => { selEls().forEach(x => { const k = b.dataset.an; x.anim = k === 'none' ? null : Object.assign({dur: undefined, delay: 0, ease: 'out', trigger: 'enter'}, x.anim, {type: k}); if (x.anim && (MKPlayer.LOOP[k] || k === 'kenburns')) x.anim.dur = k === 'kenburns' ? 9 : 2; else if (x.anim && (x.anim.dur == null || x.anim.dur > 4)) x.anim.dur = 0.8; }); commit(); renderMotion(); renderLayers(); testAnim(); });
  p.querySelectorAll('[data-hv]').forEach(b => b.onclick = () => { selEls().forEach(x => x.hover = b.dataset.hv === 'none' ? null : b.dataset.hv); commit(); renderMotion(); });
  p.querySelectorAll('[data-tr]').forEach(b => b.onclick = () => { const pg = page(); pg.transition = b.dataset.tr ? {type: b.dataset.tr, dur: (pg.transition && pg.transition.dur) || 0.7} : null; commit(); renderMotion(); renderPages(); });
  p.querySelectorAll('.alist .ai').forEach(r => r.onclick = () => { setSel([r.dataset.id]); renderMotion(); });
  p.querySelectorAll('input[type=range]').forEach(i => { i.addEventListener('input', () => { motionProp(i.dataset.k, i.value); const rv = p.querySelector(`[data-rv="${i.dataset.k}"]`); if (rv) rv.textContent = i.value + 's'; }); i.addEventListener('change', () => { commit(); if (i.dataset.k !== 'trDur') testAnim(); }); });
  p.querySelectorAll('select.in-s').forEach(i => i.addEventListener('change', () => { motionProp(i.dataset.k, i.value); commit(); renderMotion(); }));
  p.querySelectorAll('.seg button[data-k]').forEach(b => b.onclick = () => { motionProp(b.dataset.k, b.dataset.v); commit(); renderMotion(); renderLayers(); });
  p.querySelectorAll('input[data-k2]').forEach(i => i.addEventListener('change', () => { motionProp('lVal', i.value.trim()); commit(); }));
  p.querySelectorAll('[data-act2]').forEach(b => b.onclick = () => ({
    test: testAnim, trAll: () => { const tr = page().transition; doc.pages.forEach(pg => pg.transition = tr ? clone(tr) : null); commit(); renderPages(); toast(t('applied')); }, prevPage: () => setMode('preview', cur),
    autoStagger: () => { let i = 0; page().elements.forEach(x => { if (x.hidden || x.locked) return; if (['shape'].includes(x.type) && x.w * x.h > doc.w * doc.h * 0.5) return; x.anim = {type: x.type === 'image' ? 'zoomout' : x.type === 'text' ? 'up' : 'fade', dur: 0.8, delay: Math.round(i * 0.12 * 100) / 100, ease: 'out', trigger: 'enter'}; i++; }); commit(); renderMotion(); renderLayers(); renderPages(); toast(t('applied')); },
    clearAnims: () => { page().elements.forEach(x => x.anim = null); commit(); renderMotion(); renderLayers(); renderPages(); }
  })[b.dataset.act2]());
}
function motionProp(k, v){
  if (k === 'trDur'){ const pg = page(); pg.transition = Object.assign({type: doc.transition || 'fade'}, pg.transition, {dur: +v}); return; }
  if (k === 'docTr'){ doc.transition = v; return; }
  selEls().forEach(x => {
    if (k === 'aDur') x.anim && (x.anim.dur = +v); if (k === 'aDelay') x.anim && (x.anim.delay = +v); if (k === 'aEase') x.anim && (x.anim.ease = v); if (k === 'aTrig') x.anim && (x.anim.trigger = v);
    if (k === 'lType') x.link = v === 'none' ? null : {type: v, value: (x.link && x.link.value) || (v === 'page' ? 1 : '')};
    if (k === 'lVal') x.link && (x.link.value = v);
  });
}

/* ============ document tab ============ */
function renderDocu(){
  const p = $('#p-docu'); const th = doc.theme.preset || 'lime', fonts = MK.fontsOf(doc), pal = MK.palette(doc, view.dark);
  p.innerHTML = `<div class="sec"><div class="h5">${t('themes')}<span class="seg" style="flex:0 0 auto;width:96px"><button data-dk="0" class="${!view.dark ? 'on' : ''}">${IC.sun}</button><button data-dk="1" class="${view.dark ? 'on' : ''}">${IC.moon}</button></span></div>
    <div class="thm">${Object.entries(MK.THEMES).map(([k, v]) => { const c = view.dark ? v.dark : v.light; return `<button data-th="${k}" class="${th === k ? 'on' : ''}"><div class="dots">${['bg', 'surface', 'text', 'accent', 'accent2'].map(x => `<i style="background:${c[x]}"></i>`).join('')}</div><b>${v.name}</b><span>${famOf(v.head)}</span></button>`; }).join('')}</div></div>
    <div class="sec"><div class="h5">${t('themeColors')}<button data-act3="resetColors" data-tip="reset">${IC.undo}</button></div>
    ${TOK.concat(['onInv', 'onInv2']).map(k => `<div class="r"><label>${k}</label><input type="color" data-tok="${k}" value="${/^#/.test(pal[k]) ? pal[k].slice(0, 7) : '#888888'}" style="width:36px;height:26px;border:0;background:none;padding:0"><span class="rv" style="width:auto;flex:1;text-align:left">${pal[k]}</span></div>`).join('')}</div>
    <div class="sec"><div class="h5">${t('fonts')}</div><div class="r"><label>${t('fontHead')}</label>${sel_('fHead', fonts.head, FONTOPT().slice(2))}</div><div class="r"><label>${t('fontBody')}</label>${sel_('fBody', fonts.body, FONTOPT().slice(2))}</div></div>
    <div class="sec"><div class="h5">${t('paraStyles')}<button data-act3="addStyle" data-tip="addStyle">${IC.plus}</button></div>
    ${doc.styles.map(s => `<div class="sty" data-sid="${s.id}"><span class="pv" style="font-family:${MK.font(s.font)};font-weight:${s.weight};font-size:${Math.min(22, s.size / 3.2)}px;${s.upper ? 'text-transform:uppercase;' : ''}${s.italic ? 'font-style:italic;' : ''}color:${pal[s.color] || s.color}">${esc(s.name)}</span><span class="mt">${s.size}/${s.weight}</span><button data-sedit="${s.id}">${IC.pencil}</button><button data-sdel="${s.id}">${IC.trash}</button></div>
      ${editStyle === s.id ? `<div class="sec" style="padding:8px 0 12px;border:0"><div class="r"><input class="in-t" data-sk="name" value="${esc(s.name)}"></div><div class="r">${sel_('s_font', s.font, FONTOPT())}</div><div class="r">${num('s_size', s.size, 'Px')}${sel_('s_weight', s.weight, WEIGHTS)}</div><div class="r"><label>${t('lineH')}</label>${rng('s_lh', s.lh ?? 1.2, 0.7, 2.4, 0.02)}</div><div class="r"><label>${t('letterS')}</label>${rng('s_ls', s.ls || 0, -0.08, 0.4, 0.005)}</div><div class="r"><div class="seg"><button data-stog="upper" class="${s.upper ? 'on' : ''}">AA</button><button data-stog="italic" class="${s.italic ? 'on' : ''}">${IC.italic}</button></div></div>${sw('s_color', s.color, false)}</div>` : ''}`).join('')}
    <p class="hint">${t('stylesHint')}</p></div>
    <div class="sec"><div class="h5">${t('docSetup')}</div><div class="r">${num('docW', doc.w, 'W')}${num('docH', doc.h, 'H')}</div>
    <div class="chips" style="margin-bottom:8px">${FORMATS.map(f => `<button class="chip ${doc.w === f.w && doc.h === f.h ? 'on' : ''}" data-fmt="${f.w}x${f.h}">${t(f.k)}</button>`).join('')}</div>
    <div class="h5" style="margin-top:12px">${t('marginsCols')}</div><div class="r">${num('gTop', doc.grid.top, '↑')}${num('gBottom', doc.grid.bottom, '↓')}</div><div class="r">${num('gLeft', doc.grid.left, '←')}${num('gRight', doc.grid.right, '→')}</div>
    <div class="r">${num('gCols', doc.grid.cols, '#')}${num('gGutter', doc.grid.gutter, '⇿')}</div>
    <div class="grid g2" style="margin-top:6px"><button class="pb ${view.grid ? 'on' : ''}" data-act3="grid">${IC.grid}${t('showGrid')}</button><button class="pb" data-act3="clearGuides">${IC.x}${t('clearGuides')}</button></div></div>`;
  p.querySelectorAll('[data-th]').forEach(b => b.onclick = () => { doc.theme = {preset: b.dataset.th}; renderAll(); commit(); });
  p.querySelectorAll('[data-dk]').forEach(b => b.onclick = () => { view.dark = b.dataset.dk === '1'; doc.dark = view.dark; saveView(); renderAll(); autosave(); });
  p.querySelectorAll('[data-tok]').forEach(i => { i.addEventListener('input', () => { const m = view.dark ? 'dark' : 'light'; doc.theme.custom = doc.theme.custom || {}; doc.theme.custom[m] = doc.theme.custom[m] || {}; doc.theme.custom[m][i.dataset.tok] = i.value; MK.applyTheme(canvas, doc, view.dark); }); i.addEventListener('change', () => { commit(); renderAll(); }); });
  p.querySelectorAll('select.in-s, input.in-n, input.in-t').forEach(i => i.addEventListener('change', () => docProp(i.dataset.k || ('s_' + i.dataset.sk), i.value)));
  p.querySelectorAll('input[type=range]').forEach(i => { i.addEventListener('input', () => { docProp(i.dataset.k, i.value, true); const rv = p.querySelector(`[data-rv="${i.dataset.k}"]`); if (rv) rv.textContent = i.value; }); i.addEventListener('change', () => docProp(i.dataset.k, i.value)); });
  p.querySelectorAll('.sws button[data-k]').forEach(b => b.onclick = () => docProp(b.dataset.k, b.dataset.v));
  p.querySelectorAll('[data-stog]').forEach(b => b.onclick = () => { const s = doc.styles.find(x => x.id === editStyle); s[b.dataset.stog] = !s[b.dataset.stog]; propagateStyle(s); renderDocu(); });
  p.querySelectorAll('[data-sedit]').forEach(b => b.onclick = ev => { ev.stopPropagation(); editStyle = editStyle === b.dataset.sedit ? null : b.dataset.sedit; renderDocu(); });
  p.querySelectorAll('[data-sdel]').forEach(b => b.onclick = ev => { ev.stopPropagation(); doc.styles = doc.styles.filter(s => s.id !== b.dataset.sdel); [...doc.pages.flatMap(p => p.elements), ...doc.master.elements].forEach(x => { if (x.styleId === b.dataset.sdel) x.styleId = null; }); commit(); renderDocu(); });
  p.querySelectorAll('.sty').forEach(r => r.onclick = () => { const st = doc.styles.find(s => s.id === r.dataset.sid); const list = selEls().filter(x => x.type === 'text'); if (!list.length) return toast(t('selectTextFirst')); list.forEach(x => applyStyleProps(x, st)); renderStage(); commit(); });
  p.querySelectorAll('[data-fmt]').forEach(b => b.onclick = () => { const [w, h] = b.dataset.fmt.split('x').map(Number); resizeDoc(w, h); });
  p.querySelectorAll('[data-act3]').forEach(b => b.onclick = () => ({
    resetColors: () => { if (doc.theme.custom) delete doc.theme.custom[view.dark ? 'dark' : 'light']; renderAll(); commit(); },
    addStyle: () => { const st = {id: uid('s'), name: t('style') + ' ' + (doc.styles.length + 1), font: 'body', size: 30, weight: 600, lh: 1.3, ls: 0, color: 'text'}; doc.styles.push(st); editStyle = st.id; commit(); renderDocu(); },
    grid: () => { view.grid = !view.grid; saveView(); renderStage(); renderDocu(); renderToolbar(); }, clearGuides: () => { doc.guides = {x: [], y: []}; drawGuides(); commit(); }
  })[b.dataset.act3]());
}
let editStyle = null;
function docProp(k, v, live){
  const s = doc.styles.find(x => x.id === editStyle);
  if (k && k.startsWith('s_') && s){ const kk = k.slice(2); s[kk] = ['size', 'weight', 'lh', 'ls'].includes(kk) ? +v : v; if (!live){ propagateStyle(s); renderDocu(); } else { [...doc.pages.flatMap(p => p.elements), ...doc.master.elements].forEach(x => { if (x.styleId === s.id) applyStyleProps(x, s); }); renderStage(); } return; }
  if (k === 'fHead' || k === 'fBody'){ doc.theme[k === 'fHead' ? 'head' : 'body'] = v; renderAll(); commit(); return; }
  if (k === 'docW' || k === 'docH'){ resizeDoc(k === 'docW' ? +v : doc.w, k === 'docH' ? +v : doc.h); return; }
  const gm = {gTop: 'top', gBottom: 'bottom', gLeft: 'left', gRight: 'right', gCols: 'cols', gGutter: 'gutter'}; if (gm[k]){ doc.grid[gm[k]] = Math.max(0, +v || 0); if (k === 'gCols') doc.grid.cols = Math.max(1, doc.grid.cols); renderStage(); commit(); }
}
async function resizeDoc(w, h){
  w = clamp(Math.round(w) || doc.w, 100, 8000); h = clamp(Math.round(h) || doc.h, 100, 8000); if (w === doc.w && h === doc.h) return;
  const scale = await ask(t('scaleContent'), [t('scaleYes'), t('scaleNo')]);
  if (scale){ const sx = w / doc.w, sy = h / doc.h, f = Math.min(sx, sy); [...doc.pages.flatMap(p => p.elements), ...doc.master.elements].forEach(e => scaleEl(e, sx, sy, f)); }
  doc.w = w; doc.h = h; zoomFit(); renderAll(); commit();
}
function scaleEl(e, sx, sy, f){ e.x = Math.round(e.x * sx); e.y = Math.round(e.y * sy); e.w = Math.round(e.w * sx); e.h = Math.round(e.h * sy); if (e.size) e.size = Math.round(e.size * f * 10) / 10; if (e.radius && e.radius < 900) e.radius = Math.round(e.radius * f); if (e.pad) e.pad = Math.round(e.pad * f); if (e.html) e.html = e.html.replace(/font-size:\s*([\d.]+)px/g, (m, v) => `font-size:${Math.round(v * f * 10) / 10}px`); }

/* ============ toolbar / tools / status ============ */
const FORMATS = [{k: 'f_169', w: 1920, h: 1080}, {k: 'f_43', w: 1440, h: 1080}, {k: 'f_a4p', w: 1240, h: 1754}, {k: 'f_a4l', w: 1754, h: 1240}, {k: 'f_sq', w: 1080, h: 1080}, {k: 'f_story', w: 1080, h: 1920}];
function renderToolbar(){
  const tb = $('#toolbar'); if (!doc) return; const list = selEls(), e = list[0];
  let h = `<button class="tb" id="tbUndo" data-tip="undo">${IC.undo}</button><button class="tb" id="tbRedo" data-tip="redo">${IC.redo}</button><i class="vs"></i>`;
  if (list.length === 1) h += ['x', 'y', 'w', 'h'].map(k => `<span class="qf"><label>${k.toUpperCase()}</label><input data-qk="${k}" value="${Math.round(e[k])}"></span>`).join('') + `<span class="qf"><label>°</label><input data-qk="rot" value="${e.rot || 0}" style="width:48px"></span><i class="vs"></i>`;
  if (list.length && list.every(x => ['text', 'button', 'counter'].includes(x.type))) h += `<select class="sel" data-qk="font">${FONTOPT().map(([v, l]) => `<option value="${v}" ${e.font === v ? 'selected' : ''}>${l}</option>`).join('')}</select><span class="qf"><input data-qk="size" value="${e.size}" style="width:52px"></span>
    <button class="tb ${+e.weight >= 700 ? 'on' : ''}" data-qa="bold">${IC.bold}</button><button class="tb ${e.italic ? 'on' : ''}" data-qa="italic">${IC.italic}</button>
    <button class="tb ${e.align === 'left' ? 'on' : ''}" data-qa="al-left">${IC.tl}</button><button class="tb ${e.align === 'center' ? 'on' : ''}" data-qa="al-center">${IC.tc}</button><button class="tb ${e.align === 'right' ? 'on' : ''}" data-qa="al-right">${IC.tr}</button><i class="vs"></i>`;
  if (list.length > 1) h += `${[['l', 'al'], ['ch', 'ach'], ['r', 'ar'], ['t', 'at'], ['cv', 'acv'], ['b', 'ab']].map(([k, ic]) => `<button class="tb" data-qal="${k}" data-tip="al_${k}">${IC[ic]}</button>`).join('')}<i class="vs"></i>`;
  h += `<div style="flex:1"></div>
    <select class="sel" id="tbTheme" data-tip="themes">${Object.entries(MK.THEMES).map(([k, v]) => `<option value="${k}" ${doc.theme.preset === k ? 'selected' : ''}>${v.name}</option>`).join('')}</select>
    <button class="tb" id="tbDark" data-tip="dayNight">${view.dark ? IC.moon : IC.sun}</button><button class="tb" id="tbUI" data-tip="uiTheme">${IC.palette}</button><button class="tb" id="tbFull" data-tip="fullscreenApp">${IC.maxi}</button><i class="vs"></i>
    <button class="tb ${view.snap ? 'on' : ''}" data-v="snap" data-tip="snap">${IC.magnet}</button><button class="tb ${view.guides ? 'on' : ''}" data-v="guides" data-tip="showGuides">${IC.guides}</button>
    <button class="tb ${view.grid ? 'on' : ''}" data-v="grid" data-tip="showGrid">${IC.grid}</button><button class="tb ${view.rulers ? 'on' : ''}" data-v="rulers" data-tip="showRulers">${IC.ruler}</button><i class="vs"></i>
    <button class="tb" id="tbZo" data-tip="zoomOut">${IC.minus}</button><button class="tb" id="zoomv" data-tip="zoomFit">${Math.round(S * 100)}%</button><button class="tb" id="tbZi" data-tip="zoomIn">${IC.plus}</button>`;
  tb.innerHTML = h; updUndo();
  $('#tbUndo').onclick = undo; $('#tbRedo').onclick = redo;
  tb.querySelectorAll('[data-qk]').forEach(i => i.addEventListener('change', () => { setProp(i.dataset.qk, i.value); commit(); renderInspector(); renderToolbar(); }));
  tb.querySelectorAll('[data-qk]').forEach(i => i.addEventListener('keydown', ev => { if (ev.key === 'Enter') i.blur(); }));
  tb.querySelectorAll('[data-qa]').forEach(b => b.onclick = () => { const a = b.dataset.qa; selEls().forEach(x => { if (a === 'bold') x.weight = +x.weight >= 700 ? 400 : 800; if (a === 'italic') x.italic = !x.italic; if (a.startsWith('al-')) x.align = a.slice(3); }); renderStage(); commit(); renderToolbar(); renderInspector(); });
  tb.querySelectorAll('[data-qal]').forEach(b => b.onclick = () => alignSel(b.dataset.qal));
  tb.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { view[b.dataset.v] = !view[b.dataset.v]; saveView(); renderStage(); renderToolbar(); layout(); });
  $('#tbTheme').onchange = ev => { doc.theme = {preset: ev.target.value}; renderAll(); commit(); };
  $('#tbDark').onclick = () => { view.dark = !view.dark; doc.dark = view.dark; saveView(); renderAll(); autosave(); };
  $('#tbUI').onclick = () => toggleUI(); $('#tbFull').onclick = () => appFullscreen(); $('#tbZo').onclick = () => setZoom(S / 1.25); $('#tbZi').onclick = () => setZoom(S * 1.25); $('#zoomv').onclick = zoomFit;
}
const TOOLS = [['select', 'select', 'V'], ['direct', 'direct', 'A'], '-', ['text', 'text', 'T'], ['frame', 'frame', 'F'], ['rect', 'rect', 'M'], ['ellipse', 'ellipse', 'L'], ['poly', 'poly', 'P'], ['line', 'line', '\\'], '-', ['hand', 'hand', 'H'], ['zoom', 'zoom', 'Z']];
function renderTools(){
  $('#tools').innerHTML = TOOLS.map(x => x === '-' ? '<hr>' : `<button data-tool="${x[0]}" class="${tool === x[0] ? 'on' : ''}${x[0] === 'poly' ? ' sub' : ''}" data-tip="tool_${x[0]}">${IC[x[1]]}</button>`).join('');
  $$('#tools button').forEach(b => { b.onclick = () => setTool(b.dataset.tool);
    if (b.dataset.tool === 'poly') b.oncontextmenu = b.ondblclick = ev => { ev.preventDefault(); const r = b.getBoundingClientRect(); showMenu(['triangle', 'diamond', 'hexagon', 'star', 'arrow', 'chevron', 'parallelogram'].map(k => ({l: t('sh_' + k), chk: polyKind === k, a: () => { polyKind = k; setTool('poly'); }})), r.right + 6, r.top); }; });
}
function setTool(k){ if (editingId) finishEdit(); tool = k; $$('#tools button').forEach(b => b.classList.toggle('on', b.dataset.tool === k));
  vp.classList.toggle('draw', ['text', 'rect', 'ellipse', 'line', 'poly', 'frame'].includes(k)); vp.classList.toggle('hand', k === 'hand'); vp.classList.toggle('ztool', k === 'zoom'); status(); }
function status(){
  if (!doc) return; const list = selEls();
  $('#status').innerHTML = `<span>${isMaster() ? t('masterPage') : t('page') + ' <b>' + (cur + 1) + '</b> / ' + doc.pages.length}</span><span>${doc.w} × ${doc.h}</span><span>XY <b id="stXY">—</b></span>
    <span>${list.length ? `<b>${list.length}</b> ${t('nSelected')}${list.length === 1 ? ' · ' + esc(elName(list[0])) + ` · ${list[0].w}×${list[0].h}` : ''}` : ''}</span><span class="sp"></span><span>${t('tool_' + tool)}</span><span>${MK.THEMES[doc.theme.preset]?.name || ''}${view.dark ? ' · ' + t('night') : ''}</span><span>${Math.round(S * 100)}%</span>`;
}

/* ============ context menus & menubar ============ */
let openMenus = [];
function closeMenus(){ openMenus.forEach(m => m.remove()); openMenus = []; $$('.mb.on').forEach(b => b.classList.remove('on')); }
function showMenu(items, x, y, above, level = 0){
  if (!level) closeMenus();
  const m = document.createElement('div'); m.className = 'menu'; document.body.appendChild(m); openMenus.push(m);
  items.filter(Boolean).forEach(it => {
    if (it === '-'){ m.insertAdjacentHTML('beforeend', '<hr>'); return; }
    if (it.h){ m.insertAdjacentHTML('beforeend', `<div class="mh">${it.h}</div>`); return; }
    const d = document.createElement('div'); d.className = 'mi' + (it.dis ? ' dis' : '') + (it.chk ? ' chk' : '') + (it.dgr ? ' dgr' : '');
    d.innerHTML = `<span class="ic">${it.chk ? IC.check : (it.ic ? IC[it.ic] || '' : '')}</span><span class="lb">${it.l}</span>${it.k ? `<span class="kb">${it.k}</span>` : ''}${it.sub ? `<span class="ar">›</span>` : ''}`;
    if (it.sub){ d.onmouseenter = () => { openMenus.slice(level + 1).forEach(x => x.remove()); openMenus = openMenus.slice(0, level + 1); m.querySelectorAll('.mi.hl').forEach(x => x.classList.remove('hl')); d.classList.add('hl'); const r = d.getBoundingClientRect(); showMenu(it.sub, r.right + 2, r.top - 5, false, level + 1); }; d.onclick = ev => ev.stopPropagation(); }
    else { d.onmouseenter = () => { openMenus.slice(level + 1).forEach(x => x.remove()); openMenus = openMenus.slice(0, level + 1); m.querySelectorAll('.mi.hl').forEach(x => x.classList.remove('hl')); };
      d.onclick = ev => { ev.stopPropagation(); closeMenus(); it.a && it.a(); }; }
    m.appendChild(d);
  });
  const r = m.getBoundingClientRect(); let L = x, Tp = above ? y - r.height : y;
  if (L + r.width > innerWidth - 6) L = level ? x - r.width - (openMenus[level - 1]?.getBoundingClientRect().width || 0) - 4 : innerWidth - r.width - 6;
  if (Tp + r.height > innerHeight - 6) Tp = Math.max(6, innerHeight - r.height - 6); if (Tp < 6) Tp = 6;
  m.style.left = Math.max(6, L) + 'px'; m.style.top = Tp + 'px';
  return m;
}
addEventListener('pointerdown', ev => { if (!ev.target.closest('.menu') && !ev.target.closest('.mb')) closeMenus(); }, true);
const K = (s) => s.replace('Mod', /Mac/.test(navigator.platform) ? '⌘' : 'Ctrl');
function animSub(){ return [...ANIMS.slice(1), ...LOOPS].map(([k]) => ({l: t('an_' + k), a: () => { selEls().forEach(x => x.anim = Object.assign({delay: 0, ease: 'out', trigger: 'enter'}, x.anim, {type: k, dur: MKPlayer.LOOP[k] ? 2 : k === 'kenburns' ? 9 : 0.8})); commit(); renderInspector(); renderLayers(); testAnim(); }})).concat(['-', {l: t('an_none'), ic: 'x', a: () => { selEls().forEach(x => x.anim = null); commit(); renderInspector(); renderLayers(); }}]); }
function elementMenu(){
  const list = selEls(), e = list[0], locked = list.every(x => x.locked), grouped = list.length > 1 && list.every(x => x.gid && x.gid === e.gid);
  return [
    ['text', 'button', 'counter', 'table'].includes(e.type) && list.length === 1 ? {l: t('editText'), ic: 'pencil', k: 'Enter', a: () => startEdit(e.id)} : null,
    ['image', 'carousel', 'compare'].includes(e.type) && list.length === 1 ? {l: t('replace'), ic: 'upload', a: () => pickImage(e.id)} : null,
    e.type === 'image' && e.asset ? {l: t('previewFull'), ic: 'fit', a: () => lightbox(MK.url(e.asset), e.caption)} : null,
    {l: t('cut'), ic: 'cut', k: K('Mod+X'), a: cutSel}, {l: t('copy'), ic: 'copy', k: K('Mod+C'), a: copySel}, {l: t('paste'), ic: 'paste', k: K('Mod+V'), a: () => paste(), dis: !CLIP}, {l: t('duplicate'), ic: 'copy', k: K('Mod+D'), a: () => duplicateSel()},
    {l: t('delete'), ic: 'trash', k: 'Del', a: deleteSel, dgr: true}, '-',
    {l: t('arrange'), ic: 'layers', sub: [{l: t('front'), ic: 'front', k: K('Mod+Shift+]'), a: () => arrange('front')}, {l: t('forward'), ic: 'up', k: K('Mod+]'), a: () => arrange('forward')}, {l: t('backward'), ic: 'down', k: K('Mod+['), a: () => arrange('backward')}, {l: t('back'), ic: 'back', k: K('Mod+Shift+['), a: () => arrange('back')}]},
    {l: t('align'), ic: 'ach', sub: [...[['l', 'al'], ['ch', 'ach'], ['r', 'ar'], ['t', 'at'], ['cv', 'acv'], ['b', 'ab']].map(([k, ic]) => ({l: t('al_' + k), ic, a: () => alignSel(k)})), '-', {l: t('distH'), ic: 'dh', a: () => distribute('h'), dis: list.length < 3}, {l: t('distV'), ic: 'dv', a: () => distribute('v'), dis: list.length < 3}]},
    list.length > 1 ? (grouped ? {l: t('ungroup'), ic: 'ungroup', k: K('Mod+Shift+G'), a: ungroupSel} : {l: t('group'), ic: 'group', k: K('Mod+G'), a: groupSel}) : (e.gid ? {l: t('ungroup'), ic: 'ungroup', a: () => { setSel(expandGroups([e.id])); ungroupSel(); }} : null),
    {l: t('flipH'), ic: 'flipH', a: () => flip('flipX')}, {l: t('flipV'), ic: 'flipV', a: () => flip('flipY')},
    {l: locked ? t('unlock') : t('lock'), ic: locked ? 'unlock' : 'lock', k: K('Mod+L'), a: toggleLock}, {l: t('hide'), ic: 'eyeoff', k: K('Mod+H'), a: () => toggleHide()}, '-',
    {l: t('addAnim'), ic: 'sparkle', sub: animSub()}, {l: t('hoverFx'), ic: 'wand', sub: HOVERS.map(k => ({l: t('hv_' + k), chk: (e.hover || 'none') === k, a: () => { selEls().forEach(x => x.hover = k === 'none' ? null : k); commit(); renderInspector(); }}))},
    {l: t('interaction'), ic: 'link', sub: [['none', 'ln_none'], ['next', 'ln_next'], ['prev', 'ln_prev'], ['lightbox', 'ln_lightbox']].map(([k, l]) => ({l: t(l), chk: ((e.link && e.link.type) || 'none') === k, a: () => { selEls().forEach(x => x.link = k === 'none' ? null : {type: k}); commit(); renderInspector(); }})).concat([{l: t('ln_page') + '…', a: () => { rtab('motion'); selEls().forEach(x => x.link = {type: 'page', value: 1}); renderInspector(); }}, {l: t('ln_url') + '…', a: async () => { const u = await prompt_(t('ln_url'), 'https://'); if (u) { selEls().forEach(x => x.link = {type: 'url', value: u}); commit(); renderInspector(); } }}])},
    {l: t('testAnim'), ic: 'play', a: testAnim, dis: !list.some(x => x.anim)}, '-',
    {l: t('copyStyle'), ic: 'brush', k: K('Mod+Alt+C'), a: copyStyle}, {l: t('pasteStyle'), ic: 'paste', k: K('Mod+Alt+V'), a: pasteStyle, dis: !STYLECLIP},
    !isMaster() ? {l: t('moveToMaster'), ic: 'master', a: () => { const ids = new Set(sel); doc.master.elements.push(...selEls().map(clone)); page().elements = els().filter(x => !ids.has(x.id)); sel = []; renderAll(); commit(); toast(t('movedToMaster')); }} : null
  ];
}
function canvasMenu(p){
  return [{l: t('paste'), ic: 'paste', k: K('Mod+V'), a: () => paste(0, p), dis: !CLIP}, {l: t('selectAll'), ic: 'select', k: K('Mod+A'), a: selectAll}, '-',
    {h: t('insert')}, {l: t('heading'), ic: 'text', a: () => insertKind('heading', p)}, {l: t('paragraph'), ic: 'text', a: () => insertKind('body', p)}, {l: t('imageFrame'), ic: 'frame', a: () => insertKind('image', p)},
    {l: t('shapes'), ic: 'shapes', sub: ['rect', 'rounded', 'ellipse', 'triangle', 'star', 'hexagon', 'arrow', 'line', 'glass'].map(k => ({l: t('sh_' + k), a: () => insertKind(k, p)}))},
    {l: t('widgets'), ic: 'sparkle', sub: [['btn-solid', 'btn_solid'], ['counter', 'counterEl'], ['chart', 'chartCol'], ['hchart', 'chartBar'], ['table', 'tableEl'], ['carousel', 'carousel'], ['compare', 'compareEl'], ['icon:star', 'iconEl']].map(([k, l]) => ({l: t(l), a: () => insertKind(k, p)}))}, '-',
    {l: t('pageBg'), ic: 'design', sub: TOK.slice(0, 9).map(k => ({l: k, chk: page().bg === k, a: () => { page().bg = k; renderStage(); commit(); }}))},
    !isMaster() ? {l: t('transition'), ic: 'motion', sub: TRANS.map(([k]) => ({l: k ? t('tr_' + k) : t('docDefault'), chk: ((page().transition && page().transition.type) || '') === k, a: () => { page().transition = k ? {type: k, dur: 0.7} : null; commit(); renderPages(); renderInspector(); }}))} : null,
    {l: t('addPage'), ic: 'plus', a: () => addPage()}, {l: t('fromLayout'), ic: 'grid', sub: layoutMenu()}, '-',
    {l: t('addGuideV'), ic: 'guides', a: () => { doc.guides.x.push(Math.round(p.x)); view.guides = true; drawGuides(); commit(); }}, {l: t('addGuideH'), ic: 'guides', a: () => { doc.guides.y.push(Math.round(p.y)); view.guides = true; drawGuides(); commit(); }},
    {l: t('showGrid'), chk: view.grid, a: () => { view.grid = !view.grid; saveView(); renderStage(); renderToolbar(); }}, {l: t('showGuides'), chk: view.guides, a: () => { view.guides = !view.guides; saveView(); renderStage(); renderToolbar(); }},
    {l: t('snap'), chk: view.snap, a: () => { view.snap = !view.snap; saveView(); renderToolbar(); }}, '-', {l: t('previewFrom'), ic: 'play', a: () => setMode('preview', isMaster() ? 0 : cur)}];
}
vp.addEventListener('contextmenu', ev => {
  if (mode !== 'edit') return; ev.preventDefault(); if (editingId) finishEdit();
  const n = elAt(ev), p = toDoc(ev);
  if (n){ const id = n.dataset.id; if (!sel.includes(id)) setSel(ev.altKey ? [id] : expandGroups([id])); showMenu(elementMenu(), ev.clientX, ev.clientY); }
  else { setSel([]); showMenu(canvasMenu(p), ev.clientX, ev.clientY); }
});
addEventListener('contextmenu', ev => { if (!ev.target.closest('#viewport, .pgi, .ly, input, textarea, [contenteditable]')) ev.preventDefault(); });
const MENUS = {
  file: () => [{l: t('newDoc'), ic: 'new', k: K('Mod+Alt+N'), a: () => openStart()}, {l: t('open'), ic: 'folder', k: K('Mod+O'), a: () => { $('#fOpen').value = ''; $('#fOpen').click(); }},
    {l: t('importPdf'), ic: 'pdf', k: K('Mod+Alt+I'), a: () => pickPDF()}, {l: t('importImg'), ic: 'image', a: () => pickImage(null)}, '-', {l: t('export') + '…', ic: 'download', k: K('Mod+Shift+E'), a: () => openExport()}, {l: 'PPTX', ic: 'pptx', a: () => openExport('pptx')}, '-',
    {l: t('saveEditable'), ic: 'save', k: K('Mod+S'), a: saveEditable}, {l: t('saveJson'), ic: 'file', a: saveJSON}, '-',
    {l: t('exportHtml'), ic: 'html', k: K('Mod+E'), a: exportHTML}, {l: t('exportPdf'), ic: 'pdf', a: exportPDF}, {l: t('exportPng'), ic: 'png', a: exportPNG}],
  edit: () => [{l: t('undo'), ic: 'undo', k: K('Mod+Z'), a: undo, dis: hpos <= 0}, {l: t('redo'), ic: 'redo', k: K('Mod+Y'), a: redo, dis: hpos >= hist.length - 1}, '-',
    {l: t('cut'), ic: 'cut', k: K('Mod+X'), a: cutSel, dis: !sel.length}, {l: t('copy'), ic: 'copy', k: K('Mod+C'), a: copySel, dis: !sel.length}, {l: t('paste'), ic: 'paste', k: K('Mod+V'), a: () => paste(), dis: !CLIP},
    {l: t('duplicate'), ic: 'copy', k: K('Mod+D'), a: () => duplicateSel(), dis: !sel.length}, {l: t('delete'), ic: 'trash', k: 'Del', a: deleteSel, dis: !sel.length}, '-',
    {l: t('selectAll'), ic: 'select', k: K('Mod+A'), a: selectAll}, {l: t('deselect'), k: 'Esc', a: () => setSel([])}, '-', {l: t('copyStyle'), ic: 'brush', a: copyStyle, dis: !sel.length}, {l: t('pasteStyle'), ic: 'paste', a: pasteStyle, dis: !STYLECLIP || !sel.length}],
  insert: () => [{l: t('heading'), ic: 'text', a: () => insertKind('heading')}, {l: t('subheading'), ic: 'text', a: () => insertKind('sub')}, {l: t('paragraph'), ic: 'text', a: () => insertKind('body')}, {l: t('pill'), ic: 'button', a: () => insertKind('pill')},
    {l: t('image') + '…', ic: 'image', a: () => pickImage(null)}, {l: t('imageFrame'), ic: 'frame', a: () => insertKind('image')},
    {l: t('shapes'), ic: 'shapes', sub: ['rect', 'rounded', 'ellipse', 'triangle', 'diamond', 'hexagon', 'star', 'arrow', 'chevron', 'line', 'glass'].map(k => ({l: t('sh_' + k), a: () => insertKind(k)}))},
    {l: t('buttons'), ic: 'button', sub: ['solid', 'outline', 'glow', 'ghost'].map(v => ({l: t('btn_' + v), a: () => insertKind('btn-' + v)}))},
    {l: t('widgets'), ic: 'sparkle', sub: [['counter', 'counterEl'], ['chart', 'chartCol'], ['hchart', 'chartBar'], ['table', 'tableEl'], ['carousel', 'carousel'], ['compare', 'compareEl'], ['avatar', 'avatar'], ['mockup', 'mockup']].map(([k, l]) => ({l: t(l), a: () => insertKind(k)}))}, '-',
    {l: t('addPage'), ic: 'plus', a: () => addPage()}, {l: t('fromLayout'), ic: 'grid', sub: layoutMenu()}, {l: t('pageNumber'), ic: 'counter', a: () => { const e = mkText('small', {x: doc.w - 220, y: doc.h - 70, w: 120, h: 30}); e.html = '{page}'; e.align = 'right'; addEls([e]); }}],
  object: () => sel.length ? elementMenu().filter(x => x !== null) : [{l: t('selectFirst'), dis: true}],
  view: () => [{l: t('zoomIn'), ic: 'plus', k: K('Mod+='), a: () => setZoom(S * 1.25)}, {l: t('zoomOut'), ic: 'minus', k: K('Mod+-'), a: () => setZoom(S / 1.25)}, {l: t('zoomFit'), ic: 'fit', k: K('Mod+0'), a: zoomFit}, {l: '100%', k: K('Mod+1'), a: () => setZoom(1)}, '-',
    {l: t('showRulers'), chk: view.rulers, k: K('Mod+R'), a: () => togView('rulers')}, {l: t('showGuides'), chk: view.guides, k: K('Mod+;'), a: () => togView('guides')}, {l: t('showGrid'), chk: view.grid, k: K("Mod+'"), a: () => togView('grid')}, {l: t('snap'), chk: view.snap, a: () => togView('snap')},
    {l: t('clearGuides'), ic: 'x', a: () => { doc.guides = {x: [], y: []}; drawGuides(); commit(); }}, '-', {l: t('previewMode'), ic: 'eye', k: K('Mod+P'), a: () => setMode(mode === 'edit' ? 'preview' : 'edit')}, {l: t('present'), ic: 'play', k: 'F5', a: present}, '-',
    {l: t('dayNight'), ic: view.dark ? 'sun' : 'moon', a: () => { view.dark = !view.dark; doc.dark = view.dark; saveView(); renderAll(); }}, {l: t('uiTheme'), ic: 'palette', sub: uiThemeMenu()}, {l: t('panels'), ic: 'sideL', sub: [{l: t('toggleLeft'), chk: !PANEL.lmin, k: '', a: () => togglePanel('lmin')}, {l: t('toggleRight'), chk: !PANEL.rmin, k: 'Shift+Tab', a: () => togglePanel('rmin')}, {l: t('focusMode'), chk: PANEL.focus, k: 'Tab', a: toggleFocus}, {l: t('resetPanels'), a: () => { Object.assign(PANEL, {lw: 268, rw: 300, lmin: false, rmin: false, focus: false}); applyPanels(); renderPages(); }}]}, {l: t('fullscreenApp'), ic: 'maxi', k: 'F11', a: appFullscreen},
    {l: t('uiLang'), ic: 'globe', sub: [['uz', "O'zbekcha"], ['ru', 'Русский'], ['en', 'English']].map(([k, l]) => ({l, chk: UL === k, a: () => setUL(k)}))}],
  help: () => [{l: t('shortcuts'), ic: 'key', a: showShortcuts}, {l: t('about'), ic: 'sparkle', a: () => ask(t('aboutText'), [t('ok')])}]
};
function togView(k){ view[k] = !view[k]; saveView(); renderStage(); renderToolbar(); layout(); }
$$('.mb').forEach(b => { b.onclick = ev => { ev.stopPropagation(); const was = b.classList.contains('on'); closeMenus(); if (was) return; b.classList.add('on'); const r = b.getBoundingClientRect(); showMenu(MENUS[b.dataset.menu](), r.left, r.bottom + 4); };
  b.onmouseenter = () => { if (openMenus.length && $('.mb.on') && $('.mb.on') !== b) b.click(); }; });
function toggleUI(){ uiTheme = uiTheme === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.ui = uiTheme; try { localStorage.setItem('maket-ui', uiTheme); } catch(e){} drawRulers(); }
function setUL(k){ UL = k; try { localStorage.setItem('maket-ui-lang', k); } catch(e){} applyUIText(); renderAll(); renderInsert(); renderImages(); renderTools(); }

/* ============ modes: preview & present ============ */
let player = null;
function setMode(m, start){
  if (editingId) finishEdit();
  if (player){ player.destroy(); player = null; }
  mode = m; $$('.modesw button').forEach(b => b.classList.toggle('on', b.dataset.mode === m));
  const pv = $('#preview'); pv.classList.toggle('on', m === 'preview');
  if (m === 'preview'){ setSel([]); player = new MKPlayer.Player(pv, exportDoc(false), {start: start ?? (isMaster() ? 0 : cur), dark: view.dark, t: playerT(), onClose: () => setMode('edit'), fullscreenEl: pv, onChange: i => {}}); }
  else { renderAll(); }
}
function present(){
  if (editingId) finishEdit(); const host = $('#present'); host.classList.add('on');
  const pl = new MKPlayer.Player(host, exportDoc(false), {start: isMaster() ? 0 : cur, dark: view.dark, t: playerT(), fullscreenEl: host,
    onClose: (i) => { pl.destroy(); host.classList.remove('on'); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); if (typeof i === 'number') goPage(i); }});
  host.requestFullscreen?.().catch(() => {});
  const fs = () => { if (!document.fullscreenElement && host.classList.contains('on')){ pl.destroy(); host.classList.remove('on'); document.removeEventListener('fullscreenchange', fs); } };
  setTimeout(() => document.addEventListener('fullscreenchange', fs), 500);
}
const playerT = () => ({prev: t('prev'), next: t('next'), theme: t('dayNight'), pdf: t('exportPdf'), full: t('fullscreen'), close: t('close')});
$$('.modesw button').forEach(b => b.onclick = () => setMode(b.dataset.mode));

/* ============ export ============ */
function usedAssetIds(d){ const s = new Set(); [...d.pages.flatMap(p => p.elements), ...d.master.elements].forEach(e => { ['asset', 'a', 'b', 'poster', 'origAsset'].forEach(k => e[k] && s.add(e[k])); (e.assets || []).forEach(a => s.add(a)); }); return s; }
function exportDoc(withAssets){
  const d = clone(doc); d.dark = view.dark; const used = usedAssetIds(d); const all = allAssets();
  d.assets = {}; if (withAssets) used.forEach(id => { if (all[id]) d.assets[id] = all[id]; });
  else used.forEach(id => { if (!doc.assets[id] && LIB[id]) {} });
  [...d.pages.flatMap(p => p.elements), ...d.master.elements].forEach(e => { delete e._v; delete e._ov; });
  return d;
}
const safeJSON = o => JSON.stringify(o).replace(/</g, '\\u003c');
const famOf = k => String(MK.FONTS[k] || k || '').split(',')[0].replace(/['"]/g, '').trim();
function usedFams(d){ const s = new Set(), f = MK.fontsOf(d); [f.head, f.body, ...[...d.pages.flatMap(p => p.elements), ...d.master.elements].map(e => e.font), ...(d.styles || []).map(x => x.font)].forEach(k => { if (k && !['head', 'body', 'system', 'mono'].includes(k)) s.add(famOf(k)); }); return [...s].filter(Boolean); }
let gfExportCSS = () => '';
function fontCSSFor(d){
  const css = $('#css-fonts').textContent; const fams = new Set(); const f = MK.fontsOf(d); fams.add(f.head); fams.add(f.body);
  [...d.pages.flatMap(p => p.elements), ...d.master.elements].forEach(e => { if (e.font && !['head', 'body'].includes(e.font)) fams.add(e.font); }); doc.styles.forEach(s => { if (!['head', 'body'].includes(s.font)) fams.add(s.font); });
  const names = usedFams(d);
  return gfExportCSS(names) + css.split('@font-face').filter(b => b.trim()).filter(b => names.some(n => b.includes(`font-family:'${n}'`))).map(b => '@font-face' + b).join('\n');
}
async function exportHTML(){
  if (editingId) finishEdit();
  const d = exportDoc(true); const title = esc(d.title || 'Presentation');
  const boot = `(function(){var d=JSON.parse(document.getElementById('doc').textContent);MK.setAssets(d.assets);var s=parseInt(location.hash.slice(1))||1;new MKPlayer.Player(document.getElementById('app'),d,{start:s-1,pdf:true,hash:true,dark:!!d.dark,t:${JSON.stringify(playerT())}});})();`;
  const html = `<!DOCTYPE html>\n<html lang="${UL}">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>${title}</title>\n<meta name="generator" content="Ufq">\n<style>${fontCSSFor(d)}\n${$('#css-core').textContent}\nhtml,body{margin:0;height:100%;overflow:hidden;background:#0B0C0A}#app{position:fixed;inset:0}</style>\n</head>\n<body>\n<div id="app"></div>\n<script type="application/json" id="doc">${safeJSON(d)}</` + `script>\n<script>${$('#js-core').textContent}</` + `script>\n<script>${$('#js-player').textContent}</` + `script>\n<script>${$('#js-h2i').textContent}</` + `script>\n<script>${$('#js-jspdf').textContent}</` + `script>\n<script>${boot}</` + `script>\n</body>\n</html>`;
  await download(fname('.html'), new Blob([html], {type: 'text/html'}));
}
function saveEditable(){
  if (editingId) finishEdit();
  const open = '<script id="project" type="application/json">', close = '</' + 'script>', i = PRISTINE.indexOf(open), j = PRISTINE.indexOf(close, i);
  const d = clone(doc); d.dark = view.dark; d.savedAt = Date.now();
  download(fname('_ufq.html'), new Blob([PRISTINE.slice(0, i + open.length) + safeJSON(d) + PRISTINE.slice(j)], {type: 'text/html'}));
}
function saveJSON(){ if (editingId) finishEdit(); const d = clone(doc); d.dark = view.dark; download(fname('.json'), new Blob([JSON.stringify(d)], {type: 'application/json'})); }
async function renderToImage(pg, i, pr, fmt){
  const host = $('#rend'); host.innerHTML = ''; host.style.width = doc.w + 'px'; host.style.height = doc.h + 'px'; MK.applyTheme(host, doc, view.dark);
  const st = document.createElement('div'); st.className = 'mk-stage'; host.appendChild(st);
  MK.renderPage(pg, doc, st, {mode: 'static', pageNo: i + 1, pages: doc.pages.length});
  await Promise.all([...st.querySelectorAll('img')].map(im => im.complete ? 0 : new Promise(r => { im.onload = im.onerror = r; })));
  await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  const opts = {width: doc.w, height: doc.h, pixelRatio: pr, fontEmbedCSS: await fontEmbed(), style: {left: '0', top: '0', position: 'relative', transform: 'none'}};
  return fmt === 'png' ? htmlToImage.toPng(st, opts) : htmlToImage.toJpeg(st, Object.assign({quality: 0.93}, opts));
}
let _fe = null; async function fontEmbed(){ if (!_fe){ await document.fonts.ready; _fe = await htmlToImage.getFontEmbedCSS($('#rend')); } return _fe; }
async function exportPDF(){
  if (editingId) finishEdit(); busy(true, 'PDF');
  try {
    const {jsPDF} = window.jspdf, ori = doc.w >= doc.h ? 'landscape' : 'portrait';
    const pdf = new jsPDF({orientation: ori, unit: 72 / (doc.dpi || 96), format: [doc.w, doc.h], hotfixes: ['px_scaling'], compress: true}); pdf.setProperties({title: doc.title});
    const pr = Math.max(1, 1920 / Math.max(doc.w, doc.h));
    for (let i = 0; i < doc.pages.length; i++){ busy(true, `PDF · ${i + 1} / ${doc.pages.length}`, i / doc.pages.length);
      const u = await renderToImage(doc.pages[i], i, pr, 'jpg'); if (i) pdf.addPage([doc.w, doc.h], ori); pdf.addImage(u, 'JPEG', 0, 0, doc.w, doc.h, undefined, 'FAST'); }
    busy(false); await download(fname('.pdf'), pdf.output('blob'));
  } catch(err){ console.error(err); busy(false); toast(t('exportFail')); }
  $('#rend').innerHTML = '';
}
async function exportPNG(){
  if (editingId) finishEdit(); const i = isMaster() ? 0 : cur; busy(true, 'PNG');
  try { const u = await renderToImage(doc.pages[i], i, Math.max(1, 1920 / Math.max(doc.w, doc.h)), 'png'); const b = await (await fetch(u)).blob(); busy(false); await download(fname(`_${i + 1}.png`), b); }
  catch(err){ console.error(err); busy(false); toast(t('exportFail')); }
  $('#rend').innerHTML = '';
}
const fname = ext => (doc.title || 'makeit').replace(/[^\p{L}\p{N} _.-]+/gu, '').trim().replace(/\s+/g, '_').slice(0, 60) + ext;
let dlNS;
async function download(name, blob){
  try { if (window.claude && typeof window.claude.use === 'function'){ if (dlNS === undefined) dlNS = await window.claude.use('downloads');
      if (dlNS){ try { await dlNS.save({filename: name, data: blob}); toast(t('saved')); } catch(e){ if (e && e.code !== 'declined') toast(t('exportFail')); } return; } } } catch(e){}
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 3000); toast(t('saved'));
}
$('#bExport').onclick = ev => { const r = $('#bExport').getBoundingClientRect(); showMenu([{h: t('export')}, {l: t('exportHtml'), ic: 'html', k: K('Mod+E'), a: exportHTML}, {l: t('exportPdf'), ic: 'pdf', a: exportPDF}, {l: t('exportPng'), ic: 'png', a: exportPNG}, '-', {h: t('saveProject')}, {l: t('saveEditable'), ic: 'save', k: K('Mod+S'), a: saveEditable}, {l: t('saveJson'), ic: 'file', a: saveJSON}], r.right - 260, r.bottom + 6); };
$('#bPresent').onclick = present;
$('#title').addEventListener('input', () => { doc.title = $('#title').value; document.title = doc.title + ' — Ufq'; });
$('#title').addEventListener('change', commit);
$('#fOpen').addEventListener('change', ev => { const f = ev.target.files[0]; if (!f) return; const r = new FileReader();
  r.onload = async () => { try { let txt = r.result, d;
      if (/^\s*</.test(txt)){ const m = txt.match(/<script id="project" type="application\/json">([\s\S]*?)<\/script>/) || txt.match(/<script type="application\/json" id="doc">([\s\S]*?)<\/script>/); d = JSON.parse(m[1]); }
      else d = JSON.parse(txt);
      if (!d.pages) throw 0; loadFresh(normalize(d)); if (window.__afterOpen) window.__afterOpen(f.name, /^\s*</.test(txt)); closeStart(); } catch(e){ toast(t('badFile')); } };
  r.readAsText(f); });

/* ============ dialogs ============ */
function ask(msg, btns){ return new Promise(res => { const d = $('#dlg'), b = d.querySelector('.box'); btns = btns || [t('ok'), t('cancel')];
  b.innerHTML = `<p>${esc(msg)}</p><div class="acts">${btns[1] ? `<button class="btn" data-r="0">${esc(btns[1])}</button>` : ''}<button class="btn pri" data-r="1">${esc(btns[0])}</button></div>`; d.classList.add('on');
  const done = v => { d.classList.remove('on'); removeEventListener('keydown', kh, true); res(v); };
  const kh = ev => { if (ev.key === 'Escape'){ ev.stopPropagation(); done(false); } if (ev.key === 'Enter'){ ev.stopPropagation(); ev.preventDefault(); done(true); } };
  addEventListener('keydown', kh, true); b.onclick = ev => { const r = ev.target.closest('[data-r]'); if (r) done(r.dataset.r === '1'); }; d.onclick = ev => { if (ev.target === d) done(false); }; b.querySelector('.pri').focus(); }); }
function prompt_(msg, val){ return new Promise(res => { const d = $('#dlg'), b = d.querySelector('.box');
  b.innerHTML = `<h3>${esc(msg)}</h3><input class="in-t" style="height:36px" value="${esc(val || '')}"><div class="acts"><button class="btn" data-r="0">${t('cancel')}</button><button class="btn pri" data-r="1">${t('ok')}</button></div>`; d.classList.add('on');
  const i = b.querySelector('input'); i.focus(); i.select(); const done = v => { d.classList.remove('on'); res(v ? i.value.trim() : null); };
  i.onkeydown = ev => { ev.stopPropagation(); if (ev.key === 'Enter') done(true); if (ev.key === 'Escape') done(false); }; b.onclick = ev => { const r = ev.target.closest('[data-r]'); if (r) done(r.dataset.r === '1'); }; }); }
function lightbox(u, cap){ if (!u) return; const d = $('#dlg'), b = d.querySelector('.box'); b.style.width = 'min(1200px,94vw)'; b.innerHTML = `<img src="${u}" style="width:100%;max-height:74vh;object-fit:contain;border-radius:10px;display:block">${cap ? `<p style="margin:10px 0 0">${esc(cap)}</p>` : ''}<div class="acts"><button class="btn pri" data-r="1">${t('close')}</button></div>`; d.classList.add('on'); const done = () => { d.classList.remove('on'); b.style.width = ''; }; b.onclick = ev => { if (ev.target.closest('[data-r]')) done(); }; d.onclick = ev => { if (ev.target === d) done(); }; }
function showShortcuts(){ const d = $('#dlg'), b = d.querySelector('.box'); b.style.width = 'min(560px,94vw)';
  const rows = [['V / A', 'tool_select'], ['T', 'tool_text'], ['F', 'tool_frame'], ['M / L / P', 'tool_rect'], ['H / Space', 'tool_hand'], ['Z', 'tool_zoom'], [K('Mod+Z / Mod+Y'), 'undo'], [K('Mod+C / X / V / D'), 'copy'], [K('Mod+G / Mod+Shift+G'), 'group'], [K('Mod+] / Mod+['), 'forward'], [K('Mod+L'), 'lock'], ['Alt + drag', 'kAltDrag'], ['Shift + drag', 'kShiftDrag'], ['Alt + click', 'kAltClick'], [K('Mod+Alt+C / V'), 'copyStyle'], [K('Mod+;') + ' · ' + K("Mod+'"), 'showGuides'], [K('Mod+P'), 'previewMode'], ['F5', 'present'], [K('Mod+E'), 'exportHtml'], [K('Mod+S'), 'saveEditable']];
  b.innerHTML = `<h3>${t('shortcuts')}</h3><div class="kb">${rows.map(([k, l]) => `<kbd>${k}</kbd><span>${t(l)}</span>`).join('')}</div><div class="acts"><button class="btn pri" data-r="1">${t('close')}</button></div>`; d.classList.add('on');
  b.onclick = ev => { if (ev.target.closest('[data-r]')){ d.classList.remove('on'); b.style.width = ''; } }; d.onclick = ev => { if (ev.target === d){ d.classList.remove('on'); b.style.width = ''; } }; }
function busy(on, txt, p){ $('#busy').classList.toggle('on', !!on); if (txt) $('#busyT').textContent = txt; $('#busyB').style.width = ((p || 0) * 100) + '%'; }
function toast(m){ const x = $('#toast'); x.textContent = m; x.classList.add('on'); clearTimeout(x._t); x._t = setTimeout(() => x.classList.remove('on'), 2400); }

/* tooltips */
const tip = $('#tip');
document.addEventListener('mouseover', ev => { const b = ev.target.closest('[data-tip]'); if (!b || !b.dataset.tip){ tip.classList.remove('on'); return; } tip.textContent = t(b.dataset.tip); tip.classList.add('on'); const r = b.getBoundingClientRect(), w = tip.offsetWidth;
  tip.style.left = clamp(r.left + r.width / 2 - w / 2, 6, innerWidth - w - 6) + 'px'; tip.style.top = (r.bottom + 30 > innerHeight ? r.top - 30 : r.bottom + 6) + 'px'; });
document.addEventListener('pointerdown', () => tip.classList.remove('on'));

/* ============ keyboard ============ */
addEventListener('keydown', ev => {
  if ($('#present').classList.contains('on') || $('#dlg').classList.contains('on') || $('#start').classList.contains('on')) { if ($('#start').classList.contains('on') && ev.key === 'Escape' && doc) closeStart(); return; }
  const a = document.activeElement, typing = a && (['INPUT', 'SELECT', 'TEXTAREA'].includes(a.tagName) || a.isContentEditable);
  const mod = ev.ctrlKey || ev.metaKey, k = ev.key.toLowerCase();
  if (mode === 'preview'){ if (ev.key === 'Escape' || (mod && k === 'p')){ ev.preventDefault(); setMode('edit'); } return; }
  if (editingId){ if (ev.key === 'Escape'){ ev.preventDefault(); finishEdit(); } else if (mod && ['b', 'i', 'u'].includes(k)){ ev.preventDefault(); document.execCommand({b: 'bold', i: 'italic', u: 'underline'}[k]); } return; }
  if (typing) return;
  if (ev.key === ' ' && !spaceDown){ spaceDown = true; vp.classList.add('hand'); ev.preventDefault(); return; }
  if (mod){
    const M = {z: () => ev.shiftKey ? redo() : undo(), y: redo, c: () => ev.altKey ? copyStyle() : copySel(), x: cutSel, v: () => ev.altKey ? pasteStyle() : null, d: () => duplicateSel(), a: selectAll, g: () => ev.shiftKey ? ungroupSel() : groupSel(),
      l: toggleLock, h: () => toggleHide(), s: saveEditable, e: exportHTML, o: () => { $('#fOpen').value = ''; $('#fOpen').click(); }, p: () => setMode('preview'), r: () => togView('rulers'), ';': () => togView('guides'), "'": () => togView('grid'),
      '=': () => setZoom(S * 1.25), '+': () => setZoom(S * 1.25), '-': () => setZoom(S / 1.25), '0': zoomFit, '1': () => setZoom(1), ']': () => arrange(ev.shiftKey ? 'front' : 'forward'), '[': () => arrange(ev.shiftKey ? 'back' : 'backward'), '}': () => arrange('front'), '{': () => arrange('back'), n: () => ev.altKey && openStart()};
    if (M[k]){ if (k === 'v' && !ev.altKey) return; ev.preventDefault(); M[k](); } return;
  }
  if (ev.key === 'Delete' || ev.key === 'Backspace'){ if (sel.length){ ev.preventDefault(); deleteSel(); } return; }
  if (ev.key === 'Escape'){ if (tool !== 'select') setTool('select'); else setSel([]); closeMenus(); return; }
  if (ev.key === 'Enter' && sel.length === 1){ const e = selEls()[0]; if (['text', 'button', 'counter', 'table'].includes(e.type)){ ev.preventDefault(); startEdit(e.id); } return; }
  if (ev.key === 'F5'){ ev.preventDefault(); present(); return; }
  const st = ev.shiftKey ? 10 : 1, AR = {ArrowLeft: [-st, 0], ArrowRight: [st, 0], ArrowUp: [0, -st], ArrowDown: [0, st]};
  if (AR[ev.key]){ ev.preventDefault(); if (sel.length) nudge(...AR[ev.key]); else if (!isMaster()) goPage(clamp(cur + (ev.key === 'ArrowRight' || ev.key === 'ArrowDown' ? 1 : -1), 0, doc.pages.length - 1)); return; }
  if (ev.key === 'PageDown' && !isMaster()) goPage(Math.min(doc.pages.length - 1, cur + 1)); if (ev.key === 'PageUp' && !isMaster()) goPage(Math.max(0, cur - 1));
  const TK = {v: 'select', a: 'direct', t: 'text', f: 'frame', m: 'rect', l: 'ellipse', p: 'poly', '\\': 'line', h: 'hand', z: 'zoom'};
  if (TK[k]) setTool(TK[k]);
});
addEventListener('keyup', ev => { if (ev.key === ' '){ spaceDown = false; if (tool !== 'hand') vp.classList.remove('hand'); } });

/* ============ layouts (page templates) ============ */
function B(){ // builder for 1920×1080 layouts
  const L = []; let gid = null;
  const add = e => { e.id = uid(); e.rot = e.rot || 0; e.opacity = e.opacity ?? 1; if (gid) e.gid = gid; L.push(e); return e; };
  const b = {L, g(){ gid = uid('g'); return b; }, end(){ gid = null; return b; },
    T(x, y, w, h, html, st, o){ const s = doc ? (doc.styles.find(z => z.id === st) || defaultStyles().find(z => z.id === st)) : defaultStyles().find(z => z.id === st); const e = {type: 'text', x, y, w, h, html, align: 'left', valign: 'top', fill: null, radius: 0, pad: 0};
      if (s) applyStyleProps(e, s); return add(Object.assign(e, o || {})); },
    R(x, y, w, h, fill, o){ return add(Object.assign({type: 'shape', shape: 'rect', x, y, w, h, fill: fill || 'surface', radius: 0}, o || {})); },
    I(x, y, w, h, asset, o){ return add(Object.assign({type: 'image', x, y, w, h, asset, fit: 'cover', px: 50, py: 50, radius: 24, filters: {}}, o || {})); },
    pill(x, y, txt, w, o){ return b.T(x, y, w || 300, 52, txt, 'kicker', Object.assign({fill: 'accent', color: 'onAccent', radius: 26, align: 'center', valign: 'middle', size: 18, styleId: null}, o || {})); },
    btn(x, y, txt, variant, o){ return add(Object.assign({type: 'button', x, y, w: 300, h: 72, html: txt, variant: variant || 'solid', fill: 'accent', color: variant === 'outline' || variant === 'ghost' ? 'text' : 'onAccent', font: 'body', size: 22, weight: 700, radius: 999, pad: 30, icon: 'arrowRight', iconPos: 'right', link: {type: 'next'}, hover: 'lift'}, o || {})); },
    icon(x, y, s, name, o){ return add(Object.assign({type: 'icon', x, y, w: s, h: s, icon: name, color: 'accent', strokeW: 2, fill: null, radius: 20, pad: 14}, o || {})); },
    counter(x, y, w, h, value, suffix, o){ return add(Object.assign({type: 'counter', x, y, w, h, value, prefix: '', suffix: suffix || '', dec: 0, sep: 'space', font: 'head', size: 120, weight: 900, color: 'text', lh: 1, ls: -0.02, align: 'left', valign: 'middle'}, o || {})); },
    anim(e, type, delay, extra){ e.anim = Object.assign({type, dur: 0.8, delay: delay || 0, ease: 'out', trigger: 'enter'}, extra || {}); return e; }};
  return b;
}
const LAYOUTS = [
  ['cover', () => { const b = B(); b.anim(b.pill(104, 96, t('phKicker'), 320), 'fade', 0); b.anim(b.T(104, 200, 900, 380, t('phHeading'), 'h1', {size: 120}), 'up', 0.1); b.anim(b.T(104, 620, 800, 140, t('phBody'), 'body'), 'up', 0.25); b.anim(b.btn(104, 840, t('phButton')), 'up', 0.4); b.anim(b.I(1060, 88, 756, 904, 'gr_sunset', {radius: 32}), 'zoomout', 0, {dur: 1.2}); return {bg: 'bg', L: b.L}; }],
  ['section', () => { const b = B(); b.anim(b.T(104, 260, 600, 300, '01', 'h1', {size: 280, color: 'accent', lh: 1}), 'left', 0); b.anim(b.T(104, 600, 1500, 200, t('phHeading'), 'h1'), 'up', 0.15); b.anim(b.T(104, 820, 900, 100, t('phBody'), 'body'), 'fade', 0.3); return {bg: 'surface', L: b.L}; }],
  ['titleText', () => { const b = B(); b.T(104, 88, 800, 30, t('phKicker'), 'kicker'); b.anim(b.T(104, 130, 1500, 200, t('phHeading'), 'h1', {size: 80}), 'up'); b.anim(b.T(104, 420, 800, 480, t('lorem'), 'body'), 'fade', 0.2); b.anim(b.T(1000, 420, 816, 480, t('lorem'), 'body'), 'fade', 0.35); return {bg: 'bg', L: b.L}; }],
  ['stats', () => { const b = B(); b.T(104, 88, 800, 30, t('phKicker'), 'kicker'); b.T(104, 130, 1500, 120, t('phHeading'), 'h2');
    [[98, '%', t('stat1')], [12, '+', t('stat2')], [4.8, '', t('stat3')], [250, 'K', t('stat4')]].forEach(([v, s, l], i) => { const x = 104 + i * 434; b.g(); b.R(x, 340, 410, 560, i === 0 ? 'inv' : 'surface', {radius: 28}); const c = b.counter(x + 40, 400, 340, 160, v, s, {dec: v % 1 ? 1 : 0, size: 110, color: i === 0 ? 'invAccent' : 'text'}); b.T(x + 40, 760, 330, 100, l, 'body', {color: i === 0 ? 'onInv2' : 'text2'}); b.end(); b.anim(c, 'up', i * 0.12); });
    return {bg: 'bg', L: b.L}; }],
  ['imageText', () => { const b = B(); b.anim(b.I(104, 88, 860, 904, 'gr_violet', {radius: 28}), 'wipe', 0, {dur: 1.1}); b.T(1040, 200, 700, 30, t('phKicker'), 'kicker'); b.anim(b.T(1040, 250, 776, 300, t('phHeading'), 'h2'), 'up', 0.3); b.anim(b.T(1040, 560, 740, 260, t('lorem'), 'body'), 'up', 0.45); b.anim(b.btn(1040, 860, t('phButton'), 'outline'), 'fade', 0.6); return {bg: 'bg', L: b.L}; }],
  ['fullImage', () => { const b = B(); b.anim(b.I(0, 0, 1920, 1080, 'gr_sunset', {radius: 0, overlay: '#000000', overlayO: 0.35}), 'kenburns', 0, {dur: 14}); b.anim(b.T(104, 640, 1300, 220, t('phHeading'), 'h1', {color: '#FFFFFF', size: 110}), 'up', 0.2); b.anim(b.T(104, 880, 1000, 60, t('phCaption'), 'body', {color: '#FFFFFF'}), 'fade', 0.5); return {bg: '#000000', L: b.L}; }],
  ['gallery3', () => { const b = B(); b.T(104, 88, 800, 30, t('phKicker'), 'kicker'); b.T(104, 130, 1500, 100, t('phHeading'), 'h2'); const cw = 555;
    ['gr_sunset', 'gr_ocean', 'gr_violet'].forEach((a, i) => { const x = 104 + i * (cw + 24); b.g(); b.R(x, 290, cw, 700, 'surface', {radius: 24}); const im = b.I(x, 290, cw, 520, a, {radius: 24, hover: 'zoom', link: {type: 'lightbox'}}); b.R(x, 790, cw, 24, 'surface'); b.T(x + 32, 840, cw - 64, 120, `${t('phCard')}<br><span style="font-size:20px;font-weight:400;color:var(--t-text2)">${t('phFacts')}</span>`, 'h3'); b.end(); b.anim(im, 'up', i * 0.12); }); return {bg: 'bg', L: b.L}; }],
  ['carousel', () => { const b = B(); b.T(104, 88, 800, 30, t('phKicker'), 'kicker'); b.T(104, 130, 1200, 100, t('phHeading'), 'h2'); b.anim(b.L[b.L.push({id: uid(), type: 'carousel', x: 104, y: 280, w: 1712, h: 720, rot: 0, opacity: 1, assets: ['gr_sunset', 'gr_ocean', 'gr_mint', 'gr_sky'], interval: 4, auto: true, dots: true, arrows: true, trans: 'slide', fit: 'cover', radius: 28}) - 1], 'fade', 0.1); return {bg: 'bg', L: b.L}; }],
  ['compare', () => { const b = B(); b.T(104, 88, 800, 30, t('phKicker'), 'kicker'); b.T(104, 130, 1200, 100, t('compareTitle'), 'h2'); b.L.push({id: uid(), type: 'compare', x: 104, y: 280, w: 1712, h: 720, rot: 0, opacity: 1, a: 'gr_mono', b: 'gr_coral', pos: 50, la: t('before'), lb: t('after'), radius: 28, anim: {type: 'zoomout', dur: 1, delay: 0, ease: 'out', trigger: 'enter'}}); return {bg: 'bg', L: b.L}; }],
  ['chart', () => { const b = B(); b.T(104, 88, 800, 30, t('phKicker'), 'kicker'); b.T(104, 130, 760, 300, t('chartTitle'), 'h2'); b.T(104, 460, 700, 300, t('lorem'), 'body');
    b.L.push(Object.assign(mkChartRaw('bar'), {x: 900, y: 140, w: 916, h: 840})); return {bg: 'bg', L: b.L}; }],
  ['list', () => { const b = B(); b.T(104, 88, 800, 30, t('phKicker'), 'kicker'); b.T(104, 130, 1500, 100, t('phHeading'), 'h2');
    ['checkCircle', 'bolt', 'shield', 'target'].forEach((ic, i) => { const y = 300 + i * 170; b.g(); const ii = b.icon(104, y, 96, ic, {fill: 'surface', radius: 24}); b.T(240, y, 1400, 50, t('phSub'), 'h3'); b.T(240, y + 54, 1400, 60, t('phFacts'), 'body'); b.end(); b.anim(ii, 'zoom', i * 0.12); b.anim(b.L[b.L.length - 2], 'left', i * 0.12 + 0.05); }); return {bg: 'bg', L: b.L}; }],
  ['quote', () => { const b = B(); b.anim(b.T(104, 120, 300, 300, '“', 'h1', {size: 360, color: 'accent', lh: 1}), 'zoom'); b.anim(b.T(104, 400, 1600, 340, t('phQuote'), 'quote', {size: 72}), 'up', 0.15); b.anim(b.T(104, 800, 900, 40, t('phAuthor'), 'body', {weight: 700}), 'fade', 0.35); return {bg: 'surface', L: b.L}; }],
  ['team', () => { const b = B(); b.T(104, 88, 800, 30, t('phKicker'), 'kicker'); b.T(104, 130, 1500, 100, t('teamTitle'), 'h2');
    ['gr_aurora', 'gr_candy', 'gr_peach', 'gr_gold'].forEach((a, i) => { const x = 104 + i * 434; b.g(); const im = b.I(x + 65, 320, 280, 280, a, {radius: 999, hover: 'lift'}); b.T(x, 640, 410, 50, t('person') + ' ' + (i + 1), 'h3', {align: 'center'}); b.T(x, 696, 410, 40, t('role'), 'small', {align: 'center'}); b.end(); b.anim(im, 'bounce', i * 0.1); }); return {bg: 'bg', L: b.L}; }],
  ['contact', () => { const b = B(); b.anim(b.T(104, 200, 1200, 300, t('contactTitle'), 'h1', {size: 110}), 'up'); [['mail', 'hello@example.com'], ['phone', '+998 90 000 00 00'], ['pin', t('city')]].forEach(([ic, tx], i) => { const y = 580 + i * 90; b.g(); b.icon(104, y, 56, ic, {pad: 8}); b.T(184, y + 6, 900, 50, tx, 'body', {size: 30, color: 'text'}); b.end(); });
    b.anim(b.btn(104, 880, t('phButton'), 'glow'), 'bounce', 0.5); b.anim(b.I(1200, 88, 616, 904, 'gr_candy', {radius: 32, hover: 'tilt'}), 'right', 0.2); return {bg: 'bg', L: b.L}; }],
  ['blank', () => ({bg: 'bg', L: []})]
];
function mkChartRaw(kind){ return {id: uid(), type: 'chart', x: 0, y: 0, w: 900, h: 520, rot: 0, opacity: 1, kind, data: [{l: '2022', v: 42}, {l: '2023', v: 58}, {l: '2024', v: 71}, {l: '2025', v: 96}, {l: '2026', v: 120}], barColor: 'accent', hl: 4, hlColor: 'accent2', colors: 'single', size: 24, font: 'body', color: 'text', showV: true, dec: 0, barRadius: 14, track: 'surface2', anim: {type: 'fade', dur: 0.6, delay: 0.1, ease: 'out', trigger: 'enter'}}; }
function scaledLayout(fn){ const o = fn(); const sx = doc.w / 1920, sy = doc.h / 1080, f = Math.min(sx, sy); o.L.forEach(e => scaleEl(e, sx, sy, f)); return {id: uid('p'), bg: o.bg, elements: o.L}; }

/* ============ start screen & document templates ============ */
function docFromLayouts(title, preset, keys, w = 1920, h = 1080){ const d = newDoc(w, h, preset, title); const prevDoc = doc; doc = d; d.pages = keys.map(k => scaledLayout(LAYOUTS.find(x => x[0] === k)[1])); doc = prevDoc; return d; }
const DOC_TEMPLATES = [
  {k: 'tpl_business', preset: 'lime', make: () => docFromLayouts(t('tpl_business'), 'lime', ['cover', 'stats', 'imageText', 'chart', 'list', 'quote', 'contact'])},
  {k: 'tpl_arch', preset: 'arch', make: () => { const d = docFromLayouts(t('tpl_arch'), 'arch', ['fullImage', 'compare', 'gallery3', 'carousel', 'stats', 'contact']); d.transition = 'cube'; d.dark = true; return d; }},
  {k: 'tpl_portfolio', preset: 'editorial', make: () => docFromLayouts(t('tpl_portfolio'), 'editorial', ['section', 'imageText', 'gallery3', 'quote', 'team', 'contact'])},
  {k: 'tpl_pitch', preset: 'neon', make: () => { const d = docFromLayouts(t('tpl_pitch'), 'neon', ['cover', 'list', 'stats', 'chart', 'team', 'contact']); d.dark = true; d.transition = 'zoom'; return d; }},
  {k: 'tpl_sunset', preset: 'sunset', make: () => docFromLayouts(t('tpl_sunset'), 'sunset', ['cover', 'titleText', 'carousel', 'stats', 'quote', 'contact'])},
  {k: 'tpl_glass', preset: 'glass', make: () => { const d = docFromLayouts(t('tpl_glass'), 'glass', ['cover', 'stats', 'imageText', 'list', 'contact']); d.pages.forEach(p => { p.bg = 'bg'; p.bg2 = 'accent2'; p.bgAngle = 135; }); return d; }},
  {k: 'tpl_report', preset: 'editorial', make: () => reportDoc()},
  {k: 'tpl_social', preset: 'neon', make: () => { const d = docFromLayouts(t('tpl_social'), 'neon', ['cover', 'stats', 'quote'], 1080, 1080); d.dark = true; return d; }}
];
function reportDoc(){
  const d = newDoc(1240, 1754, 'editorial', t('tpl_report')); const prev = doc; doc = d; const b = () => B();
  const p1 = b(); p1.I(0, 0, 1240, 980, 'gr_sunset', {radius: 0}); p1.T(90, 1060, 1000, 40, t('phKicker'), 'kicker'); p1.T(90, 1120, 1060, 320, t('reportTitle'), 'h1', {size: 104}); p1.T(90, 1480, 900, 120, t('phBody'), 'body');
  const p2 = b(); p2.T(90, 100, 900, 40, t('phKicker'), 'kicker'); p2.T(90, 160, 1060, 160, t('phHeading'), 'h2'); p2.T(90, 380, 1060, 760, t('lorem') + '<br><br>' + t('lorem') + '<br><br>' + t('lorem'), 'body', {cols: 2, colGap: 48, size: 22});
    p2.I(90, 1180, 1060, 470, 'gr_violet', {radius: 18});
  const p3 = b(); p3.T(90, 100, 900, 40, t('phKicker'), 'kicker'); p3.T(90, 160, 1060, 120, t('chartTitle'), 'h2'); p3.L.push(Object.assign(mkChartRaw('hbar'), {x: 90, y: 320, w: 1060, h: 560}));
    p3.L.push(Object.assign(mkTable(), {x: 90, y: 960, w: 1060, h: 380}));
  d.pages = [p1, p2, p3].map(x => ({id: uid('p'), bg: 'bg', elements: x.L}));
  d.master.elements = [Object.assign(mkText('small', {x: 90, y: 1680, w: 600, h: 30}), {html: d.title}), Object.assign(mkText('small', {x: 950, y: 1680, w: 200, h: 30}), {html: '{page} / {pages}', align: 'right'})];
  doc = prev; return d;
}
let startTheme = null;
function openStart(){
  const L = $('#startL'), R = $('#startR');
  L.innerHTML = `<h1><i>M</i>Maket Studio</h1><p class="sub">${t('startSub')}</p><div id="contSlot"></div><h2>${t('newDoc')}</h2>
    ${FORMATS.map(f => `<div class="fmt" data-f="${f.w}x${f.h}"><div class="rt"><i style="width:${f.w >= f.h ? 34 : 34 * f.w / f.h}px;height:${f.w >= f.h ? 34 * f.h / f.w : 34}px"></i></div><div><b>${t(f.k)}</b><span>${f.w} × ${f.h}</span></div></div>`).join('')}
    <div class="cust"><input id="cw" type="number" value="1920"><span>×</span><input id="ch" type="number" value="1080"><button class="btn" id="cgo">${t('create')}</button></div>
    <h2 style="margin-top:16px">${t('or')}</h2><button class="btn" id="sOpen" style="width:100%;justify-content:center">${IC.folder}${t('openFile')}</button>
    ${doc ? `<button class="btn" id="sClose" style="width:100%;justify-content:center;margin-top:6px">${IC.x}${t('backToDoc')}</button>` : ''}`;
  R.innerHTML = `<h2>${t('templates')}</h2><div class="thpick">${Object.entries(MK.THEMES).map(([k, v]) => `<button class="chip ${startTheme === k ? 'on' : ''}" data-sth="${k}"><span style="width:12px;height:12px;border-radius:50%;background:${v.light.accent};box-shadow:inset 0 0 0 1px rgba(0,0,0,.2)"></span>${v.name}</button>`).join('')}<button class="chip ${!startTheme ? 'on' : ''}" data-sth="">${t('tplOwnTheme')}</button></div><div class="tgal" id="tgal"></div>`;
  const gal = $('#tgal');
  DOC_TEMPLATES.forEach(tp => {
    const d = tp.make(); if (startTheme) d.theme = {preset: startTheme};
    const c = document.createElement('div'); c.className = 'tc';
    const tt = document.createElement('div'); tt.className = 'tt'; const w = 260 * (d.w >= d.h ? 1 : 0.6), hh = Math.round(w * d.h / d.w); tt.style.width = '100%'; tt.style.maxWidth = w + 'px'; tt.style.height = hh + 'px';
    const prevDoc = doc; doc = d; const st = document.createElement('div'); st.className = 'mk-stage'; st.style.transform = `scale(${w / d.w})`; MK.applyTheme(tt, d, !!d.dark); MK.renderPage(d.pages[0], d, st, {mode: 'thumb', pageNo: 1, pages: d.pages.length}); doc = prevDoc;
    tt.appendChild(st); c.appendChild(tt); c.insertAdjacentHTML('beforeend', `<b>${t(tp.k)}</b><span>${d.pages.length} ${t('pagesN')} · ${MK.THEMES[d.theme.preset].name}</span>`);
    c.onclick = () => { const nd = tp.make(); if (startTheme) nd.theme = {preset: startTheme}; loadDoc(nd); closeStart(); };
    gal.appendChild(c);
  });
  L.querySelectorAll('.fmt').forEach(f => f.onclick = () => { const [w, h] = f.dataset.f.split('x').map(Number); loadDoc(newDoc(w, h, startTheme || 'lime')); closeStart(); });
  $('#cgo').onclick = () => { loadDoc(newDoc(clamp(+$('#cw').value || 1920, 100, 8000), clamp(+$('#ch').value || 1080, 100, 8000), startTheme || 'lime')); closeStart(); };
  $('#sOpen').onclick = () => { $('#fOpen').value = ''; $('#fOpen').click(); };
  if ($('#sClose')) $('#sClose').onclick = closeStart;
  R.querySelectorAll('[data-sth]').forEach(b => b.onclick = () => { startTheme = b.dataset.sth || null; openStart(); });
  idbGet('draft').then(s => { if (!s) return; try { const d = JSON.parse(s); if (!d.pages) return; const slot = $('#contSlot'); if (!slot) return;
    slot.innerHTML = `<div class="cont"><b>${t('continue')}</b><span>${esc(d.title || '')} · ${d.pages.length} ${t('pagesN')} · ${new Date(d.savedAt || Date.now()).toLocaleString()}</span></div>`;
    slot.querySelector('.cont').onclick = () => { loadDoc(normalize(d)); closeStart(); }; } catch(e){} });
  $('#start').classList.add('on');
}
function closeStart(){ $('#start').classList.remove('on'); }

/* open a document nobody has edited yet: the saved draft stays until the first change (commit) replaces it */
const loadFresh = d => { loadDoc(d); clearTimeout(asT); };
/*@@EXT@@*/
/* ============ load / boot ============ */
function loadDoc(d){
  if (player){ player.destroy(); player = null; } mode = 'edit'; $('#preview').classList.remove('on'); $$('.modesw button').forEach(b => b.classList.toggle('on', b.dataset.mode === 'edit'));
  doc = normalize(d); cur = 0; sel = []; editingId = null; view.dark = !!doc.dark; saveView();
  syncAssets(); $('#title').value = doc.title || ''; document.title = (doc.title || 'MakeIt') + ' — MakeIt';
  zoomMode = 'fit'; layout(); renderAll(); renderInsert(); renderImages(); resetHist(); autosave();
}
function applyUIText(){
  document.documentElement.lang = UL;
  $$('.mb').forEach(b => b.textContent = t('m_' + b.dataset.menu));
  $$('.modesw button').forEach(b => b.innerHTML = (b.dataset.mode === 'edit' ? IC.pencil : IC.eye) + t(b.dataset.mode === 'edit' ? 'editMode' : 'previewMode'));
  $('#bPresent').innerHTML = IC.play + t('present'); $('#bExport').innerHTML = IC.download + t('export');
  $$('#ltabs button[data-t]').forEach(b => b.innerHTML = IC[{pages: 'pages', layers: 'layers', insert: 'plus', images: 'image', ai: 'sparkle'}[b.dataset.t]] + `<span>${t('lt_' + b.dataset.t)}</span>`);
  $$('#rtabs button[data-t]').forEach(b => b.innerHTML = IC[{design: 'design', motion: 'sparkle', docu: 'doc', links: 'link'}[b.dataset.t]] + `<span>${t('rt_' + b.dataset.t)}</span>`);
}
(async function boot(){
  applyUIText(); renderTools();
  let emb = null; try { const s = $('#project').textContent.trim(); if (s && s !== '{}' && !s.startsWith('{{')) emb = JSON.parse(s); } catch(e){}
  if (emb && emb.pages){ loadFresh(emb); }
  else { loadFresh(DOC_TEMPLATES[0].make()); openStart(); }
  window.__ufq = {openExport, runExport, EXP, setUITheme, togglePanel, toggleFocus, importPDF, placeImages, removeBg, get PANEL(){ return PANEL; }, LAYOUTS, absPts, renderImages, get imgTab(){ return imgTab; }, set imgTab(v){ imgTab = v; }};
  window.__mk = {get doc(){ return doc; }, get sel(){ return sel; }, setSel, goPage, insertKind, setMode, exportHTML, exportPDF, saveEditable, undo, redo, setTool, loadDoc, DOC_TEMPLATES, openStart, closeStart, get cur(){ return cur; }, startEdit, finishEdit};
})();
})();
