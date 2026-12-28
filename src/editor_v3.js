/* ==================================================================
   MakeIt v3: brand, app/page separation, save system, contextual
   frame bar, tables, video
   ================================================================== */
Object.assign(IC, {
  video: P('<rect x="2" y="5" width="14" height="14"/><path d="m16 10 6-3v10l-6-3z"/>'),
  link: P('<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>'),
  fitFill: P('<rect x="3" y="3" width="18" height="18"/><path d="M3 9h18M3 15h18" opacity=".5"/>'), fitIn: P('<rect x="3" y="3" width="18" height="18"/><rect x="7" y="7" width="10" height="10"/>'),
  toContent: P('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/><rect x="8" y="8" width="8" height="8"/>'), center: P('<circle cx="12" cy="12" r="2"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/>'),
  prev: P('<path d="m15 18-6-6 6-6"/>'), next: P('<path d="m9 18 6-6-6-6"/>'), check: P('<path d="M20 6 9 17l-5-5"/>'),
  rowAbove: P('<rect x="3" y="11" width="18" height="10"/><path d="M12 2v6M9 5h6"/>'), rowBelow: P('<rect x="3" y="3" width="18" height="10"/><path d="M12 16v6M9 19h6"/>'),
  colLeft: P('<rect x="11" y="3" width="10" height="18"/><path d="M2 12h6M5 9v6"/>'), colRight: P('<rect x="3" y="3" width="10" height="18"/><path d="M16 12h6M19 9v6"/>'),
  rowDel: P('<rect x="3" y="8" width="18" height="8"/><path d="m9 10 6 4M15 10l-6 4"/>'), colDel: P('<rect x="8" y="3" width="8" height="18"/><path d="m10 9 4 6M14 9l-4 6"/>'),
  merge: P('<rect x="3" y="5" width="18" height="14"/><path d="M8 12h8M13 9l3 3-3 3"/>'), split: P('<rect x="3" y="5" width="18" height="14"/><path d="M12 5v14"/>'),
  sortA: P('<path d="M4 6h9M4 12h6M4 18h3M17 4v16M14 17l3 3 3-3"/>'), sortD: P('<path d="M4 6h3M4 12h6M4 18h9M17 20V4M14 7l3-3 3 3"/>'),
  fillB: P('<path d="m19 11-8-8-8.5 8.5a2 2 0 0 0 0 2.8l5.7 5.7a2 2 0 0 0 2.8 0z"/><path d="M5 2l5 5M2 13h15M22 20a2 2 0 1 1-4 0c0-1.6 2-4 2-4s2 2.4 2 4z"/>'),
  csv: P('<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M8 12h8M8 16h8"/>'), saveAs: P('<path d="M19 21H5V3h11l3 3z"/><path d="M8 3v5h7M12 13v6M9 16h6"/>'), sun2: P('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  moon2: P('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>'), play2: P('<path d="M7 4v16l13-8z"/>'), close: P('<path d="M18 6 6 18M6 6l12 12"/>')
});
const MKLOGO = $('.logo svg') ? $('.logo svg').outerHTML : '';

/* ---------------- interface: two sharp themes, menubar extras ---------------- */
setUITheme(uiTheme === 'light' ? 'light' : 'dark');
toggleUI = function(){ setUITheme(uiTheme === 'dark' ? 'light' : 'dark'); updUIButton(); };
uiThemeMenu = function(){ return [['dark', t('uiDark')], ['light', t('uiLight')]].map(([k, l]) => ({l, ic: k === 'dark' ? 'moon2' : 'sun2', chk: uiTheme === k, a: () => { setUITheme(k); updUIButton(); }})); };
function updUIButton(){ const b = $('#bUI'); if (b){ b.innerHTML = uiTheme === 'dark' ? IC.moon2 : IC.sun2; b.dataset.tip = 'uiThemeTip'; } }
updUIButton(); $('#bUI').onclick = toggleUI;
$('#bSave').onclick = () => saveProject(false);
$('#bExport').onclick = () => openExport();

/* toolbar: page-design controls get their own labelled group; app controls are not in it */
const _renderToolbar = renderToolbar;
renderToolbar = function(){
  _renderToolbar();
  $('#tbUI')?.remove(); $('#tbFull')?.remove();
  const th = $('#tbTheme'); if (th && !$('#toolbar .tbl')){ th.insertAdjacentHTML('beforebegin', `<span class="tbl">${t('pageDesign')}</span>`); }
  const dk = $('#tbDark'); if (dk){ dk.dataset.tip = 'pageModeTip'; dk.innerHTML = view.dark ? IC.moon2 : IC.sun2; dk.insertAdjacentHTML('afterend', '<i class="vs"></i>'); }
};

/* ---------------- menus: File / Page (design) / View (canvas) / Window (app) ---------------- */
const dots = s => /…|\.\.\.$/.test(s) ? s : s + '…';
const PLACE = () => [{l: t('image') + '…', ic: 'image', a: () => pickImage(null)}, {l: 'PDF…', ic: 'pdf', k: K('Mod+Alt+I'), a: () => pickPDF()}, {l: t('video') + '…', ic: 'video', a: () => pickVideo()}, {l: t('videoUrl') + '…', ic: 'link', a: () => videoFromUrl()}];
MENUS.file = () => [
  {l: dots(t('newDoc')), ic: 'new', k: K('Mod+Alt+N'), a: guardNew}, {l: dots(t('open')), ic: 'folder', k: K('Mod+O'), a: guardOpen}, '-',
  {l: t('save'), ic: 'save', k: K('Mod+S'), a: () => saveProject(false)}, {l: dots(t('saveAs')), ic: 'saveAs', k: K('Mod+Shift+S'), a: () => saveProject(true)}, '-',
  {l: t('place'), ic: 'image', sub: PLACE()}, '-',
  {l: dots(t('export')), ic: 'download', k: K('Mod+E'), a: () => openExport()},
  {l: t('exportAs'), ic: 'file', sub: EXPF2().map(([k, l, x]) => ({l: `${l}  ${x}`, a: () => openExport(k)}))}];
MENUS.insert = (orig => () => { const m = orig(); const i = m.findIndex(x => x && x.ic === 'frame'); m.splice(i + 1, 0, {l: t('video'), ic: 'video', sub: [{l: t('fromFile') + '…', a: pickVideo}, {l: t('videoUrl') + '…', a: videoFromUrl}]}, {l: t('tableEl'), ic: 'table', a: () => tablePicker()}); return m; })(MENUS.insert);
MENUS.page = () => [
  {h: t('pageDesign')},
  {l: t('themes') + '…', ic: 'palette', a: () => openThemes()},
  {l: t('pageMode'), ic: view.dark ? 'moon2' : 'sun2', sub: [{l: t('pgLight'), chk: !view.dark, a: () => setPageDark(false)}, {l: t('pgDark'), chk: view.dark, a: () => setPageDark(true)}]},
  {l: t('docSetup') + '…', ic: 'grid', a: () => { $('.tabs button[data-t="docu"]')?.click(); if (PANEL.rmin) togglePanel('rmin'); }}, '-',
  {l: t('addPage'), ic: 'plus', a: () => addPage()}, {l: t('dupPage'), ic: 'copy', a: () => dupPage(cur)}, {l: t('delPage'), ic: 'trash', a: () => delPage(cur), dis: isMaster() || doc.pages.length < 2},
  {l: t('fromLayout'), ic: 'grid', sub: layoutMenu()}, '-',
  {l: t('pageNumber'), ic: 'counter', a: () => { const e = mkText('small', {x: doc.w - 220, y: doc.h - 70, w: 120, h: 30}); e.html = '{page}'; e.align = 'right'; addEls([e]); }}];
MENUS.view = () => [{l: t('zoomIn'), ic: 'plus', k: K('Mod+='), a: () => setZoom(S * 1.25)}, {l: t('zoomOut'), ic: 'minus', k: K('Mod+-'), a: () => setZoom(S / 1.25)}, {l: t('zoomFit'), ic: 'fit', k: K('Mod+0'), a: zoomFit}, {l: '100%', k: K('Mod+1'), a: () => setZoom(1)}, '-',
  {l: t('showRulers'), chk: view.rulers, k: K('Mod+R'), a: () => togView('rulers')}, {l: t('showGuides'), chk: view.guides, k: K('Mod+;'), a: () => togView('guides')}, {l: t('showGrid'), chk: view.grid, k: K("Mod+'"), a: () => togView('grid')}, {l: t('snap'), chk: view.snap, a: () => togView('snap')},
  {l: t('clearGuides'), ic: 'x', a: () => { doc.guides = {x: [], y: []}; drawGuides(); commit(); }}, '-', {l: t('previewMode'), ic: 'eye', k: K('Mod+P'), a: () => setMode(mode === 'edit' ? 'preview' : 'edit')}, {l: t('present'), ic: 'play', k: 'F5', a: present}];
MENUS.window = () => [
  {h: t('appInterface')},
  ...uiThemeMenu(), '-',
  {l: t('toggleLeft'), chk: !PANEL.lmin && !PANEL.focus, a: () => togglePanel('lmin')}, {l: t('toggleRight'), chk: !PANEL.rmin && !PANEL.focus, k: 'Shift+Tab', a: () => togglePanel('rmin')},
  {l: t('focusMode'), chk: PANEL.focus, k: 'Tab', a: toggleFocus}, {l: t('resetPanels'), a: () => { Object.assign(PANEL, {lw: 268, rw: 300, lmin: false, rmin: false, focus: false}); applyPanels(); renderPages(); }},
  {l: t('fullscreenApp'), ic: 'maxi', k: 'F11', a: appFullscreen}, '-',
  {l: t('uiLang'), ic: 'globe', sub: [['en', 'English'], ['ru', 'Русский']].map(([k, l]) => ({l, chk: UL === k, a: () => setUL(k)}))}];
function setPageDark(v){ view.dark = v; doc.dark = v; saveView(); renderAll(); commit(); }
const _setUL = setUL; setUL = function(k){ _setUL(k); applyV3Text(); };
function applyV3Text(){ $('#bSave').textContent = t('save'); $('#bSave').dataset.tip = 'saveTip'; updDirty(); }

/* ---------------- save / open with unsaved-changes guard ---------------- */
let fileHandle = null, savedSnap = null, savedName = null;
const isDirty = () => !!doc && savedSnap !== null && hist[hpos] !== savedSnap;
function markSaved(){ savedSnap = hist[hpos]; updDirty(); }
function updDirty(){ const d = isDirty(); $('#dirtyDot').classList.toggle('on', d); $('#dirtyDot').title = d ? t('unsavedShort') : ''; if (doc) document.title = (d ? '• ' : '') + (doc.title || 'MakeIt') + ' — MakeIt'; }
const _commit = commit; commit = function(){ _commit(); updDirty(); };
const _restore = restore; restore = function(i, at){ _restore(i, at); updDirty(); };
const _loadDoc = loadDoc; loadDoc = function(d){ _loadDoc(d); fileHandle = null; savedName = null; markSaved(); hideCtx(); };
window.__afterOpen = (name, isProject) => { savedName = isProject ? name : null; markSaved(); };
addEventListener('beforeunload', ev => { if (isDirty()){ ev.preventDefault(); ev.returnValue = ''; } });
function projectBlob(){
  if (editingId) finishEdit();
  const open = '<script id="project" type="application/json">', close = '</' + 'script>', i = PRISTINE.indexOf(open), j = PRISTINE.indexOf(close, i);
  const d = clone(doc); d.dark = view.dark; d.savedAt = Date.now();
  return new Blob([PRISTINE.slice(0, i + open.length) + safeJSON(d) + PRISTINE.slice(j)], {type: 'text/html'});
}
const projName = () => savedName || fname('.makeit.html');
async function saveProject(as){
  const blob = projectBlob();
  try {
    if (!as && fileHandle){ const w = await fileHandle.createWritable(); await w.write(blob); await w.close(); markSaved(); toast(t('savedTo') + ' ' + fileHandle.name); return true; }
    if (window.showSaveFilePicker){
      const h = await window.showSaveFilePicker({suggestedName: projName(), types: [{description: 'MakeIt project', accept: {'text/html': ['.html']}}]});
      const w = await h.createWritable(); await w.write(blob); await w.close(); fileHandle = h; savedName = h.name; markSaved(); toast(t('savedTo') + ' ' + h.name); return true;
    }
  } catch(err){ if (err && err.name === 'AbortError') return false; /* picker blocked (e.g. inside an embedded page): fall back to a download */ }
  let name = projName();
  if (as || !savedName){ const n = await prompt_(t('saveAsName'), name.replace(/\.makeit\.html$|\.html$/i, '')); if (n === null) return false; name = (n || 'makeit').replace(/[\\/:*?"<>|#&']+/g, '').trim() + '.makeit.html'; }
  await download(name, blob); savedName = name; markSaved(); toast(t('savedTo') + ' ' + name); return true;
}
function ask3(msg){ return new Promise(res => { const d = $('#dlg'), b = d.querySelector('.box'); b.classList.remove('wide');
  b.innerHTML = `<h3>${t('unsavedTitle')}</h3><p>${esc(msg)}</p><div class="acts"><button class="btn" data-r="cancel">${t('cancel')}</button><div style="flex:1"></div><button class="btn" data-r="discard">${t('dontSave')}</button><button class="btn pri" data-r="save">${t('save')}</button></div>`; d.classList.add('on');
  const done = v => { d.classList.remove('on'); removeEventListener('keydown', kh, true); res(v); };
  const kh = ev => { if (ev.key === 'Escape'){ ev.stopPropagation(); done('cancel'); } if (ev.key === 'Enter'){ ev.stopPropagation(); ev.preventDefault(); done('save'); } };
  addEventListener('keydown', kh, true); b.onclick = ev => { const r = ev.target.closest('[data-r]'); if (r) done(r.dataset.r); }; d.onclick = ev => { if (ev.target === d) done('cancel'); }; b.querySelector('.pri').focus(); }); }
async function confirmDiscard(){
  if (!isDirty()) return true;
  const r = await ask3(t('unsavedMsg').replace('{name}', doc.title || t('untitled')));
  if (r === 'cancel') return false; if (r === 'discard') return true; return await saveProject(false);
}
async function guardNew(){ if (await confirmDiscard()) openStart(); }
async function guardOpen(){
  if (!await confirmDiscard()) return;
  if (window.showOpenFilePicker){
    try { const [h] = await window.showOpenFilePicker({types: [{description: 'MakeIt project', accept: {'text/html': ['.html', '.htm'], 'application/json': ['.json']}}]});
      const f = await h.getFile(), txt = await f.text(); let d;
      if (/^\s*</.test(txt)){ const m = txt.match(/<script id="project" type="application\/json">([\s\S]*?)<\/script>/) || txt.match(/<script type="application\/json" id="doc">([\s\S]*?)<\/script>/); d = JSON.parse(m[1]); } else d = JSON.parse(txt);
      if (!d.pages) throw 0; loadFresh(normalize(d)); closeStart(); if (/\.html?$/i.test(f.name) && /id="project"/.test(txt)){ fileHandle = h; savedName = f.name; } markSaved(); return;
    } catch(err){ if (err && err.name === 'AbortError') return; if (err && err.name !== 'SecurityError' && err.name !== 'TypeError'){ toast(t('badFile')); return; } }
  }
  $('#fOpen').value = ''; $('#fOpen').click();
}
const _openStart = openStart; openStart = function(){ _openStart(); const so = $('#sOpen'); if (so) so.onclick = guardOpen; };

/* app-level shortcuts (capture so they win) */
addEventListener('keydown', ev => {
  if ($('#present').classList.contains('on') || $('#dlg').classList.contains('on')) return;
  const mod = ev.ctrlKey || ev.metaKey, k = ev.key.toLowerCase(); if (!mod) { if (ev.key === 'Escape' && CTX.id && !editingId){ hideCtx(); } return; }
  const H = f => { ev.preventDefault(); ev.stopImmediatePropagation(); f(); };
  if (k === 's') return H(() => saveProject(ev.shiftKey));
  if (k === 'o') return H(guardOpen);
  if (k === 'n' && ev.altKey) return H(guardNew);
  if (k === 'e' && !editingId) return H(() => openExport());
}, true);

/* ---------------- export dialog (compact) ---------------- */
const EXPF2 = () => [['project', t('fmt_project2'), '.html'], ['html', t('fmt_html2'), '.html'], ['pdf', 'PDF', '.pdf'], ['png', 'PNG', '.png'], ['jpg', 'JPG', '.jpg'], ['pptx', 'PowerPoint', '.pptx'], ['json', 'JSON', '.json']];
EXP.fmt = 'project';
openExport = function(fmt){
  if (editingId) finishEdit(); EXP.fmt = fmt || EXP.fmt || 'project'; if (!EXP.picked || EXP.picked.length !== doc.pages.length) EXP.picked = doc.pages.map(() => true);
  const d = $('#dlg'), b = d.querySelector('.box'); b.classList.add('xbox');
  const seg2 = (k, v, opts) => `<div class="seg">${opts.map(([val, l]) => `<button data-o="${k}" data-v="${val}" class="${String(v) === String(val) ? 'on' : ''}">${l}</button>`).join('')}</div>`;
  const draw = () => {
    const F = EXP.fmt, multi = !['project', 'json'].includes(F), img = F === 'png' || F === 'jpg';
    b.innerHTML = `<div class="xh"><b>${t('export')}</b><span>${esc(doc.title || '')} · ${doc.pages.length} ${t('pagesN')}</span><button class="xx" data-x="cancel">${IC.close}</button></div>
      <div class="xg"><div class="xf">${EXPF2().map(([k, l, x]) => `<button data-f="${k}" class="${F === k ? 'on' : ''}"><span>${l}</span><em>${x}</em></button>`).join('')}</div>
      <div class="xo"><p class="xhint">${t('fx2_' + F)}</p>
      ${multi ? `<div class="xr"><label>${t('pagesToExport')}</label>${seg2('pg', EXP.pages, [['all', t('pg_all')], ['current', t('pg_current')], ['pick', t('pg_range')]])}</div>
        ${EXP.pages === 'pick' ? `<div class="xr"><label></label><input class="in-t" id="expRange" placeholder="1-3, 5" value="${esc(EXP.range || '')}"></div><div class="xthumbs" id="expThumbs"></div>` : ''}` : ''}
      ${img ? `<div class="xr"><label>${t('resolution')}</label>${seg2('scale', EXP.scale, [[0.5, '0.5×'], [1, '1×'], [2, '2×'], [3, '3×']])}</div><div class="xr"><label>${t('severalFiles')}</label>${seg2('zip', EXP.zip, [[true, 'ZIP'], [false, t('separate')]])}</div>` : ''}
      ${F === 'pdf' ? `<div class="xr"><label>${t('quality')}</label>${seg2('scale', EXP.scale >= 1 ? EXP.scale : 1, [[1, t('q_std')], [2, t('q_high')], [3, t('q_max')]])}</div><div class="xr"><label>${t('pdfLayers')}</label>${seg2('layers', !!EXP.layers, [[false, t('pl_flat')], [true, t('pl_layers')]])}</div>` : ''}${F === 'html' ? navExportHTML() : ''}${F === 'pptx' ? `<div class="xr"><label>${t('pptAnimL')}</label>${seg2('pptAnim', EXP.pptAnim !== false, [[true, t('on')], [false, t('off')]])}</div>` : ''}
      <div class="xr"><label>${t('destination')}</label>${seg2('dest', EXP.dest, [['local', t('dest_local')], ['drive', 'Google Drive']])}</div>
      ${EXP.dest === 'drive' ? `<div class="xr"><label>Client ID</label><input class="in-t" id="gcid" placeholder="….apps.googleusercontent.com" value="${esc(LS('makeit-gclient'))}"></div>${F === 'pptx' ? `<label class="rad"><input type="checkbox" id="toSlides" ${EXP.slides ? 'checked' : ''}>${t('toSlides')}</label>` : ''}<p class="xhint">${t('driveHint2')}</p>` : ''}
      </div></div>
      <div class="xa"><span class="xsum" id="xsum"></span><button class="btn" data-x="cancel">${t('cancel')}</button><button class="btn pri" data-x="go">${t('exportBtn')}</button></div>`;
    const sum = () => { const n = !multi ? doc.pages.length : EXP.pages === 'all' ? doc.pages.length : EXP.pages === 'current' ? 1 : EXP.picked.filter(Boolean).length; $('#xsum').textContent = `${n} ${t('pagesN')} → ${EXPF2().find(x => x[0] === F)[2]}`; };
    if (EXP.pages === 'pick' && multi){ const tb = b.querySelector('#expThumbs');
      doc.pages.forEach((pg, i) => { const l = document.createElement('label'); l.className = 'xt' + (EXP.picked[i] ? ' on' : ''); l.innerHTML = `<input type="checkbox" ${EXP.picked[i] ? 'checked' : ''}><span>${i + 1}</span>`; l.insertBefore(thumb(pg, 84), l.lastChild);
        l.querySelector('input').onchange = ev => { EXP.picked[i] = ev.target.checked; l.classList.toggle('on', ev.target.checked); sum(); }; tb.appendChild(l); });
      b.querySelector('#expRange').oninput = ev => { EXP.range = ev.target.value; const s = parseRange(ev.target.value, doc.pages.length); if (!s) return; EXP.picked = doc.pages.map((_, i) => s.has(i + 1)); tb.querySelectorAll('.xt').forEach((c, i) => { c.querySelector('input').checked = EXP.picked[i]; c.classList.toggle('on', EXP.picked[i]); }); sum(); }; }
    sum();
  };
  draw(); d.classList.add('on');
  const close = () => { d.classList.remove('on'); b.classList.remove('xbox'); };
  b.onclick = async ev => {
    const x = ev.target.closest('[data-f],[data-o],[data-x]'); if (!x) return;
    if (x.dataset.f){ EXP.fmt = x.dataset.f; if (EXP.fmt === 'pdf' && EXP.scale < 1) EXP.scale = 1; return draw(); }
    if (x.dataset.o){ const v = x.dataset.v, k = x.dataset.o === 'pg' ? 'pages' : x.dataset.o; EXP[k] = v === 'true' ? true : v === 'false' ? false : isNaN(+v) ? v : +v; return draw(); }
    if (x.dataset.x === 'cancel') return close();
    if (x.dataset.x === 'go'){
      const gc = b.querySelector('#gcid'); if (gc) LS('makeit-gclient', gc.value.trim()); const ts = b.querySelector('#toSlides'); if (ts) EXP.slides = ts.checked;
      const idx = EXP.pages === 'all' || ['project', 'json'].includes(EXP.fmt) ? doc.pages.map((_, i) => i) : EXP.pages === 'current' ? [isMaster() ? 0 : cur] : EXP.picked.map((v, i) => v ? i : -1).filter(i => i >= 0);
      if (!idx.length) return toast(t('noPagesPicked'));
      close(); runExport(EXP.fmt, idx);
    }
  };
  d.onclick = ev => { if (ev.target === d) close(); };
};
const _runExport = runExport;
runExport = async function(F, idx){ if (F === 'project'){ try { await deliver(projName(), projectBlob(), 'text/html'); } catch(e){ toast(t('exportFail')); } return; } return _runExport(F, idx); };

/* ---------------- contextual task bar ---------------- */
const CTX = {id: null, kind: null};
$('#work').insertAdjacentHTML('beforeend', '<div id="ctxbar"></div>');
const ctxEl = $('#ctxbar');
function hideCtx(){ CTX.id = null; CTX.kind = null; ctxEl.classList.remove('on'); $('#work').classList.remove('ctxon'); }
function placeCtx(){
  const e = CTX.id && byId(CTX.id); if (!e){ hideCtx(); return; }
  const cr = $('#canvas').getBoundingClientRect(), wr = $('#work').getBoundingClientRect(), r = rotBox(e);
  const w = ctxEl.offsetWidth, h = ctxEl.offsetHeight; let left = cr.left - wr.left + r.x1 * S, top = cr.top - wr.top + r.y1 * S - h - 12;
  if (CTX.kind === 'table' || top < 26) top = cr.top - wr.top + r.y2 * S + 12;
  if (top + h > wr.height - 8) top = Math.max(26, cr.top - wr.top + r.y1 * S - h - 12);
  ctxEl.style.left = clamp(left, 26, wr.width - w - 10) + 'px'; ctxEl.style.top = clamp(top, 26, wr.height - h - 8) + 'px';
}
$('#viewport').addEventListener('scroll', () => CTX.id && placeCtx(), {passive: true});
const _setSel = setSel; setSel = function(ids){ _setSel(ids); if (CTX.id && !(ids.length === 1 && ids[0] === CTX.id)) hideCtx(); };
const _drawOverlay2 = drawOverlay; drawOverlay = function(x){ _drawOverlay2(x); if (CTX.id) placeCtx(); };
const _goPage = goPage; goPage = function(i){ hideCtx(); _goPage(i); };
const _setMode = setMode; setMode = function(m, s){ hideCtx(); return _setMode(m, s); };
function cb(act, ic, tip, on, label){ return `<button class="cb${on ? ' on' : ''}" data-ca="${act}" data-tip="${tip}">${IC[ic] || ''}${label ? `<span>${label}</span>` : ''}</button>`; }
const SEP = '<i class="cs"></i>';
function showCtx(e, kind){
  CTX.id = e.id; CTX.kind = kind || e.type; let h = '';
  if (CTX.kind === 'image'){
    const pdf = e.pdf;
    h = cb('relink', 'link', 'ctxRelink', false, t('relink')) + cb('lib', 'image', 'ctxLibrary') + SEP
      + cb('fill', 'fitFill', 'ctxFill', (e.fit || 'cover') === 'cover') + cb('fit', 'fitIn', 'ctxFit', e.fit === 'contain') + cb('toContent', 'toContent', 'ctxToContent') + cb('center', 'center', 'ctxCenter') + SEP
      + cb('crop', 'crop', 'cropMode') + cb('mask', 'mask', 'mask', !!e.mask) + cb('rmbg', 'magic', 'removeBg') + cb('reset', 'restore', 'ctxReset') + SEP
      + (pdf ? cb('pprev', 'prev', 'ctxPrevPage', false) + `<span class="cpg">${t('pageShort')} ${pdf.page} / ${pdf.pages}</span>` + cb('pnext', 'next', 'ctxNextPage') + cb('pgo', 'pdf', 'ctxGoPage') + SEP : '')
      + cb('info', 'info', 'ctxInfo') + cb('close', 'close', 'close');
  } else if (CTX.kind === 'video'){
    h = cb('relink', 'link', 'ctxRelinkVideo', false, t('relink')) + cb('vurl', 'globe', 'videoUrl') + SEP + cb('fill', 'fitFill', 'ctxFill', (e.fit || 'cover') === 'cover') + cb('fit', 'fitIn', 'ctxFit', e.fit === 'contain') + cb('toContent', 'toContent', 'ctxToContent') + SEP
      + cb('t_autoplay', 'play2', 'vAutoplay', !!e.autoplay) + cb('t_loop', 'restore', 'vLoop', !!e.loop) + cb('t_muted', 'minus', 'vMuted', e.muted !== false) + cb('t_controls', 'sideL', 'vControls', e.controls !== false) + SEP
      + cb('poster', 'image', 'vPoster') + cb('close', 'close', 'close');
  } else if (CTX.kind === 'carousel'){
    h = cb('caradd', 'plus', 'ctxAddImages', false, t('addImages')) + cb('carrel', 'link', 'ctxRelinkSlide') + cb('cardel', 'minus', 'ctxRemoveSlide') + SEP + cb('close', 'close', 'close');
  } else if (CTX.kind === 'compare'){
    h = cb('cmpa', 'link', 'ctxBefore', false, t('before')) + cb('cmpb', 'link', 'ctxAfter', false, t('after')) + SEP + cb('close', 'close', 'close');
  } else if (CTX.kind === 'table'){
    const ts = TSEL;
    h = cb('rowA', 'rowAbove', 'tRowAbove') + cb('rowB', 'rowBelow', 'tRowBelow') + cb('colL', 'colLeft', 'tColLeft') + cb('colR', 'colRight', 'tColRight') + cb('rowD', 'rowDel', 'tRowDel') + cb('colD', 'colDel', 'tColDel') + SEP
      + cb('merge', 'merge', 'tMerge') + cb('split', 'split', 'tSplit') + SEP
      + cb('aL', 'tl', 'al_l') + cb('aC', 'tc', 'al_ch') + cb('aR', 'tr', 'al_r') + cb('bold', 'bold', 'bold') + cb('cfill', 'fillB', 'tCellFill') + SEP
      + cb('sortA', 'sortA', 'tSortAsc') + cb('sortD', 'sortD', 'tSortDesc') + SEP + cb('done', 'check', 'done', false, t('done'));
  }
  ctxEl.innerHTML = h; ctxEl.classList.add('on'); $('#work').classList.add('ctxon'); placeCtx();
}
ctxEl.addEventListener('pointerdown', ev => { ev.preventDefault(); ev.stopPropagation(); });
ctxEl.addEventListener('click', async ev => {
  const b = ev.target.closest('[data-ca]'); if (!b) return; const a = b.dataset.ca, e = byId(CTX.id); if (!e) return hideCtx();
  if (CTX.kind === 'table') return tableAction(a, e, b);
  const re = () => { renderStage(); commit(); renderInspector(); showCtx(e, CTX.kind); };
  switch (a){
    case 'close': return hideCtx();
    case 'relink': return e.type === 'video' ? pickVideo(e.id) : pickImage(e.id);
    case 'lib': imgTab = 'lib'; $('.tabs button[data-t="images"]')?.click(); if (PANEL.lmin) togglePanel('lmin'); renderImages(); toast(t('ctxLibHint')); return;
    case 'fill': e.fit = 'cover'; return re();
    case 'fit': e.fit = 'contain'; return re();
    case 'center': e.px = 50; e.py = 50; e.zoom = 100; return re();
    case 'toContent': { const n = e.type === 'video' ? (e.vw ? {w: e.vw, h: e.vh} : e.poster ? await natSize(e.poster) : {w: 16, h: 9}) : await natSize(e.asset); if (n && n.w){ e.h = Math.round(e.w * n.h / n.w); } return re(); }
    case 'crop': hideCtx(); return enterCrop(e.id);
    case 'mask': { const r = b.getBoundingClientRect(); return showMenu(['', 'circle', 'rounded', 'arch', 'hexagon', 'triangle', 'diamond', 'star', 'leaf', 'blob'].map(m => ({l: t('mask_' + (m || 'none')), chk: (e.mask || '') === m, a: () => { e.mask = m || null; re(); }})), r.left, r.bottom + 4); }
    case 'rmbg': busy(true, t('removeBg')); try { await removeBg(e, 40); } catch(x){ toast(t('exportFail')); } busy(false); return showCtx(e);
    case 'reset': if (e.origAsset){ e.asset = e.origAsset; delete e.origAsset; } ['filters', 'tint', 'vignette', 'mask', 'zoom'].forEach(k => delete e[k]); e.px = 50; e.py = 50; return re();
    case 'pprev': return setPdfPage(e, e.pdf.page - 1);
    case 'pnext': return setPdfPage(e, e.pdf.page + 1);
    case 'pgo': { const v = await prompt_(t('ctxGoPage') + ` (1–${e.pdf.pages})`, String(e.pdf.page)); if (v) setPdfPage(e, +v); return; }
    case 'info': { const i = e.asset ? await assetInfo(e.asset) : {}; return ask([e.name || t('image'), i.w ? `${i.w} × ${i.h} px · ${i.kb} KB` : '', e.pdf ? `PDF: ${e.pdf.name} · ${t('pageShort')} ${e.pdf.page}/${e.pdf.pages}` : '', e.caption || ''].filter(Boolean).join('\n'), [t('ok')]); }
    case 'vurl': return videoFromUrl(e);
    case 't_autoplay': e.autoplay = !e.autoplay; return re();
    case 't_loop': e.loop = !e.loop; return re();
    case 't_muted': e.muted = e.muted === false; return re();
    case 't_controls': e.controls = e.controls === false; return re();
    case 'poster': return pickPoster(e);
    case 'caradd': pickCtx = {id: null, slot: null, car: e.id}; return pickMulti(async added => { e.assets = (e.assets || []).filter(Boolean).concat(added.map(x => x.id)); re(); });
    case 'carrel': return pickImage(e.id);
    case 'cardel': if ((e.assets || []).length > 1){ e.assets.pop(); re(); } return;
    case 'cmpa': return pickImage(e.id, 'a');
    case 'cmpb': return pickImage(e.id, 'b');
  }
});
function pickMulti(cb_){ const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*'; i.multiple = true; i.onchange = async () => { const added = []; for (const f of i.files){ const a = await ingest(f); if (a) added.push(a); } if (added.length) await cb_(added); renderImages(); }; i.click(); }
// double-click on a frame opens the contextual bar instead of a file dialog
vp.addEventListener('dblclick', ev => {
  if (mode !== 'edit' || ev.altKey) return; const n = elAt(ev), e = n && byId(n.dataset.id); if (!e || e.locked) return;
  if (['image', 'video', 'carousel', 'compare'].includes(e.type)){ ev.stopImmediatePropagation(); setSel([e.id]); showCtx(e); }
}, true);
// re-show the bar after a relink finishes
const _assignAsset = assignAsset; assignAsset = function(e, id, slot){ const r = _assignAsset(e, id, slot); if (e && e.pdf && e.type === 'image') delete e.pdf; if (CTX.id === e.id) setTimeout(() => showCtx(e), 50); return r; };

/* PDF frames: relink / change page */
async function renderPdfPage(pdf, n, q, png){
  const pg = await pdf.getPage(n), v1 = pg.getViewport({scale: 1}), sc = Math.min(q || 2, 3840 / Math.max(v1.width, v1.height)), v = pg.getViewport({scale: sc});
  const c = document.createElement('canvas'); c.width = Math.round(v.width); c.height = Math.round(v.height); const g = c.getContext('2d'); if (!png){ g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); }
  await pg.render({canvasContext: g, viewport: v}).promise; const du = png ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', 0.9), id = uid('pdf'); doc.assets[id] = du; MK.addAsset(id, du); return {id, w: c.width, h: c.height};
}
async function loadPdfFile(file){ ensurePdf(); const pdf = await pdfjsLib.getDocument({data: await file.arrayBuffer()}).promise; const key = file.name + ':' + file.size; PDFCACHE[key] = pdf; return {pdf, key}; }
async function setPdfPage(e, n){
  if (!e.pdf) return; n = clamp(Math.round(n) || 1, 1, e.pdf.pages); if (n === e.pdf.page && byId(e.id)) { showCtx(e); return; }
  let pdf = PDFCACHE[e.pdf.key];
  if (!pdf){ const ok = await ask(t('pdfNeedFile').replace('{name}', e.pdf.name), [t('chooseFile'), t('cancel')]); if (!ok) return;
    const f = await new Promise(r => { const i = document.createElement('input'); i.type = 'file'; i.accept = 'application/pdf'; i.onchange = () => r(i.files[0]); i.click(); }); if (!f) return;
    const L = await loadPdfFile(f); pdf = L.pdf; e.pdf.key = L.key; e.pdf.name = f.name; e.pdf.pages = pdf.numPages; }
  busy(true, 'PDF…'); try { const a = await renderPdfPage(pdf, n, 2, false); e.asset = a.id; e.pdf.page = n; e.name = 'PDF ' + n; } catch(err){ toast(t('pdfFail')); } busy(false);
  renderStage(); commit(); renderInspector(); renderLayers(); renderImages(); showCtx(e);
}
const _relinkPDF12 = async function(e, file){
  busy(true, t('pdfReading')); let L; try { L = await loadPdfFile(file); } catch(err){ busy(false); return toast(t('pdfFail')); } busy(false);
  let n = 1; if (L.pdf.numPages > 1){ const v = await prompt_(t('ctxGoPage') + ` (1–${L.pdf.numPages})`, '1'); if (v === null) return; n = clamp(+v || 1, 1, L.pdf.numPages); }
  busy(true, 'PDF…'); const a = await renderPdfPage(L.pdf, n, 2, false); busy(false);
  if (e.type === 'image'){ e.asset = a.id; e.pdf = {key: L.key, name: file.name, page: n, pages: L.pdf.numPages}; e.name = 'PDF ' + n; }
  else assignAsset(e, a.id, null);
  renderStage(); commit(); renderInspector(); renderLayers(); renderImages(); setSel([e.id]); showCtx(e);
}; let relinkPDF = _relinkPDF12;

/* ---------------- video ---------------- */
function mkVideo(g, o){ return base('video', Object.assign(g || center(960, 540), {fit: 'cover', radius: 0, autoplay: false, loop: false, muted: true, controls: true}, o || {})); }
function pickVideo(targetId){ const i = document.createElement('input'); i.type = 'file'; i.accept = 'video/mp4,video/webm,video/ogg,video/quicktime,video/*'; i.onchange = () => { if (i.files[0]) importVideo(i.files[0], null, targetId ? byId(targetId) : null); }; i.click(); }
function videoFrame(src, at){ return new Promise(res => { const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.preload = 'auto'; v.crossOrigin = 'anonymous';
  let done = false; const fin = r => { if (!done){ done = true; res(r); } }; setTimeout(() => fin(null), 12000);
  v.onloadedmetadata = () => { try { v.currentTime = Math.min(at ?? 0.6, (v.duration || 1) / 3); } catch(e){ fin(null); } };
  v.onseeked = () => { try { const sc = Math.min(1, 1600 / Math.max(v.videoWidth, v.videoHeight)), c = document.createElement('canvas'); c.width = Math.round(v.videoWidth * sc); c.height = Math.round(v.videoHeight * sc); c.getContext('2d').drawImage(v, 0, 0, c.width, c.height);
    fin({poster: c.toDataURL('image/jpeg', 0.86), w: v.videoWidth, h: v.videoHeight, dur: v.duration}); } catch(e){ fin({w: v.videoWidth, h: v.videoHeight, dur: v.duration}); } };
  v.onerror = () => fin(null); v.src = src; }); }
async function importVideo(file, at, target){
  if (!file.type.startsWith('video/')) return toast(t('videoOnly'));
  if (file.size > 60e6 && !await ask(t('videoBig').replace('{mb}', Math.round(file.size / 1e6)), [t('continueBtn'), t('cancel')])) return;
  busy(true, t('video') + '…');
  const du = await blobToDataURL(file), id = uid('vid'); doc.assets[id] = du; MK.addAsset(id, du);
  const fr = await videoFrame(MK.url(id)); busy(false);
  let pid = null; if (fr && fr.poster){ pid = uid('a'); doc.assets[pid] = fr.poster; MK.addAsset(pid, fr.poster); }
  if (target && target.type === 'video'){ target.asset = id; delete target.embed; if (pid) target.poster = pid; if (fr){ target.vw = fr.w; target.vh = fr.h; } target.name = file.name; renderStage(); commit(); renderInspector(); setSel([target.id]); showCtx(target); return; }
  if (target && target.type === 'image'){ const e = mkVideo({x: target.x, y: target.y, w: target.w, h: target.h}, {asset: id, poster: pid, name: file.name, radius: target.radius || 0, rot: target.rot || 0}); const P_ = els(); P_.splice(P_.indexOf(target), 1, e); renderStage(); setSel([e.id]); renderLayers(); commit(); return; }
  const w = fr && fr.w ? fr.w : 16, h = fr && fr.h ? fr.h : 9; const box = fitBox(w, h, at || null);
  const e = mkVideo(box, {asset: id, poster: pid, name: file.name, vw: fr && fr.w, vh: fr && fr.h}); addEls([e]); setSel([e.id]);
}
async function videoToImage(e, file){ if (file.type.startsWith('image/')){ const a = await ingest(file); if (!a) return; const im = mkImage(a.id, {x: e.x, y: e.y, w: e.w, h: e.h}); const P_ = els(); P_.splice(P_.indexOf(e), 1, im); renderStage(); setSel([im.id]); renderLayers(); commit(); } }
async function videoFromUrl(target){
  const u = await prompt_(t('videoUrlAsk'), target && target.embed || 'https://www.youtube.com/watch?v='); if (!u || !/^https?:\/\//i.test(u)) return;
  const emb = MK.embedOf(u, {}); let pid = null;
  if (emb.kind === 'youtube'){ try { const b = await (await fetch(`https://i.ytimg.com/vi/${emb.id}/hqdefault.jpg`)).blob(); const d = await blobToDataURL(b); pid = uid('a'); doc.assets[pid] = d; MK.addAsset(pid, d); } catch(e){} }
  else if (!emb.iframe){ const fr = await videoFrame(u); if (fr && fr.poster){ pid = uid('a'); doc.assets[pid] = fr.poster; MK.addAsset(pid, fr.poster); } }
  if (target && target.type === 'video'){ target.embed = u; delete target.asset; if (pid) target.poster = pid; renderStage(); commit(); renderInspector(); showCtx(target); return; }
  const e = mkVideo(center(960, 540), {embed: u, poster: pid, name: emb.kind === 'file' ? u.split('/').pop().slice(0, 40) : (emb.kind === 'youtube' ? 'YouTube' : 'Vimeo')}); addEls([e]); setSel([e.id]);
  if (emb.iframe) toast(t('embedHint'));
}
async function pickPoster(e){
  if (e.asset){ const v = await prompt_(t('posterAt'), '1'); if (v === null) return; busy(true, t('vPoster')); const fr = await videoFrame(MK.url(e.asset), Math.max(0, +v || 0)); busy(false);
    if (fr && fr.poster){ const pid = uid('a'); doc.assets[pid] = fr.poster; MK.addAsset(pid, fr.poster); e.poster = pid; renderStage(); commit(); renderInspector(); showCtx(e); } return; }
  const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*'; i.onchange = async () => { const a = i.files[0] && await ingest(i.files[0]); if (a){ e.poster = a.id; renderStage(); commit(); renderInspector(); showCtx(e); } }; i.click();
}
const _renderDesign3 = renderDesign;
renderDesign = function(){
  _renderDesign3();
  const list = selEls(); if (list.length !== 1) return; const e = list[0], p = $('#p-design');
  if (e.type === 'video'){
    const sec = document.createElement('div'); sec.className = 'sec';
    const src = e.embed ? MK.embedOf(e.embed, {}) : null;
    sec.innerHTML = `<div class="h5">${t('video')}</div>
      <div class="vprev">${e.poster ? `<img src="${MK.url(e.poster)}">` : ''}<span>${esc(e.name || (src ? src.kind : ''))}</span></div>
      <div class="grid g2" style="margin-top:8px"><button class="pb" data-va="file">${IC.upload}${t('fromFile')}</button><button class="pb" data-va="url">${IC.link}${t('videoUrl')}</button><button class="pb" data-va="poster">${IC.image}${t('vPoster')}</button><button class="pb" data-va="ctx">${IC.sparkle}${t('ctxOpen')}</button></div>
      <div class="r" style="margin-top:8px"><label>${t('vAutoplay')}</label>${seg('autoplay', !!e.autoplay, [[true, t('on')], [false, t('off')]])}</div>
      <div class="r"><label>${t('vLoop')}</label>${seg('loop', !!e.loop, [[true, t('on')], [false, t('off')]])}</div>
      <div class="r"><label>${t('vMuted')}</label>${seg('muted', e.muted !== false, [[true, t('on')], [false, t('off')]])}</div>
      <div class="r"><label>${t('vControls')}</label>${seg('controls', e.controls !== false, [[true, t('on')], [false, t('off')]])}</div>
      <div class="r"><label>${t('fit')}</label>${seg('fit', e.fit || 'cover', [['cover', t('fill')], ['contain', t('fitIn')]])}</div>
      <p class="hint">${t('videoHint')}</p>`;
    p.insertBefore(sec, p.children[1] || null); bindInsp(sec, 'el');
    sec.querySelectorAll('[data-va]').forEach(b => b.onclick = () => { const a = b.dataset.va; if (a === 'file') pickVideo(e.id); if (a === 'url') videoFromUrl(e); if (a === 'poster') pickPoster(e); if (a === 'ctx') showCtx(e); });
  }
  if (e.type === 'table') renderTableInspector(e, p);
};
const _insertKind = insertKind;
insertKind = function(k, at){ if (k === 'video') return pickVideo(); if (k === 'table' && !at) return tablePicker(); if (k === 'csv') return tableDataDialog(); return _insertKind(k, at); };

/* ---------------- tables ---------------- */
let TSEL = null; // {r1,c1,r2,c2,ar,ac} active range while editing
function mkTableSized(rows, cols, data, header){
  const size = 22, rowH = Math.round(size * 2.4); const w = Math.min(doc.w - 200, Math.max(420, cols * 200)), h = rows * rowH;
  const R = data || Array.from({length: rows}, (_, r) => Array.from({length: cols}, (_, c) => header !== false && r === 0 ? `${t('colN')} ${c + 1}` : ''));
  return Object.assign(mkTable(center(w, h)), {rows: R, header: header !== false, stripe: false, numRight: false, borders: 'rows', size, merge: [], cells: {}});
}
function tablePicker(anchor){
  closeMenus(); const pop = document.createElement('div'); pop.className = 'menu tpick'; const R = 8, C = 10;
  pop.innerHTML = `<div class="tph">${t('tableEl')}<b id="tpl">1 × 1</b></div><div class="tpg">${Array.from({length: R * C}, (_, i) => `<i data-r="${Math.floor(i / C) + 1}" data-c="${i % C + 1}"></i>`).join('')}</div>
    <div class="tpr"><label>${t('rows')}</label><input type="number" id="tpR" value="4" min="1" max="200"><label>${t('cols')}</label><input type="number" id="tpC" value="3" min="1" max="40"><button class="btn pri" id="tpGo">${t('create')}</button></div>
    <button class="mi" id="tpData">${IC.csv}<span>${t('tableFromData')}</span></button>`;
  document.body.appendChild(pop);
  const r = anchor ? anchor.getBoundingClientRect() : {left: innerWidth / 2 - 130, bottom: innerHeight / 2 - 160};
  pop.style.left = clamp(r.left, 8, innerWidth - 280) + 'px'; pop.style.top = clamp(r.bottom + 4, 8, innerHeight - 340) + 'px';
  const cells = [...pop.querySelectorAll('.tpg i')];
  const hl = (rr, cc) => { cells.forEach(c => c.classList.toggle('on', +c.dataset.r <= rr && +c.dataset.c <= cc)); pop.querySelector('#tpl').textContent = `${cc} × ${rr}`; };
  cells.forEach(c => { c.onmouseenter = () => hl(+c.dataset.r, +c.dataset.c); c.onclick = () => { done(); addEls([mkTableSized(+c.dataset.r, +c.dataset.c)]); }; });
  const done = () => { pop.remove(); removeEventListener('pointerdown', out, true); };
  const out = ev => { if (!pop.contains(ev.target)) done(); }; setTimeout(() => addEventListener('pointerdown', out, true), 0);
  pop.querySelector('#tpGo').onclick = () => { const rr = clamp(+pop.querySelector('#tpR').value || 1, 1, 200), cc = clamp(+pop.querySelector('#tpC').value || 1, 1, 40); done(); addEls([mkTableSized(rr, cc)]); };
  pop.querySelector('#tpData').onclick = () => { done(); tableDataDialog(); };
}
function parseDelimited(txt){
  txt = txt.replace(/\r\n?/g, '\n').replace(/\n+$/, ''); if (!txt) return [];
  const delim = txt.includes('\t') ? '\t' : (txt.split('\n')[0].split(';').length > txt.split('\n')[0].split(',').length ? ';' : ',');
  const rows = []; let row = [], f = '', q = false;
  for (let i = 0; i < txt.length; i++){ const ch = txt[i];
    if (q){ if (ch === '"'){ if (txt[i + 1] === '"'){ f += '"'; i++; } else q = false; } else f += ch; }
    else if (ch === '"' && f === '') q = true; else if (ch === delim){ row.push(f); f = ''; } else if (ch === '\n'){ row.push(f); rows.push(row); row = []; f = ''; } else f += ch; }
  row.push(f); rows.push(row); const nc = Math.max(...rows.map(r => r.length)); return rows.map(r => { while (r.length < nc) r.push(''); return r.map(x => esc(x.trim())); });
}
function tableDataDialog(target){
  const d = $('#dlg'), b = d.querySelector('.box'); b.classList.add('wide');
  b.innerHTML = `<h3>${IC.csv}${t('tableFromData')}</h3><p>${t('tableDataHint')}</p><textarea class="in-a" id="tdTxt" style="height:200px" placeholder="${t('colN')} 1\t${t('colN')} 2\nA\t120"></textarea>
    <div class="r" style="margin-top:8px"><button class="btn" id="tdFile">${IC.folder}${t('chooseFile')} (.csv, .tsv, .txt)</button><label class="rad" style="margin-left:12px"><input type="checkbox" id="tdHead" checked>${t('headerRow')}</label><span class="hint" id="tdInfo" style="margin:0 0 0 auto"></span></div>
    <div class="acts"><button class="btn" data-x="c">${t('cancel')}</button><button class="btn pri" data-x="ok">${target ? t('replaceData') : t('create')}</button></div>`;
  d.classList.add('on'); const ta = b.querySelector('#tdTxt'), info = b.querySelector('#tdInfo');
  if (target) ta.value = target.rows.map(r => r.map(c => c.replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')).join('\t')).join('\n');
  const upd = () => { const r = parseDelimited(ta.value); info.textContent = r.length ? `${r[0].length} × ${r.length}` : ''; }; ta.oninput = upd; upd();
  b.querySelector('#tdFile').onclick = () => { const i = document.createElement('input'); i.type = 'file'; i.accept = '.csv,.tsv,.txt,text/csv,text/plain'; i.onchange = async () => { if (i.files[0]){ ta.value = await i.files[0].text(); upd(); } }; i.click(); };
  const close = () => { d.classList.remove('on'); b.classList.remove('wide'); };
  b.onclick = ev => { const x = ev.target.closest('[data-x]'); if (!x) return; if (x.dataset.x === 'c') return close();
    const rows = parseDelimited(ta.value); if (!rows.length) return toast(t('noData')); close(); const hd = b.querySelector('#tdHead').checked;
    if (target){ target.rows = rows; target.header = hd; target.merge = []; target.cells = {}; target.colW = null; target.colAlign = null; fitTableHeight(target); renderStage(); commit(); renderInspector(); return; }
    const e = mkTableSized(rows.length, rows[0].length, rows, hd); e.numRight = rows.slice(1).some(r => r.slice(1).some(c => /^[-+]?[\d\s.,%$€₽]+$/.test(c) && c.trim())); addEls([e]); setTimeout(() => { fitTableHeight(e); renderStage(); commit(); }, 50); };
  d.onclick = ev => { if (ev.target === d) close(); };
}
function fitTableHeight(e){ const n = stage.querySelector(`[data-id="${e.id}"] table`); if (!n) return; const h = Math.ceil(n.offsetHeight + (e.pad || 0) * 2); if (h > 10) e.h = h; }
const TPRESETS = {
  clean: {borders: 'head', stripe: false, headFill: 'rgba(0,0,0,0)', headColor: 'text', fill: null, firstCol: false, lineColor: 'line'},
  lines: {borders: 'rows', stripe: false, headFill: 'inv', headColor: 'onInv', fill: null, lineColor: 'line'},
  striped: {borders: 'none', stripe: true, stripeFill: 'surface2', headFill: 'accent', headColor: 'onAccent', fill: null},
  grid: {borders: 'all', stripe: false, headFill: 'surface2', headColor: 'text', fill: null, lineColor: 'line'},
  accent: {borders: 'rows', stripe: false, headFill: 'accent', headColor: 'onAccent', firstCol: true, footer: true, fill: null},
  dark: {borders: 'rows', stripe: false, fill: 'inv', color: 'onInv', headFill: 'invAccent', headColor: 'inv', lineColor: 'onInv2', radius: 0}
};
function renderTableInspector(e, p){
  const old = [...p.querySelectorAll('.sec')].find(s => s.querySelector('[data-act="row+"]')); if (!old) return;
  const nc = Math.max(1, ...e.rows.map(r => r.length)), pal = MK.palette(doc, view.dark);
  old.innerHTML = `<div class="h5">${t('tableEl')}<span style="text-transform:none;letter-spacing:0">${nc} × ${e.rows.length}</span></div>
    <div class="tpre">${Object.entries(TPRESETS).map(([k, v]) => `<button data-tp="${k}" data-tip="tp_${k}"><i style="background:${v.fill ? pal[v.fill] : pal.surface};border-top:6px solid ${pal[v.headFill] || 'transparent'};${v.borders === 'all' ? `outline:1px solid ${pal.line};outline-offset:-1px` : ''}"><s style="background:${v.stripe ? pal.surface2 : 'transparent'}"></s></i><span>${t('tp_' + k)}</span></button>`).join('')}</div>
    <div class="r" style="margin-top:8px"><label>${t('rows')}</label><input class="tin" type="number" id="tiR" value="${e.rows.length}" min="1" max="300"><label style="min-width:0;margin-left:6px">${t('cols')}</label><input class="tin" type="number" id="tiC" value="${nc}" min="1" max="40"></div>
    <div class="r"><label>${t('headerRow')}</label>${seg('header', !!e.header, [[true, t('on')], [false, t('off')]])}</div>
    <div class="r"><label>${t('footerRow')}</label>${seg('footer', !!e.footer, [[true, t('on')], [false, t('off')]])}</div>
    <div class="r"><label>${t('firstColBold')}</label>${seg('firstCol', !!e.firstCol, [[true, t('on')], [false, t('off')]])}</div>
    <div class="r"><label>${t('stripes')}</label>${seg('stripe', !!e.stripe, [[true, t('on')], [false, t('off')]])}</div>
    <div class="r"><label>${t('numRight')}</label>${seg('numRight', !!e.numRight, [[true, t('on')], [false, t('off')]])}</div>
    <div class="r"><label>${t('borders')}</label>${sel_('borders', e.borders || 'rows', [['none', t('b_none')], ['rows', t('b_rows')], ['head', t('b_head')], ['cols', t('b_cols')], ['all', t('b_all')], ['outer', t('b_outer')]])}</div>
    <div class="r"><label>${t('lineW')}</label>${rng('lineW', e.lineW ?? 1, 0, 8, 0.5)}</div>
    <div class="r"><label>${t('cellPad')}</label>${rng('cpad', e.cpad ?? Math.round((e.size || 22) * 0.8), 0, 60, 1)}</div>
    <div class="r"><label>${t('cellV')}</label>${seg('vcell', e.vcell || 'top', [['top', t('top')], ['middle', t('middle')], ['bottom', t('bottom')]])}</div>
    <div class="r"><label>${t('colWidths')}</label><input class="tin" id="tiW" placeholder="1, 2, 1" value="${(e.colW || []).join(', ')}"></div>
    <div class="r"><label>${t('lineColor')}</label></div>${sw('lineColor', e.lineColor || 'line', false)}
    <div class="r" style="margin-top:8px"><label>${t('headFill')}</label></div>${sw('headFill', e.headFill, true)}
    <div class="r" style="margin-top:8px"><label>${t('headColor')}</label></div>${sw('headColor', e.headColor, true)}
    ${e.stripe ? `<div class="r" style="margin-top:8px"><label>${t('stripeFill')}</label></div>${sw('stripeFill', e.stripeFill, true)}` : ''}
    <div class="grid g2" style="margin-top:10px"><button class="pb" data-ti="edit">${IC.pencil}${t('editCells')}</button><button class="pb" data-ti="data">${IC.csv}${t('tableData')}</button>
      <button class="pb" data-ti="eq">${IC.distH || IC.grid}${t('equalCols')}</button><button class="pb" data-ti="fit">${IC.toContent}${t('fitHeight')}</button><button class="pb" data-ti="csv">${IC.download}CSV</button><button class="pb" data-ti="clr">${IC.restore}${t('clearFormat')}</button></div>
    <p class="hint" style="margin-top:8px">${t('tableHint2')}</p>`;
  bindInsp(old, 'el');
  old.querySelectorAll('[data-tp]').forEach(b => b.onclick = () => { Object.assign(e, clone(TPRESETS[b.dataset.tp])); renderStage(); commit(); renderInspector(); });
  const resize = () => { const R = clamp(+$('#tiR').value || 1, 1, 300), C = clamp(+$('#tiC').value || 1, 1, 40); while (e.rows.length < R) e.rows.push(Array(C).fill('')); e.rows.length = R; e.rows.forEach(r => { while (r.length < C) r.push(''); r.length = C; });
    e.merge = (e.merge || []).filter(m => m.r + m.rs <= R && m.c + m.cs <= C); if (e.colW) e.colW = e.colW.length === C ? e.colW : null; fitTableHeight(e); renderStage(); fitTableHeight(e); renderStage(); commit(); renderInspector(); };
  $('#tiR').onchange = resize; $('#tiC').onchange = resize;
  $('#tiW').onchange = ev => { const v = ev.target.value.split(/[,;\s]+/).map(Number).filter(x => x > 0); e.colW = v.length === nc ? v : null; if (v.length && v.length !== nc) toast(t('colWidthsHint').replace('{n}', nc)); renderStage(); commit(); };
  old.querySelectorAll('[data-ti]').forEach(b => b.onclick = () => { const a = b.dataset.ti;
    if (a === 'edit') startEdit(e.id); if (a === 'data') tableDataDialog(e);
    if (a === 'eq'){ e.colW = null; renderStage(); commit(); renderInspector(); }
    if (a === 'fit'){ fitTableHeight(e); renderStage(); commit(); renderToolbar(); }
    if (a === 'clr'){ e.cells = {}; e.colAlign = null; renderStage(); commit(); }
    if (a === 'csv'){ const q = s => { s = String(s).replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>'); return /[",\n;]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
      download(fname('.csv'), new Blob(['﻿' + e.rows.map(r => r.map(q).join(',')).join('\r\n')], {type: 'text/csv'})); } });
}
/* table editing: cell selection, structure ops, paste, tab navigation */
function tableNode(e){ return stage.querySelector(`[data-id="${e.id}"] table`); }
function syncTable(e){ const n = tableNode(e); if (!n) return; n.querySelectorAll('td[data-r]').forEach(td => { const r = +td.dataset.r, c = +td.dataset.c; if (e.rows[r]) e.rows[r][c] = td.innerHTML.replace(/^<br>$/, ''); }); }
function paintSel(e){ const n = tableNode(e); if (!n) return; n.querySelectorAll('td').forEach(td => { const r = +td.dataset.r, c = +td.dataset.c, s = TSEL;
  td.classList.toggle('csel', !!s && (s.r1 !== s.r2 || s.c1 !== s.c2) && r >= s.r1 && r <= s.r2 && c >= s.c1 && c <= s.c2); }); }
function cellAt(n, r, c){ return n.querySelector(`td[data-r="${r}"][data-c="${c}"]`); }
function caretTo(td, end){ if (!td) return; const rg = document.createRange(); rg.selectNodeContents(td); rg.collapse(!end); const s = getSelection(); s.removeAllRanges(); s.addRange(rg); }
function hookTable(e){
  const n = tableNode(e); if (!n || n._hooked) return; n._hooked = true;
  n.addEventListener('pointerdown', ev => { const td = ev.target.closest && ev.target.closest('td'); if (!td) return; const r = +td.dataset.r, c = +td.dataset.c;
    if (ev.shiftKey && TSEL){ ev.preventDefault(); TSEL = {r1: Math.min(TSEL.ar, r), r2: Math.max(TSEL.ar, r), c1: Math.min(TSEL.ac, c), c2: Math.max(TSEL.ac, c), ar: TSEL.ar, ac: TSEL.ac}; }
    else TSEL = {r1: r, r2: r, c1: c, c2: c, ar: r, ac: c};
    const m = (e.merge || []).find(m => m.r === r && m.c === c); if (m && !ev.shiftKey){ TSEL.r2 = r + m.rs - 1; TSEL.c2 = c + m.cs - 1; }
    paintSel(e); });
  n.addEventListener('pointerover', ev => { if (ev.buttons !== 1 || !TSEL) return; const td = ev.target.closest && ev.target.closest('td'); if (!td) return; const r = +td.dataset.r, c = +td.dataset.c;
    if (r === TSEL.ar && c === TSEL.ac) return; TSEL = {r1: Math.min(TSEL.ar, r), r2: Math.max(TSEL.ar, r), c1: Math.min(TSEL.ac, c), c2: Math.max(TSEL.ac, c), ar: TSEL.ar, ac: TSEL.ac}; getSelection().removeAllRanges(); paintSel(e); });
  n.addEventListener('keydown', ev => {
    if (ev.key !== 'Tab') return; ev.preventDefault(); ev.stopPropagation(); const td = getSelection().anchorNode && (getSelection().anchorNode.nodeType === 1 ? getSelection().anchorNode : getSelection().anchorNode.parentElement).closest('td'); if (!td) return;
    const cells = [...n.querySelectorAll('td')]; let i = cells.indexOf(td) + (ev.shiftKey ? -1 : 1);
    if (i >= cells.length){ tableOp(e, () => { e.rows.push(Array(e.rows[0].length).fill('')); }, {r: e.rows.length, c: 0}); return; }
    i = clamp(i, 0, cells.length - 1); const nt = cells[i]; TSEL = {r1: +nt.dataset.r, r2: +nt.dataset.r, c1: +nt.dataset.c, c2: +nt.dataset.c, ar: +nt.dataset.r, ac: +nt.dataset.c}; paintSel(e); caretTo(nt, true); });
  n.addEventListener('paste', ev => {
    const txt = ev.clipboardData && ev.clipboardData.getData('text/plain'); if (!txt || !/[\t\n]/.test(txt.trim())) return; ev.preventDefault(); ev.stopPropagation();
    const grid = parseDelimited(txt); const r0 = TSEL ? TSEL.r1 : 0, c0 = TSEL ? TSEL.c1 : 0;
    tableOp(e, () => { const nc = Math.max(e.rows[0].length, c0 + grid[0].length); e.rows.forEach(r => { while (r.length < nc) r.push(''); });
      while (e.rows.length < r0 + grid.length) e.rows.push(Array(nc).fill('')); grid.forEach((row, i) => row.forEach((v, j) => { e.rows[r0 + i][c0 + j] = v; })); fitLater = true; }, {r: r0, c: c0});
  });
}
let fitLater = false;
const _startEdit = startEdit;
startEdit = function(id, ev){
  const e0 = byId(id); let hit = null;
  if (e0 && e0.type === 'table' && ev){ if (ev.cell) hit = ev.cell; else { const td = ev.target && ev.target.closest && ev.target.closest('#stage td[data-r]'); if (td) hit = {r: +td.dataset.r, c: +td.dataset.c}; } }
  _startEdit(id, ev); const e = byId(id);
  if (e && e.type === 'table'){ hookTable(e); const tn = tableNode(e);
    if (hit){ TSEL = {r1: hit.r, r2: hit.r, c1: hit.c, c2: hit.c, ar: hit.r, ac: hit.c, id}; caretTo(cellAt(tn, hit.r, hit.c), true); }
    else if (!TSEL || TSEL.id !== id){ TSEL = {r1: 0, r2: 0, c1: 0, c2: 0, ar: 0, ac: 0, id}; caretTo(cellAt(tn, 0, 0), true); }
    TSEL.id = id; paintSel(e); showCtx(e, 'table'); } };
const _finishEdit = finishEdit;
finishEdit = function(){ const id = editingId, e = id && byId(id), wasTable = e && e.type === 'table'; if (wasTable && CTX.kind === 'table') hideCtx(); _finishEdit();
  if (wasTable){ const n = tableNode(e); if (n){ const need = Math.ceil(n.offsetHeight + (e.pad || 0) * 2); if (need > e.h + 2 || fitLater){ e.h = need; fitLater = false; renderStage(); commit(); renderToolbar(); } } TSEL = null; } };
function shiftKeyed(e, axis, at, delta){
  // move cell styles, merges and column arrays when inserting (+1) or deleting (-1) a row/column
  const nc = {}; Object.entries(e.cells || {}).forEach(([k, v]) => { let [r, c] = k.split(',').map(Number); let p = axis === 'r' ? r : c;
    if (delta < 0 && p === at) return; if (p >= at + (delta < 0 ? 1 : 0)) p += delta; if (axis === 'r') r = p; else c = p; nc[r + ',' + c] = v; }); e.cells = nc;
  e.merge = (e.merge || []).map(m => { const s = axis === 'r' ? 'r' : 'c', z = axis === 'r' ? 'rs' : 'cs'; const o = Object.assign({}, m);
    if (delta > 0){ if (o[s] >= at) o[s]++; else if (o[s] + o[z] > at) o[z]++; }
    else { if (o[s] > at) o[s]--; else if (o[s] + o[z] > at){ o[z]--; if (o[z] < 1) return null; } }
    return o; }).filter(m => m && (m.rs > 1 || m.cs > 1));
  if (axis === 'c'){ ['colW', 'colAlign'].forEach(k => { if (e[k]){ if (delta > 0) e[k].splice(at, 0, k === 'colW' ? 1 : null); else e[k].splice(at, 1); } }); }
}
function tableOp(e, fn, focus){
  syncTable(e); fn(); editingId = null; renderStage(); commit(); renderInspector();
  _startEdit(e.id); hookTable(e); const n = tableNode(e);
  if (focus){ const r = clamp(focus.r, 0, e.rows.length - 1), c = clamp(focus.c, 0, e.rows[0].length - 1); TSEL = {r1: r, r2: r, c1: c, c2: c, ar: r, ac: c, id: e.id}; caretTo(cellAt(n, r, c), true); }
  paintSel(e); showCtx(e, 'table');
}
function tableAction(a, e, btn){
  if (!TSEL) TSEL = {r1: 0, r2: 0, c1: 0, c2: 0, ar: 0, ac: 0, id: e.id}; const s = TSEL, nc = e.rows[0].length;
  const range = f => { for (let r = s.r1; r <= s.r2; r++) for (let c = s.c1; c <= s.c2; c++) f(r, c); };
  const cellSt = (r, c) => { e.cells = e.cells || {}; return e.cells[r + ',' + c] || (e.cells[r + ',' + c] = {}); };
  switch (a){
    case 'done': return finishEdit();
    case 'rowA': return tableOp(e, () => { e.rows.splice(s.r1, 0, Array(nc).fill('')); shiftKeyed(e, 'r', s.r1, 1); }, {r: s.r1, c: s.c1});
    case 'rowB': return tableOp(e, () => { e.rows.splice(s.r2 + 1, 0, Array(nc).fill('')); shiftKeyed(e, 'r', s.r2 + 1, 1); }, {r: s.r2 + 1, c: s.c1});
    case 'colL': return tableOp(e, () => { e.rows.forEach(r => r.splice(s.c1, 0, '')); shiftKeyed(e, 'c', s.c1, 1); }, {r: s.r1, c: s.c1});
    case 'colR': return tableOp(e, () => { e.rows.forEach(r => r.splice(s.c2 + 1, 0, '')); shiftKeyed(e, 'c', s.c2 + 1, 1); }, {r: s.r1, c: s.c2 + 1});
    case 'rowD': if (e.rows.length - (s.r2 - s.r1 + 1) < 1) return toast(t('tLastRow')); return tableOp(e, () => { for (let r = s.r2; r >= s.r1; r--){ e.rows.splice(r, 1); shiftKeyed(e, 'r', r, -1); } }, {r: s.r1, c: s.c1});
    case 'colD': if (nc - (s.c2 - s.c1 + 1) < 1) return toast(t('tLastCol')); return tableOp(e, () => { for (let c = s.c2; c >= s.c1; c--){ e.rows.forEach(r => r.splice(c, 1)); shiftKeyed(e, 'c', c, -1); } }, {r: s.r1, c: s.c1});
    case 'merge': if (s.r1 === s.r2 && s.c1 === s.c2) return toast(t('tSelectRange'));
      return tableOp(e, () => { const parts = []; range((r, c) => { const v = (e.rows[r][c] || '').trim(); if (v && v !== '<br>') parts.push(v); if (r !== s.r1 || c !== s.c1) e.rows[r][c] = ''; }); e.rows[s.r1][s.c1] = parts.join(' ');
        e.merge = (e.merge || []).filter(m => m.r + m.rs - 1 < s.r1 || m.r > s.r2 || m.c + m.cs - 1 < s.c1 || m.c > s.c2); e.merge.push({r: s.r1, c: s.c1, rs: s.r2 - s.r1 + 1, cs: s.c2 - s.c1 + 1}); }, {r: s.r1, c: s.c1});
    case 'split': return tableOp(e, () => { e.merge = (e.merge || []).filter(m => !(s.r1 >= m.r && s.r1 < m.r + m.rs && s.c1 >= m.c && s.c1 < m.c + m.cs)); }, {r: s.r1, c: s.c1});
    case 'aL': case 'aC': case 'aR': { const al = {aL: 'left', aC: 'center', aR: 'right'}[a];
      if (s.r1 === 0 && s.r2 === e.rows.length - 1 || (s.r1 === s.r2 && s.c1 === s.c2 && false)) { e.colAlign = e.colAlign || Array(nc).fill(null); for (let c = s.c1; c <= s.c2; c++) e.colAlign[c] = al; }
      return tableOp(e, () => range((r, c) => { cellSt(r, c).align = al; }), {r: s.ar, c: s.ac}); }
    case 'bold': { let all = true; range((r, c) => { if (!(e.cells && e.cells[r + ',' + c] && e.cells[r + ',' + c].bold)) all = false; }); return tableOp(e, () => range((r, c) => { cellSt(r, c).bold = !all; }), {r: s.ar, c: s.ac}); }
    case 'cfill': { const r = btn.getBoundingClientRect(), pal = MK.palette(doc, view.dark);
      return showMenu([{l: t('none'), a: () => tableOp(e, () => range((rr, cc) => { delete cellSt(rr, cc).fill; delete cellSt(rr, cc).color; }), {r: s.ar, c: s.ac})},
        ...['accent', 'accent2', 'surface', 'surface2', 'inv', 'text3'].map(k => ({l: `<i class="sdot" style="background:${pal[k]}"></i>${k}`, a: () => tableOp(e, () => range((rr, cc) => { const o = cellSt(rr, cc); o.fill = k; o.color = {accent: 'onAccent', inv: 'onInv', text3: 'bg'}[k] || null; if (!o.color) delete o.color; }), {r: s.ar, c: s.ac})}))], r.left, r.bottom + 4); }
    case 'sortA': case 'sortD': { const dir = a === 'sortA' ? 1 : -1, c = s.ac, start = e.header ? 1 : 0, end = e.footer && e.rows.length > 1 ? e.rows.length - 1 : e.rows.length;
      if ((e.merge || []).length) return toast(t('tSortMerged'));
      return tableOp(e, () => { const txt = v => String(v).replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').trim(), num = v => { const x = parseFloat(txt(v).replace(/\s/g, '').replace(',', '.').replace(/[^\d.+-]/g, '')); return isNaN(x) ? null : x; };
        const body = e.rows.slice(start, end); body.sort((A, B) => { const a1 = num(A[c]), b1 = num(B[c]); return (a1 != null && b1 != null ? a1 - b1 : txt(A[c]).localeCompare(txt(B[c]))) * dir; }); e.rows.splice(start, body.length, ...body); e.cells = {}; }, {r: s.ar, c}); }
  }
}
// pasting tab-separated text on the canvas creates a table
addEventListener('paste', ev => {
  if (mode !== 'edit' || editingId || !doc) return; const a = document.activeElement; if (a && (['INPUT', 'TEXTAREA'].includes(a.tagName) || a.isContentEditable)) return;
  const txt = ev.clipboardData && ev.clipboardData.getData('text/plain'); if (!txt || !txt.includes('\t') || !txt.includes('\n') || (ev.clipboardData.files && ev.clipboardData.files.length)) return;
  const rows = parseDelimited(txt); if (rows.length < 2 || rows[0].length < 2) return; ev.preventDefault(); ev.stopImmediatePropagation();
  const e = mkTableSized(rows.length, rows[0].length, rows, true); addEls([e]); setTimeout(() => { fitTableHeight(e); renderStage(); commit(); }, 50); toast(t('tablePasted'));
}, true);

/* insert panel: video + table picker + data */
const _renderInsert = renderInsert;
renderInsert = function(){ _renderInsert(); const box = $('#p-insert'); if (!box) return;
  const tb = box.querySelector('[data-ins="table"]'); if (tb){ tb.addEventListener('click', ev => { ev.stopImmediatePropagation(); tablePicker(tb); }, true); tb.insertAdjacentHTML('afterend', `<button class="it" data-ins="csv" data-tip="tableFromData">${IC.csv}<span>${t('tableData')}</span></button>`); box.querySelector('[data-ins="csv"]').onclick = () => tableDataDialog(); }
  const im = box.querySelector('[data-ins="image"]'); if (im && !box.querySelector('[data-ins="video"]')){ im.insertAdjacentHTML('afterend', `<button class="it" data-ins="video">${IC.video}<span>${t('video')}</span></button>`); box.querySelector('[data-ins="video"]').onclick = () => pickVideo(); }
};
renderInsert();
applyV3Text();
window.__v3 = {saveProject, confirmDiscard, isDirty, tablePicker, tableDataDialog, mkTableSized, importVideo, showCtx, hideCtx, get CTX(){ return CTX; }, get TSEL(){ return TSEL; }, set TSEL(v){ TSEL = v; }, tableAction, setPdfPage, EXP, markSaved};

/* reliable double-click: Chrome drops the native dblclick in some pointer-capture cases (e.g. on table cells),
   so detect the second press ourselves and swallow the native event if it arrives afterwards */
let lastDown = {t: 0, x: 0, y: 0, id: null}, synthAt = 0;
vp.addEventListener('pointerdown', ev => {
  if (mode !== 'edit' || ev.button !== 0 || !['select', 'direct'].includes(tool) || spaceDown) return;
  const n = elAt(ev), id = n && n.dataset.id, now = performance.now();
  if (id && id === lastDown.id && now - lastDown.t < 450 && Math.hypot(ev.clientX - lastDown.x, ev.clientY - lastDown.y) < 6){
    lastDown.t = 0; if (editingId === id) return; const e = byId(id); if (!e || e.locked) return;
    synthAt = now; const cx = ev.clientX, cy = ev.clientY, tdh = document.elementsFromPoint(cx, cy).find(x => x.tagName === 'TD' && x.dataset.r != null && x.closest('#stage')), cell = tdh ? {r: +tdh.dataset.r, c: +tdh.dataset.c} : null;
    setTimeout(() => {
      if (['text', 'button', 'counter', 'table'].includes(e.type)) startEdit(e.id, {clientX: cx, clientY: cy, cell, target: document.elementFromPoint(cx, cy)});
      else if (['image', 'video', 'carousel', 'compare'].includes(e.type)){ setSel([e.id]); showCtx(e); }
      else if (e.type === 'path'){ setSel([e.id]); pathEditId = e.id; drawOverlay(); toast(t('pathEditHint')); }
    }, 0);
  } else lastDown = {t: now, x: ev.clientX, y: ev.clientY, id};
}, true);
__synthAt = () => synthAt;
