/* ==================================================================
   MakeIt v10 · groups (nested, edit inside, layers tree), replace for
   any object, three interface themes with own colours, MakeIt decks
   ================================================================== */
/* ======================= groups ======================= */
/* e.gid is the outermost group, e.gs the inner ones from outside in */
const gChain = e => e && e.gid ? [e.gid, ...(e.gs || [])] : [];
const setChain = (e, c) => { if (c.length){ e.gid = c[0]; if (c.length > 1) e.gs = c.slice(1); else delete e.gs; } else { delete e.gid; delete e.gs; } };
let GIN = []; // path of the group being edited inside
const inGIN = c => GIN.every((g, i) => c[i] === g);
const gMembers = (g, d) => els().filter(x => gChain(x)[d] === g);
expandGroups = function(ids){ const out = new Set(ids); ids.forEach(id => { const e = byId(id); if (!e) return; const c = gChain(e), d = inGIN(c) ? GIN.length : 0, g = c[d]; if (g) gMembers(g, d).forEach(x => out.add(x.id)); }); return [...out]; };
function gPath(ids){ // the group that contains the selection without being selected as a whole
  const list = ids.map(byId).filter(Boolean); if (!list.length) return []; let cp = gChain(list[0]); list.slice(1).forEach(e => { const c = gChain(e); let i = 0; while (i < cp.length && c[i] === cp[i]) i++; cp = cp.slice(0, i); });
  const S_ = new Set(ids); while (cp.length && gMembers(cp[cp.length - 1], cp.length - 1).every(x => S_.has(x.id))) cp.pop(); return cp; }
const _setSel10 = setSel; setSel = function(ids){ GIN = gPath(ids); _setSel10(ids); };
/* the selection as units: whole groups at the current level, or single objects */
function gUnits(){ const d = GIN.length, m = new Map(); selEls().forEach(e => { const g = gChain(e)[d]; const k = g || e.id; if (!m.has(k)) m.set(k, {g: g || null, L: []}); m.get(k).L.push(e); }); return [...m.values()]; }
const isOneGroup = () => { const u = gUnits(); return u.length === 1 && !!u[0].g; };
groupSel = function(){
  const list = selEls(); if (list.length < 2) return; if (isOneGroup()) return toast(t('gr_same'));
  const d = GIN.length, g = uid('g'), S_ = new Set(sel);
  list.forEach(e => { const c = gChain(e), inner = c.slice(d).filter((x, i) => gMembers(x, d + i).every(y => S_.has(y.id))); e.__c = [...c.slice(0, d), g, ...inner]; });
  list.forEach(e => { setChain(e, e.__c); delete e.__c; });
  // members sit next to each other in the stack, at the height of the top one
  const A = page().elements, top = Math.max(...list.map(e => A.indexOf(e))), before = A.slice(0, top + 1).filter(e => !S_.has(e.id)), mem = A.filter(e => S_.has(e.id)), after = A.slice(top + 1).filter(e => !S_.has(e.id));
  page().elements = [...before, ...mem, ...after]; renderStage(); setSel(mem.map(e => e.id)); renderLayers(); commit(); toast(t('gr_done').replace('{n}', mem.length));
};
function dropLevel(list, d){ // members keep the entrance they had through the group
  const AN = MKPlayer.groupAnims ? MKPlayer.groupAnims(els()) : {}; list.forEach(e => { const a = AN[e.id]; if (d === 0 && a && a.type && a.trigger !== 'click' && !(e.anim && e.anim.type)) e.anim = clone(a); const c = gChain(e); c.splice(d, 1); setChain(e, c); }); }
