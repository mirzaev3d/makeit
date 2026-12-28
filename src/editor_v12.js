/* ======================= linked PDFs =======================
   A PDF placed in a frame keeps a link to the file it came from, the way InDesign does.
   e.pdf = {lid, key, name, page, pages, mod, size, q?, png?}
   lid -> FileSystemFileHandle (when the browser gives one) and a copy of the file, both in IndexedDB.
   The rendered page is stored in the document, so a project still shows it when the file is not there. */
Object.assign(IC, {linkOk: P('<path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>'), linkBad: P('<path d="M12 3 2 20h20zM12 10v4M12 17v.5"/>'), linkOff: P('<path d="M9 17H7A5 5 0 0 1 7 7h1M15 7h2a5 5 0 0 1 4 8M8 12h4M3 3l18 18"/>')});
const LK = {}, SEEN = {}, PDFS = {}, FRT = ['image', 'shape', 'video'];
const lkOf = e => e.pdf ? e.pdf.lid || 'k:' + e.pdf.key : null, stampOf = f => f.lastModified + ':' + f.size, eStamp = e => e.pdf.mod + ':' + e.pdf.size;
const lkEls = lid => { const r = []; if (doc) eachEl(e => { if (e.pdf && (!lid || lkOf(e) === lid)) r.push(e); }); return r; };
let AUTOL = LS('makeit-autolink') !== '0';
/* ---- file handles ---- */
const FHM = new WeakMap(); let DROPH = Promise.resolve([]);
const isPdf = f => f.type === 'application/pdf' || /\.pdf$/i.test(f.name || '');
async function pickWithHandle(exts, desc, accept){
  if (window.showOpenFilePicker) try { const [h] = await window.showOpenFilePicker({types: [{description: desc, accept: exts}]}), f = await h.getFile(); FHM.set(f, h); return f; }
    catch(err){ if (err && err.name === 'AbortError') return null; /* blocked inside an embedded page: use the plain picker */ }
  return pickFile(accept); }
const pickPdfFile = () => pickWithHandle({'application/pdf': ['.pdf']}, 'PDF', 'application/pdf');
async function handleFor(file){ const h = FHM.get(file); if (h) return h; for (const x of await DROPH){ try { const f = await x.getFile(); if (f.name === file.name && stampOf(f) === stampOf(file)) return x; } catch(e){} } return null; }
/* remember a file as a link; the same file placed twice is one link */
async function regLink(file){
  const h = await handleFor(file), st = stampOf(file), lids = [...new Set(lkEls().map(lkOf))]; let lid = null;
  for (const l of lids){ const L = LK[l]; if (h && L && L.h){ try { if (await h.isSameEntry(L.h)) lid = l; } catch(e){} } else if (!h && !(L && L.h) && lkEls(l).some(e => e.pdf.name === file.name && eStamp(e) === st)) lid = l; }
  lid = lid && !lid.startsWith('k:') ? lid : 'l' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  LK[lid] = {h, st: h ? 'live' : 'copy', stamp: st, name: file.name}; SEEN[lid] = st; PDFS[lid] = {stamp: st, file};
  if (h) idbSet('lnk:' + lid, h); if (file.size < 15e7) file.arrayBuffer().then(b => idbSet('lnkb:' + lid, {b, stamp: st, name: file.name})).catch(() => {});
  idbGet('lnkidx').then(async x => { x = x || {}; x[lid] = Date.now(); const old = Object.keys(x).filter(k => Date.now() - x[k] > 60 * 864e5); for (const k of old){ await idbSet('lnkb:' + k, null); delete x[k]; } idbSet('lnkidx', x); });
  return lid; }
