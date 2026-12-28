/* ==================================================================
   MakeIt v4: motion panel (glyph tiles, Tailwind animations, delay
   preview), video in every media slot, galleries, links
   ================================================================== */
Object.assign(IC, {
  gallery: P('<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/>'),
  coverflow: P('<rect x="8" y="5" width="8" height="14" rx="1.5"/><path d="M5 7v10M2 9v6M19 7v10M22 9v6"/>'), stack: P('<rect x="6" y="7" width="12" height="13" rx="1.5"/><path d="M8 4h8M10 1.5h4"/>'),
  strip: P('<rect x="2" y="6" width="6" height="12" rx="1"/><rect x="9" y="6" width="6" height="12" rx="1"/><rect x="16" y="6" width="6" height="12" rx="1"/>'),
  thumbs: P('<rect x="3" y="3" width="18" height="12" rx="1.5"/><rect x="3" y="17" width="5" height="4"/><rect x="9.5" y="17" width="5" height="4"/><rect x="16" y="17" width="5" height="4"/>'),
  masonry: P('<rect x="3" y="3" width="8" height="11" rx="1.5"/><rect x="13" y="3" width="8" height="6" rx="1.5"/><rect x="3" y="16" width="8" height="5" rx="1.5"/><rect x="13" y="11" width="8" height="10" rx="1.5"/>'),
  tailwind: P('<path d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.4C15.6 7.1 14.5 6 12 6zM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.4C10.6 13.1 9.5 12 7 12z"/>')
});
const vidMime = f => f.type.startsWith('video/') || /\.(mp4|webm|mov|m4v|ogv)$/i.test(f.name);
const looksVideoUrl = u => /\.(mp4|webm|mov|m4v|ogv)(\?|#|$)/i.test(u) || /youtu\.?be|vimeo\.com/i.test(u);

/* ---------------- motion panel ---------------- */
const GLYPH = {none: '∅', fade: '◐', up: '↑', down: '↓', left: '←', right: '→', zoom: '⤢', zoomout: '⤡', rotate: '↻', blur: '◌', flip: '⇅', flipy: '⇄', wipe: '▸', wipeup: '▴', wipediag: '◢', iris: '◉', bounce: '⤒', drop: '⤓',
  pulse: '◎', float: '≈', spin: '⟳', swing: '∿', kenburns: '⌖', 'tw-fade': '◐', 'tw-up': '↑', 'tw-down': '↓', 'tw-left': '←', 'tw-right': '→', 'tw-scale95': '⊡', 'tw-scale50': '⊙', 'tw-modal': '▣', 'tw-slideover': '⇤',
  'tw-spin': '⟳', 'tw-ping': '◎', 'tw-pulse': '◍', 'tw-bounce': '⤒'};
const TW_IN = ['tw-fade', 'tw-up', 'tw-down', 'tw-left', 'tw-right', 'tw-scale95', 'tw-scale50', 'tw-modal', 'tw-slideover'], TW_LOOP = ['tw-spin', 'tw-ping', 'tw-pulse', 'tw-bounce'];
const TW_DUR = [75, 100, 150, 200, 300, 500, 700, 1000], TW_DELAY = [0, 75, 100, 150, 200, 300, 500, 700, 1000];
function setAnim(k){
  selEls().forEach(x => { const prevLoop = x.anim && (MKPlayer.LOOP[x.anim.type] || x.anim.type === 'kenburns');
    if (k === 'none'){ x.anim = null; return; }
    x.anim = Object.assign({delay: 0, ease: 'out', trigger: 'enter'}, x.anim, {type: k});
    if (MKPlayer.LOOP[k] || k === 'kenburns') x.anim.dur = k === 'kenburns' ? 9 : (k.startsWith('tw-') ? ({'tw-pulse': 2}[k] || 1) : 2);
    else { if (prevLoop || x.anim.dur == null || x.anim.dur > 4) x.anim.dur = k.startsWith('tw-') ? 0.5 : 0.8; if (k.startsWith('tw-') && !String(x.anim.ease).startsWith('tw-')) x.anim.ease = 'tw-out'; } });
  commit(); renderMotion(); renderLayers(); testAnim();
}
const _renderMotion = renderMotion;
renderMotion = function(){
  _renderMotion();
  const p = $('#p-motion'), list = selEls(), e = list[0]; if (!list.length || !e) return;
  const a = e.anim || {}, ty = a.type || 'none';
  p.querySelectorAll('.ab[data-an]').forEach(b => { const i = b.querySelector('i'); if (i){ i.textContent = GLYPH[b.dataset.an] || '•'; i.className = 'gl'; } });
  const secs = [...p.querySelectorAll('.sec')], loopSec = secs[1];
  const tile = k => `<button class="ab ${ty === k ? 'on' : ''}" data-an="${k}" data-tip="tw_${k}"><i class="gl" style="--pv:${k}">${GLYPH[k]}</i>${t('an_' + k)}</button>`;
  const tw = document.createElement('div'); tw.className = 'sec';
  tw.innerHTML = `<div class="h5"><span class="twh">${IC.tailwind}Tailwind</span></div><div class="grid g3">${TW_IN.map(tile).join('')}</div><div class="h6">${t('twLoops')}</div><div class="grid g4">${TW_LOOP.map(tile).join('')}</div>`;
  (loopSec || secs[0]).after(tw);
  p.querySelectorAll('.ab[data-an]').forEach(b => b.onclick = () => setAnim(b.dataset.an));
  // timing: show the real delay in the preview and offer Tailwind presets
  const timing = secs.find(s => s.querySelector('[data-k="aDur"]'));
  if (timing && ty !== 'none'){
    const easeSel = timing.querySelector('select[data-k="aEase"]'); if (easeSel){ [['tw-linear', 'ease-linear'], ['tw-in', 'ease-in'], ['tw-out', 'ease-out'], ['tw-in-out', 'ease-in-out']].forEach(([v, l]) => { const o = document.createElement('option'); o.value = v; o.textContent = 'Tailwind ' + l; if ((a.ease || 'out') === v) o.selected = true; easeSel.appendChild(o); }); }
    const chips = (k, vals, curMs) => `<div class="chips twc">${vals.map(ms => `<button class="chip ${Math.round(curMs) === ms ? 'on' : ''}" data-tw="${k}" data-ms="${ms}">${ms}</button>`).join('')}</div>`;
    timing.insertAdjacentHTML('beforeend', `<div class="h6">${t('twDuration')}</div>${chips('dur', TW_DUR, (a.dur || 0) * 1000)}<div class="h6">${t('twDelay')}</div>${chips('delay', TW_DELAY, (a.delay || 0) * 1000)}`);
    timing.querySelectorAll('[data-tw]').forEach(b => b.onclick = () => { selEls().forEach(x => { if (!x.anim) return; x.anim[b.dataset.tw === 'dur' ? 'dur' : 'delay'] = +b.dataset.ms / 1000; }); commit(); renderMotion(); testAnim(); });
  }
  // on-click: open a video
  const ls = p.querySelector('select[data-k="lType"]');
  if (ls){ const o = document.createElement('option'); o.value = 'video'; o.textContent = t('ln_video'); if (e.link && e.link.type === 'video') o.selected = true; ls.appendChild(o);
    if (e.link && e.link.type === 'video'){
      const v = e.link.value, label = !v ? (e.type === 'video' ? t('thisVideo') : t('noVideoYet')) : (doc.assets[v] ? (doc.assets[v].startsWith('data:') ? t('videoFile') : doc.assets[v]) : v);
      ls.closest('.r').insertAdjacentHTML('afterend', `<div class="vlink"><span>${esc(String(label).slice(0, 60))}</span></div><div class="grid g2" style="margin-top:6px"><button class="pb" data-lv="file">${IC.upload}${t('fromFile')}</button><button class="pb" data-lv="url">${IC.link}${t('videoUrl')}</button></div>`);
      p.querySelectorAll('[data-lv]').forEach(b => b.onclick = async () => { const src = b.dataset.lv === 'file' ? await pickVideoAsset() : await askMediaUrl(true); if (!src) return; selEls().forEach(x => x.link = {type: 'video', value: src}); commit(); renderMotion(); });
    } }
};
// preview uses the real delay so the timeline can be checked on the canvas
testAnim = function(){
  const AN = MKPlayer.groupAnims(els()), list = selEls().filter(e => AN[e.id] && AN[e.id].type && AN[e.id].type !== 'none'); if (!list.length){ $('.tabs button[data-t="motion"]')?.click(); return; }
  const d0 = Math.min(...list.map(e => AN[e.id].delay || 0));
  list.forEach(e => { const A = AN[e.id], n = stage.querySelector(`[data-id="${e.id}"] .in`); if (!n) return; const dl = (A.delay || 0) - d0; MKPlayer.playAnim(n, A, dl);
    if (MKPlayer.LOOP[A.type] || A.type === 'kenburns') setTimeout(() => n.classList.remove('a-loop', 'a-kb', 'a-tw'), 3200 + dl * 1000); });
};

/* ---------------- media in every slot (images, videos, links) ---------------- */
async function ingestVideoAsset(file){
  if (file.size > 60e6 && !await ask(t('videoBig').replace('{mb}', Math.round(file.size / 1e6)), [t('continueBtn'), t('cancel')])) return null;
  busy(true, t('video') + '…'); const du = await blobToDataURL(file), id = uid('vid'); doc.assets[id] = du; MK.addAsset(id, du);
  const fr = await videoFrame(MK.url(id)); busy(false); if (fr && fr.poster){ doc.assets[id + '~p'] = fr.poster; MK.addAsset(id + '~p', fr.poster); } return id;
}
async function ingestMedia(file){ if (vidMime(file)) return ingestVideoAsset(file); const a = await ingest(file); return a ? a.id : null; }
function pickVideoAsset(){ return new Promise(res => { const i = document.createElement('input'); i.type = 'file'; i.accept = 'video/*'; i.onchange = async () => res(i.files[0] ? await ingestVideoAsset(i.files[0]) : null); i.click(); }); }
function pickMedia(multi){ return new Promise(res => { const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*,video/*'; i.multiple = !!multi; i.onchange = async () => { const ids = []; for (const f of i.files){ const id = await ingestMedia(f); if (id) ids.push(id); } renderImages(); res(ids); }; i.click(); }); }
/* a link becomes an asset: embedded when the site allows it, otherwise kept as a live link */
async function askMediaUrl(videoOnly){
  const u = await prompt_(videoOnly ? t('videoUrlAsk') : t('mediaUrlAsk'), 'https://'); if (!u || !/^https?:\/\/.+/i.test(u)) return null;
  const id = uid(looksVideoUrl(u) ? 'vid' : 'a');
  if (looksVideoUrl(u)){ doc.assets[id] = u; MK.addAsset(id, u); const emb = MK.embedOf(u, {});
    if (emb.kind === 'youtube'){ const pu = `https://i.ytimg.com/vi/${emb.id}/hqdefault.jpg`; try { const d = await blobToDataURL(await (await fetch(pu)).blob()); doc.assets[id + '~p'] = d; } catch(e){ doc.assets[id + '~p'] = pu; } MK.addAsset(id + '~p', doc.assets[id + '~p']); }
    else if (!emb.iframe){ const fr = await videoFrame(u); if (fr && fr.poster){ doc.assets[id + '~p'] = fr.poster; MK.addAsset(id + '~p', fr.poster); } }
    return id; }
  if (videoOnly) return null;
  busy(true, t('downloading'));
  try { const b = await (await fetch(u)).blob(); if (!b.type.startsWith('image/')) throw 0; const a = await ingest(new File([b], 'link', {type: b.type})); busy(false); if (a) return a.id; }
  catch(e){ busy(false); }
  doc.assets[id] = u; MK.addAsset(id, u); toast(t('linkedNotEmbedded')); return id;
}
async function imageFromUrl(target, slot){
  const id = await askMediaUrl(false); if (!id) return;
  const isV = MK.isVid(id);
  if (target){ if (target.type === 'image' && isV){ const e = mkVideo({x: target.x, y: target.y, w: target.w, h: target.h}, {embed: doc.assets[id].startsWith('data:') ? null : doc.assets[id], asset: doc.assets[id].startsWith('data:') ? id : null, poster: MK.posterOf(id) ? id + '~p' : null}); const P_ = els(); P_.splice(P_.indexOf(target), 1, e); renderStage(); setSel([e.id]); renderLayers(); commit(); return; }
    assignAsset(target, id, slot); setSel([target.id]); renderInspector(); return; }
  if (isV){ const raw = doc.assets[id]; const e = mkVideo(center(960, 540), {embed: raw, poster: MK.posterOf(id) ? id + '~p' : null}); addEls([e]); setSel([e.id]); return; }
  const n = await natSize(id).catch(() => ({w: 1200, h: 800})); addEls([mkImage(id, fitBox(n.w || 1200, n.h || 800))]); renderImages();
}
const _assignAsset4 = assignAsset;
assignAsset = function(e, id, slot, more){ if (e && e.type === 'gallery'){ e.items = [...(e.items || []), id, ...(more || [])]; renderStage(); commit(); renderInspector(); return; } return _assignAsset4(e, id, slot, more); };
// file input: videos go into carousel / compare / gallery slots instead of becoming a separate element
$('#fImg').addEventListener('change', async ev => {
  const tgt = pickCtx?.id ? byId(pickCtx.id) : null; if (!tgt || !['carousel', 'compare', 'gallery'].includes(tgt.type)) return;
  const files = [...ev.target.files]; if (!files.some(vidMime) && tgt.type !== 'gallery') return;
  ev.stopImmediatePropagation(); const slot = pickCtx.slot; pickCtx = null; const ids = []; for (const f of files){ const id = await ingestMedia(f); if (id) ids.push(id); }
  if (!ids.length) return; if (tgt.type === 'compare') assignAsset(tgt, ids[0], slot); else assignAsset(tgt, ids[0], slot, ids.slice(1)); renderImages(); setSel([tgt.id]);
}, true);
// keep poster frames of videos that are still in use when exporting / pruning
const _usedAssetIds = usedAssetIds; usedAssetIds = function(d){ const s = _usedAssetIds(d); [...d.pages.flatMap(p => p.elements), ...d.master.elements].forEach(e => { (e.items || []).forEach(a => s.add(a)); if (e.link && e.link.type === 'video' && e.link.value) s.add(e.link.value); }); [...s].forEach(id => s.add(id + '~p')); return s; };

/* ---------------- galleries ---------------- */
const GSTYLES = [['grid', 'gallery'], ['masonry', 'masonry'], ['thumbs', 'thumbs'], ['coverflow', 'coverflow'], ['strip', 'strip'], ['stack', 'stack']];
function libPhotos(){ return Object.keys(LIB).filter(k => !/^(art|mk)_/.test(k)); }
function mkGallery(style, g){
  const sizes = {grid: [1200, 680], masonry: [1200, 760], thumbs: [1100, 720], coverflow: [1400, 640], strip: [1500, 460], stack: [900, 680]}[style] || [1200, 680];
  const items = libPhotos().slice(0, style === 'stack' ? 4 : 6);
  return base('gallery', Object.assign(g || center(sizes[0], sizes[1]), {style, items, cols: style === 'masonry' ? 3 : 3, gap: style === 'coverflow' ? 0 : 12, itemR: style === 'coverflow' || style === 'stack' ? 16 : 10, fit: 'cover', auto: style === 'coverflow' || style === 'thumbs', interval: 4, arrows: true, dots: true, lightbox: true, thumbH: 18, itemW: 42, radius: 0}));
}
const _insertKind4 = insertKind;
insertKind = function(k, at){ if (k.startsWith('gal-')){ const e = mkGallery(k.slice(4)); if (at){ e.x = Math.round(at.x - e.w / 2); e.y = Math.round(at.y - e.h / 2); } addEls([e]); setSel([e.id]); return e; } if (k === 'image-url') return imageFromUrl(); return _insertKind4(k, at); };
const _renderInsert4 = renderInsert;
renderInsert = function(){ _renderInsert4(); const box = $('#p-insert'); if (!box || box.querySelector('.galins')) return;
  const h = document.createElement('div'); h.className = 'galins';
  h.innerHTML = `<div class="h5">${t('galleries')}</div><div class="ins">${GSTYLES.map(([k, ic]) => `<button draggable="true" data-ins="gal-${k}" data-tip="gal_${k}">${IC[ic]}<span>${t('gal_' + k)}</span></button>`).join('')}</div>
    <div class="h5" style="margin-top:12px">${t('fromLink')}</div><div class="ins"><button data-ins="image-url">${IC.link}<span>${t('imageUrl')}</span></button><button data-ins="video-url">${IC.video}<span>${t('videoUrl')}</span></button></div>`;
  box.appendChild(h);
  h.querySelectorAll('[data-ins]').forEach(b => { b.onclick = () => b.dataset.ins === 'video-url' ? videoFromUrl() : insertKind(b.dataset.ins);
    b.addEventListener('dragstart', ev => { ev.dataTransfer.setData('text/x-insert', b.dataset.ins); ev.dataTransfer.effectAllowed = 'copy'; }); });
};
renderInsert();
MENUS.insert = (orig => () => { const m = orig(); const i = m.findIndex(x => x && x.ic === 'video'); m.splice(i + 1, 0, {l: t('galleries'), ic: 'gallery', sub: GSTYLES.map(([k, ic]) => ({l: t('gal_' + k), ic, a: () => insertKind('gal-' + k)}))}, {l: dots(t('imageUrl')), ic: 'link', a: () => imageFromUrl()}); return m; })(MENUS.insert);
const _PLACE = MENUS.file; MENUS.file = () => { const m = _PLACE(); const pl = m.find(x => x && x.ic === 'image' && x.sub); if (pl) pl.sub.splice(1, 0, {l: dots(t('imageUrl')), ic: 'link', a: () => imageFromUrl()}); return m; };
// inspector
const _renderDesign4 = renderDesign;
renderDesign = function(){
  _renderDesign4(); const list = selEls(); if (list.length !== 1) return; const e = list[0], p = $('#p-design');
  if (e.type !== 'gallery') return;
  const st = e.style || 'grid', sec = document.createElement('div'); sec.className = 'sec';
  sec.innerHTML = `<div class="h5">${t('gallery')}<span style="text-transform:none;letter-spacing:0">${(e.items || []).length}</span></div>
    <div class="gsty">${GSTYLES.map(([k, ic]) => `<button class="${st === k ? 'on' : ''}" data-gs="${k}">${IC[ic]}<span>${t('gal_' + k)}</span></button>`).join('')}</div>
    <div class="gitems">${(e.items || []).map((a, i) => `<div class="gim" data-i="${i}">${a && typeof a === 'object' && a.k === 'text' ? `<div class="gtxt" style="background:${MK.palette(doc, view.dark)[a.bg] || a.bg || '#888'};color:${MK.palette(doc, view.dark)[a.color] || '#fff'}">${esc((a.title || '').slice(0, 14))}</div>` : MK.isVid(a) ? (MK.posterOf(a) ? `<img src="${MK.posterOf(a)}">` : '') + `<b>▶</b>` : `<img src="${MK.url(a)}">`}<button data-gd="${i}" title="${t('delete')}">×</button><button class="mv" data-gm="${i}" title="←">‹</button></div>`).join('')}</div>
    <div class="grid g3" style="margin-top:8px"><button class="pb" data-ga="add">${IC.plus}${t('add')}</button><button class="pb" data-ga="url">${IC.link}${t('fromLink')}</button><button class="pb" data-ga="lib">${IC.image}${t('it_lib')}</button></div>
    ${st === 'grid' || st === 'masonry' ? `<div class="r" style="margin-top:8px"><label>${t('cols')}</label>${rng('cols', e.cols || 3, 1, 6, 1)}</div>` : ''}
    ${st !== 'coverflow' && st !== 'stack' ? `<div class="r"><label>${t('gap')}</label>${rng('gap', e.gap ?? 12, 0, 60, 1)}</div>` : ''}
    <div class="r"><label>${t('itemRadius')}</label>${rng('itemR', e.itemR ?? 10, 0, 60, 1)}</div>
    ${st === 'strip' ? `<div class="r"><label>${t('itemWidth')}</label>${rng('itemW', e.itemW || 42, 15, 100, 1)}</div>` : ''}
    ${st === 'thumbs' ? `<div class="r"><label>${t('thumbSize')}</label>${rng('thumbH', e.thumbH ?? 18, 8, 40, 1)}</div>` : ''}
    <div class="r"><label>${t('fit')}</label>${seg('fit', e.fit || 'cover', [['cover', t('fill')], ['contain', t('fitIn')]])}</div>
    ${['coverflow', 'thumbs', 'stack'].includes(st) ? `<div class="r"><label>${t('autoplay')}</label>${seg('auto', !!e.auto, [[true, t('on')], [false, t('off')]])}</div>${e.auto ? `<div class="r"><label>${t('interval')}</label>${rng('interval', e.interval || 4, 1, 15, 0.5)}</div>` : ''}` : ''}
    ${st !== 'grid' && st !== 'masonry' ? `<div class="r"><label>${t('arrows')}</label>${seg('arrows', e.arrows !== false, [[true, t('on')], [false, t('off')]])}</div>` : ''}
    <div class="r"><label>${t('lightboxOpt')}</label>${seg('lightbox', e.lightbox !== false, [[true, t('on')], [false, t('off')]])}</div>
    <p class="hint">${t('galleryHint')}</p>`;
  p.insertBefore(sec, p.children[1] || null);
  sec.querySelectorAll('input[type=range]').forEach(i => { i.oninput = () => { e[i.dataset.k] = +i.value; sec.querySelector(`[data-rv="${i.dataset.k}"]`).textContent = i.value; renderStage(); }; i.onchange = () => commit(); });
  sec.querySelectorAll('.seg button[data-k]').forEach(b => b.onclick = () => { const v = b.dataset.v; e[b.dataset.k] = v === 'true' ? true : v === 'false' ? false : v; renderStage(); commit(); renderInspector(); });
  sec.querySelectorAll('[data-gs]').forEach(b => b.onclick = () => { e.style = b.dataset.gs; if (e.style === 'coverflow' || e.style === 'stack'){ e.gap = 0; e.itemR = Math.max(e.itemR ?? 10, 16); } renderStage(); commit(); renderInspector(); });
  sec.querySelectorAll('[data-gd]').forEach(b => b.onclick = () => { e.items.splice(+b.dataset.gd, 1); renderStage(); commit(); renderInspector(); });
  sec.querySelectorAll('[data-gm]').forEach(b => b.onclick = () => { const i = +b.dataset.gm; if (i < 1) return; [e.items[i - 1], e.items[i]] = [e.items[i], e.items[i - 1]]; renderStage(); commit(); renderInspector(); });
  sec.querySelectorAll('[data-ga]').forEach(b => b.onclick = async () => { const a = b.dataset.ga;
    if (a === 'add'){ const ids = await pickMedia(true); if (ids.length){ e.items = [...(e.items || []), ...ids]; renderStage(); commit(); renderInspector(); } }
    if (a === 'url'){ const id = await askMediaUrl(false); if (id){ e.items = [...(e.items || []), id]; renderStage(); commit(); renderInspector(); } }
    if (a === 'lib'){ imgTab = 'lib'; $('.tabs button[data-t="images"]')?.click(); if (PANEL.lmin) togglePanel('lmin'); renderImages(); toast(t('galLibHint')); } });
};
// clicking a library image while a gallery is selected adds it
document.addEventListener('click', ev => { const im = ev.target.closest('#p-images .imgs .im'); if (!im) return; const s = selEls(); if (s.length !== 1 || s[0].type !== 'gallery') return;
  const img = im.querySelector('img'); if (!img) return; const id = Object.keys(allAssets()).find(k => MK.url(k) === img.getAttribute('src')); if (!id) return; ev.stopImmediatePropagation(); s[0].items = [...(s[0].items || []), id]; renderStage(); commit(); renderInspector(); }, true);
// contextual bar for gallery / carousel / compare: media + links
const _showCtx = showCtx;
showCtx = function(e, kind){
  if ((kind || e.type) === 'gallery'){ CTX.id = e.id; CTX.kind = 'gallery';
    ctxEl.innerHTML = cb('gadd', 'plus', 'ctxAddMedia', false, t('add')) + cb('gurl', 'link', 'fromLink') + cb('gstyle', 'gallery', 'gallery', false, t('gal_' + (e.style || 'grid'))) + SEP + cb('close', 'close', 'close');
    ctxEl.classList.add('on'); $('#work').classList.add('ctxon'); placeCtx(); return; }
  _showCtx(e, kind);
  if (CTX.kind === 'image') ctxEl.querySelector('[data-ca="lib"]')?.insertAdjacentHTML('afterend', cb('iurl', 'globe', 'fromLink'));
  if (CTX.kind === 'carousel') ctxEl.querySelector('[data-ca="caradd"]')?.insertAdjacentHTML('afterend', cb('carurl', 'link', 'fromLink'));
  if (CTX.kind === 'compare'){ ctxEl.querySelector('[data-ca="cmpb"]')?.insertAdjacentHTML('afterend', cb('cmpurl', 'link', 'fromLink')); }
};
ctxEl.addEventListener('click', async ev => {
  const b = ev.target.closest('[data-ca]'); if (!b) return; const a = b.dataset.ca, e = byId(CTX.id); if (!e) return;
  const H = () => { ev.stopImmediatePropagation(); };
  if (a === 'gadd'){ H(); const ids = await pickMedia(true); if (ids.length){ e.items = [...(e.items || []), ...ids]; renderStage(); commit(); renderInspector(); showCtx(e); } }
  else if (a === 'gurl'){ H(); const id = await askMediaUrl(false); if (id){ e.items = [...(e.items || []), id]; renderStage(); commit(); renderInspector(); showCtx(e); } }
  else if (a === 'gstyle'){ H(); const r = b.getBoundingClientRect(); showMenu(GSTYLES.map(([k, ic]) => ({l: t('gal_' + k), ic, chk: (e.style || 'grid') === k, a: () => { e.style = k; renderStage(); commit(); renderInspector(); showCtx(e); }})), r.left, r.bottom + 4); }
  else if (a === 'iurl'){ H(); imageFromUrl(e); }
  else if (a === 'carurl'){ H(); const id = await askMediaUrl(false); if (id){ e.assets = [...(e.assets || []).filter(Boolean), id]; renderStage(); commit(); renderInspector(); showCtx(e); } }
  else if (a === 'cmpurl'){ H(); const r = b.getBoundingClientRect(); showMenu([['a', t('before')], ['b', t('after')]].map(([s, l]) => ({l, a: async () => { const id = await askMediaUrl(false); if (id){ e[s] = id; renderStage(); commit(); showCtx(e); } }})), r.left, r.bottom + 4); }
  else if (a === 'caradd' && e.type === 'carousel'){ H(); const ids = await pickMedia(true); if (ids.length){ e.assets = (e.assets || []).filter(Boolean).concat(ids); renderStage(); commit(); renderInspector(); showCtx(e); } }
}, true);
// double-click a gallery → bar
vp.addEventListener('dblclick', ev => { if (mode !== 'edit') return; const n = elAt(ev), e = n && byId(n.dataset.id); if (e && e.type === 'gallery'){ ev.stopImmediatePropagation(); setSel([e.id]); showCtx(e); } }, true);
vp.addEventListener('pointerdown', ev => { if (mode !== 'edit' || ev.button !== 0) return; const n = elAt(ev), e = n && byId(n.dataset.id); if (!e || e.type !== 'gallery') return;
  const now = performance.now(); if (vp._gl && vp._gl.id === e.id && now - vp._gl.t < 450){ vp._gl = null; setTimeout(() => { setSel([e.id]); showCtx(e); }, 0); } else vp._gl = {id: e.id, t: now}; }, true);
window.__v3.showCtx = (e, k) => showCtx(e, k);
window.__v4 = {mkGallery, askMediaUrl, imageFromUrl, ingestMedia, setAnim};