ungroupSel = function(all){
  if (!sel.length) return; const d = GIN.length, u = gUnits().filter(x => x.g), ids = [...sel];
  if (all === true) gUnits().forEach(x => { while (x.L.some(e => gChain(e).length > d)) dropLevel(x.L.filter(e => gChain(e).length > d), d); });
  else if (u.length) u.forEach(x => dropLevel(x.L, d));
  else if (d) dropLevel(gMembers(GIN[d - 1], d - 1), d - 1); else return;
  renderStage(); setSel(ids); renderLayers(); commit(); toast(t('gr_un'));
};
function takeOut(){ const d = GIN.length; if (!d) return; selEls().forEach(e => { const c = gChain(e); c.splice(d - 1, 1); setChain(e, c); }); const ids = [...sel]; renderStage(); setSel(ids); renderLayers(); commit(); }
function selectWhole(){ const d = GIN.length; if (d) setSel(gMembers(GIN[d - 1], d - 1).map(e => e.id)); }
function enterGroup(){ const u = gUnits().find(x => x.g); if (!u) return; const d = GIN.length, top = u.L[u.L.length - 1], n = gChain(top)[d + 1]; setSel(n ? gMembers(n, d + 1).map(e => e.id) : [top.id]); }
function swapPlaces(){ const u = gUnits(); if (u.length !== 2) return; const b = u.map(x => bbox(x.L)), c = b.map(q => [q.x + q.w / 2, q.y + q.h / 2]); u.forEach((x, i) => { const o = 1 - i; x.L.forEach(e => { e.x = Math.round(e.x + c[o][0] - c[i][0]); e.y = Math.round(e.y + c[o][1] - c[i][1]); }); }); renderStage(); renderInspector(); commit(); }
/* double click goes straight to the object inside the group; Esc climbs back out */
addEventListener('dblclick', ev => { if (mode !== 'edit' || editingId || tool === 'hand' || !vp.contains(ev.target) || ev.target.closest('.qbar,.h')) return; const n = elAt(ev), e = n && byId(n.dataset.id); if (!e || e.locked || !e.gid || (sel.length === 1 && sel[0] === e.id)) return; setSel([e.id]); }, true);
addEventListener('keydown', ev => { if (ev.key !== 'Escape' || mode !== 'edit' || editingId || !GIN.length || tool !== 'select' || $('#dlg').classList.contains('on') || $('#start').classList.contains('on') || $('#present').classList.contains('on') || openMenus.length) return; const a = document.activeElement; if (a && (['INPUT', 'SELECT', 'TEXTAREA'].includes(a.tagName) || a.isContentEditable)) return; ev.preventDefault(); ev.stopImmediatePropagation(); selectWhole(); }, true);
const gName = g => (doc.gnames && doc.gnames[g]) || t('gr_tag'); SNAPKEYS.push('gnames');
/* on the canvas: outline of every member, a tag with the count, group buttons on the floating bar */
const _drawOverlay10 = drawOverlay; drawOverlay = function(x){
  _drawOverlay10(x); if (mode !== 'edit' || !sel.length || !doc) return; const list = selEls(); if (!list.length) return; let h = '';
  const box = (b, c, tag) => `<div class="${c}" style="left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px${b.r ? `;transform:rotate(${b.r}deg)` : ''}">${tag ? `<span>${tag}</span>` : ''}</div>`;
  if (list.length > 1 && list.length < 80) list.forEach(e => { h += box({x: e.x, y: e.y, w: e.w, h: e.h, r: e.rot}, 'gmem'); });
  const u = gUnits(), marq = drag && drag.mode === 'marquee';
  if (!marq && !editingId) u.filter(z => z.g).slice(0, 12).forEach(z => { h += box(bbox(z.L), 'gbox', `${esc(gName(z.g))} · ${z.L.length}`); });
  if (GIN.length && !marq){ const g = GIN[GIN.length - 1]; h += box(bbox(gMembers(g, GIN.length - 1)), 'gin', editingId ? '' : `${esc(gName(g))} — ${t('gr_inside')}`); }
  overlay.insertAdjacentHTML('afterbegin', h);
  const q = overlay.querySelector('.qbar'); if (!q) return; const has = u.some(z => z.g), B_ = (a, ic, l) => `<button class="qt" data-q="${a}">${IC[ic]}<b>${t(l)}</b></button>`; let b = '';
  if (u.length > 1) b += B_('group', 'group', 'group'); if (has || GIN.length) b += B_('ungroup', 'ungroup', 'ungroup'); if (canReplace(list)) b += B_('repl', 'swapi', 'rp_t');
  if (b) q.insertAdjacentHTML('afterbegin', b + '<i class="qs"></i>');
};
/* menus */
const _elementMenu10 = elementMenu; elementMenu = function(){
  const m = _elementMenu10().filter(x => !(x && (x.a === groupSel || x.a === ungroupSel || x.ic === 'ungroup' || (x.ic === 'upload' && x.l === t('replace'))))), u = gUnits(), has = u.some(z => z.g), G = [];
  if (u.length > 1) G.push({l: t('group'), ic: 'group', k: K('Mod+G'), a: groupSel}); if (has || GIN.length) G.push({l: t('ungroup'), ic: 'ungroup', k: K('Mod+Shift+G'), a: () => ungroupSel()});
  if (has && u.some(z => z.L.some(e => gChain(e).length > GIN.length + 1))) G.push({l: t('gr_all'), ic: 'ungroup', a: () => ungroupSel(true)});
  if (u.length === 1 && has) G.push({l: t('gr_enter'), ic: 'direct' in IC ? 'direct' : 'select', k: '2×', a: enterGroup});
  if (GIN.length) G.push({l: t('gr_whole'), ic: 'select', k: 'Esc', a: selectWhole}, {l: t('gr_out'), ic: 'x', a: takeOut});
  if (u.length === 2) G.push({l: t('swapPlaces'), ic: 'swap2', a: swapPlaces});
  const i = m.findIndex(x => x && x.l === t('align')); m.splice(i + 1, 0, ...G);
  if (canReplace(selEls())) m.splice(0, 0, {l: t('rp_t') + '…', ic: 'swapi', k: 'Shift+R', a: () => replaceDialog()}, '-');
  return m; };