const linkMeta = (lid, file, pdf, n, x) => Object.assign({lid, key: lid + ':' + stampOf(file), name: file.name, page: n, pages: pdf.numPages, mod: file.lastModified, size: file.size}, x || {});
/* ---- state of a link: live, ask (permission), gone (moved or deleted), copy (no live file), none ---- */
async function probe(lid){
  let L = LK[lid]; if (L && L.load) await L.load; if (!L){ let ok; L = LK[lid] = {h: null, st: 'none', load: new Promise(r => ok = r)}; try { if (!lid.startsWith('k:')){ const h = await idbGet('lnk:' + lid); if (h && h.getFile) L.h = h; else { const b = await idbGet('lnkb:' + lid); if (b){ L.st = 'copy'; L.stamp = b.stamp; } } } } finally { L.load = null; ok(); } }
  if (!L.h) return L;
  try { if (L.h.queryPermission && await L.h.queryPermission({mode: 'read'}) !== 'granted'){ L.st = 'ask'; return L; } const f = await L.h.getFile(); L.file = f; L.stamp = stampOf(f); L.st = 'live'; }
  catch(e){ L.st = e.name === 'NotAllowedError' || e.name === 'SecurityError' ? 'ask' : 'gone'; }
  return L; }
function lkState(e){ const L = LK[lkOf(e)]; if (!L) return 'none'; if (L.st !== 'live') return L.st; if (L.stamp === eStamp(e)) return 'ok'; const c = PDFS[lkOf(e)]; return c && c.pdf && c.stamp === L.stamp && e.pdf.page > c.pdf.numPages ? 'nopg' : 'mod'; }
const groupState = lid => { const s = lkEls(lid).map(lkState); return s.includes('mod') ? 'mod' : s.includes('nopg') ? 'nopg' : s[0] || 'none'; };
async function openLink(lid){ const L = await probe(lid); let f = L.st === 'live' ? L.file : null;
  if (!f){ const m = PDFS[lid]; if (m && m.file) f = m.file; else { const b = await idbGet('lnkb:' + lid); if (b && b.b){ const [mod] = b.stamp.split(':'); f = new File([b.b], b.name, {type: 'application/pdf', lastModified: +mod}); } } }
  if (!f) return null; const st = stampOf(f), c = PDFS[lid]; if (c && c.stamp === st && c.pdf) return c;
  ensurePdf(); const data = await f.arrayBuffer(), pdf = await pdfjsLib.getDocument({data}).promise; if (c && c.pdf) try { c.pdf.destroy(); } catch(e){}
  if (L.st === 'live' && (!c || c.stamp !== st) && f.size < 15e7) f.arrayBuffer().then(b => idbSet('lnkb:' + lid, {b, stamp: st, name: f.name})).catch(() => {});
  return PDFS[lid] = {stamp: st, file: f, pdf}; }
/* ---- drawing a page, sharp enough for its frame ---- */
async function pageShot(pdf, n, e, o){
  const pg = await pdf.getPage(n), v = pg.getViewport({scale: 1}), rx = e.w / v.width, ry = e.h / v.height, need = ((e.fit || 'cover') === 'contain' ? Math.min(rx, ry) : Math.max(rx, ry)) * Math.max(1, (e.zoom || 100) / 100) * (Math.max(doc.w, doc.h) < 1300 ? 3 : 2);
  const sc = Math.min(Math.max(o.q || 1.5, need), 4096 / Math.max(v.width, v.height)), vv = pg.getViewport({scale: sc}), c = document.createElement('canvas'); c.width = Math.round(vv.width); c.height = Math.round(vv.height); const g = c.getContext('2d');
  if (!o.png){ g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); }
  await pg.render({canvasContext: g, viewport: vv, background: o.png ? 'rgba(0,0,0,0)' : undefined}).promise;
  const du = o.png ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', 0.92), id = uid('pdf'); doc.assets[id] = du; MK.addAsset(id, du); ameta(id).name = `${o.name || 'PDF'} · ${n}`; return {id, w: c.width, h: c.height, r: v.width / v.height}; }
