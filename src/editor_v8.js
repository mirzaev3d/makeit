/* ==================================================================
   MakeIt v8 · image organizer, map tools & animations, dockable panels,
   layered PDF export, PPTX animations and transitions
   ================================================================== */
SNAPKEYS.push('folders', 'assetMeta', '_aids');
const VAULT = {};
const _snap8 = snap; snap = function(){ if (doc) doc._aids = Object.keys(doc.assets || {}); return _snap8(); };
const _restore8 = restore; restore = function(i, at){ _restore8(i, at); if (!doc || !doc._aids) return; const want = new Set(doc._aids); let ch = false;
  want.forEach(id => { if (!doc.assets[id] && VAULT[id]){ doc.assets[id] = VAULT[id]; MK.addAsset(id, VAULT[id]); ch = true; } });
  Object.keys(doc.assets).forEach(id => { if (!want.has(id)){ VAULT[id] = doc.assets[id]; delete doc.assets[id]; ch = true; } });
  if (ch){ renderStage(); renderPages(); renderImages(); } };
Object.assign(IC, {target: P('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>'), dotsV: P('<circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/>'),
  cog: P('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
  satellite: P('<path d="m13 7 4-4 4 4-4 4zM3 17l4-4 4 4-4 4zM9.5 9.5l5 5"/><path d="M14 21a7 7 0 0 0 7-7"/>'), stripB: P('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 15h18"/>')});

/* ======================= image organizer ======================= */
const ORG = Object.assign({f: 'all', q: '', size: 'm', sort: 'new'}, (() => { try { const o = JSON.parse(localStorage.getItem('makeit-org') || '{}'); return {size: o.size || 'm', sort: o.sort || 'new'}; } catch(e){ return {}; } })());
const orgSave = () => { try { localStorage.setItem('makeit-org', JSON.stringify({size: ORG.size, sort: ORG.sort})); } catch(e){} };
const SEL_A = new Set(); let ORG_KNOWN = null;
const isLibAsset = id => !/~p$/.test(id);
const akind = id => /^m3d/.test(id) ? '3d' : /^aud/.test(id) ? 'audio' : MK.isVid(id) ? 'video' : 'image';
const ameta = id => { doc.assetMeta = doc.assetMeta || {}; return doc.assetMeta[id] || (doc.assetMeta[id] = {}); };
const aname = id => (doc.assetMeta && doc.assetMeta[id] && doc.assetMeta[id].name) || id;
const afolder = id => { const f = doc.assetMeta && doc.assetMeta[id] && doc.assetMeta[id].folder; return f && (doc.folders || []).some(x => x.id === f) ? f : ''; };
const asz = id => { const d = doc.assets[id]; return typeof d === 'string' && d.startsWith('data:') ? Math.round(d.length * 0.75) : 0; };
const fmtB = n => n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : n ? Math.round(n / 1024) + ' KB' : '';
function assetUse(){
  const c = {}, walk = v => { if (!v) return; if (typeof v === 'string'){ if (doc.assets[v]) c[v] = (c[v] || 0) + 1; return; } if (Array.isArray(v)) return v.forEach(walk); if (typeof v === 'object') Object.keys(v).forEach(k => { if (k !== 'html' && k !== 'id') walk(v[k]); }); };
  [...doc.pages.flatMap(p => p.elements), ...doc.master.elements].forEach(walk); doc.pages.forEach(p => Object.keys(p).forEach(k => k !== 'elements' && k !== 'id' && walk(p[k])));
  Object.keys(c).forEach(id => { if (c[id + '~p'] == null && doc.assets[id + '~p']) c[id + '~p'] = c[id]; }); return c;
}
async function deleteAssets(ids){
  if (!ids.length) return; const use = assetUse(), n = ids.reduce((s, id) => s + (use[id] || 0), 0);
  if (!await ask((n ? t('orgDelUsed') : t('orgDel')).replace('{n}', ids.length).replace('{u}', n), [t('delete'), t('cancel')])) return;
  const kill = new Set(); ids.forEach(id => { kill.add(id); kill.add(id + '~p'); });
  const strip = o => Object.keys(o).forEach(k => { const v = o[k]; if (typeof v === 'string' && kill.has(v)) o[k] = null; else if (Array.isArray(v)) o[k] = v.filter(x => !(typeof x === 'string' && kill.has(x))).map(x => { if (x && typeof x === 'object') strip(x); return x; }); else if (v && typeof v === 'object' && k !== 'html') strip(v); });
  [...doc.pages.flatMap(p => p.elements), ...doc.master.elements].forEach(strip);
  kill.forEach(id => { if (doc.assets[id]) VAULT[id] = doc.assets[id]; delete doc.assets[id]; if (doc.assetMeta) delete doc.assetMeta[id]; }); ids.forEach(id => SEL_A.delete(id));
  renderStage(); renderPages(); renderInspector(); commit(); renderImages(); toast(t('orgDeleted').replace('{n}', ids.length));
}
async function newFolder(moveIds){ const n = await prompt_(t('orgFolderName'), t('orgFolder') + ' ' + ((doc.folders || []).length + 1)); if (!n) return null;
  const f = {id: uid('f'), name: n.trim().slice(0, 40)}; doc.folders = [...(doc.folders || []), f]; if (moveIds) moveTo(moveIds, f.id, true); commit(); renderImages(); return f.id; }
function moveTo(ids, fid, quiet){ ids.forEach(id => { ameta(id).folder = fid || null; }); SEL_A.clear(); if (!quiet){ commit(); renderImages(); toast(t('orgMoved').replace('{n}', ids.length)); } }
async function renameFolder(fid){ const f = (doc.folders || []).find(x => x.id === fid); if (!f) return; const n = await prompt_(t('orgFolderName'), f.name); if (!n) return; f.name = n.trim().slice(0, 40); commit(); renderImages(); }
async function deleteFolder(fid){ const f = (doc.folders || []).find(x => x.id === fid); if (!f) return; if (!await ask(t('orgDelFolder').replace('{f}', f.name), [t('delete'), t('cancel')])) return;
  doc.folders = doc.folders.filter(x => x.id !== fid); Object.values(doc.assetMeta || {}).forEach(m => { if (m.folder === fid) m.folder = null; }); if (ORG.f === fid) ORG.f = 'all'; commit(); renderImages(); }
async function renameAsset(id){ const n = await prompt_(t('rename'), aname(id)); if (n == null) return; ameta(id).name = n.trim().slice(0, 80) || null; commit(); renderImages(); }
async function useAsset(id){
  const ak = akind(id); if (ak === '3d'){ const e = mkModel(null, {asset: id, fmt: ameta(id).fmt || 'glb', name: aname(id)}); addEls([e]); await makePoster(e); renderStage(); commit(); setSel([e.id]); return; }
  if (ak === 'audio'){ const e = mkAudio({asset: id, title: aname(id) === id ? t('audioTitle') : aname(id).replace(/\.[^.]+$/, '')}); addEls([e]); setSel([e.id]); return; }
  const s = selEls(), tgt = s.length === 1 && ['image', 'carousel', 'compare', 'gallery', 'video'].includes(s[0].type) ? s[0] : null;
  if (MK.isVid(id)){ if (tgt && tgt.type !== 'image') assignAsset(tgt, id, 'b'); else { const e = mkVideo(center(960, 540), {asset: id, poster: doc.assets[id + '~p'] ? id + '~p' : null}); addEls([e]); setSel([e.id]); } }
  else if (tgt && tgt.type !== 'video') assignAsset(tgt, id, 'b'); else { const n = await natSize(id); addEls([mkImage(id, fitBox(n.w, n.h))]); }
  renderInspector();
}
const SRC8 = () => [['lib', t('it_lib')], ['stock', t('stocks')], ['drive', 'Google Drive'], ['ri', 'React Icons'], ['pdf', 'PDF']];
const _renderImages8 = renderImages;
renderImages = function(){
  const p = $('#p-images'); if (!p || !doc) return;
  if (!['lib', 'ri', 'pdf', 'stock', 'drive'].includes(window.__imgSrc || 'lib')) window.__imgSrc = 'lib';
  const cur = window.__imgSrc || 'lib';
  if (cur === 'stock') return stockPanel(p); if (cur === 'drive') return drivePanel(p);
  if (cur !== 'lib'){ _renderImages8(); const s = p.querySelector('select[data-k="imgSrc"]'); if (s){ s.innerHTML = SRC8().map(([k, l]) => `<option value="${k}" ${k === cur ? 'selected' : ''}>${l}</option>`).join(''); } return; }
  organizer(p);
};
function organizer(p){
  const use = assetUse(), all = Object.keys(doc.assets).filter(isLibAsset), folders = doc.folders || [], order = Object.keys(doc.assets);
  if (ORG_KNOWN && ORG.pendF){ all.filter(id => !ORG_KNOWN.has(id)).forEach(id => { if (folders.some(f => f.id === ORG.pendF)) ameta(id).folder = ORG.pendF; }); }
  ORG_KNOWN = new Set(all); ORG.pendF = null;
  if (!['all', 'none', 'unused', 'lib'].includes(ORG.f) && !folders.some(f => f.id === ORG.f)) ORG.f = 'all';
  let list = ORG.f === 'lib' ? [] : all.filter(id => ORG.f === 'all' ? true : ORG.f === 'none' ? !afolder(id) : ORG.f === 'unused' ? !use[id] : afolder(id) === ORG.f);
  list.sort(ORG.sort === 'name' ? (a, b) => aname(a).localeCompare(aname(b)) : ORG.sort === 'size' ? (a, b) => asz(b) - asz(a) : ORG.sort === 'old' ? (a, b) => order.indexOf(a) - order.indexOf(b) : (a, b) => order.indexOf(b) - order.indexOf(a));
  const unused = all.filter(id => !use[id]);
  const chip = (k, label, n, ic) => `<button class="fchip ${ORG.f === k ? 'on' : ''} ${folders.some(f => f.id === k) || k === 'none' ? 'dz' : ''}" data-fk="${k}">${ic ? IC[ic] : ''}<span>${esc(label)}</span>${n != null ? `<em>${n}</em>` : ''}</button>`;
  p.innerHTML = `<div class="r srcsel"><label>${t('source')}</label>${sel_('imgSrc', 'lib', SRC8())}</div>
    <div class="orgtop"><button class="up" id="upBtn">${IC.upload}<span>${t('uploadImg')}</span></button><button class="tb orgcog ${ORG.set ? 'on' : ''}" id="orgCog" data-tip="orgSettings">${IC.cog}</button></div>
    ${ORG.set ? `<div class="orgset"><div class="urlrow"><input id="urlIn" placeholder="https://…/image.jpg"><button class="btn" id="urlAdd">${IC.plus}</button></div>
      <div class="r"><label>${t('maxSize')}</label>${sel_('imgMax', IMGQ.max, [[1600, '1600 px'], [2400, '2400 px'], [3600, '3600 px'], [99999, t('original')]])}</div>
      <div class="r"><label>${t('jpgQ')}</label>${sel_('imgQ', IMGQ.q, [[0.7, '70%'], [0.8, '80%'], [0.88, '88%'], [0.95, '95%']])}</div></div>` : ''}
    <div class="fchips">${chip('all', t('org_all'), all.length)}${chip('none', t('org_none'), all.filter(id => !afolder(id)).length)}${folders.map(f => chip(f.id, f.name, all.filter(id => afolder(id) === f.id).length, 'folder')).join('')}${chip('unused', t('org_unused'), unused.length)}${chip('lib', t('org_lib'), null)}<button class="fchip add" id="fNew" data-tip="orgNewFolder">${IC.plus}</button></div>
    <div class="orgbar"><input class="in-t" id="orgQ" placeholder="${t('orgSearch')}" value="${esc(ORG.q)}">${sel_('orgSort', ORG.sort, [['new', t('org_new')], ['old', t('org_old')], ['name', t('org_name')], ['size', t('org_size')]])}<div class="seg sz">${['s', 'm', 'l'].map(k => `<button data-sz="${k}" class="${ORG.size === k ? 'on' : ''}">${k.toUpperCase()}</button>`).join('')}</div></div>
    ${SEL_A.size ? `<div class="orgsel"><b>${SEL_A.size}</b><span>${t('orgSelected')}</span><button class="btn" id="sMove">${IC.folder}${t('orgMove')}</button><button class="btn" id="sDel" data-tip="delete">${IC.trash}</button><button class="btn" id="sClr" data-tip="orgClearSel">${IC.close}</button></div>` : ''}
    ${ORG.f === 'unused' && unused.length ? `<button class="btn danger wide" id="delUnused">${IC.trash}${t('orgDelUnused').replace('{n}', unused.length)}</button>` : ''}
    <div class="imgs org s-${ORG.size}" id="orgGrid"></div>${!list.length && ORG.f !== 'lib' ? `<p class="hint">${all.length ? t('orgEmpty') : t('orgNone')}</p>` : ''}<div id="orgLib"></div><p class="hint">${t('orgHint')}</p>`;
  const g = $('#orgGrid');
  g.innerHTML = list.map(id => { const ak = akind(id), v = ak === 'video', src = v ? (MK.posterOf(id) || '') : ak === 'image' ? MK.url(id) : '';
    return `<div class="im ot ${SEL_A.has(id) ? 'sel' : ''}" draggable="true" data-a="${esc(id)}" title="${esc(aname(id))}${asz(id) ? ' · ' + fmtB(asz(id)) : ''}">${src ? `<img src="${src}" loading="lazy" alt="">` : ''}${v ? '<b class="vb">▶</b>' : ak !== 'image' ? `<span class="akd">${ak === '3d' ? IC.box3d : IC.music}</span>` : ''}<i class="use ${use[id] ? 'on' : ''}" title="${use[id] ? t('orgUsed').replace('{n}', use[id]) : t('orgUnusedOne')}"></i><span class="nm">${esc(aname(id))}</span><span class="oa"><button data-oa="ren" data-tip="rename">${IC.pencil}</button><button data-oa="del" data-tip="delete">${IC.trash}</button></span><span class="ck">${IC.check}</span></div>`; }).join('');
  // built-in library
  if (ORG.f === 'all' || ORG.f === 'lib'){ const L = $('#orgLib');
    const sect = (title, ids) => { if (!ids.length) return; L.insertAdjacentHTML('beforeend', `<div class="h5">${title}</div><div class="imgs org s-${ORG.size}">${ids.map(id => `<div class="im" draggable="true" data-lib="${id}"><img src="${MK.url(id)}" loading="lazy" alt=""></div>`).join('')}</div>`); };
    sect(t('artPresets'), Object.keys(LIB).filter(k => k.startsWith('art_'))); sect(t('photos'), Object.keys(LIB).filter(k => !/^(art|mk)_/.test(k)));
    L.querySelectorAll('[data-lib]').forEach(d => { d.ondragstart = ev => { ev.dataTransfer.setData('text/x-asset', d.dataset.lib); ev.dataTransfer.effectAllowed = 'copy'; }; d.onclick = () => useAsset(d.dataset.lib); }); }
  // events
  p.querySelector('select[data-k="imgSrc"]').onchange = ev => { window.__imgSrc = ev.target.value; renderImages(); };
  $('#upBtn').onclick = () => { ORG.pendF = folders.some(f => f.id === ORG.f) ? ORG.f : null; pickImage(null); };
  $('#orgCog').onclick = () => { ORG.set = !ORG.set; renderImages(); };
  if (ORG.set){ p.querySelectorAll('.orgset select').forEach(s => s.onchange = () => { IMGQ[s.dataset.k === 'imgMax' ? 'max' : 'q'] = +s.value; LS('makeit-imgq', JSON.stringify(IMGQ)); });
    $('#urlAdd').onclick = async () => { const u = $('#urlIn').value.trim(); if (!/^https?:\/\//i.test(u)) return toast(t('badUrl')); ORG.pendF = folders.some(f => f.id === ORG.f) ? ORG.f : null; await importRemote({url: u}, null, null); }; }
  $('#orgQ').oninput = ev => { ORG.q = ev.target.value; const q = ORG.q.toLowerCase(); p.querySelectorAll('.ot').forEach(d => d.style.display = !q || aname(d.dataset.a).toLowerCase().includes(q) ? '' : 'none'); };
  $('#orgQ').dispatchEvent(new Event('input'));
  p.querySelector('select[data-k="orgSort"]').onchange = ev => { ORG.sort = ev.target.value; orgSave(); renderImages(); };
  p.querySelectorAll('[data-sz]').forEach(b => b.onclick = () => { ORG.size = b.dataset.sz; orgSave(); renderImages(); });
  $('#fNew').onclick = () => newFolder(SEL_A.size ? [...SEL_A] : null);
  p.querySelectorAll('.fchip[data-fk]').forEach(c => { const k = c.dataset.fk, isF = folders.some(f => f.id === k);
    c.onclick = () => { ORG.f = k; renderImages(); };
    if (isF){ c.ondblclick = () => renameFolder(k); c.oncontextmenu = ev => { ev.preventDefault(); showMenu([{l: t('rename'), ic: 'pencil', a: () => renameFolder(k)}, {l: t('delete'), ic: 'trash', a: () => deleteFolder(k)}], ev.clientX, ev.clientY); }; }
    if (isF || k === 'none'){ c.ondragover = ev => { if ([...ev.dataTransfer.types].includes('text/x-orgids')){ ev.preventDefault(); c.classList.add('drop'); } }; c.ondragleave = () => c.classList.remove('drop');
      c.ondrop = ev => { ev.preventDefault(); c.classList.remove('drop'); try { moveTo(JSON.parse(ev.dataTransfer.getData('text/x-orgids')), k === 'none' ? null : k); } catch(e){} }; } });
  const sm = $('#sMove'); if (sm) sm.onclick = () => { const r = sm.getBoundingClientRect(); showMenu([{l: t('org_none'), a: () => moveTo([...SEL_A], null)}, ...folders.map(f => ({l: f.name, ic: 'folder', a: () => moveTo([...SEL_A], f.id)})), '-', {l: t('orgNewFolder') + '…', ic: 'plus', a: () => newFolder([...SEL_A])}], r.left, r.bottom + 4); };
  const sd = $('#sDel'); if (sd) sd.onclick = () => deleteAssets([...SEL_A]);
  const sc = $('#sClr'); if (sc) sc.onclick = () => { SEL_A.clear(); renderImages(); };
  const du = $('#delUnused'); if (du) du.onclick = () => deleteAssets(unused);
  g.querySelectorAll('.ot').forEach(d => { const id = d.dataset.a;
    d.ondragstart = ev => { const ids = SEL_A.has(id) ? [...SEL_A] : [id]; ev.dataTransfer.setData('text/x-asset', id); ev.dataTransfer.setData('text/x-orgids', JSON.stringify(ids)); ev.dataTransfer.effectAllowed = 'copyMove'; };
    d.onclick = ev => { const b = ev.target.closest('[data-oa]'); if (b){ ev.stopPropagation(); return b.dataset.oa === 'ren' ? renameAsset(id) : deleteAssets([id]); }
      if (ev.shiftKey || ev.ctrlKey || ev.metaKey || SEL_A.size || ev.target.closest('.ck')){ SEL_A.has(id) ? SEL_A.delete(id) : SEL_A.add(id); renderImages(); return; } useAsset(id); };
    d.ondblclick = ev => { if (ev.target.closest('.nm')) renameAsset(id); };
    d.oncontextmenu = ev => { ev.preventDefault(); const ids = SEL_A.has(id) ? [...SEL_A] : [id];
      showMenu([{l: t('orgInsert'), ic: 'plus', a: () => useAsset(id)}, {l: t('rename') + '…', ic: 'pencil', a: () => renameAsset(id)}, {l: SEL_A.has(id) ? t('orgUnselect') : t('orgSelect'), ic: 'check', a: () => { SEL_A.has(id) ? SEL_A.delete(id) : SEL_A.add(id); renderImages(); }},
        {l: t('orgMove'), ic: 'folder', sub: [{l: t('org_none'), a: () => moveTo(ids, null)}, ...folders.map(f => ({l: f.name, chk: afolder(id) === f.id, a: () => moveTo(ids, f.id)})), '-', {l: t('orgNewFolder') + '…', a: () => newFolder(ids)}]}, '-', {l: t('delete'), ic: 'trash', a: () => deleteAssets(ids)}], ev.clientX, ev.clientY); }; });
}
// new uploads made while a folder is open land in it
const _pickImage8 = pickImage; pickImage = function(a){ if (!ORG.pendF && folders8().some(f => f.id === ORG.f)) ORG.pendF = ORG.f; return _pickImage8.apply(this, arguments); };
const folders8 = () => (doc && doc.folders) || [];

/* ======================= maps: tools, navigator, animations ======================= */
const MAP_PRESETS = [['google', 'm', 'map', 'Google Map'], ['google', 'k', 'satellite', 'Google Satellite'], ['osm', '', 'map', 'OpenStreetMap'], ['sat', '', 'satellite', 'Esri Satellite'], ['hybrid', '', 'satellite', 'Esri Hybrid'], ['dark', '', 'map', 'Carto Dark'], ['light', '', 'map', 'Carto Light'], ['topo', '', 'map', 'OpenTopoMap'], ['yandex', 'map', 'map', 'Yandex'], ['2gis', '', 'map', '2GIS']];
function mkMap8(provider, mtype){ const e = mkMap(provider); Object.assign(e, {provider, mtype: mtype || null, pitch: provider === '2gis' ? 45 : 0, zoom: 15, mapAnim: {type: 'none', dur: 10, int: 1, loop: 'once'}}); if (provider !== '2gis') delete e.key; return e; }
function addMap(provider, mtype){ const e = mkMap8(provider, mtype); addEls([e]); setSel([e.id]); }
async function nominatim(q){ const j = await (await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=5&q=${encodeURIComponent(q)}`)).json(); return (j || []).map(r => ({lat: +(+r.lat).toFixed(6), lng: +(+r.lon).toFixed(6), name: r.display_name})); }
function mapNavigator(e){
  const d = $('#dlg'), b = d.querySelector('.box'); b.classList.add('wide');
  const W = Math.min(720, innerWidth * 0.86), sc = W / e.w, vE = Object.assign(clone(e), {provider: MK.tileProv(e), mapAnim: null});
  b.innerHTML = `<h3>${IC.map}${t('mapNavigator')}</h3><div class="urlrow"><input class="in-t" id="nvQ" placeholder="${t('mapSearchPh')}"><button class="btn" id="nvGo">${IC.search}</button></div><div class="nvres" id="nvRes"></div>
    <div class="nvwrap" style="width:${W}px;height:${Math.round(e.h * sc)}px"><div class="nvhost" style="width:${e.w}px;height:${e.h}px;transform:scale(${sc})"><div class="mk-map2"><div class="mk-mapa"></div></div></div></div>
    <div class="r nvbar"><label class="rad"><input type="checkbox" id="nvPin">${t('mapClickPin')}</label><button class="btn" id="nvClr">${t('mapClearPins')}</button><span class="hint" id="nvInfo" style="margin:0 0 0 auto"></span></div>
    ${MK.MAPP[e.provider] && (MK.MAPP[e.provider].embed || e.provider === '2gis') ? `<p class="hint">${t('mapNavEmbed')}</p>` : ''}
    <div class="acts"><button class="btn" data-x="c">${t('cancel')}</button><button class="btn pri" data-x="ok">${t('mapUseView')}</button></div>`;
  d.classList.add('on'); const host = b.querySelector('.nvhost'), info = b.querySelector('#nvInfo');
  const nav = MK.mapInteract(host, vE, v => { info.textContent = `${v.lat.toFixed(5)}, ${v.lng.toFixed(5)} · z${(+v.zoom).toFixed(2)}`; },
    {onClick: (pt, v, draw) => { if (!b.querySelector('#nvPin').checked) return; vE.markers = [...(vE.markers || []), {lat: +pt.lat.toFixed(6), lng: +pt.lng.toFixed(6), label: ''}]; draw(); }});
  nav.draw();
  const go = async () => { const q = b.querySelector('#nvQ').value.trim(); if (!q) return; const R_ = b.querySelector('#nvRes'); R_.innerHTML = `<span class="hint">${t('searching')}</span>`;
    try { const res = await nominatim(q); R_.innerHTML = res.map((r, i) => `<button data-i="${i}">${esc(r.name)}</button>`).join('') || `<span class="hint">${t('noResults')}</span>`;
      R_.querySelectorAll('button').forEach(x => x.onclick = () => { const r = res[+x.dataset.i]; vE.markers = [{lat: r.lat, lng: r.lng, label: r.name.split(',')[0]}]; nav.set({lat: r.lat, lng: r.lng, zoom: Math.max(15, nav.view.zoom)}); R_.innerHTML = ''; }); }
    catch(err){ R_.innerHTML = `<span class="hint warn">${t('netFail')}</span>`; } };
  b.querySelector('#nvGo').onclick = go; b.querySelector('#nvQ').onkeydown = ev => { if (ev.key === 'Enter') go(); };
  b.querySelector('#nvClr').onclick = () => { vE.markers = []; nav.draw(); };
  const close = () => { nav.dispose && nav.dispose(); d.classList.remove('on'); b.classList.remove('wide'); };
  b.onclick = ev => { const x = ev.target.closest('[data-x]'); if (!x) return; if (x.dataset.x === 'ok'){ const v = nav.view; Object.assign(e, {lat: +v.lat.toFixed(6), lng: +v.lng.toFixed(6), zoom: +(+v.zoom).toFixed(2), markers: vE.markers || []}); if (e.provider === '2gis') e.poster = null; renderStage(); commit(); renderInspector(); } close(); };
}
function previewMapAnim(e){ const n = $(`#stage [data-id="${e.id}"]`); if (!n) return; const an = MK.mapAnimate(n, e, 0); if (!an) return; const ms = Math.min(15000, ((e.mapAnim.dur ?? 8) + (e.mapAnim.delay || 0)) * 1000 + 200); setTimeout(() => an.cancel(), ms); }
const _renderDesign8 = renderDesign;
renderDesign = function(){
  _renderDesign8(); const list = selEls(); if (list.length !== 1 || list[0].type !== 'map') return; const e = list[0], p = $('#p-design'), A = e.mapAnim || {type: 'none'}, pv = e.provider || 'osm';
  const sec = document.createElement('div'); sec.className = 'sec';
  sec.innerHTML = `<div class="h5">${IC.map}${t('mapEl')}</div>
    <div class="mprov">${MAP_PRESETS.map(([k, mt, ic, l]) => `<button class="${pv === k && (!mt || (e.mtype || (k === 'google' ? 'm' : 'map')) === mt) ? 'on' : ''}" data-mp="${k}" data-mt="${mt}">${IC[ic] || IC.map}<span>${l}</span></button>`).join('')}</div>
    ${pv === 'google' ? field(t('mapType'), seg('mtype', e.mtype || 'm', [['m', t('mt_map')], ['k', t('mt_sat')], ['h', t('mt_hyb')], ['p', t('mt_ter')]])) : ''}
    ${pv === 'yandex' ? field(t('mapType'), seg('mtype', e.mtype || 'map', [['map', t('mt_map')], ['sat', t('mt_sat')], ['skl', t('mt_hyb')]])) : ''}
    <div class="urlrow"><input class="in-t" id="mapQ" placeholder="${t('mapSearchPh')}"><button class="btn" id="mapGo">${IC.search}</button></div><div class="nvres" id="mapRes"></div>
    <button class="pb wide" data-m8="nav">${IC.target}${t('mapNavigator')}</button>
    ${field(t('lat'), inp('lat', e.lat, '', 'number'))}${field(t('lng'), inp('lng', e.lng, '', 'number'))}${field(t('mapZoom'), rng('zoom', e.zoom || 14, 2, 20, 0.25))}
    ${field(t('mapTitle'), inp('title', e.title || ''))}${field(t('mapInteractive'), seg('interactive', e.interactive !== false, [[true, t('on')], [false, t('off')]]))}
    <div class="h6">${t('mapMarkers')}</div><div class="mklist">${(e.markers || []).map((m, i) => `<div class="mkr" data-i="${i}"><input type="color" data-mk="color" value="${m.color || '#e5484d'}"><input class="in-t" data-mk="label" value="${esc(m.label || '')}" placeholder="${t('mapLabel')}"><button class="btn" data-mk="go" data-tip="mapCenterHere">${IC.target}</button><button class="btn" data-mk="rm">${IC.close}</button></div>`).join('')}</div>
    <button class="pb wide" data-m8="pin">${IC.plus}${t('mapAddPin')}</button>
    ${pv === '2gis' ? `${field(t('mapMode'), seg('mapMode', (e.pitch || 0) > 0 ? '3d' : '2d', [['2d', '2D'], ['3d', '3D']]))}${(e.pitch || 0) > 0 ? field(t('mapPitch'), rng('pitch', e.pitch, 0, 60, 1)) : ''}${field(t('mapRotation'), rng('rotation', e.rotation || 0, -180, 180, 1))}
      <details class="keybox" ${e.key ? '' : 'open'}><summary>${IC.key2}MapGL API key</summary><input class="in-t" id="mapKey" value="${esc(e.key || LSK('2gis'))}"><p class="hint">${t('mapKeyHint')}</p></details>
      <div class="grid g2" style="margin-top:8px"><button class="pb" data-m8="snap">${IC.image}${t('mapSnap')}</button><button class="pb" data-m8="unsnap">${IC.restore}${t('mapClearSnap')}</button></div>` : ''}
    <p class="hint">${t('mapHint_' + (pv === 'google' || pv === 'yandex' ? 'embed' : pv === '2gis' ? '2gis' : 'tiles'))}</p>`;
  const sec2 = document.createElement('div'); sec2.className = 'sec';
  sec2.innerHTML = `<div class="h5">${IC.sparkle}${t('mapAnim')}</div><div class="manim">${Object.keys(MK.MAPANIM).map(k => `<button class="${(A.type || 'none') === k ? 'on' : ''}" data-ma="${k}">${t('ma_' + k)}</button>`).join('')}</div>
    ${A.type && A.type !== 'none' ? `${field(t('duration'), rng('ma_dur', A.dur ?? 8, 1, 40, 0.5))}${A.type !== 'orbit' ? field(t('intensity'), rng('ma_int', A.int ?? 1, 0.2, 2.5, 0.1)) : ''}${field(t('delay'), rng('ma_delay', A.delay || 0, 0, 10, 0.1))}
      ${field(t('mapLoop'), seg('ma_loop', A.loop || 'once', [['once', t('ml_once')], ['loop', t('ml_loop')], ['alternate', t('ml_alt')]]))}${field(t('easing'), sel_('ma_ease', A.ease || 'ease-in-out', [['ease-in-out', 'Ease in-out'], ['linear', 'Linear'], ['ease-out', 'Ease out'], ['ease-in', 'Ease in'], ['cubic-bezier(.22,1,.36,1)', 'Smooth']]))}
      <button class="pb wide" data-m8="play">${IC.play}${t('preview')}</button>` : ''}<p class="hint">${t('mapAnimHint')}</p>`;
  p.insertBefore(sec2, p.children[1] || null); p.insertBefore(sec, sec2);
  const setA = (k, v) => { e.mapAnim = Object.assign({type: 'none', dur: 10, int: 1, loop: 'once'}, e.mapAnim, {[k]: v}); };
  [sec, sec2].forEach(S => {
    S.querySelectorAll('input[type=range]').forEach(i => { i.oninput = () => { const k = i.dataset.k, v = +i.value; if (k.startsWith('ma_')) setA(k.slice(3), v); else { e[k] = v; if (pv === '2gis') e.poster = null; renderStage(); } const rv = S.querySelector(`[data-rv="${k}"]`); if (rv) rv.textContent = i.value; }; i.onchange = () => { commit(); if (i.dataset.k.startsWith('ma_')) renderStage(); }; });
    S.querySelectorAll('.seg button[data-k]').forEach(btn => btn.onclick = () => { const k = btn.dataset.k, v = btn.dataset.v;
      if (k === 'mapMode'){ e.pitch = v === '3d' ? 45 : 0; e.poster = null; } else if (k.startsWith('ma_')) setA(k.slice(3), v); else e[k] = v === 'true' ? true : v === 'false' ? false : v; renderStage(); commit(); renderInspector(); });
    S.querySelectorAll('select.in-s').forEach(s => s.onchange = () => { const k = s.dataset.k; if (k.startsWith('ma_')) setA(k.slice(3), s.value); else e[k] = s.value; renderStage(); commit(); });
  });
  bindFields(sec, e, () => { if (pv === '2gis') e.poster = null; renderStage(); });
  sec.querySelectorAll('[data-mp]').forEach(btn => btn.onclick = () => { e.provider = btn.dataset.mp; e.mtype = btn.dataset.mt || null; if (e.provider === '2gis'){ e.key = e.key || LSK('2gis'); e.pitch = e.pitch || 45; } e.poster = null; renderStage(); commit(); renderInspector(); });
  sec.querySelectorAll('.mkr').forEach(r => { const m = e.markers[+r.dataset.i];
    r.querySelectorAll('input').forEach(i => i.onchange = () => { m[i.dataset.mk] = i.value; renderStage(); commit(); });
    r.querySelectorAll('button').forEach(x => x.onclick = () => { if (x.dataset.mk === 'rm') e.markers.splice(+r.dataset.i, 1); else { e.lat = m.lat; e.lng = m.lng; } if (pv === '2gis') e.poster = null; renderStage(); commit(); renderInspector(); }); });
  const mq = sec.querySelector('#mapQ'), mres = sec.querySelector('#mapRes');
  const search = async () => { const q = mq.value.trim(); if (!q) return; if (pv === '2gis' && (e.key || LSK('2gis'))) return geocode(e, q); mres.innerHTML = `<span class="hint">${t('searching')}</span>`;
    try { const res = await nominatim(q); mres.innerHTML = res.map((r, i) => `<button data-i="${i}">${esc(r.name)}</button>`).join('') || `<span class="hint">${t('noResults')}</span>`;
      mres.querySelectorAll('button').forEach(x => x.onclick = () => { const r = res[+x.dataset.i]; Object.assign(e, {lat: r.lat, lng: r.lng, zoom: Math.max(e.zoom || 14, 15), markers: [{lat: r.lat, lng: r.lng, label: r.name.split(',')[0]}]}); e.poster = null; renderStage(); commit(); renderInspector(); }); }
    catch(err){ mres.innerHTML = `<span class="hint warn">${t('netFail')}</span>`; } };
  sec.querySelector('#mapGo').onclick = search; mq.onkeydown = ev => { if (ev.key === 'Enter') search(); };
  const mk = sec.querySelector('#mapKey'); if (mk) mk.onchange = () => { e.key = mk.value.trim(); LSK('2gis', e.key); commit(); };
  [sec, sec2].forEach(S => S.querySelectorAll('[data-m8]').forEach(btn => btn.onclick = () => { const a = btn.dataset.m8;
    if (a === 'nav') mapNavigator(e); if (a === 'pin'){ e.markers = [...(e.markers || []), {lat: +e.lat, lng: +e.lng, label: ''}]; renderStage(); commit(); renderInspector(); }
    if (a === 'snap') mapSnapshot(e); if (a === 'unsnap'){ e.poster = null; renderStage(); commit(); } if (a === 'play') previewMapAnim(e); }));
  sec2.querySelectorAll('[data-ma]').forEach(btn => btn.onclick = () => { setA('type', btn.dataset.ma); renderStage(); commit(); renderInspector(); if (btn.dataset.ma !== 'none') previewMapAnim(e); });
};
vp.addEventListener('dblclick', ev => { if (mode !== 'edit') return; const n = elAt(ev), e = n && byId(n.dataset.id); if (e && e.type === 'map'){ ev.stopImmediatePropagation(); mapNavigator(e); } }, true);
const _renderInsert8 = renderInsert;
renderInsert = function(){ _renderInsert8(); const box = $('#p-insert'); if (!box) return; box.querySelectorAll('[data-i7="2gis"],[data-i7="osm"]').forEach(x => x.remove()); if (box.querySelector('.ins8')) return;
  const h = document.createElement('div'); h.className = 'ins8';
  h.innerHTML = `<div class="h5">${t('maps')}</div><div class="ins">${MAP_PRESETS.map(([k, mt, ic, l]) => `<button data-mpi="${k}" data-mt="${mt}">${IC[ic] || IC.map}<span>${l}</span></button>`).join('')}</div>`;
  const i7 = box.querySelector('.ins7'); i7 ? i7.after(h) : box.appendChild(h);
  h.querySelectorAll('[data-mpi]').forEach(b => b.onclick = () => addMap(b.dataset.mpi, b.dataset.mt));
};
renderInsert();
MENUS.insert = (orig => () => orig().map(x => x && x.ic === 'map' ? {l: t('mapEl'), ic: 'map', sub: MAP_PRESETS.map(([k, mt, , l]) => ({l, a: () => addMap(k, mt)}))} : x))(MENUS.insert);

/* ======================= dockable panels ======================= */
const DOCK0 = {L: ['pages', 'layers', 'insert', 'images', 'ai'], R: ['design', 'motion', 'docu', 'links'], hid: ['links'], act: {L: 'pages', R: 'design'}};
const ALLT = [...DOCK0.L, ...DOCK0.R], INSP = ['design', 'motion', 'docu'];
let DOCK = (() => { try { const d = JSON.parse(localStorage.getItem('makeit-docks') || 'null'); if (d && d.L && d.R) return d; } catch(e){} return clone(DOCK0); })();
function fixDock(){ const seen = new Set(); ['L', 'R'].forEach(s => DOCK[s] = (DOCK[s] || []).filter(k => ALLT.includes(k) && !seen.has(k) && seen.add(k)));
  ALLT.forEach(k => { if (!seen.has(k)) { DOCK[DOCK0.L.includes(k) ? 'L' : 'R'].push(k); if (k === 'links') (DOCK.hid = DOCK.hid || []).push(k); } }); DOCK.hid = (DOCK.hid || []).filter(k => ALLT.includes(k)); DOCK.act = DOCK.act || {}; }
fixDock();
const saveDock = () => { try { localStorage.setItem('makeit-docks', JSON.stringify(DOCK)); } catch(e){} };
const sideOf = k => DOCK.L.includes(k) ? 'L' : 'R', barOf = s => $(s === 'L' ? '#ltabs' : '#rtabs'), boxOf = s => $(s === 'L' ? '#left' : '#insp'), tabBtn = k => $(`.tabs button[data-t="${k}"]`);
const tabLabel = k => t((DOCK0.L.includes(k) ? 'lt_' : 'rt_') + k);
const TICON = {pages: 'pages', layers: 'layers', insert: 'plus', images: 'image', ai: 'sparkle', design: 'design', motion: 'sparkle', docu: 'doc', links: 'link'};
function applyDock(){
  ['L', 'R'].forEach(s => { const bar = barOf(s), box = boxOf(s), end = bar.querySelector('.tbx');
    DOCK[s].forEach(k => { const b = tabBtn(k), pn = $('#p-' + k); if (b) bar.insertBefore(b, end); if (pn) box.appendChild(pn); if (b) b.style.display = DOCK.hid.includes(k) ? 'none' : ''; });
    const vis = DOCK[s].filter(k => !DOCK.hid.includes(k)); if (!vis.includes(DOCK.act[s])) DOCK.act[s] = vis[0] || null;
    DOCK[s].forEach(k => { const on = DOCK.act[s] === k; tabBtn(k)?.classList.toggle('on', on); $('#p-' + k)?.classList.toggle('on', on); });
    bar.classList.remove('compact'); if (bar.scrollWidth > bar.clientWidth + 1) bar.classList.add('compact'); box.classList.toggle('dempty', !vis.length); box.dataset.empty = t('dockEmpty'); });
  saveDock(); syncToggles();
}
function showTab(k){ if (!k) return; DOCK.hid = DOCK.hid.filter(x => x !== k); const s = sideOf(k); DOCK.act[s] = k; applyDock();
  if (s === 'L' ? PANEL.lmin : PANEL.rmin) togglePanel(s === 'L' ? 'lmin' : 'rmin');
  if (INSP.includes(k)) renderInspector(); else if (k === 'images') renderImages(); else if (k === 'ai') renderAI(); else if (k === 'insert') renderInsert(); else if (k === 'layers') renderLayers(); else if (k === 'pages') renderPages(); }
function hideTab(k){ if (!DOCK.hid.includes(k)) DOCK.hid.push(k); applyDock(); renderInspector(); }
function moveTab(k, side, before){ ['L', 'R'].forEach(s => DOCK[s] = DOCK[s].filter(x => x !== k)); const L = DOCK[side], i = before ? L.indexOf(before) : -1; i < 0 ? L.push(k) : L.splice(i, 0, k);
  DOCK.hid = DOCK.hid.filter(x => x !== k); DOCK.act[side] = k; applyDock(); if (PANEL[side === 'L' ? 'lmin' : 'rmin']) togglePanel(side === 'L' ? 'lmin' : 'rmin'); renderAll(); renderImages(); renderInsert(); }
function resetDock(){ DOCK = clone(DOCK0); applyDock(); renderAll(); renderImages(); renderInsert(); toast(t('dockResetDone')); }
rtab = k => showTab(k); ltab = k => showTab(k);
let FORCE_T = null;
curTab = () => FORCE_T || (INSP.includes(DOCK.act.R) ? DOCK.act.R : INSP.includes(DOCK.act.L) ? DOCK.act.L : 'none');
const _renderInspector8 = renderInspector;
renderInspector = function(){ const tabs = [DOCK.act.L, DOCK.act.R].filter(k => INSP.includes(k)); tabs.forEach(k => { FORCE_T = k; try { _renderInspector8(); } finally { FORCE_T = null; } }); };
function dockMenu(s, x, y){
  showMenu([...ALLT.map(k => ({l: tabLabel(k) + (sideOf(k) !== s ? '  ·  ' + t(sideOf(k) === 'L' ? 'dockLeft' : 'dockRight') : ''), chk: !DOCK.hid.includes(k), a: () => DOCK.hid.includes(k) ? (sideOf(k) === s ? showTab(k) : moveTab(k, s)) : hideTab(k)})), '-',
    DOCK.act[s] ? {l: t('dockMoveTo').replace('{p}', t(s === 'L' ? 'dockRight' : 'dockLeft')), ic: s === 'L' ? 'sideR' : 'sideL', a: () => moveTab(DOCK.act[s], s === 'L' ? 'R' : 'L')} : null,
    {l: t('collapsePanel'), ic: s === 'L' ? 'sideL' : 'sideR', a: () => togglePanel(s === 'L' ? 'lmin' : 'rmin')}, {l: t('dockReset'), ic: 'restore', a: resetDock}], x, y);
}
function initDock(){
  $$('.tabs .pmin').forEach(b => b.remove());
  ['L', 'R'].forEach(s => { const bar = barOf(s); if (!bar.querySelector('.tbx')) bar.insertAdjacentHTML('beforeend', `<span class="tbx"><button class="tbm" data-tbm="${s}" data-tip="dockMenu">${IC.dotsV}</button></span>`);
    bar.querySelector('.tbm').onclick = ev => { ev.stopPropagation(); const r = ev.currentTarget.getBoundingClientRect(); dockMenu(s, s === 'L' ? r.left : r.right - 220, r.bottom + 4); };
    bar.oncontextmenu = ev => { ev.preventDefault(); dockMenu(s, ev.clientX, ev.clientY); };
    const over = ev => { if (![...ev.dataTransfer.types].includes('text/x-tab')) return; ev.preventDefault(); $$('.tabs .dropl,.tabs .dropr').forEach(x => x.classList.remove('dropl', 'dropr'));
      const b = ev.target.closest('button[data-t]'); if (b && bar.contains(b)){ const r = b.getBoundingClientRect(); b.classList.add(ev.clientX < r.left + r.width / 2 ? 'dropl' : 'dropr'); } else bar.classList.add('dropz'); };
    const drop = ev => { const k = ev.dataTransfer.getData('text/x-tab'); if (!k) return; ev.preventDefault(); let before = null; const b = ev.target.closest && ev.target.closest('button[data-t]');
      if (b && bar.contains(b)){ const r = b.getBoundingClientRect(), vis = DOCK[s]; before = ev.clientX < r.left + r.width / 2 ? b.dataset.t : vis[vis.indexOf(b.dataset.t) + 1] || null; if (before === k) return; }
      endDrag(); moveTab(k, s, before); };
    bar.addEventListener('dragover', over); bar.addEventListener('drop', drop); bar.addEventListener('dragleave', () => bar.classList.remove('dropz'));
    const box = boxOf(s); box.addEventListener('dragover', ev => { if ([...ev.dataTransfer.types].includes('text/x-tab')){ ev.preventDefault(); box.classList.add('dropbox'); } }); box.addEventListener('dragleave', ev => { if (!box.contains(ev.relatedTarget)) box.classList.remove('dropbox'); });
    box.addEventListener('drop', ev => { const k = ev.dataTransfer.getData('text/x-tab'); if (!k || ev.target.closest('.tabs')) return; ev.preventDefault(); endDrag(); moveTab(k, s, null); }); });
  const endDrag = () => { document.documentElement.classList.remove('tabdrag'); $$('.dropl,.dropr,.dropz,.dropbox').forEach(x => x.classList.remove('dropl', 'dropr', 'dropz', 'dropbox')); };
  $$('.tabs button[data-t]').forEach(b => { b.onclick = () => showTab(b.dataset.t); b.draggable = true; b.dataset.tip2 = t('dockDragTip');
    b.ondragstart = ev => { ev.dataTransfer.setData('text/x-tab', b.dataset.t); ev.dataTransfer.effectAllowed = 'move'; document.documentElement.classList.add('tabdrag'); }; b.ondragend = endDrag;
    b.oncontextmenu = ev => { ev.preventDefault(); ev.stopPropagation(); const k = b.dataset.t, s = sideOf(k); showMenu([{l: t('dockMoveTo').replace('{p}', t(s === 'L' ? 'dockRight' : 'dockLeft')), ic: s === 'L' ? 'sideR' : 'sideL', a: () => moveTab(k, s === 'L' ? 'R' : 'L')}, {l: t('dockHide'), ic: 'eye', a: () => hideTab(k)}, '-', {l: t('dockReset'), ic: 'restore', a: resetDock}], ev.clientX, ev.clientY); }; });
  stripBtn();
  applyDock();
}
function stripBtn(){ const tb = $('#tools'); if (!tb || tb.querySelector('[data-pm2="strip"]')) return; const f = tb.querySelector('[data-pm2="focus"]'); if (!f) return;
  f.insertAdjacentHTML('beforebegin', `<button data-pm2="strip" data-tip="toggleStrip">${IC.stripB}</button>`);
  tb.querySelector('[data-pm2="strip"]').onclick = () => { if (STRIP.pos === 'off') STRIP.pos = STRIP.last || 'bottom'; else { STRIP.last = STRIP.pos; STRIP.pos = 'off'; } applyStrip(); try { renderStrip(); } catch(e){} syncToggles(); requestAnimationFrame(() => doc && layout()); }; syncToggles(); }
const _renderTools8 = renderTools; renderTools = function(){ _renderTools8.apply(this, arguments); stripBtn(); };
function syncToggles(){ const tb = $('#tools'); if (!tb) return; const set = (k, on) => tb.querySelector(`[data-pm2="${k}"]`)?.classList.toggle('on', on);
  set('lmin', !PANEL.lmin && !PANEL.focus); set('rmin', !PANEL.rmin && !PANEL.focus); set('strip', STRIP.pos !== 'off'); set('focus', !!PANEL.focus); }
const _applyPanels8 = applyPanels; applyPanels = function(){ _applyPanels8(); syncToggles(); };
initDock();
MENUS.window = (orig => () => [...orig(), '-', {l: t('dockPanels'), ic: 'sideL', sub: [...ALLT.map(k => ({l: tabLabel(k), chk: !DOCK.hid.includes(k), a: () => DOCK.hid.includes(k) ? showTab(k) : hideTab(k)})), '-', {l: t('dockReset'), ic: 'restore', a: resetDock}]}])(MENUS.window);

/* ======================= layered PDF ======================= */
const pdfName = s => { let h = '<FEFF'; for (const ch of String(s).slice(0, 60)){ const c = ch.codePointAt(0); if (c > 0xffff){ const v = c - 0x10000; h += ((0xd800 + (v >> 10)).toString(16) + (0xdc00 + (v & 1023)).toString(16)).toUpperCase(); } else h += c.toString(16).padStart(4, '0').toUpperCase(); } return h + '>'; };
async function pageLayersFor(pg, i, pr){
  const host = $('#rend'); host.innerHTML = ''; host.style.width = doc.w + 'px'; host.style.height = doc.h + 'px'; MK.applyTheme(host, doc, view.dark);
  const st = document.createElement('div'); st.className = 'mk-stage'; host.appendChild(st);
  MK.renderPage(pg, doc, st, {mode: 'static', pageNo: i + 1, pages: doc.pages.length}); await shrinkImgs(st, pr); cleanText(st);
  await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  const opts = {width: doc.w, height: doc.h, pixelRatio: pr, fontEmbedCSS: await fontEmbed(), style: {left: '0', top: '0', position: 'relative', transform: 'none'}};
  const nodes = [...st.children].filter(n => n.classList.contains('el')), bg = st.style.background, out = [], sr = st.getBoundingClientRect();
  nodes.forEach(n => n.style.visibility = 'hidden');
  out.push({name: t('pl_bg'), data: await htmlToImage.toJpeg(st, Object.assign({quality: 0.93}, opts)), fmt: 'JPEG', x: 0, y: 0, w: doc.w, h: doc.h});
  st.style.background = 'transparent';
  const all = [...doc.master.elements, ...pg.elements];
  for (const n of nodes){ const e = all.find(x => x.id === n.dataset.id); if (!e || e.hidden) continue; n.style.visibility = '';
    const r = n.getBoundingClientRect(), m = 40, x0 = Math.max(0, Math.floor(r.left - sr.left - m)), y0 = Math.max(0, Math.floor(r.top - sr.top - m)), x1 = Math.min(doc.w, Math.ceil(r.right - sr.left + m)), y1 = Math.min(doc.h, Math.ceil(r.bottom - sr.top + m));
    if (x1 - x0 > 1 && y1 - y0 > 1){ try { const cv = await htmlToImage.toCanvas(st, opts), c = document.createElement('canvas'); c.width = Math.round((x1 - x0) * pr); c.height = Math.round((y1 - y0) * pr);
      c.getContext('2d').drawImage(cv, x0 * pr, y0 * pr, c.width, c.height, 0, 0, c.width, c.height); out.push({name: (n.classList.contains('ms') ? t('pl_master') + ' · ' : '') + elName(e), data: c.toDataURL('image/png'), fmt: 'PNG', x: x0, y: y0, w: x1 - x0, h: y1 - y0}); } catch(err){ console.warn('layer', err); } }
    n.style.visibility = 'hidden'; }
  st.style.background = bg; host.innerHTML = ''; return out;
}
async function layeredPDF(idx){
  const {jsPDF} = window.jspdf, ori = doc.w >= doc.h ? 'landscape' : 'portrait', pdf = new jsPDF({orientation: ori, unit: 72 / (doc.dpi || 96), format: [doc.w, doc.h], hotfixes: ['px_scaling'], compress: true}); pdf.setProperties({title: doc.title});
  const pr = Math.max(1, 1920 / Math.max(doc.w, doc.h)) * (EXP.scale || 1) / (EXP.scale >= 2 ? 1.3 : 1), ocgs = [], pages = [];
  for (let k = 0; k < idx.length; k++){ busy(true, `PDF · ${k + 1} / ${idx.length}`, k / idx.length); const L = await pageLayersFor(doc.pages[idx[k]], idx[k], pr); if (k) pdf.addPage([doc.w, doc.h], ori); const pgO = {name: `${t('page')} ${idx[k] + 1}`, list: []};
    L.forEach(l => { const o = {key: 'mkoc' + ocgs.length, name: l.name}; ocgs.push(o); pgO.list.push(o); pdf.internal.write(`/OC /${o.key} BDC`); pdf.addImage(l.data, l.fmt, l.x, l.y, l.w, l.h, undefined, 'FAST'); pdf.internal.write('EMC'); }); pages.push(pgO); }
  const E = pdf.internal.events;
  E.subscribe('putResources', () => { ocgs.forEach(o => { o.obj = pdf.internal.newObject(); pdf.internal.write(`<< /Type /OCG /Name ${pdfName(o.name)} >>`); pdf.internal.write('endobj'); }); });
  E.subscribe('putXobjectDict', () => { pdf.internal.write('>>'); pdf.internal.write('/Properties <<'); ocgs.forEach(o => pdf.internal.write(`/${o.key} ${o.obj} 0 R`)); });
  E.subscribe('putCatalog', () => { pdf.internal.write(`/OCProperties << /OCGs [${ocgs.map(o => o.obj + ' 0 R').join(' ')}] /D << /Name ${pdfName(doc.title || 'MakeIt')} /Order [${pages.map(p => `${pdfName(p.name)} [${p.list.map(o => o.obj + ' 0 R').join(' ')}]`).join(' ')}] /ON [${ocgs.map(o => o.obj + ' 0 R').join(' ')}] /OFF [] >> >>`); pdf.internal.write('/PageMode /UseOC'); });
  busy(false); return pdf.output('blob');
}
const _runExport8 = runExport;
runExport = async function(F, idx){ if (F === 'pdf' && EXP.layers){ try { const b = await layeredPDF(idx); await deliver(fname(idx.length < doc.pages.length && idx.length === 1 ? `_${idx[0] + 1}.pdf` : '.pdf'), b, 'application/pdf'); } catch(e){ busy(false); console.error(e); toast(t('exportFail')); } return; } return _runExport8(F, idx); };

/* ======================= PPTX animations & transitions ======================= */
function wrapSlide(slide){ let n = 0; ['addText', 'addShape', 'addImage', 'addTable', 'addChart', 'addMedia'].forEach(f => { const o = slide[f]; if (!o) return;
  slide[f] = function(...a){ const opt = a[a.length - 1]; if (slide.__cur && opt && typeof opt === 'object' && !Array.isArray(opt) && !opt.objectName) opt.objectName = slide.__cur + '_' + (n++); return o.apply(this, a); }; }); return slide; }
const xa = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
function parseT(tr){ const o = {tx: 0, ty: 0, s: 1, r: 0}; if (!tr || tr === 'none') return o; let m;
  if ((m = /translateX\((-?[\d.]+)px\)/.exec(tr))) o.tx = +m[1]; if ((m = /translateY\((-?[\d.]+)px\)/.exec(tr))) o.ty = +m[1]; if ((m = /translate(?:3d)?\((-?[\d.]+)px,\s*(-?[\d.]+)px/.exec(tr))){ o.tx = +m[1]; o.ty = +m[2]; }
  if ((m = /scale\((-?[\d.]+)/.exec(tr))) o.s = +m[1]; if ((m = /rotate(?:Z)?\((-?[\d.]+)deg\)/.exec(tr))) o.r = +m[1]; return o; }
function pptTiming(items, spSet){
  let id = 2; const N = () => ++id, R1 = N(), R2 = N(), BLD = new Set(), tgt = sp => `<p:tgtEl><p:spTgt spid="${sp}"/></p:tgtEl>`;
  const tav = (a, b, num) => `<p:tavLst><p:tav tm="0"><p:val>${num ? `<p:fltVal val="${a}"/>` : `<p:strVal val="${a}"/>`}</p:val></p:tav><p:tav tm="100000"><p:val>${num ? `<p:fltVal val="${b}"/>` : `<p:strVal val="${b}"/>`}</p:val></p:tav></p:tavLst>`;
  const anim = (sp, attr, a, b, dur, num) => `<p:anim calcmode="lin" valueType="num"><p:cBhvr additive="base"><p:cTn id="${N()}" dur="${dur}" fill="hold"/>${tgt(sp)}<p:attrNameLst><p:attrName>${attr}</p:attrName></p:attrNameLst></p:cBhvr>${tav(a, b, num)}</p:anim>`;
  const par = (inner) => inner.join('');
  const effects = [];
  items.forEach(it => { const {a, emph, spids, it_} = it;
    if (a){ const pr = MKMotion.P[a.type]; if (pr){ let kf = []; try { kf = pr.kf({d: a.dist ?? 60, i: a.int ?? 1}) || []; } catch(e){} const f0 = kf[0] || {}, T = parseT(f0.transform), clip = f0.clipPath || '', fade = f0.opacity != null && +f0.opacity < 1;
      const dur = Math.round((a.dur ?? pr.dur ?? 0.8) * 1000), delay = Math.round((a.delay || 0) * 1000), split = a.split === 'word' || a.split === 'words' ? 'wd' : a.split === 'char' || a.split === 'chars' ? 'lt' : null;
      let preset = 10, sub = 0;
      spids.forEach(sp => { const pid = N(), b = []; if (spSet && spSet.has(sp)) BLD.add(sp + ':0');
        b.push(`<p:set><p:cBhvr><p:cTn id="${N()}" dur="1" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst></p:cTn>${tgt(sp)}<p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr><p:to><p:strVal val="visible"/></p:to></p:set>`);
        if (/inset\(/.test(clip)){ const v = /inset\(([^)]*)\)/.exec(clip)[1].split(/\s+/).map(x => parseFloat(x) || 0); const dir = v[0] >= 99 ? 'up' : v[2] >= 99 ? 'down' : v[1] >= 99 ? 'right' : v[3] >= 99 ? 'left' : null;
          if (dir){ preset = 22; sub = {up: 4, down: 1, right: 8, left: 2}[dir]; b.push(`<p:animEffect transition="in" filter="wipe(${dir})"><p:cBhvr><p:cTn id="${N()}" dur="${dur}"/>${tgt(sp)}</p:cBhvr></p:animEffect>`); }
          else { preset = 4; b.push(`<p:animEffect transition="in" filter="box(in)"><p:cBhvr><p:cTn id="${N()}" dur="${dur}"/>${tgt(sp)}</p:cBhvr></p:animEffect>`); } }
        else if (/circle|ellipse/.test(clip)){ preset = 6; b.push(`<p:animEffect transition="in" filter="circle(in)"><p:cBhvr><p:cTn id="${N()}" dur="${dur}"/>${tgt(sp)}</p:cBhvr></p:animEffect>`); }
        if (fade || (!clip && !T.tx && !T.ty && T.s === 1 && !T.r)) b.push(`<p:animEffect transition="in" filter="fade"><p:cBhvr><p:cTn id="${N()}" dur="${dur}"/>${tgt(sp)}</p:cBhvr></p:animEffect>`);
        if (T.tx){ preset = preset === 10 ? 42 : preset; b.push(anim(sp, 'ppt_x', `#ppt_x${T.tx > 0 ? '+' : '-'}${(Math.abs(T.tx) / doc.w).toFixed(4)}`, '#ppt_x', dur)); }
        if (T.ty){ preset = preset === 10 ? 42 : preset; b.push(anim(sp, 'ppt_y', `#ppt_y${T.ty > 0 ? '+' : '-'}${(Math.abs(T.ty) / doc.h).toFixed(4)}`, '#ppt_y', dur)); }
        if (T.s !== 1){ preset = preset === 10 ? 53 : preset; b.push(anim(sp, 'ppt_w', `#ppt_w*${T.s.toFixed(3)}`, '#ppt_w', dur), anim(sp, 'ppt_h', `#ppt_h*${T.s.toFixed(3)}`, '#ppt_h', dur)); }
        if (T.r){ b.push(anim(sp, 'style.rotation', T.r, 0, dur, true)); }
        effects.push(`<p:par><p:cTn id="${pid}" presetID="${preset}" presetClass="entr" presetSubtype="${sub}" fill="hold" grpId="0" nodeType="withEffect"><p:stCondLst><p:cond delay="${delay}"/></p:stCondLst>${split ? `<p:iterate type="${split}"><p:tmPct val="${split === 'wd' ? 15000 : 4000}"/></p:iterate>` : ''}<p:childTnLst>${par(b)}</p:childTnLst></p:cTn></p:par>`); });
      it_.enterEnd = delay + dur; } }
    if (emph){ const L = MKMotion.L[emph.type]; if (!L) return; let kf = []; try { kf = L.kf(emph.int ?? 1) || []; } catch(e){} const f1 = kf[kf.length - 1] || {}, T = parseT(f1.transform), dur = Math.round((emph.dur ?? L.dur ?? 2) * 1000);
      const delay = (it_.enterEnd || 0) + Math.round((emph.delay || 0) * 1000), alt = L.dir === 'alternate', rep = emph.repeat ? Math.max(1, emph.repeat) * 1000 : 'indefinite';
      spids.forEach(sp => { const pid = N(); let b = '', preset = 6; if (spSet && spSet.has(sp)) BLD.add(sp + ':1');
        if (T.s !== 1) b = `<p:animScale><p:cBhvr><p:cTn id="${N()}" dur="${dur}" fill="hold"/>${tgt(sp)}</p:cBhvr><p:by x="${Math.round(T.s * 100000)}" y="${Math.round(T.s * 100000)}"/></p:animScale>`;
        else if (T.r){ preset = 8; b = `<p:animRot by="${Math.round(T.r * 60000)}"><p:cBhvr><p:cTn id="${N()}" dur="${dur}" fill="hold"/>${tgt(sp)}<p:attrNameLst><p:attrName>r</p:attrName></p:attrNameLst></p:cBhvr></p:animRot>`; }
        else if (T.tx || T.ty){ preset = 0; b = `<p:animMotion origin="layout" path="M 0 0 L ${(T.tx / doc.w).toFixed(4)} ${(T.ty / doc.h).toFixed(4)} E" pathEditMode="relative" ptsTypes="AA"><p:cBhvr><p:cTn id="${N()}" dur="${dur}" fill="hold"/>${tgt(sp)}<p:attrNameLst><p:attrName>ppt_x</p:attrName><p:attrName>ppt_y</p:attrName></p:attrNameLst></p:cBhvr></p:animMotion>`; }
        else if (f1.opacity != null){ preset = 9; b = anim(sp, 'style.opacity', 1, +f1.opacity, dur, true); }
        else b = `<p:animScale><p:cBhvr><p:cTn id="${N()}" dur="${dur}" fill="hold"/>${tgt(sp)}</p:cBhvr><p:by x="105000" y="105000"/></p:animScale>`;
        effects.push(`<p:par><p:cTn id="${pid}" presetID="${preset}" presetClass="${preset === 0 ? 'path' : 'emph'}" presetSubtype="0" repeatCount="${rep}"${alt ? ' autoRev="1"' : ''} fill="hold" grpId="1" nodeType="withEffect"><p:stCondLst><p:cond delay="${delay}"/></p:stCondLst><p:childTnLst>${b}</p:childTnLst></p:cTn></p:par>`); }); }
  });
  if (!effects.length) return '';
  return `<p:timing><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst><p:seq concurrent="1" nextAc="seek"><p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst><p:par><p:cTn id="${R1}" fill="hold"><p:stCondLst><p:cond delay="indefinite"/><p:cond evt="onBegin" delay="0"><p:tn val="2"/></p:cond></p:stCondLst><p:childTnLst><p:par><p:cTn id="${R2}" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>${effects.join('')}</p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn><p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst><p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst></p:seq></p:childTnLst></p:cTn></p:par></p:tnLst>${BLD.size ? `<p:bldLst>${[...BLD].map(k => { const [sp, g] = k.split(':'); return `<p:bldP spid="${sp}" grpId="${g}" animBg="1"/>`; }).join('')}</p:bldLst>` : ''}</p:timing>`;
}
function pptTransition(pg){
  const pt = pg.transition && typeof pg.transition === 'object' ? pg.transition : null, type = (pt && pt.type) || doc.transition || 'fade', dur = (pt && pt.dur) ?? (doc.trans && doc.trans.dur) ?? 0.7, dir = (pt && pt.dir) || (doc.trans && doc.trans.dir) || 'left';
  const d = {left: 'l', right: 'r', up: 'u', down: 'd'}[dir] || 'l', spd = dur < 0.5 ? 'fast' : dur < 1 ? 'med' : 'slow', adv = pg.auto ?? (doc.nav && doc.nav.auto);
  const X = {none: '', fade: '<p:fade/>', dissolve: '<p:dissolve/>', slide: `<p:push dir="${d}"/>`, push: `<p:push dir="${d}"/>`, cover: `<p:cover dir="${d}"/>`, uncover: `<p:pull dir="${d}"/>`, zoom: '<p:zoom/>', zoomOut: '<p:zoom dir="out"/>', scale: '<p:zoom/>', morph: '<p:fade/>', flip: '<p:fade/>', cube: `<p:push dir="${d}"/>`,
    door: '<p:split orient="vert" dir="out"/>', swap: `<p:push dir="${d}"/>`, wipe: `<p:wipe dir="${d}"/>`, circle: '<p:circle/>', split: '<p:split orient="horz" dir="out"/>', diagonal: '<p:strips dir="rd"/>', blinds: '<p:blinds dir="vert"/>'}[type];
  if (X == null || (type === 'none' && !(adv > 0))) return '';
  return `<p:transition spd="${spd}"${adv > 0 ? ` advTm="${Math.round(adv * 1000)}"` : ''}>${X || ''}</p:transition>`;
}
async function pptxAnimate(blob, idx){
  try { const z = await JSZip.loadAsync(blob);
    for (let k = 0; k < idx.length; k++){ const f = `ppt/slides/slide${k + 1}.xml`, file = z.file(f); if (!file) continue; let x = await file.async('string');
      const pg = doc.pages[idx[k]], list = [...(doc.master && pg.useMaster !== false ? doc.master.elements : []), ...pg.elements], AN = MKMotion.groupAnims(list), map = {};
      x.replace(/<p:cNvPr id="(\d+)" name="mk_([A-Za-z0-9-]+)_\d+"/g, (m, sp, id) => { (map[id] = map[id] || []).push(sp); return m; });
      const items = list.filter(e => map[e.id]).map(e => ({spids: map[e.id], a: AN[e.id] && MKMotion.isEnter(AN[e.id].type) ? AN[e.id] : null, emph: MKMotion.loopOf(e), it_: {}})).filter(i => i.a || i.emph);
      items.sort((p, q) => ((p.a && p.a.delay) || 0) - ((q.a && q.a.delay) || 0));
      const spSet = new Set(); (x.match(/<p:sp>[\s\S]*?<\/p:sp>/g) || []).forEach(b => { const m = /<p:cNvPr id="(\d+)"/.exec(b); if (m) spSet.add(m[1]); });
      const add = pptTransition(pg) + pptTiming(items, spSet); if (!add) continue;
      x = x.replace(/<p:transition[\s\S]*?<\/p:transition>|<p:transition[^>]*\/>/, '').replace(/<p:timing>[\s\S]*?<\/p:timing>/, '');
      x = x.includes('</p:clrMapOvr>') ? x.replace('</p:clrMapOvr>', '</p:clrMapOvr>' + add) : x.replace('</p:sld>', add + '</p:sld>');
      z.file(f, x); }
    return await z.generateAsync({type: 'blob', mimeType: 'application/vnd.openxmlformats-officedocument.presentationml.presentation'});
  } catch(e){ console.warn('pptx animations', e); return blob; }
}
const _buildPPTX8 = buildPPTX;
buildPPTX = async function(idx){ const b = await _buildPPTX8(idx); return EXP.pptAnim === false ? b : pptxAnimate(b, idx); };
window.__v8 = {organizer: () => organizer($('#p-images')), deleteAssets, newFolder, moveTo, assetUse, mapNavigator, addMap, previewMapAnim, showTab, moveTab, hideTab, resetDock, get DOCK(){ return DOCK; }, layeredPDF, pptxAnimate, pptTiming, buildPPTX: idx => buildPPTX(idx)};