MENUS.object = () => sel.length ? elementMenu().filter(x => x !== null) : [{l: t('selectFirst'), dis: true}];
/* layers: groups are folders */
const GCOL = new Set(); const _renderLayers10 = renderLayers;
renderLayers = function(){
  _renderLayers10(); const p = $('#p-layers'); let open = [], cut = null;
  [...p.querySelectorAll('.ly')].forEach(r => { const e = byId(r.dataset.id), c = gChain(e); let i = 0; while (i < c.length && open[i] === c[i]) i++;
    for (; i < c.length; i++){ const g = c[i], d = i, path = c.slice(0, i), h = document.createElement('div'), mem = gMembers(g, d); h.className = 'lyg'; h.dataset.g = g; h.dataset.d = d; h.style.paddingLeft = 6 + d * 14 + 'px';
      h.innerHTML = `<button class="ch${GCOL.has(g) ? ' c' : ''}">${IC.down || '▾'}</button><span class="ic">${IC.group}</span><span class="nm">${esc(gName(g))}</span><em>${mem.length}</em><button class="ug" title="${t('ungroup')}">${IC.ungroup}</button>`;
      if (path.some(x => GCOL.has(x))) h.hidden = true; const all = () => gMembers(g, d).map(x => x.id);
      h.querySelector('.ch').onclick = ev => { ev.stopPropagation(); GCOL.has(g) ? GCOL.delete(g) : GCOL.add(g); renderLayers(); };
      h.querySelector('.ug').onclick = ev => { ev.stopPropagation(); setSel(all()); ungroupSel(); };
      h.onclick = ev => { if (ev.target.closest('input')) return; setSel(ev.shiftKey ? [...new Set([...sel, ...all()])] : all()); };
      h.oncontextmenu = ev => { ev.preventDefault(); setSel(all()); showMenu(elementMenu(), ev.clientX, ev.clientY); };
      h.ondblclick = ev => { if (ev.target.closest('button')) return; const nm = h.querySelector('.nm'); nm.innerHTML = `<input value="${esc(gName(g))}">`; const n = nm.querySelector('input'); n.focus(); n.select(); let ok = false; const done = () => { if (ok) return; ok = true; doc.gnames = doc.gnames || {}; const v = n.value.trim(); if (v && v !== t('gr_tag')) doc.gnames[g] = v.slice(0, 60); else delete doc.gnames[g]; commit(); renderLayers(); drawOverlay(); }; n.onblur = done; n.onkeydown = k => { if (k.key === 'Enter' || k.key === 'Escape'){ if (k.key === 'Escape') n.value = gName(g); n.blur(); } }; };
      p.insertBefore(h, r); }
    open = c; r.style.paddingLeft = 6 + c.length * 14 + 'px'; if (c.some(x => GCOL.has(x))) r.style.display = 'none'; });
  markGroups(); };
function markGroups(){ $$('#p-layers .lyg').forEach(h => h.classList.toggle('on', gMembers(h.dataset.g, +h.dataset.d).every(x => sel.includes(x.id)))); }
const _highlightLayers10 = highlightLayers; highlightLayers = function(){ _highlightLayers10(); markGroups(); };

/* ======================= no stray text highlight while dragging ======================= */
vp.addEventListener('mousedown', ev => { if (ev.target.closest('[contenteditable="true"],input,select,textarea')) return; const a = document.activeElement; if (!editingId && a && a !== document.body && ['INPUT', 'SELECT', 'TEXTAREA'].includes(a.tagName)) a.blur(); if (!editingId) getSelection().removeAllRanges(); ev.preventDefault(); }, true);
addEventListener('selectstart', ev => { const n = ev.target.nodeType === 1 ? ev.target : ev.target.parentElement; if (!n || !n.closest) return; if (n.closest('input,textarea,[contenteditable="true"],#dlg,#p-ai .airesp,.selectable')) return; if (n.closest('#app,#overlay')) ev.preventDefault(); }, true);

/* ======================= replace: any object, any media ======================= */
Object.assign(IC, {swapi: P('<path d="M4 9a8 8 0 0 1 14-3l2 2M20 4v4h-4M20 15a8 8 0 0 1-14 3l-2-2M4 20v-4h4"/>')});
const RPT = ['image', 'icon', 'shape', 'video', 'audio', 'model', 'carousel', 'compare', 'gallery', 'path', 'map', 'widget', 'chart', 'button'];
function canReplace(list){ return !!list.length && !list.some(e => e.locked) && (list.length === 1 ? RPT.includes(list[0].type) || !!CLIP : !!CLIP); }
const RP = {id: null, slot: null, tab: 'media', q: '', all: false, c1: '#B45309', c2: '#14151A', two: false, ang: 135};
const slotsOf = e => e.type === 'carousel' ? (e.assets || []).map((a, i) => [i, a]) : e.type === 'gallery' ? (e.items || []).map((a, i) => [i, typeof a === 'string' ? a : a && a.asset]) : e.type === 'compare' ? [['a', e.a], ['b', e.b]] : [];
const curAsset = e => { const s = slotsOf(e); return s.length ? (s.find(x => x[0] === RP.slot) || s[0])[1] : e.asset; };
const eachEl = f => [...doc.pages.flatMap(p => p.elements), ...doc.master.elements].forEach(f);
const MKEYS = ['asset', 'a', 'b', 'origAsset'], MARR = ['assets', 'items'];
function usesOf(id){ let n = 0; if (id) eachEl(e => { MKEYS.forEach(k => { if (e[k] === id && k !== 'origAsset') n++; }); MARR.forEach(k => { if (Array.isArray(e[k])) e[k].forEach(v => { if (v === id || (v && v.asset === id)) n++; }); }); }); return n; }
const KEEPK = ['id', 'x', 'y', 'w', 'h', 'rot', 'opacity', 'gid', 'gs', 'anim', 'loop_', 'emph', 'exit', 'clickAnim', 'hover', 'link', 'shadow', 'flipX', 'flipY', 'name', 'hidden', 'blend', 'motion', 'loopAnim', 'onClick'];
const S2M = {ellipse: 'circle', hexagon: 'hexagon', triangle: 'triangle', diamond: 'diamond', star: 'star'}, M2S = {circle: 'ellipse', hexagon: 'hexagon', triangle: 'triangle', diamond: 'diamond', star: 'star'};
/* put another kind of object in the same frame */
function swapEl(e, n){ const o = clone(e), L = els(), i = L.findIndex(x => x.id === e.id); if (i < 0) return e;
  KEEPK.forEach(k => { if (o[k] !== undefined) n[k] = o[k]; }); if (['image', 'video', 'shape'].includes(n.type) && ['image', 'video', 'shape', 'carousel', 'gallery'].includes(o.type)) n.radius = o.radius || 0; else if (n.type === 'image') n.radius = 0;
  if (n.type === 'image' && o.type === 'shape' && S2M[o.shape]) n.mask = S2M[o.shape]; if (n.type === 'shape' && M2S[o.mask]) n.shape = M2S[o.mask];
  if (n.type === 'audio'){ const h = 120; n.y = Math.round(o.y + (o.h - h) / 2); n.h = h; } if (n.type === 'image' && o.type === 'icon' && o.w !== o.h) n.fit = 'contain';
  if (o.type !== n.type) delete n.name; L[i] = n; return n; }