/* a replaced picture leaves the document but stays reachable for Undo */
function dropPics(ids){ const u = assetUse(); new Set(ids).forEach(id => { if (id && /^pdf/.test(id) && !u[id] && doc.assets[id]){ VAULT[id] = doc.assets[id]; delete doc.assets[id]; if (doc.assetMeta) delete doc.assetMeta[id]; } }); }
function afterLinks(ids){ renderStage(); commit(); renderInspector(); renderLayers(); renderImages(); renderLinks(); if (ids) setSel(ids); drawOverlay(); lkBar(); }
/* ---- place into frames ---- */
const inOrder = L => { const s = [...L].sort((a, b) => a.y - b.y), rows = []; s.forEach(e => { const r = rows[rows.length - 1]; r && e.y < r.y + r.h / 2 ? r.L.push(e) : rows.push({y: e.y, h: e.h, L: [e]}); }); return rows.flatMap(r => r.L.sort((a, b) => a.x - b.x)); };
const canHold = e => e && !e.locked && FRT.includes(e.type) && !(e.type === 'shape' && e.shape === 'line');
const selFrames = () => { const L = selEls(); return L.length && L.every(canHold) ? inOrder(L) : []; };
async function placeInFrames(frames, file, always){
  const ids = frames.map(e => e.id), pid = page().id; if (!window.pdfjsLib) return toast(t('pdfFail')); let pdf, lid; busy(true, t('pdfReading'));
  try { ensurePdf(); pdf = await pdfjsLib.getDocument({data: await file.arrayBuffer()}).promise; lid = await regLink(file); PDFS[lid].pdf = pdf; } catch(err){ console.warn(err); busy(false); return toast(t('pdfFail')); } busy(false);
  const old = frames[0].type === 'image' && frames[0].asset; let o = {page: 1, fit: old ? '' : 'contain', png: false};
  if (always || pdf.numPages > 1){ o = await placeDlg(pdf, file, frames); if (!o) return; if (o.newPages) return importPDF(file); }
  if (page().id !== pid) return; const L = ids.map(byId).filter(Boolean); if (!L.length) return; const out = [], gone = [];
  for (let i = 0; i < L.length; i++){ const n = o.same ? o.page : o.page + i; if (n > pdf.numPages) break; let e = L[i]; busy(true, `PDF · ${i + 1} / ${L.length}`, i / L.length); if (e.type === 'image') gone.push(e.asset, e.origAsset);
    const fit = o.fit === 'frame' ? 'contain' : o.fit || e.fit || 'cover', a = await pageShot(pdf, n, Object.assign({}, e, {fit}), {png: o.png, name: file.name});
    if (e.type !== 'image') e = swapEl(e, mkImage(a.id, {x: 0, y: 0, w: 1, h: 1})); e.asset = a.id; ['origAsset', 'zoom'].forEach(k => delete e[k]); e.px = 50; e.py = 50; e.fit = fit; if (o.fit === 'frame') e.h = Math.round(e.w / a.r);
    e.pdf = linkMeta(lid, file, pdf, n, o.png ? {png: true} : null); e.name = `${file.name.replace(/\.pdf$/i, '')} · ${n}`; out.push(e.id); }
  busy(false); dropPics(gone); afterLinks(out); if (out.length === 1) showCtx(byId(out[0])); toast(t(LK[lid].h ? 'lk_done' : 'lk_doneCopy').replace('{f}', file.name)); }