async function applyAsset(id){
  const e = byId(RP.id); if (!e || !id) return; const k = akind(id), old = curAsset(e), many = RP.all && old && usesOf(old) > 1; let cnt = 1, n = e;
  if (many){ cnt = usesOf(old); eachEl(x => { MKEYS.forEach(q => { if (x[q] === old){ x[q] = id; if (q === 'asset') delete x.pdf; } }); MARR.forEach(q => { if (Array.isArray(x[q])) x[q] = x[q].map(v => v === old ? id : v && v.asset === old ? Object.assign({}, v, {asset: id}) : v); }); }); }
  else if (['carousel', 'gallery', 'compare'].includes(e.type) && ['image', 'video'].includes(k)){ if (e.type === 'compare') e[RP.slot === 'a' ? 'a' : 'b'] = id; else { const key = e.type === 'carousel' ? 'assets' : 'items', A = e[key] || (e[key] = []), i = +RP.slot || 0; A[i] = A[i] && typeof A[i] === 'object' ? Object.assign({}, A[i], {asset: id}) : id; } }
  else if (k === 'video'){ const v = {asset: id, poster: doc.assets[id + '~p'] ? id + '~p' : null, embed: null}; if (e.type === 'video') Object.assign(e, v); else n = swapEl(e, mkVideo(null, Object.assign(v, {fit: 'cover'}))); }
  else if (k === 'audio'){ if (e.type === 'audio') Object.assign(e, {asset: id, src: null, title: aname(id).replace(/\.[^.]+$/, '')}); else n = swapEl(e, mkAudio({asset: id, title: aname(id) === id ? t('audioTitle') : aname(id).replace(/\.[^.]+$/, '')})); }
  else if (k === '3d'){ const m = {asset: id, fmt: ameta(id).fmt || 'glb', embed: null}; if (e.type === 'model') Object.assign(e, m); else n = swapEl(e, mkModel(null, m)); await makePoster(n); }
  else if (e.type === 'image'){ e.asset = id; delete e.pdf; delete e.origAsset; delete e.zoom; e.px = 50; e.py = 50; }
  else { n = swapEl(e, mkImage(id, {x: 0, y: 0, w: 1, h: 1})); if (e.type === 'icon' || /^data:image\/svg/.test(doc.assets[id] || '')) n.fit = 'contain'; }
  doneRepl([n.id], cnt); }
function doneRepl(ids, cnt){ RPclose(); renderStage(); setSel(ids); renderInspector(); renderLayers(); renderImages(); commit(); toast(cnt > 1 ? t('rp_okn').replace('{n}', cnt) : t('rp_ok')); }
function applyIcon(o){ const e = byId(RP.id); if (!e) return; if (e.type === 'icon'){ delete e.svg; delete e.icon; delete e.name; Object.assign(e, o); if (o.svg) e.strokeW = +(o.svg[1].strokeWidth || 2); return doneRepl([e.id], 1); }
  if (e.type === 'button' && o.icon){ e.icon = o.icon; if (o.svg) e.iconSvg = o.svg; else delete e.iconSvg; return doneRepl([e.id], 1); }
  const n = swapEl(e, Object.assign(mkIcon('star'), {color: 'accent', pad: 0, radius: 0}, o)); if (o.svg) n.strokeW = +(o.svg[1].strokeWidth || 2); if (o.name) n.name = o.name; doneRepl([n.id], 1); }
function applyColour(fill, fill2, ang){ const e = byId(RP.id); if (!e) return; const p = {fill, fill2: fill2 || null, gAngle: ang ?? 135}; if (['shape', 'path', 'button'].includes(e.type)){ Object.assign(e, p); return doneRepl([e.id], 1); } if (e.type === 'icon'){ e.color = fill; return doneRepl([e.id], 1); }
  const n = swapEl(e, Object.assign(mkShape('rect', {x: 0, y: 0, w: 1, h: 1}), p)); doneRepl([n.id], 1); }
/* the copied object takes the place of the selection, fitted into its frame */
function replaceWithCopy(){ const list = selEls().filter(e => !e.locked); if (!CLIP || !list.length) return; const b = bbox(list), c = bbox(CLIP), f = Math.min(b.w / c.w, b.h / c.h), A = els(), first = A.indexOf(list[0]), base_ = gChain(list[0]).slice(0, GIN.length), gm = {}, S_ = new Set(list.map(e => e.id));
  const nw = CLIP.map(o => { const e = clone(o); e.id = uid(); e.locked = false; e.x -= c.x; e.y -= c.y; scaleEl(e, f, f, f); e.x = Math.round(e.x + b.x + (b.w - c.w * f) / 2); e.y = Math.round(e.y + b.y + (b.h - c.h * f) / 2); setChain(e, [...base_, ...gChain(o).map(g => gm[g] || (gm[g] = uid('g')))]); return e; });
  const keep = A.filter(e => !S_.has(e.id)), at = A.slice(0, first).filter(e => !S_.has(e.id)).length; keep.splice(at, 0, ...nw); page().elements = keep; doneRepl(nw.map(e => e.id), 1); }