function placeDlg(pdf, file, frames){ return new Promise(res => { const N = pdf.numPages, F = frames.length, d = $('#dlg'), b = d.querySelector('.box'); b.classList.add('wide', 'lkdlg'); let pn = 1; const has = frames[0].type === 'image' && frames[0].asset;
  b.innerHTML = `<h3>${IC.pdf}${t('lk_placeH')}</h3><p class="hint">${esc(file.name)} · ${N} ${t('pagesN')}${F > 1 ? ' · ' + t('lk_frames').replace('{n}', F) : ''}</p>${N > 1 ? `<div class="pgpick" id="lkTh">${Array.from({length: Math.min(N, 200)}, (_, i) => `<label class="pp"><input type="radio" name="lkp" value="${i + 1}" ${i ? '' : 'checked'}><canvas width="10" height="10"></canvas><span>${i + 1}</span></label>`).join('')}</div>` : ''}
    <div class="lkopt"><label>${t('lk_fit')}<select class="sel" id="lkFit">${has ? `<option value="">${t('lk_fKeep')}</option>` : ''}<option value="contain">${t('lk_fIn')}</option><option value="cover">${t('lk_fFill')}</option><option value="frame">${t('lk_fFrame')}</option></select></label>
      ${F > 1 && N > 1 ? `<label class="rad"><input type="checkbox" id="lkNext" checked>${t('lk_next')}</label>` : ''}<label class="rad"><input type="checkbox" id="lkPng">${t('pdfPng')}</label></div>
    <div class="acts"><button class="btn" data-x="new">${t('lk_asPages')}</button><i style="flex:1"></i><button class="btn" data-x="no">${t('cancel')}</button><button class="btn pri" data-x="ok">${t('lk_placeB')}</button></div>`; d.classList.add('on');
  const done = v => { d.classList.remove('on'); b.classList.remove('wide', 'lkdlg'); b.onclick = d.onclick = null; removeEventListener('keydown', kh, true); res(v); }, ok = () => done({page: +(b.querySelector('[name=lkp]:checked')?.value || 1), fit: b.querySelector('#lkFit').value, png: b.querySelector('#lkPng').checked, same: F > 1 && !(b.querySelector('#lkNext') || {}).checked});
  const kh = ev => { if (ev.key === 'Escape'){ ev.stopPropagation(); done(null); } else if (ev.key === 'Enter' && ev.target.tagName !== 'BUTTON'){ ev.preventDefault(); ev.stopPropagation(); ok(); } }; addEventListener('keydown', kh, true);
  b.onclick = ev => { const x = ev.target.closest('[data-x]'); if (!x) return; const k = x.dataset.x; if (k === 'ok') ok(); else done(k === 'new' ? {newPages: true} : null); }; d.onclick = ev => { if (ev.target === d) done(null); }; b.querySelector('.pri').focus();
  if (N > 1) (async () => { const cs = b.querySelectorAll('.pp canvas'); for (let i = 1; i <= Math.min(N, 200); i++){ if (!cs[i - 1].isConnected) break; try { const pg = await pdf.getPage(i), v = pg.getViewport({scale: 1}), vv = pg.getViewport({scale: 120 / v.width}), c = cs[i - 1]; c.width = vv.width; c.height = vv.height; await pg.render({canvasContext: c.getContext('2d'), viewport: vv}).promise; } catch(e){} } })(); }); }
/* ---- update frames from the file ---- */
let LKBUSY = false;
async function updateLinks(list, quiet){
  if (LKBUSY || !list.length) return 0; LKBUSY = true; let n = 0, bad = 0; const gone = [], by = {}; list.forEach(e => (by[lkOf(e)] = by[lkOf(e)] || []).push(e.id)); const find = id => lkEls().find(e => e.id === id);
  if (!quiet) busy(true, t('lk_upd'));
  try { for (const lid in by){ let P_; try { P_ = await openLink(lid); } catch(err){ console.warn(err); P_ = null; } if (!P_){ bad++; continue; } const st = P_.stamp, cache = {};
      for (const id of by[lid]){ let e = find(id); if (!e) continue; const pn = e.pdf.page; if (pn > P_.pdf.numPages){ bad++; toast(t('lk_noPage').replace('{p}', pn).replace('{f}', P_.file.name)); continue; }
        const k = [pn, e.pdf.png, e.fit, e.zoom, Math.round(e.w), Math.round(e.h)].join(), a = cache[k] || (cache[k] = await pageShot(P_.pdf, pn, e, {png: e.pdf.png, q: e.pdf.q, name: P_.file.name})); e = find(id); if (!e || !e.pdf || lkOf(e) !== lid) continue;
        gone.push(e.asset, e.origAsset); e.asset = a.id; delete e.origAsset; Object.assign(e.pdf, linkMeta(lid, P_.file, P_.pdf, pn)); n++; }
      SEEN[lid] = st; } }
  finally { LKBUSY = false; if (!quiet) busy(false); }
  if (n){ dropPics(gone); afterLinks(); if (CTX.id && byId(CTX.id)) showCtx(byId(CTX.id)); toast(t('lk_updN').replace('{n}', n)); } else if (bad && !quiet) toast(t('lk_fail')); renderLinks(); return n; }
async function relinkTo(list, file){
  if (!list.length || !file) return; if (!isPdf(file)) return toast(t('pdfFail')); let lid; busy(true, t('pdfReading')); try { lid = await regLink(file); const P_ = await openLink(lid), N = P_.pdf.numPages; list.forEach(e => { Object.assign(e.pdf, {lid, name: file.name, pages: N, mod: 0, size: 0}); if (e.pdf.page > N) e.pdf.page = N; }); } catch(err){ console.warn(err); busy(false); return toast(t('pdfFail')); }
  busy(false); await updateLinks(list); }