async function replFile(f){ const x = f.name.split('.').pop().toLowerCase(); let id = null;
  if (MK3D.FMT[x] || x === 'gltf'){ busy(true, '3D…'); const du = await readAs(f); id = uid('m3d'); doc.assets[id] = du; MK.addAsset(id, du); ameta(id).fmt = x; busy(false); }
  else if (f.type.startsWith('audio/') || ['mp3', 'm4a', 'wav', 'ogg'].includes(x)){ busy(true, '♪'); const du = await readAs(f); id = uid('aud'); doc.assets[id] = du; MK.addAsset(id, du); busy(false); }
  else id = await ingestMedia(f);
  if (!id) return toast(t('badFile')); ameta(id).name = f.name; await applyAsset(id); }
function RPclose(){ const d = $('#dlg'); if (!d.querySelector('.rpbox')) return; d.classList.remove('on'); d.querySelector('.box').classList.remove('wide', 'rpbox'); }
function replaceDialog(id, slot){
  const list = id ? [byId(id)] : selEls(); if (!canReplace(list)) return; const e = list[0], one = list.length === 1 && RPT.includes(e.type); hideCtx(); RP.id = e.id; const sl = one ? slotsOf(e) : []; RP.slot = slot ?? (sl[0] ? sl[0][0] : null); RP.all = false; RP.q = ''; RP.tab = e.type === 'icon' || e.type === 'button' ? 'icon' : ['shape', 'path'].includes(e.type) ? 'grad' : 'media';
  if (!one) return replaceWithCopy();
  const d = $('#dlg'), b = d.querySelector('.box'); b.classList.add('wide', 'rpbox'); const tabs = [['media', 'image'], ['grad', 'palette'], ['icon', 'star'], ['color', 'design']];
  const draw = () => { const u = usesOf(curAsset(e));
    b.innerHTML = `<h3>${IC.swapi}${t('rp_h')}</h3><p class="hint">${t('rp_keep')}</p>${sl.length ? `<div class="rpsl"><span>${t('rp_which')}</span>${sl.map(([k, a]) => `<button data-sl="${k}" class="${k === RP.slot ? 'on' : ''}">${a && !MK.isVid(a) ? `<img src="${MK.url(a)}">` : IC.video || ''}</button>`).join('')}</div>` : ''}
      <div class="rpsrc"><button class="btn pri" data-r="file">${IC.upload}${t('rp_file')}</button><button class="btn" data-r="url">${IC.link}${t('rp_link')}</button>${CLIP ? `<button class="btn" data-r="clip">${IC.paste}${t('rp_clip')}</button>` : ''}</div>
      <div class="rptabs">${tabs.map(([k, ic]) => `<button data-tb="${k}" class="${RP.tab === k ? 'on' : ''}">${IC[ic] || ''}${t({media: 'rp_media', grad: 'rp_grad', icon: 'rp_icon', color: 'rp_col'}[k])}</button>`).join('')}</div><div class="rpg" id="rpG"></div>
      <div class="acts">${u > 1 ? `<label class="rad"><input type="checkbox" id="rpAll" ${RP.all ? 'checked' : ''}>${t('rp_all').replace('{n}', u)}</label>` : ''}<i style="flex:1"></i><button class="btn" data-r="x">${t('cancel')}</button></div>`;
    const G = b.querySelector('#rpG'), tile = (id, src, k, nm) => `<button class="rpt" data-as="${esc(id)}" title="${esc(nm || '')}">${src ? `<img src="${src}" loading="lazy">` : `<span>${k === '3d' ? IC.box3d : k === 'audio' ? IC.music : IC.video || IC.image}</span>`}${k === 'video' ? '<b class="vb">▶</b>' : ''}</button>`, cur = curAsset(e);
    if (RP.tab === 'media'){ const as = Object.keys(doc.assets || {}).filter(a => !/~p$/.test(a) && a !== cur).reverse(), one_ = a => { const k = akind(a); return tile(a, k === 'image' ? MK.url(a) : k === 'video' && doc.assets[a + '~p'] ? MK.url(a + '~p') : '', k, aname(a)); };
      G.innerHTML = as.map(one_).join('') + MYLIB.map(x => { const k = /^data:video/.test(x.data) ? 'video' : akind(x.id); return tile('lib:' + x.id, k === 'image' ? x.data : x.poster || '', k, x.name); }).join('') || `<p class="hint">${t('rp_none')}</p>`; }
    if (RP.tab === 'grad') G.innerHTML = Object.keys(LIB).filter(k => /^gr_/.test(k) && !LIBHID.has(k)).map(k => tile(k, LIB[k], 'image', k.slice(3))).join('');
    if (RP.tab === 'icon'){ G.classList.add('ic'); G.innerHTML = `<input class="in-t" id="rpQ" placeholder="${t('rp_find')}" value="${esc(RP.q)}"><div class="rpi"></div>`; const I = G.querySelector('.rpi'), q = G.querySelector('#rpQ');
      q.insertAdjacentHTML('afterend', `<select class="sel" id="rpSet"><option value="all">${t('rp_iall')}</option><option value="own">MakeIt</option>${Object.entries(RI_SETS).map(([k, v]) => `<option value="${k}" ${RP.set === k ? 'selected' : ''}>${v}${isOfflineSet(k) ? '' : ' · online'}</option>`).join('')}</select>`); const st = G.querySelector('#rpSet'); st.value = RP.set || 'all';
      let L = [], at = 0, run = 0; const more = () => { I.insertAdjacentHTML('beforeend', L.slice(at, at + 280).map(([S, k, D]) => S ? `<button data-ri="${S}:${k}" title="${k}">${MK.svgIcon(riIcon(D, k), 0)}</button>` : `<button data-ic="${k}" title="${k}">${MK.icon(k)}</button>`).join('')); at += 280; };
      const fill = async () => { const id = ++run, s = RP.q.trim().toLowerCase().replace(/[\s_-]+/g, ''), set = RP.set || 'all', ok = k => !s || k.toLowerCase().includes(s), off = riOffline(); L = []; at = 0;
        if (set === 'all' || set === 'own') L.push(...ICONLIST.filter(ok).map(k => [null, k])); if (set !== 'own') for (const S of set === 'all' ? ['lu', 'hi2', 'fi'] : [set]){ let D = off[S] || riOnline[S]; if (!D){ I.innerHTML = `<p class="hint">${t('searching')}</p>`; try { D = await riSet(S); } catch(e){ if (id === run) I.innerHTML = `<p class="hint warn">${t('netFail')}</p>`; return; } if (id !== run) return; } L.push(...Object.keys(D.i).filter(ok).map(k => [S, k, D])); }
        I.innerHTML = L.length ? '' : `<p class="hint">${t('noResults')}</p>`; G.scrollTop = 0; more(); };
      fill(); q.oninput = () => { RP.q = q.value; fill(); }; st.onchange = () => { RP.set = st.value; fill(); }; G.onscroll = () => { if (at < L.length && G.scrollTop + G.clientHeight > G.scrollHeight - 200) more(); }; }
    if (RP.tab === 'color'){ const pal = MK.palette(doc, view.dark); G.classList.add('co'); G.innerHTML = `<div class="rpsw">${['accent', 'accent2', 'text', 'text2', 'surface', 'surface2', 'inv', 'invAccent'].map(k => `<button data-tk="${k}" title="${k}" style="background:${pal[k]}"></button>`).join('')}</div>
      <label class="rad"><input type="checkbox" id="rpTwo" ${RP.two ? 'checked' : ''}>${t('rp_two')}</label><div class="rpc"><label>${t('rp_from')}<input type="color" id="rpC1" value="${RP.c1}"></label>${RP.two ? `<label>${t('rp_to')}<input type="color" id="rpC2" value="${RP.c2}"></label><label>${t('rp_ang')}<input type="range" id="rpAn" min="0" max="360" value="${RP.ang}"></label>` : ''}<i id="rpPv"></i><button class="btn pri" data-r="col">${t('rp_apply')}</button></div>`;
      const pv = () => { G.querySelector('#rpPv').style.background = RP.two ? `linear-gradient(${RP.ang}deg,${RP.c1},${RP.c2})` : RP.c1; }; pv(); G.querySelector('#rpTwo').onchange = ev => { RP.two = ev.target.checked; draw(); }; [['#rpC1', 'c1'], ['#rpC2', 'c2'], ['#rpAn', 'ang']].forEach(([s, k]) => { const i = G.querySelector(s); if (i) i.oninput = () => { RP[k] = k === 'ang' ? +i.value : i.value; pv(); }; }); }
    const al = b.querySelector('#rpAll'); if (al) al.onchange = () => RP.all = al.checked; };
  draw(); d.classList.add('on');
  b.onclick = async ev => { const x = ev.target.closest('button'); if (!x || !b.classList.contains('rpbox')) return; const D = x.dataset;
    if (D.sl !== undefined){ RP.slot = e.type === 'compare' ? D.sl : +D.sl; return draw(); } if (D.tb){ RP.tab = D.tb; return draw(); }
    if (D.as){ let id = D.as; if (id.startsWith('lib:')) id = libToDoc(MYLIB.find(q => 'lib:' + q.id === id)); return applyAsset(id); }
    if (D.ic) return applyIcon({icon: D.ic}); if (D.ri){ const [s, n] = D.ri.split(':'), v = riIcon(riOffline()[s] || riOnline[s], n); return applyIcon({icon: 'star', svg: v, name: n}); } if (D.tk) return applyColour(D.tk);
    if (D.r === 'x') return RPclose(); if (D.r === 'col') return applyColour(RP.c1, RP.two ? RP.c2 : null, RP.ang); if (D.r === 'clip'){ RPclose(); setSel([e.id]); return replaceWithCopy(); }
    if (D.r === 'file'){ const f = await pickWithHandle({'application/octet-stream': '.pdf .png .jpg .jpeg .webp .gif .svg .avif .mp4 .webm .mov .mp3 .m4a .wav .ogg .glb .gltf .obj .stl .ply .fbx'.split(' ')}, 'Media, PDF', 'application/pdf,image/*,video/*,audio/*,.svg,.glb,.gltf,.obj,.stl,.ply,.fbx'); if (f) await replFile(f); return; }
    if (D.r === 'url'){ const keep = {all: RP.all, slot: RP.slot}; RPclose(); const id = await askMediaUrl(false); if (id && (doc.assets[id] || MK.hasAsset(id))){ Object.assign(RP, keep, {id: e.id}); await applyAsset(id); } } };
}
/* picking a built-in icon in the Design panel drops the React icon that was there */
$('#p-design').addEventListener('click', ev => { const b = ev.target.closest('.icp button[data-k="icon"]'); if (b) selEls().forEach(e => { if (e.svg){ delete e.svg; delete e.name; } }); }, true);
$('#p-design').addEventListener('change', ev => { if (ev.target.dataset && ev.target.dataset.k === 'icon') selEls().forEach(e => delete e.iconSvg); }, true);
/* the old "Relink" and "Replace" buttons open the same window */
ctxEl.addEventListener('click', ev => { const b = ev.target.closest('[data-ca]'); if (!b || !CTX.id) return; const m = {relink: null, cmpa: 'a', cmpb: 'b', carrel: 0}; if (!(b.dataset.ca in m)) return; ev.stopImmediatePropagation(); replaceDialog(CTX.id, m[b.dataset.ca] ?? undefined); }, true);
addEventListener('keydown', ev => { if (ev.key === 'Escape' && $('#dlg .rpbox') && $('#dlg').classList.contains('on')){ ev.preventDefault(); ev.stopImmediatePropagation(); return RPclose(); } if (ev.code !== 'KeyR' || ev.ctrlKey || ev.metaKey || ev.altKey || !ev.shiftKey || mode !== 'edit' || editingId || !sel.length || $('#dlg').classList.contains('on') || $('#start').classList.contains('on') || $('#present').classList.contains('on')) return; const a = document.activeElement; if (a && (['INPUT', 'SELECT', 'TEXTAREA'].includes(a.tagName) || a.isContentEditable)) return; if (!canReplace(selEls())) return; ev.preventDefault(); ev.stopImmediatePropagation(); replaceDialog(); }, true);

/* ======================= interface: three themes, own colours ======================= */
/* a theme is three colours; every other tone is worked out from them, so text always stays readable */
const UIB = {light: {panel: '#FAFAFA', acc: '#B45309', canvas: '#ECECEC'}, sand: {panel: '#F7F5F0', acc: '#B45309', canvas: '#E6E2D8'}, dark: {panel: '#1B1C1F', acc: '#E08E45', canvas: '#111214'}};
let UIC = {}; try { UIC = JSON.parse(LSK('uic') || '{}') || {}; } catch(e){}
const h2r = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), r2h = r => '#' + r.map(v => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join(''), mixc = (a, b, k) => { const A = h2r(a), B_ = h2r(b); return r2h(A.map((v, i) => v + (B_[i] - v) * k)); };
const lumc = h => { const [r, g, b] = h2r(h).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; }, crc = (a, b) => { const x = lumc(a), y = lumc(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
const reach = (c, bg, to, min) => { let k = 0, r = c; while (crc(r, bg) < min && k < 1){ k += .06; r = mixc(c, to, Math.min(1, k)); } return r; };
const uiNow = () => Object.assign({}, UIB[uiTheme], UIC[uiTheme] || {});
function uiVars(c){ const P_ = c.panel, W = '#FFFFFF', K_ = '#000000', dk = crc(W, P_) > crc('#111111', P_), fg = dk ? mixc(W, P_, .05) : '#141414', A = reach(c.acc, P_, fg, 3);
  return {'--u-bg': P_, '--u-panel': P_, '--u-head': P_, '--u-panel2': dk ? mixc(P_, W, .06) : mixc(P_, W, .7), '--u-line': mixc(P_, fg, .15), '--u-line2': mixc(P_, fg, .1), '--u-fg': fg, '--u-mute': reach(mixc(P_, fg, .55), P_, fg, 4.6), '--u-hover': mixc(P_, fg, .07), '--u-input': dk ? mixc(P_, K_, .28) : mixc(P_, W, .8), '--u-inline': mixc(P_, fg, .16), '--u-canvas': c.canvas, '--u-acc': A, '--u-acc2': mixc(A, fg, .2), '--u-acc-fg': crc(W, A) >= 4 || crc(W, A) >= crc('#111111', A) ? W : '#111111', '--u-sel': A, '--u-danger': dk ? '#F2706A' : '#B42318', '--u-glass': dk ? mixc(P_, W, .06) : mixc(P_, W, .7), '--u-ring': mixc(P_, fg, .2), '--grid-line': dk ? 'rgba(255,255,255,.04)' : 'rgba(18,18,18,.04)', '--u-shadow': dk ? '0 6px 24px rgba(0,0,0,.5)' : '0 6px 22px rgba(18,18,18,.14)', dk}; }
function paintUI(){ const v = uiVars(uiNow()), H = document.documentElement; Object.entries(v).forEach(([k, x]) => { if (k !== 'dk') H.style.setProperty(k, x); }); H.dataset.ui = v.dk ? 'dark' : 'light'; H.style.colorScheme = v.dk ? 'dark' : 'light'; }
UITHEMES.length = 0; Object.entries(UIB).forEach(([k, c]) => UITHEMES.push([k, c.panel, c.acc]));
uiTheme = UI0; if (LSK('uiv') !== '10'){ uiTheme = ['dark', 'mdark'].includes(uiTheme) ? 'dark' : 'light'; LSK('uiv', '10'); } if (!UIB[uiTheme]) uiTheme = 'light'; LSK('ui', uiTheme);
setUITheme = function(k){ if (UIB[k]) uiTheme = k; paintUI(); LSK('ui', uiTheme); if (doc){ drawRulers(); renderToolbar(); } updUIButton(); if ($('#uipop')) drawUIPop(); };
updUIButton = function(){ const b = $('#bUI'); if (b){ const c = uiNow(); b.innerHTML = `<span class="uisw one"><i style="background:${c.panel}"></i><i style="background:${c.canvas}"></i><i style="background:${c.acc}"></i></span>`; b.dataset.tip = 'uiThemeTip'; } };
uiThemeMenu = function(){ return [...Object.keys(UIB).map(k => { const c = Object.assign({}, UIB[k], UIC[k] || {}); return {l: `<i class="sdot" style="background:${c.panel}"></i>${t('ui_' + k)}`, chk: uiTheme === k, a: () => setUITheme(k)}; }), {l: t('ui_mine') + '…', ic: 'palette', a: openUIPop}]; };
toggleUI = function(){ const k = Object.keys(UIB); setUITheme(k[(k.indexOf(uiTheme) + 1) % k.length]); };
const ACCS = ['#B45309', '#C2410C', '#BE123C', '#7C3AED', '#2563EB', '#0E7490', '#15803D', '#44403C'], PANS = {light: ['#FAFAFA', '#FFFFFF', '#F1F5F9', '#F0F4F0', '#F5F0F6', '#E4E4E7'], sand: ['#F7F5F0', '#FBF6EC', '#F3EBDD', '#EFEAE4', '#EDEFE6', '#E6E2D8'], dark: ['#1B1C1F', '#101113', '#171A21', '#1A2130', '#1C231E', '#2B2B2E']};
function setUIC(k, v){ const c = UIC[uiTheme] = Object.assign({}, UIC[uiTheme]); c[k] = v; if (k === 'panel' && !('canvas' in (UIC[uiTheme + '_'] || {}))) c.canvas = crc('#FFFFFF', v) > crc('#111111', v) ? mixc(v, '#000000', .35) : mixc(v, '#000000', .06); if (k === 'canvas') UIC[uiTheme + '_'] = {canvas: 1}; LSK('uic', JSON.stringify(UIC)); paintUI(); updUIButton(); if (doc) drawRulers(); }
function drawUIPop(){ const p = $('#uipop'); if (!p) return; const c = uiNow(), row = (k, l, sw) => `<div class="uir${sw.length ? '' : ' one'}"><label>${t(l)}</label><div>${sw.map(s => `<button data-uk="${k}" data-uv="${s}" class="${c[k].toUpperCase() === s ? 'on' : ''}" style="background:${s}"></button>`).join('')}<input type="color" data-uk="${k}" value="${c[k]}" title="${t(l)}"></div></div>`;
  p.innerHTML = `<div class="uih">${t('uiTheme')}<button data-ux="x">${IC.close}</button></div><div class="uit">${Object.keys(UIB).map(k => { const z = Object.assign({}, UIB[k], UIC[k] || {}), v = uiVars(z); return `<button data-ut="${k}" class="${uiTheme === k ? 'on' : ''}"><span style="background:${z.canvas}"><i style="background:${z.panel};border-color:${v['--u-line']}"><u style="background:${v['--u-fg']}"></u><u style="background:${v['--u-mute']}"></u></i><b style="background:${v['--u-acc']}"></b></span>${t('ui_' + k)}</button>`; }).join('')}</div>
    <div class="uis">${t('ui_mine')}</div>${row('acc', 'ui_acc', ACCS)}${row('panel', 'ui_panel', PANS[uiTheme])}${row('canvas', 'ui_canvas', [])}<button class="btn" data-ux="reset" ${UIC[uiTheme] ? '' : 'disabled'}>${IC.restore}${t('ui_reset')}</button><div class="uis">${t('uiSize')}</div><div class="uiz">${UIZL.map(z => `<button data-uz="${z}" class="${Math.abs(UIZ.v - z) < .01 ? 'on' : ''}">${Math.round(z * 100)}%</button>`).join('')}</div>`; }
function openUIPop(){ closeMenus(); if ($('#uipop')) return $('#uipop').remove(); const p = document.createElement('div'); p.id = 'uipop'; document.body.appendChild(p); drawUIPop(); const r = $('#bUI').getBoundingClientRect(); p.style.top = r.bottom + 6 + 'px'; p.style.right = Math.max(8, innerWidth - r.right) + 'px';
  p.onclick = ev => { const b = ev.target.closest('button'); if (!b) return; const D = b.dataset; if (D.ut) return setUITheme(D.ut); if (D.uv){ setUIC(D.uk, D.uv); return drawUIPop(); } if (D.uz){ setUIZ(D.uz); return drawUIPop(); } if (D.ux === 'x') return p.remove(); if (D.ux === 'reset'){ delete UIC[uiTheme]; delete UIC[uiTheme + '_']; LSK('uic', JSON.stringify(UIC)); setUITheme(uiTheme); } };
  p.oninput = ev => { if (ev.target.type === 'color') setUIC(ev.target.dataset.uk, ev.target.value.toUpperCase()); }; p.onchange = ev => { if (ev.target.type === 'color') drawUIPop(); }; }
addEventListener('pointerdown', ev => { const p = $('#uipop'); if (p && !p.contains(ev.target) && !ev.target.closest('#bUI')) p.remove(); }, true);
$('#bUI').onclick = ev => { ev.stopPropagation(); openUIPop(); };
paintUI(); updUIButton();
window.__v10 = {replaceDialog, applyAsset, RP, groupSel, ungroupSel, setUITheme, setUIC, get GIN(){ return GIN; }, gUnits, gChain, uiVars, UIB, swapPlaces, replaceWithCopy, copySel};