const relinkPick = async list => relinkTo(list, await pickPdfFile());
async function allowLinks(lids){ for (const l of lids){ const L = LK[l]; if (L && L.h && L.h.requestPermission) try { await L.h.requestPermission({mode: 'read'}); } catch(e){} } await scanLinks(true); }
async function unlink(list){ list.forEach(e => delete e.pdf); afterLinks(); if (CTX.id && byId(CTX.id)) showCtx(byId(CTX.id)); toast(t('lk_unl')); }
setPdfPage = async function(e, n){
  if (!e.pdf) return; n = clamp(Math.round(n) || 1, 1, e.pdf.pages); if (n === e.pdf.page) return showCtx(e); const lid = lkOf(e); let P_ = null; busy(true, 'PDF…'); try { P_ = await openLink(lid); } catch(err){ console.warn('link', err); } busy(false);
  if (!P_){ if (await ask(t('pdfNeedFile').replace('{name}', e.pdf.name), [t('chooseFile'), t('cancel')])){ const f = await pickPdfFile(); if (f){ e.pdf.page = n; await relinkTo([e], f); } } return; }
  if (n > P_.pdf.numPages) return toast(t('lk_noPage').replace('{p}', n).replace('{f}', P_.file.name));
  busy(true, 'PDF…'); try { const a = await pageShot(P_.pdf, n, e, {png: e.pdf.png, q: e.pdf.q, name: P_.file.name}), o = [e.asset, e.origAsset]; e.asset = a.id; delete e.origAsset; Object.assign(e.pdf, linkMeta(lid, P_.file, P_.pdf, n)); e.name = `${P_.file.name.replace(/\.pdf$/i, '')} · ${n}`; dropPics(o); } catch(err){ console.warn(err); toast(t('pdfFail')); } busy(false);
  afterLinks(); showCtx(e); };
relinkPDF = (e, file) => FRT.includes(e.type) ? placeInFrames([e], file) : _relinkPDF12(e, file);
pickPDF = async function(){ const L = selFrames(), f = await pickPdfFile(); if (!f) return; return L.length ? placeInFrames(L, f, true) : importPDF(f); };
const pickInto = async L => { const f = await pickPdfFile(); if (f) await placeInFrames(L, f); };
/* ---- dropping a PDF on a frame ---- */
addEventListener('drop', ev => { const its = [...(ev.dataTransfer?.items || [])].filter(i => i.kind === 'file'); if (!its.length) return;
  if (its[0].getAsFileSystemHandle) DROPH = Promise.all(its.map(i => { try { return i.getAsFileSystemHandle().catch(() => null); } catch(e){ return null; } })).then(a => a.filter(h => h && h.kind === 'file'));
  if (mode !== 'edit' || !vp.contains(ev.target)) return; const fs = [...ev.dataTransfer.files], pd = fs.filter(isPdf); if (!pd.length || pd.length !== fs.length) return; const n = elAt(ev), e = n && byId(n.dataset.id); if (!canHold(e)) return;
  ev.preventDefault(); ev.stopImmediatePropagation(); vp.classList.remove('drop'); $$('.dropt').forEach(x => x.classList.remove('dropt'));
  const S_ = selFrames(), L = S_.length > 1 && S_.includes(e) ? S_ : [e]; (async () => { await placeInFrames(L, pd[0]); for (const f of pd.slice(1)) await importPDF(f); })(); }, true);
vp.addEventListener('dragover', ev => { const it = ev.dataTransfer.items && ev.dataTransfer.items[0]; if (!it || it.type !== 'application/pdf') return; const n = elAt(ev), e = n && byId(n.dataset.id); $$('.lkdrop').forEach(x => x !== n && x.classList.remove('lkdrop')); if (canHold(e)) n.classList.add('lkdrop'); });
['drop', 'dragleave', 'dragend'].forEach(k => addEventListener(k, () => $$('.lkdrop').forEach(x => x.classList.remove('lkdrop')), true));
/* ---- watching the files ---- */
let scanT = 0, SCAN = false, LKHIDE = '', LKSIG = '';
async function scanLinks(force){
  if (SCAN || !doc || (!force && (document.hidden || LKBUSY))) return; const lids = [...new Set(lkEls().map(lkOf))]; if (!lids.length){ if (LKSIG){ LKSIG = ''; renderLinks(); lkBar(); drawOverlay(); } return; }
  SCAN = true; const D = doc; try { for (const l of lids) await probe(l); } finally { SCAN = false; } if (D !== doc) return;
  const stale = lids.filter(l => LK[l].st === 'live' && LK[l].stamp !== SEEN[l] && groupState(l) === 'mod');
  if (AUTOL && stale.length && !editingId && !drag && mode === 'edit' && !$('#dlg').classList.contains('on') && !$('#busy').classList.contains('on')) await updateLinks(stale.flatMap(l => lkEls(l)).filter(e => lkState(e) === 'mod'), true);
  const sig = lids.map(l => l + groupState(l) + lkEls(l).length).join(); if (sig !== LKSIG){ LKSIG = sig; renderLinks(); lkBar(); if (!drag) drawOverlay(); if (CTX.id && !editingId){ const e = byId(CTX.id); if (e && e.pdf) showCtx(e); } } }
setInterval(scanLinks, 3000); addEventListener('focus', () => setTimeout(scanLinks, 150)); document.addEventListener('visibilitychange', () => scanLinks());
const _loadDoc12 = loadDoc; loadDoc = function(d){ _loadDoc12(d); LKSIG = ''; LKHIDE = ''; clearTimeout(scanT); scanT = setTimeout(() => scanLinks(true), 300); };
/* one line at the bottom of the work area when something needs a click */
function lkBar(){ let b = $('#lkbar'); const G = [...new Set(lkEls().map(lkOf))], ask_ = G.filter(l => groupState(l) === 'ask'), mod = G.filter(l => groupState(l) === 'mod'), k = mod.length ? 'mod' : ask_.length ? 'ask' : '', key = k + (k === 'mod' ? mod.map(l => l + LK[l].stamp) : ask_).toString();
  if (!k || key === LKHIDE || mode !== 'edit'){ if (b) b.remove(); return; } if (!b){ b = document.createElement('div'); b.id = 'lkbar'; $('#work').appendChild(b); }
  const nm = l => lkEls(l)[0].pdf.name; { const st = $('#pstrip'), w = $('#work').getBoundingClientRect(), r = st && st.offsetHeight && st.getBoundingClientRect(); b.style.bottom = (r && r.width > r.height && r.top > w.top + w.height / 2 ? Math.max(0, w.bottom - r.top) : 0) + 14 + 'px'; } b.innerHTML = `${IC[k === 'mod' ? 'linkBad' : 'linkOk']}<span>${k === 'mod' ? (mod.length > 1 ? t('lk_barModN').replace('{n}', mod.length) : t('lk_barMod').replace('{f}', esc(nm(mod[0])))) : t('lk_barAsk').replace('{n}', ask_.length)}</span><button class="btn pri" data-k="go">${t(k === 'mod' ? 'lk_update' : 'lk_allow')}</button><button class="btn" data-k="x" title="${t('close')}">${IC.close}</button>`;
  b.onclick = ev => { const x = ev.target.closest('button'); if (!x) return; if (x.dataset.k === 'x'){ LKHIDE = key; b.remove(); } else if (k === 'mod') updateLinks(mod.flatMap(l => lkEls(l)).filter(e => lkState(e) === 'mod')); else allowLinks(ask_); }; }
const _setMode12 = setMode; setMode = function(){ const r = _setMode12.apply(this, arguments); lkBar(); return r; };
/* ---- marks on the page ---- */
const LKS = {ok: ['linkOk', 'lk_ok'], mod: ['linkBad', 'lk_mod'], gone: ['linkOff', 'lk_gone'], none: ['linkOff', 'lk_gone'], nopg: ['linkBad', 'lk_nopg'], ask: ['linkOk', 'lk_ask'], copy: ['linkOk', 'lk_copy']};
const _drawOverlay12 = drawOverlay; drawOverlay = function(x){ _drawOverlay12(x); if (mode !== 'edit' || !doc) return; const h = els().filter(e => e.pdf && !e.hidden && ['mod', 'gone', 'none', 'nopg'].includes(lkState(e)) && LK[lkOf(e)]).map(e => { const s = lkState(e); return `<div class="lkmark ${s}" style="left:${e.x}px;top:${e.y}px" title="${esc(t(LKS[s][1]) + ' · ' + e.pdf.name)}">${IC[LKS[s][0]]}</div>`; }).join(''); if (h) overlay.insertAdjacentHTML('beforeend', h); };
/* ---- menus ---- */
function linkMenu(e){ const s = lkState(e), lid = lkOf(e), n = lkEls(lid).length; return [{h: e.pdf.name}, s === 'ask' ? {l: t('lk_allow'), ic: 'linkOk', a: () => allowLinks([lid])} : s === 'mod' || s === 'ok' ? {l: t('lk_update'), ic: 'swapi', a: () => updateLinks([e])} : null, s === 'mod' && n > 1 ? {l: t('lk_updAll').replace('{n}', n), ic: 'swapi', a: () => updateLinks(lkEls(lid))} : null,
  {l: t(s === 'copy' ? 'lk_newVer' : 'lk_relink') + '…', ic: 'folder', a: () => relinkPick(s === 'copy' ? lkEls(lid) : [e])}, n > 1 && s !== 'copy' ? {l: t('lk_relinkAll').replace('{n}', n) + '…', ic: 'folder', a: () => relinkPick(lkEls(lid))} : null, '-', {l: t('lk_panel'), ic: 'linkOk', a: () => showTab('links')}, {l: t('lk_embed'), ic: 'linkOff', a: () => unlink([e])}].filter(Boolean); }
const _showCtx12 = showCtx; showCtx = function(e, kind){ _showCtx12(e, kind); if (CTX.kind !== 'image') return;
  if (e.pdf){ const s = LK[lkOf(e)] ? lkState(e) : 'ok'; ctxEl.insertAdjacentHTML('afterbegin', `<button class="cb lkc ${s}" data-ca="lkm" title="${esc(e.pdf.name)}">${IC[LKS[s][0]]}<span>${t(LKS[s][1])}</span></button>${SEP}`); const r = ctxEl.querySelector('[data-ca=relink] span'); if (r) r.textContent = t('replace'); placeCtx(); } };
ctxEl.addEventListener('click', ev => { const b = ev.target.closest('[data-ca=lkm]'), e = b && byId(CTX.id); if (!e || !e.pdf) return; ev.stopImmediatePropagation(); const r = b.getBoundingClientRect(); showMenu(linkMenu(e), r.left, r.bottom + 4); }, true);
const _elementMenu12 = elementMenu; elementMenu = function(){ const m = _elementMenu12(), L = selFrames(); if (!L.length) return m; const add = [{l: t(L.length > 1 ? 'lk_inFrames' : 'lk_inFrame') + '…', ic: 'pdf', a: () => pickInto(L)}]; if (L.length === 1 && L[0].pdf) add.push({l: t('lk_link'), ic: 'linkOk', sub: linkMenu(L[0]).slice(1)}); return [...add, '-', ...m]; };
MENUS.window = (o => () => { const m = o(); m.unshift({l: t('lk_panel'), ic: 'linkOk', a: () => showTab('links')}, '-'); return m; })(MENUS.window);
MENUS.file = (o => () => { const m = o(), pl = m.find(x => x && x.ic === 'image' && x.sub), p = pl && pl.sub.find(x => x && x.ic === 'pdf'); if (p && selFrames().length) p.l = t(selFrames().length > 1 ? 'lk_inFrames' : 'lk_inFrame') + '…'; return m; })(MENUS.file);
/* Replace window: a PDF becomes a linked page in the same frame */
const _replFile12 = replFile; replFile = async function(f){ const e = byId(RP.id); if (isPdf(f) && e && canHold(e)){ RPclose(); return placeInFrames([e], f); } return _replFile12(f); };
/* ---- Links panel ---- */
function gotoEl(id){ const i = doc.pages.findIndex(p => p.elements.some(e => e.id === id)); goPage(i < 0 ? 'M' : i); setSel([id]); const e = byId(id); if (e) showCtx(e); }
function renderLinks(){ const p = $('#p-links'); if (!p || !doc || !p.classList.contains('on')) return; const G = [...new Set(lkEls().map(lkOf))], mods = lkEls().filter(e => lkState(e) === 'mod'), top = p.scrollTop;
  const row = l => { const E = lkEls(l), s = groupState(l), one = s === 'ask' ? ['allow', 'lk_allow'] : s === 'mod' ? ['upd', 'lk_update'] : s === 'copy' ? ['rel', 'lk_newVer'] : s === 'ok' || s === 'nopg' ? null : ['rel', 'lk_relink'];
    return `<div class="lkr" data-l="${esc(l)}"><div class="lkh ${s}">${IC[LKS[s][0]]}<div><b title="${esc(E[0].pdf.name)}">${esc(E[0].pdf.name)}</b><span>${t(LKS[s][1])}</span></div><button class="ib" data-a="more" title="${t('more')}">${IC.dotsV}</button></div>
      <div class="lkf">${E.map(e => { const i = doc.pages.findIndex(q => q.elements.includes(e)); return `<button data-e="${e.id}" class="${sel.includes(e.id) ? 'on' : ''}"><img src="${MK.url(e.asset)}" alt="" loading="lazy"><span>${i < 0 ? t('lk_master') : t('lk_on').replace('{n}', i + 1)}</span><em class="${lkState(e) === 'nopg' ? 'bad' : ''}">PDF ${e.pdf.page}/${e.pdf.pages}</em></button>`; }).join('')}</div>${one ? `<button class="btn wide" data-a="${one[0]}">${t(one[1])}${one[0] === 'rel' ? '…' : ''}</button>` : ''}</div>`; };
  p.innerHTML = `<button class="btn pri wide" data-a="place">${IC.pdf}${t(selFrames().length ? 'lk_inFrame' : 'importPdf')}</button>${mods.length ? `<button class="btn wide" data-a="all">${t('lk_updAll').replace('{n}', mods.length)}</button>` : ''}<label class="rad lkauto"><input type="checkbox" ${AUTOL ? 'checked' : ''}>${t('lk_auto')}</label>${G.map(row).join('') || `<p class="hint">${t('lk_empty')}</p>`}${G.some(l => groupState(l) === 'copy') ? `<p class="hint">${t('lk_copyHint')}</p>` : ''}`; p.scrollTop = top;
  p.querySelector('.lkauto input').onchange = ev => { AUTOL = ev.target.checked; LS('makeit-autolink', AUTOL ? '1' : '0'); if (AUTOL) updateLinks(lkEls().filter(e => lkState(e) === 'mod')); };
  p.onclick = ev => { const x = ev.target.closest('button'); if (!x) return; if (x.dataset.e) return gotoEl(x.dataset.e); const a = x.dataset.a, r = x.closest('.lkr'), l = r && r.dataset.l;
    if (a === 'place') return pickPDF(); if (a === 'all') return updateLinks(mods); if (a === 'allow') return allowLinks([l]); if (a === 'upd') return updateLinks(lkEls(l)); if (a === 'rel') return relinkPick(lkEls(l));
    if (a === 'more'){ const q = x.getBoundingClientRect(), E = lkEls(l), s = groupState(l); showMenu([s === 'ok' || s === 'mod' ? {l: t('lk_update'), ic: 'swapi', a: () => updateLinks(E)} : null, {l: t(s === 'copy' ? 'lk_newVer' : 'lk_relink') + '…', ic: 'folder', a: () => relinkPick(E)}, {l: t('lk_embed'), ic: 'linkOff', a: () => unlink(E)}].filter(Boolean), q.right - 220, q.bottom + 4); } }; }
const _showTab12 = showTab; showTab = function(k){ _showTab12(k); if (k === 'links'){ renderLinks(); scanLinks(true); } };
const _setSel12 = setSel; setSel = function(ids){ _setSel12(ids); renderLinks(); };
const _renderAll12 = renderAll; renderAll = function(){ const r = _renderAll12.apply(this, arguments); renderLinks(); return r; };
if (doc) scanT = setTimeout(() => scanLinks(true), 300); renderLinks();
window.__v12 = {setPdfPage, LK, SEEN, scanLinks, lkState, lkEls, placeInFrames, updateLinks, relinkTo, regLink, allowLinks, FHM, probe, forget(){ [LK, SEEN, PDFS].forEach(o => Object.keys(o).forEach(k => delete o[k])); }};
