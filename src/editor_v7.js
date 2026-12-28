/* ==================================================================
   MakeIt v7 · 3D models, music, HTML widgets, 2GIS maps, chart data,
   Embla-style carousels, hover gallery, react-icons, free stock sources
   ================================================================== */
Object.assign(IC, {box3d: P('<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>'), music: P('<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>'),
  code: P('<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>'), map: P('<path d="M9 3 3 6v15l6-3 6 3 6-3V3l-6 3z"/><path d="M9 3v15M15 6v15"/>'), pie: P('<path d="M21 12A9 9 0 1 1 12 3v9z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15z"/>'),
  lineCh: P('<path d="M3 3v18h18"/><path d="m7 14 4-4 3 3 5-6"/>'), clock: P('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'), slides: P('<rect x="6" y="5" width="12" height="14" rx="2"/><path d="M2 7v10M22 7v10"/>')});
const LSK = (k, v) => { try { if (v === undefined) return localStorage.getItem('makeit-' + k) || ''; localStorage.setItem('makeit-' + k, v); } catch(e){ return ''; } };
const readAs = f => new Promise(r => { const x = new FileReader(); x.onload = () => r(x.result); x.readAsDataURL(f); });
const pickFile = accept => new Promise(r => { const i = document.createElement('input'); i.type = 'file'; i.accept = accept; i.onchange = () => r(i.files[0] || null); i.click(); });
function field(label, html){ return `<div class="r"><label>${label}</label>${html}</div>`; }
const inp = (id, v, ph, type) => `<input class="in-t" data-f="${id}" value="${esc(v ?? '')}" placeholder="${esc(ph || '')}" ${type ? `type="${type}"` : ''}>`;
function bindFields(sec, e, after){ sec.querySelectorAll('[data-f]').forEach(i => i.onchange = () => { const k = i.dataset.f, v = i.type === 'number' || i.type === 'range' ? +i.value : i.value; if (k.startsWith('p.')) { e.params = e.params || {}; e.params[k.slice(2)] = i.type === 'checkbox' ? i.checked : v; } else e[k] = i.type === 'checkbox' ? i.checked : v; renderStage(); commit(); after && after(); }); }

/* ======================= 3D models ======================= */
function mkModel(g, o){ return base('model', Object.assign(g || center(900, 700), {autoRotate: true, orbit: true, speed: 1, exposure: 1, light: 1, shadow: true, fov: 35, yaw: 30, pitch: 18, dist: 5.5, radius: 0}, o || {})); }
async function import3D(target){
  const f = await pickFile('.glb,.gltf,.obj,.stl,.ply,.fbx'); if (!f) return; const ext = f.name.split('.').pop().toLowerCase();
  if (!MK3D.FMT[ext]) return toast(t('m3dBadFormat'));
  if (ext === 'gltf') toast(t('m3dGltfHint'));
  busy(true, '3D…'); const du = await readAs(f), id = uid('m3d'); doc.assets[id] = du; MK.addAsset(id, du); busy(false);
  const e = target || mkModel(); ameta(id).name = f.name; ameta(id).fmt = ext; Object.assign(e, {asset: id, fmt: ext, name: f.name, embed: null}); if (!target) addEls([e]);
  await makePoster(e); renderStage(); commit(); setSel([e.id]); renderInspector();
}
async function makePoster(e, view){
  const host = document.createElement('div'); host.style.cssText = `position:fixed;left:-${e.w + 50}px;top:0;width:${Math.round(e.w)}px;height:${Math.round(e.h)}px`; document.body.appendChild(host);
  try { let shot = null; const v = await MK3D.mount(host, Object.assign({}, e, view || {}), MK.url(e.asset), {live: false, onPoster: d => shot = d}); v.dispose();
    if (shot){ const pid = uid('a'); doc.assets[pid] = shot; MK.addAsset(pid, shot); e.poster = pid; } } catch(err){ console.warn(err); toast(t('m3dFail')); }
  host.remove();
}
function open3DView(e){
  if (!e.asset) return toast(t('m3dNoFile'));
  const d = $('#dlg'), b = d.querySelector('.box'); b.classList.add('wide');
  b.innerHTML = `<h3>${IC.box3d}${esc(e.name || '3D')}</h3><div class="v3d" style="aspect-ratio:${e.w}/${e.h}"></div><p class="hint">${t('m3dViewHint')}</p><div class="acts"><button class="btn" data-x="c">${t('cancel')}</button><button class="btn pri" data-x="ok">${t('m3dUseView')}</button></div>`;
  d.classList.add('on'); let v = null; MK3D.mount(b.querySelector('.v3d'), Object.assign({}, e, {autoRotate: false}), MK.url(e.asset), {interactive: true, live: true, pan: false}).then(x => v = x).catch(() => toast(t('m3dFail')));
  const close = () => { v && v.dispose(); d.classList.remove('on'); b.classList.remove('wide'); };
  b.onclick = async ev => { const x = ev.target.closest('[data-x]'); if (!x) return; if (x.dataset.x === 'ok' && v){ Object.assign(e, v.view()); const shot = v.snapshot(); const pid = uid('a'); doc.assets[pid] = shot; MK.addAsset(pid, shot); e.poster = pid; renderStage(); commit(); renderInspector(); } close(); };
}
async function sketchfabDialog(target){
  const d = $('#dlg'), b = d.querySelector('.box'); b.classList.add('wide');
  b.innerHTML = `<h3>${IC.box3d}Sketchfab</h3><div class="urlrow"><input class="in-t" id="sfQ" placeholder="${t('m3dSearchPh')}"><button class="btn pri" id="sfGo">${IC.search}</button></div>
    <details class="keybox"><summary>${IC.key2}${t('sfToken')}</summary><input class="in-t" id="sfT" placeholder="API token" value="${esc(LSK('sketchfab'))}"><p class="hint">${t('sfTokenHint')}</p></details>
    <div class="sfres" id="sfR"><p class="hint">${t('sfIntro')}</p></div><div class="acts"><button class="btn" data-x="c">${t('close')}</button></div>`;
  d.classList.add('on'); const R_ = b.querySelector('#sfR');
  b.querySelector('#sfT').onchange = ev => LSK('sketchfab', ev.target.value.trim());
  const go = async () => { const q = b.querySelector('#sfQ').value.trim(); if (!q) return; R_.innerHTML = `<p class="hint">${t('searching')}</p>`;
    try { const j = await (await fetch(`https://api.sketchfab.com/v3/search?type=models&q=${encodeURIComponent(q)}&count=24${LSK('sketchfab') ? '&downloadable=true' : ''}`)).json();
      R_.innerHTML = (j.results || []).map(m => { const th = (m.thumbnails && m.thumbnails.images || []).sort((a, z) => Math.abs(a.width - 400) - Math.abs(z.width - 400))[0]; return `<div class="sfi"><img src="${th ? th.url : ''}"><b>${esc(m.name)}</b><span>${esc(m.user && m.user.displayName || '')}</span><div><button class="btn" data-sf="emb" data-u="${m.uid}" data-n="${esc(m.name)}">${t('sfEmbed')}</button>${m.isDownloadable ? `<button class="btn pri" data-sf="dl" data-u="${m.uid}" data-n="${esc(m.name)}">GLB</button>` : ''}</div></div>`; }).join('') || `<p class="hint">${t('noResults')}</p>`;
    } catch(err){ R_.innerHTML = `<p class="hint warn">${t('netFail')}</p>`; } };
  b.querySelector('#sfGo').onclick = go; b.querySelector('#sfQ').onkeydown = ev => { if (ev.key === 'Enter') go(); };
  b.onclick = async ev => { const x = ev.target.closest('[data-x],[data-sf]'); if (!x) return; if (x.dataset.x){ d.classList.remove('on'); b.classList.remove('wide'); return; }
    const e = target || mkModel(); const uidM = x.dataset.u, name = x.dataset.n;
    if (x.dataset.sf === 'emb'){ const th = x.closest('.sfi').querySelector('img').src; Object.assign(e, {embed: `https://sketchfab.com/3d-models/${uidM}`, name, asset: null}); try { const dd = await blobToDataURL(await (await fetch(th)).blob()); const pid = uid('a'); doc.assets[pid] = dd; MK.addAsset(pid, dd); e.poster = pid; } catch(er){} }
    else { const tok = LSK('sketchfab'); if (!tok) return toast(t('sfNeedToken')); busy(true, 'Sketchfab…');
      try { const j = await (await fetch(`https://api.sketchfab.com/v3/models/${uidM}/download`, {headers: {Authorization: 'Token ' + tok}})).json(); const u = j.glb && j.glb.url; if (!u) throw 0;
        const du = await blobToDataURL(await (await fetch(u)).blob()), id = uid('m3d'); doc.assets[id] = du; MK.addAsset(id, du); Object.assign(e, {asset: id, fmt: 'glb', name, embed: null}); busy(false); await makePoster(e); }
      catch(er){ busy(false); return toast(t('netFail')); } }
    d.classList.remove('on'); b.classList.remove('wide'); if (!target) addEls([e]); renderStage(); commit(); setSel([e.id]); renderInspector(); };
}

/* ======================= music ======================= */
function mkAudio(o){ return base('audio', Object.assign(center(560, 120), {style: 'bar', title: t('audioTitle'), artist: '', autoplay: false, loop: true, volume: 0.8, radius: 60, fill: 'surface', font: 'head', size: 22}, o || {})); }
async function importAudio(target){ const f = await pickFile('audio/*,.mp3,.m4a,.wav,.ogg'); if (!f) return; busy(true, '♪'); const du = await readAs(f), id = uid('aud'); doc.assets[id] = du; MK.addAsset(id, du); busy(false);
  const e = target || mkAudio(); Object.assign(e, {asset: id, src: null, title: e.title && e.title !== t('audioTitle') ? e.title : f.name.replace(/\.[^.]+$/, '')}); if (!target) addEls([e]); renderStage(); commit(); setSel([e.id]); renderInspector(); }
async function audioFromUrl(target){ const u = await prompt_(t('audioUrlAsk'), 'https://'); if (!u || !/^https?:\/\//.test(u)) return; const e = target || mkAudio(); Object.assign(e, {src: u, asset: null}); if (!target) addEls([e]); renderStage(); commit(); setSel([e.id]); renderInspector(); }

/* ======================= HTML widgets ======================= */
const WIDGETS = {clock: {w: 620, h: 300, p: {seconds: false, color: '#111111'}}, countdown: {w: 900, h: 300, p: {date: '2027-01-01T00:00', lD: 'days', lH: 'hours', lM: 'min', lS: 'sec', color: '#111111'}}, marquee: {w: 1600, h: 160, p: {text: 'MakeIt · Design · Present · ', speed: 14, size: 40, color: '#111111'}},
  typing: {w: 900, h: 200, p: {words: 'Design|Present|Share', size: 14, color: '#111111'}}, ring: {w: 360, h: 360, p: {value: 72, accent: '#378ef0', track: '#e5e5e5', color: '#111111'}}, quotes: {w: 1100, h: 360, p: {items: '“Simplicity is the ultimate sophistication.” — Leonardo da Vinci|“Design is how it works.” — Steve Jobs', interval: 5, color: '#111111'}},
  embed: {w: 1100, h: 620, p: {url: 'https://'}}, custom: {w: 800, h: 450, p: {html: '<div style="display:grid;place-items:center;height:100%;font:700 6vmin Inter">Hello 👋</div>', css: ''}}};
function mkWidget(kind){ const W = WIDGETS[kind]; return base('widget', Object.assign(center(W.w, W.h), {widget: kind, name: t('wg_' + kind), params: clone(W.p), radius: 0})); }

/* ======================= maps ======================= */
function mkMap(provider){ return base('map', Object.assign(center(1200, 700), {provider, lat: 41.3111, lng: 69.2797, zoom: 15, pitch: provider === '2gis' ? 45 : 0, rotation: 0, markers: [{lat: 41.3111, lng: 69.2797, label: ''}], title: '', radius: 16, interactive: true, key: LSK('2gis')})); }
async function mapSnapshot(e){ const w = Math.min(1200, Math.round(e.w)), h = Math.min(1200, Math.round(e.h));
  const u = `https://static.maps.2gis.com/1.0?s=${w}x${h}&c=${e.lat},${e.lng}&z=${Math.round(e.zoom || 15)}${(e.markers || []).map(m => `&pt=${m.lat},${m.lng}~k:p~c:rd`).join('')}`;
  busy(true, '2GIS…'); try { const d = await blobToDataURL(await (await fetch(u)).blob()); const pid = uid('a'); doc.assets[pid] = d; MK.addAsset(pid, d); e.poster = pid; busy(false); renderStage(); commit(); renderInspector(); toast(t('mapSnapDone')); } catch(err){ busy(false); toast(t('netFail')); } }
async function geocode(e, q){ const key = e.key || LSK('2gis'); if (!key) return toast(t('mapNeedKey'));
  try { const j = await (await fetch(`https://catalog.api.2gis.com/3.0/items/geocode?q=${encodeURIComponent(q)}&fields=items.point&key=${encodeURIComponent(key)}`)).json(); const it = j.result && j.result.items && j.result.items[0]; if (!it || !it.point) return toast(t('noResults'));
    e.lat = +it.point.lat.toFixed(6); e.lng = +it.point.lon.toFixed(6); e.markers = [{lat: e.lat, lng: e.lng, label: it.name || ''}]; e.title = it.full_name || it.name || q; e.poster = null; renderStage(); commit(); renderInspector(); } catch(err){ toast(t('netFail')); } }

/* ======================= chart data editor ======================= */
function chartDataDialog(e){
  const d = $('#dlg'), b = d.querySelector('.box'); b.classList.add('wide'); let rows = clone(e.data || []);
  const draw = () => { b.innerHTML = `<h3>${IC.chart}${t('chartData')}</h3><p class="hint">${t('chartDataHint')}</p>
    <div class="cdg"><div class="cdh"><span>#</span><span>${t('label')}</span><span>${t('value')}</span><span></span></div>${rows.map((r, i) => `<div class="cdr" data-i="${i}"><span>${i + 1}</span><input class="in-t" data-c="l" value="${esc(r.l)}"><input class="in-t" data-c="v" type="number" step="any" value="${r.v}"><span class="cda"><button data-a="up" title="↑">↑</button><button data-a="dn" title="↓">↓</button><button data-a="hl" class="${e.hl === i ? 'on' : ''}" title="${t('highlight')}">★</button><button data-a="rm" title="${t('delete')}">×</button></span></div>`).join('')}</div>
    <div class="r" style="margin-top:8px"><button class="btn" data-a="add">${IC.plus}${t('addRow')}</button><button class="btn" data-a="paste">${IC.csv}${t('pasteData')}</button><button class="btn" data-a="sortD">${IC.sortD}</button><button class="btn" data-a="sortA">${IC.sortA}</button><span class="hint" style="margin:0 0 0 auto">Σ ${rows.reduce((a, r) => a + (+r.v || 0), 0).toLocaleString()}</span></div>
    <div class="acts"><button class="btn" data-x="c">${t('cancel')}</button><button class="btn pri" data-x="ok">${t('apply')}</button></div>`;
    b.querySelectorAll('.cdr input').forEach(i => i.oninput = () => { const r = rows[+i.closest('.cdr').dataset.i]; if (i.dataset.c === 'l') r.l = i.value; else r.v = +i.value; });
    b.querySelectorAll('.cdr input').forEach(i => i.addEventListener('paste', ev => { const tx = ev.clipboardData.getData('text/plain'); if (!/[\t\n]/.test(tx.trim())) return; ev.preventDefault(); rows = parseRows(tx); draw(); })); };
  const parseRows = tx => parseDelimited(tx).map(r => ({l: r[0].replace(/&amp;/g, '&'), v: +String(r[1] ?? r[0]).replace(/\s/g, '').replace(',', '.').replace(/[^\d.+-]/g, '') || 0})).filter(r => r.l !== '' || r.v);
  draw(); d.classList.add('on');
  b.onclick = async ev => { const x = ev.target.closest('[data-a],[data-x]'); if (!x) return; const r = x.closest('.cdr'), i = r ? +r.dataset.i : -1, a = x.dataset.a;
    if (a === 'up' && i > 0){ [rows[i - 1], rows[i]] = [rows[i], rows[i - 1]]; draw(); } if (a === 'dn' && i < rows.length - 1){ [rows[i + 1], rows[i]] = [rows[i], rows[i + 1]]; draw(); }
    if (a === 'rm'){ rows.splice(i, 1); draw(); } if (a === 'hl'){ e.hl = e.hl === i ? -1 : i; draw(); } if (a === 'add'){ rows.push({l: String(rows.length + 1), v: 0}); draw(); b.querySelector('.cdr:last-child input').focus(); }
    if (a === 'sortD'){ rows.sort((p, q) => q.v - p.v); draw(); } if (a === 'sortA'){ rows.sort((p, q) => p.v - q.v); draw(); }
    if (a === 'paste'){ const tx = await prompt_(t('pasteDataAsk'), ''); if (tx) { rows = parseRows(tx); draw(); } }
    if (x.dataset.x){ if (x.dataset.x === 'ok'){ e.data = rows; renderStage(); commit(); renderInspector(); } d.classList.remove('on'); b.classList.remove('wide'); } };
}

/* ======================= inspectors ======================= */
const _renderDesign7 = renderDesign;
renderDesign = function(){
  _renderDesign7(); const list = selEls(); if (list.length !== 1) return; const e = list[0], p = $('#p-design'); const sec = document.createElement('div'); sec.className = 'sec'; let h = '';
  if (e.type === 'model'){
    h = `<div class="h5">${IC.box3d}3D</div><div class="vprev">${e.poster ? `<img src="${MK.url(e.poster)}">` : ''}<span>${esc(e.name || '')}${e.embed ? ' · Sketchfab' : e.fmt ? ' · ' + e.fmt.toUpperCase() : ''}</span></div>
      <div class="grid g3" style="margin-top:8px"><button class="pb" data-m3="file">${IC.upload}${t('fromFile')}</button><button class="pb" data-m3="sf">${IC.search}Sketchfab</button><button class="pb" data-m3="view" ${e.asset ? '' : 'disabled'}>${IC.rotateT}${t('m3dView')}</button></div>
      ${field(t('m3dAutoRotate'), seg('autoRotate', e.autoRotate !== false, [[true, t('on')], [false, t('off')]]))}${field(t('m3dSpeed'), rng('speed', e.speed ?? 1, 0, 5, 0.1))}
      ${field(t('m3dOrbit'), seg('orbit', e.orbit !== false, [[true, t('on')], [false, t('off')]]))}${field(t('m3dZoom'), seg('zoomable', e.zoomable !== false, [[true, t('on')], [false, t('off')]]))}
      ${e.asset ? `${field(t('m3dExposure'), rng('exposure', e.exposure ?? 1, 0.2, 3, 0.05))}${field(t('m3dLight'), rng('light', e.light ?? 1, 0, 3, 0.05))}${field(t('m3dFov'), rng('fov', e.fov || 35, 15, 90, 1))}
      ${field(t('m3dShadow'), seg('shadow', e.shadow !== false, [[true, t('on')], [false, t('off')]]))}${field(t('m3dWire'), seg('wire', !!e.wire, [[true, t('on')], [false, t('off')]]))}${field(t('m3dAnim'), seg('anim3d', e.anim3d !== false, [[true, t('on')], [false, t('off')]]))}
      <div class="r"><label>${t('m3dTint')}</label><input type="color" data-f="tint" value="${e.tint || '#bfc4cc'}"><button class="btn" data-m3="untint">${t('none')}</button></div>
      <div class="r"><label>${t('background')}</label><input type="color" data-f="bg" value="${e.bg && e.bg[0] === '#' ? e.bg : '#ffffff'}"><button class="btn" data-m3="nobg">${t('transparent')}</button></div>` : ''}
      <p class="hint">${t('m3dHint')}</p>`;
  }
  if (e.type === 'audio'){
    h = `<div class="h5">${IC.music}${t('audio')}</div><div class="grid g2"><button class="pb" data-au="file">${IC.upload}${t('fromFile')}</button><button class="pb" data-au="url">${IC.link}${t('fromLink')}</button></div>
      ${field(t('audStyle'), seg('style', e.style || 'bar', [['bar', t('aud_bar')], ['button', t('aud_button')], ['hidden', t('aud_hidden')]]))}
      ${e.style !== 'hidden' ? `${field(t('audTitleL'), inp('title', e.title))}${field(t('audArtist'), inp('artist', e.artist))}` : ''}
      ${field(t('vAutoplay'), seg('autoplay', !!e.autoplay, [[true, t('on')], [false, t('off')]]))}${field(t('vLoop'), seg('loop', e.loop !== false, [[true, t('on')], [false, t('off')]]))}
      ${field(t('audFade'), seg('fadeIn', !!e.fadeIn, [[true, t('on')], [false, t('off')]]))}${field(t('audGlobal'), seg('global', !!e.global, [[true, t('on')], [false, t('off')]]))}
      ${field(t('volume'), rng('volume', e.volume ?? 0.8, 0, 1, 0.05))}<p class="hint">${t('audHint')}</p>`;
  }
  if (e.type === 'widget'){
    const W = WIDGETS[e.widget] || WIDGETS.custom, P_ = e.params || {};
    h = `<div class="h5">${IC.code}${t('wg_' + e.widget)}</div>` + Object.keys(W.p).map(k => k === 'html' || k === 'css' ? `<div class="h6">${k.toUpperCase()}</div><textarea class="in-a code" data-f="p.${k}" spellcheck="false" style="height:${k === 'html' ? 160 : 80}px">${esc(P_[k] || '')}</textarea>`
      : field(t('wp_' + k), typeof W.p[k] === 'boolean' ? `<input type="checkbox" data-f="p.${k}" ${P_[k] ? 'checked' : ''}>` : /color|accent|track/.test(k) ? `<input type="color" data-f="p.${k}" value="${P_[k] || '#111111'}">` : k === 'date' ? `<input class="in-t" type="datetime-local" data-f="p.${k}" value="${esc(P_[k] || '')}">` : inp('p.' + k, P_[k], '', typeof W.p[k] === 'number' ? 'number' : ''))).join('') + `<p class="hint">${t('wgHint')}</p>`;
  }
  if (e.type === 'map' && false){
    h = `<div class="h5">${IC.map}${e.provider === 'osm' ? 'OpenStreetMap' : '2GIS'}</div>
      ${e.provider === '2gis' ? `<div class="urlrow"><input class="in-t" id="mapQ" placeholder="${t('mapSearchPh')}"><button class="btn" id="mapGo">${IC.search}</button></div>` : ''}
      ${field(t('lat'), inp('lat', e.lat, '', 'number'))}${field(t('lng'), inp('lng', e.lng, '', 'number'))}${field(t('mapZoom'), rng('zoom', e.zoom || 15, 2, 20, 0.5))}
      ${e.provider === '2gis' ? `${field(t('mapMode'), seg('mapMode', (e.pitch || 0) > 0 ? '3d' : '2d', [['2d', '2D'], ['3d', '3D']]))}${(e.pitch || 0) > 0 ? field(t('mapPitch'), rng('pitch', e.pitch, 0, 60, 1)) : ''}${field(t('mapRotation'), rng('rotation', e.rotation || 0, -180, 180, 1))}
      ${field(t('mapStyle'), sel_('styleId', e.styleId || '', [['', t('mapLight')], ['e05ac437-fcc2-4845-ad74-b1de9ce07555', t('mapDark')]]))}${field(t('mapOrbit'), seg('orbit', !!e.orbit, [[true, t('on')], [false, t('off')]]))}` : ''}
      ${field(t('mapInteractive'), seg('interactive', e.interactive !== false, [[true, t('on')], [false, t('off')]]))}${field(t('mapLabel'), inp('mlabel', (e.markers && e.markers[0] && e.markers[0].label) || ''))}
      ${e.provider === '2gis' ? `<details class="keybox" ${e.key ? '' : 'open'}><summary>${IC.key2}MapGL API key</summary><input class="in-t" id="mapKey" value="${esc(e.key || LSK('2gis'))}"><p class="hint">${t('mapKeyHint')}</p></details>
      <div class="grid g2" style="margin-top:8px"><button class="pb" data-mp2="snap">${IC.image}${t('mapSnap')}</button><button class="pb" data-mp2="clear">${IC.restore}${t('mapClearSnap')}</button></div>` : ''}<p class="hint">${t('mapHint')}</p>`;
  }
  if (e.type === 'chart'){
    h = `<div class="h5">${IC.chart}${t('chartType')}</div><div class="gsty">${[['bar', 'chart'], ['hbar', 'alignL'], ['line', 'lineCh'], ['area', 'lineCh'], ['pie', 'pie'], ['donut', 'pie']].map(([k, ic]) => `<button class="${(e.kind || 'bar') === k ? 'on' : ''}" data-ck="${k}">${IC[ic] || IC.chart}<span>${t('ch_' + k)}</span></button>`).join('')}</div>
      <div class="cdmini">${(e.data || []).slice(0, 8).map((r, i) => `<div><span>${esc(r.l)}</span><b>${esc(String(r.v))}</b></div>`).join('')}${(e.data || []).length > 8 ? `<div><span>…</span><b>+${e.data.length - 8}</b></div>` : ''}</div>
      <div class="grid g2" style="margin-top:6px"><button class="pb" data-cd="edit">${IC.pencil}${t('chartEditData')}</button><button class="pb" data-cd="csv">${IC.csv}${t('pasteData')}</button></div>
      ${['pie', 'donut'].includes(e.kind) ? `${field(t('chPct'), seg('pct', !!e.pct, [[true, t('on')], [false, t('off')]]))}${e.kind === 'donut' ? field(t('chCenter'), inp('center', e.center)) + field(t('chHole'), rng('hole', e.hole ?? 0.58, 0.2, 0.85, 0.01)) : ''}` : ''}
      ${['line', 'area'].includes(e.kind) ? `${field(t('chSmooth'), seg('smooth', e.smooth !== false, [[true, t('on')], [false, t('off')]]))}${field(t('chGrid'), seg('grid', e.grid !== false, [[true, t('on')], [false, t('off')]]))}${field(t('lineW'), rng('lineW', e.lineW || 5, 1, 16, 0.5))}` : ''}`;
  }
  if (!h) return; sec.innerHTML = h; p.insertBefore(sec, p.children[1] || null);
  sec.querySelectorAll('input[type=range]').forEach(i => { i.oninput = () => { e[i.dataset.k] = +i.value; const rv = sec.querySelector(`[data-rv="${i.dataset.k}"]`); if (rv) rv.textContent = i.value; if (e.type === 'map') e.poster = null; renderStage(); }; i.onchange = () => commit(); });
  sec.querySelectorAll('.seg button[data-k]').forEach(btn => btn.onclick = () => { const k = btn.dataset.k, v = btn.dataset.v; if (k === 'mapMode'){ e.pitch = v === '3d' ? 45 : 0; if (v === '3d' && (e.zoom || 0) < 16) e.zoom = 16.5; e.poster = null; } else e[k] = v === 'true' ? true : v === 'false' ? false : v; renderStage(); commit(); renderInspector(); });
  sec.querySelectorAll('select.in-s').forEach(s => s.onchange = () => { e[s.dataset.k] = s.value; renderStage(); commit(); });
  bindFields(sec, e, () => { if (e.type === 'map'){ e.markers = [{lat: +e.lat, lng: +e.lng, label: e.mlabel || ''}]; e.poster = null; renderStage(); } });
  sec.querySelectorAll('[data-m3]').forEach(btn => btn.onclick = () => { const a = btn.dataset.m3; if (a === 'file') import3D(e); if (a === 'sf') sketchfabDialog(e); if (a === 'view') open3DView(e); if (a === 'untint'){ delete e.tint; commit(); } if (a === 'nobg'){ delete e.bg; renderStage(); commit(); renderInspector(); } });
  sec.querySelectorAll('[data-au]').forEach(btn => btn.onclick = () => btn.dataset.au === 'file' ? importAudio(e) : audioFromUrl(e));
  sec.querySelectorAll('[data-ck]').forEach(btn => btn.onclick = () => { e.kind = btn.dataset.ck; if (['pie', 'donut'].includes(e.kind) && e.colors !== 'single') e.colors = 'multi'; renderStage(); commit(); renderInspector(); });
  sec.querySelectorAll('[data-cd]').forEach(btn => btn.onclick = async () => { if (btn.dataset.cd === 'edit') return chartDataDialog(e); const tx = await prompt_(t('pasteDataAsk'), ''); if (!tx) return; const rows = parseDelimited(tx).map(r => ({l: r[0], v: +String(r[1] ?? '').replace(/\s/g, '').replace(',', '.').replace(/[^\d.+-]/g, '') || 0})); if (rows.length){ e.data = rows; renderStage(); commit(); renderInspector(); } });
  const mk = sec.querySelector('#mapKey'); if (mk) mk.onchange = () => { e.key = mk.value.trim(); LSK('2gis', e.key); commit(); };
  const mq = sec.querySelector('#mapQ'); if (mq){ const g = () => mq.value.trim() && geocode(e, mq.value.trim()); sec.querySelector('#mapGo').onclick = g; mq.onkeydown = ev => { if (ev.key === 'Enter') g(); }; }
  sec.querySelectorAll('[data-mp2]').forEach(btn => btn.onclick = () => { if (btn.dataset.mp2 === 'snap') mapSnapshot(e); else { e.poster = null; renderStage(); commit(); } });
};
// double-click: chart → data editor, model → 3D view
vp.addEventListener('dblclick', ev => { if (mode !== 'edit') return; const n = elAt(ev), e = n && byId(n.dataset.id); if (!e) return;
  if (e.type === 'chart'){ ev.stopImmediatePropagation(); chartDataDialog(e); } if (e.type === 'model' && e.asset){ ev.stopImmediatePropagation(); open3DView(e); } }, true);

/* ======================= galleries: Embla-style presets with text cards ======================= */
const EMB = [['slider', 'slides'], ['loop', 'restore'], ['autoscroll', 'strip'], ['parallax', 'image'], ['scale', 'zoom'], ['opacity', 'eye'], ['progress', 'lineCh'], ['variable', 'masonry'], ['vertical', 'stack'], ['cards', 'thumbs']];
GSTYLES.push(...EMB.map(([k, ic]) => [k, ic]));
const _mkGallery7 = mkGallery;
mkGallery = function(style, g){ const e = _mkGallery7(style, g); if (MK.EMBLA[style]){ const big = {slider: [1500, 640], loop: [1600, 600], autoscroll: [1700, 360], parallax: [1500, 680], scale: [1600, 600], opacity: [1600, 600], progress: [1500, 560], variable: [1700, 520], vertical: [900, 760], cards: [1600, 520]}[style];
  Object.assign(e, {w: big[0], h: big[1], x: Math.round((doc.w - big[0]) / 2), y: Math.round((doc.h - big[1]) / 2), gap: 16, itemR: 16, arrows: true, dots: true, auto: style === 'loop', loop: style === 'loop' || style === 'cards'});
  if (style === 'cards') e.items = [{k: 'text', title: t('cardT1'), body: t('cardB'), bg: 'accent', color: 'onAccent'}, {k: 'text', title: t('cardT2'), body: t('cardB'), bg: 'surface', color: 'text'}, {k: 'text', title: t('cardT3'), body: t('cardB'), bg: 'inv', color: 'onInv'}, ...libPhotos().slice(0, 3), {k: 'text', title: t('cardT4'), body: t('cardB'), bg: 'surface2', color: 'text'}]; }
  return e; };
const _renderDesign7b = renderDesign;
renderDesign = function(){
  _renderDesign7b(); const list = selEls(); if (list.length !== 1 || list[0].type !== 'gallery' || !MK.EMBLA[list[0].style]) return; const e = list[0], p = $('#p-design');
  const sec = document.createElement('div'); sec.className = 'sec'; const cards = (e.items || []).map((it, i) => [it, i]).filter(([it]) => it && typeof it === 'object' && it.k === 'text');
  sec.innerHTML = `<div class="h5">${t('textCards')}<span class="sub">${cards.length}</span></div>${cards.map(([it, i]) => `<div class="tcard" data-i="${i}"><input class="in-t" data-tc="title" value="${esc(it.title || '')}" placeholder="${t('title')}"><textarea class="in-a" data-tc="body" rows="2">${esc(it.body || '')}</textarea><div class="r">${sel_('tcbg' + i, it.bg || 'surface', ['accent', 'accent2', 'surface', 'surface2', 'inv', 'bg'].map(k => [k, k]))}<button class="btn" data-tcx="${i}">×</button></div></div>`).join('')}
    <div class="grid g2" style="margin-top:6px"><button class="pb" data-tca="add">${IC.plus}${t('addTextCard')}</button><button class="pb" data-tca="cap">${IC.text || IC.plus}${t('captions')}: ${e.captions ? t('on') : t('off')}</button></div>
    ${MK.EMBLA[e.style] && e.style !== 'variable' ? `<div class="r" style="margin-top:6px"><label>${t('itemWidth')}</label>${rng('itemW', e.itemW || MK.EMBLA[e.style].w, 15, 100, 1)}</div>` : ''}${e.style === 'autoscroll' ? `<div class="r"><label>${t('m3dSpeed')}</label>${rng('speed', e.speed ?? 1, 0.2, 5, 0.1)}</div>` : ''}`;
  const gs = [...p.querySelectorAll('.sec')].find(s => s.querySelector('.gsty')); (gs || p.children[1]).after(sec);
  sec.querySelectorAll('.tcard').forEach(c => { const it = e.items[+c.dataset.i]; c.querySelectorAll('[data-tc]').forEach(i => i.onchange = () => { it[i.dataset.tc] = i.value; renderStage(); commit(); }); c.querySelector('select').onchange = ev => { it.bg = ev.target.value; it.color = {accent: 'onAccent', inv: 'onInv'}[it.bg] || 'text'; renderStage(); commit(); }; });
  sec.querySelectorAll('[data-tcx]').forEach(b => b.onclick = () => { e.items.splice(+b.dataset.tcx, 1); renderStage(); commit(); renderInspector(); });
  sec.querySelectorAll('[data-tca]').forEach(b => b.onclick = () => { if (b.dataset.tca === 'add') e.items = [...(e.items || []), {k: 'text', title: t('title'), body: t('cardB'), bg: 'surface', color: 'text'}]; else e.captions = !e.captions; renderStage(); commit(); renderInspector(); });
  sec.querySelectorAll('input[type=range]').forEach(i => { i.oninput = () => { e[i.dataset.k] = +i.value; renderStage(); }; i.onchange = () => commit(); });
};

/* ======================= hover effects gallery ======================= */
HOVERS.length = 0; HOVERS.push('none', 'lift', 'zoom', 'zoomout', 'glow', 'tilt', 'magnetic', 'shimmer', 'dim', 'gray', 'unblur', 'rotate', 'shadow', 'outline', 'pop', 'wiggle', 'float', 'reveal', 'tint');
const _renderMotion7 = renderMotion;
renderMotion = function(){
  _renderMotion7(); const p = $('#p-motion'), list = selEls(), e = list[0]; if (!e || motTab !== 'ix') return;
  const hv = p.querySelector('.sec .chips [data-hv]'); if (!hv) return; const sec = hv.closest('.sec'), H = e.hoverCfg || {};
  sec.innerHTML = `<div class="h5">${t('hoverFx')}</div><div class="hvg mk-live">${HOVERS.map(k => `<button class="hvt ${(e.hover || 'none') === k ? 'on' : ''}" data-hv="${k}"><span class="hvd el hv-${k}"><span class="in"></span></span><em>${t('hv_' + k) !== 'hv_' + k ? t('hv_' + k) : k}</em></button>`).join('')}</div>
    ${e.hover && e.hover !== 'none' ? `<div class="r"><label>${t('intensity')}</label>${rng('hvI', H.i ?? 1, 0.2, 3, 0.1)}</div><div class="r"><label>${t('duration')}</label>${rng('hvD', H.d ?? 0.35, 0.1, 1.5, 0.05)}</div><div class="r"><label>${t('color')}</label><input type="color" id="hvC" value="${H.c && H.c[0] === '#' ? H.c : '#378ef0'}"><button class="btn" id="hvCx">${t('accentColor')}</button></div>` : ''}`;
  sec.querySelectorAll('[data-hv]').forEach(b => b.onclick = () => { selEls().forEach(x => x.hover = b.dataset.hv === 'none' ? null : b.dataset.hv); commit(); renderMotion(); });
  const setH = (k, v) => { selEls().forEach(x => { x.hoverCfg = Object.assign({}, x.hoverCfg, {[k]: v}); }); };
  sec.querySelectorAll('input[type=range]').forEach(i => { i.oninput = () => { setH(i.dataset.k === 'hvI' ? 'i' : 'd', +i.value); const rv = sec.querySelector(`[data-rv="${i.dataset.k}"]`); if (rv) rv.textContent = i.value; }; i.onchange = () => commit(); });
  const hc = sec.querySelector('#hvC'); if (hc){ hc.onchange = () => { setH('c', hc.value); commit(); }; sec.querySelector('#hvCx').onclick = () => { selEls().forEach(x => { if (x.hoverCfg) delete x.hoverCfg.c; }); commit(); renderMotion(); }; }
};

/* ======================= insert panel & menus ======================= */
const _renderInsert7 = renderInsert;
renderInsert = function(){ _renderInsert7(); const box = $('#p-insert'); if (!box || box.querySelector('.ins7')) return;
  const h = document.createElement('div'); h.className = 'ins7';
  h.innerHTML = `<div class="h5">${t('mediaMore')}</div><div class="ins"><button data-i7="3d">${IC.box3d}<span>${t('model3d')}</span></button><button data-i7="sf">${IC.search}<span>Sketchfab</span></button><button data-i7="audio">${IC.music}<span>${t('audio')}</span></button><button data-i7="audiourl">${IC.link}<span>${t('audioLink')}</span></button><button data-i7="2gis">${IC.map}<span>2GIS</span></button><button data-i7="osm">${IC.map}<span>OpenStreetMap</span></button></div>
    <div class="h5" style="margin-top:12px">${t('charts')}</div><div class="ins">${[['bar', 'chart'], ['hbar', 'alignL'], ['line', 'lineCh'], ['area', 'lineCh'], ['pie', 'pie'], ['donut', 'pie']].map(([k, ic]) => `<button data-ch7="${k}">${IC[ic] || IC.chart}<span>${t('ch_' + k)}</span></button>`).join('')}</div>
    <div class="h5" style="margin-top:12px">${t('widgets')}</div><div class="ins">${Object.keys(WIDGETS).map(k => `<button data-wg="${k}">${IC[{clock: 'clock', countdown: 'clock', marquee: 'strip', typing: 'text', ring: 'pie', quotes: 'quote', embed: 'globe', custom: 'code'}[k]] || IC.code}<span>${t('wg_' + k)}</span></button>`).join('')}</div>`;
  box.appendChild(h);
  h.querySelectorAll('[data-i7]').forEach(b => b.onclick = () => ({'3d': () => import3D(), sf: () => sketchfabDialog(), audio: () => importAudio(), audiourl: () => audioFromUrl(), '2gis': () => { const e = mkMap('2gis'); addEls([e]); setSel([e.id]); }, osm: () => { const e = mkMap('osm'); addEls([e]); setSel([e.id]); }})[b.dataset.i7]());
  h.querySelectorAll('[data-ch7]').forEach(b => b.onclick = () => { const e = mkChart(b.dataset.ch7 === 'hbar' ? 'hbar' : b.dataset.ch7); e.kind = b.dataset.ch7; if (['pie', 'donut'].includes(e.kind)){ e.colors = 'multi'; e.w = 900; e.h = 520; } addEls([e]); setSel([e.id]); });
  h.querySelectorAll('[data-wg]').forEach(b => b.onclick = () => { const e = mkWidget(b.dataset.wg); addEls([e]); setSel([e.id]); });
};
renderInsert();
MENUS.insert = (orig => () => { const m = orig(); m.push('-', {l: t('model3d'), ic: 'box3d', sub: [{l: dots(t('fromFile')), a: () => import3D()}, {l: 'Sketchfab…', a: () => sketchfabDialog()}]}, {l: t('audio'), ic: 'music', sub: [{l: dots(t('fromFile')), a: () => importAudio()}, {l: dots(t('fromLink')), a: () => audioFromUrl()}]},
  {l: t('mapEl'), ic: 'map', sub: [{l: '2GIS', a: () => { const e = mkMap('2gis'); addEls([e]); setSel([e.id]); }}, {l: 'OpenStreetMap', a: () => { const e = mkMap('osm'); addEls([e]); setSel([e.id]); }}]}, {l: t('widgets'), ic: 'code', sub: Object.keys(WIDGETS).map(k => ({l: t('wg_' + k), a: () => { const e = mkWidget(k); addEls([e]); setSel([e.id]); }}))}); return m; })(MENUS.insert);

/* ======================= image & icon sources ======================= */
let RI = null; const RI_SETS = {fi: 'Feather', lu: 'Lucide', hi2: 'Heroicons', fa6: 'Font Awesome 6', md: 'Material Design', io5: 'Ionicons 5', bs: 'Bootstrap', tb: 'Tabler', ri: 'Remix', bi: 'BoxIcons', si: 'Simple Icons', pi: 'Phosphor', ai: 'Ant Design'};
const riOffline = () => RI || (RI = JSON.parse($('#ri-icons').textContent));
const riOnline = {};
async function riSet(s){ const off = riOffline(); if (off[s]) return off[s]; if (riOnline[s]) return riOnline[s];
  const toS = n => (n.child || []).map(c => `<${c.tag}${Object.entries(c.attr || {}).map(([k, v]) => ` ${k.replace(/[A-Z]/g, x => '-' + x.toLowerCase())}="${esc(v)}"`).join('')}>${toS(c)}</${c.tag}>`).join('');
  const put = (i, n, d) => { const a = d.attr || {}, keep = {}; ['fill', 'stroke', 'strokeWidth', 'strokeLinecap', 'strokeLinejoin'].forEach(k => { if (a[k] != null) keep[k] = a[k]; }); i[n] = [a.viewBox || '0 0 24 24', keep, toS(d)]; };
  for (const cdn of ['https://cdn.jsdelivr.net/npm/', 'https://unpkg.com/']){ const url = `${cdn}react-icons@5/${s}/index.js`; const i = {};
    try { const r = await fetch(url); if (r.ok){ const re = /module\.exports\.(\w+) = function \w+\s*\(props\) \{\s*return GenIcon\((\{.*\})\)\(props\);/g, txt = await r.text(); let m; while ((m = re.exec(txt))) put(i, m[1], JSON.parse(m[2])); } } catch(e){}
    /* where a page may not fetch, a script tag still can */
    if (!Object.keys(i).length) try { await new Promise((ok, no) => { const old = {module: window.module, exports: window.exports, require: window.require}, el = document.createElement('script'); window.module = {exports: {}}; window.exports = window.module.exports; window.require = () => ({GenIcon: d => () => d}); const back = () => { Object.entries(old).forEach(([k, v]) => { if (v === undefined) delete window[k]; else window[k] = v; }); el.remove(); };
      el.onload = () => { const X = window.module.exports; back(); Object.entries(X).forEach(([n, f]) => { try { put(i, n, f({})); } catch(e){} }); ok(); }; el.onerror = () => { back(); no(); }; el.src = url; document.head.appendChild(el); }); } catch(e){}
    if (Object.keys(i).length) return riOnline[s] = {d: ['0 0 24 24', {}], i}; }
  throw new Error('net'); }
const riIcon = (S, n) => { const v = S.i[n]; return Array.isArray(v) ? v : [S.d[0], S.d[1], v]; };
let riState = {set: 'lu', q: '', page: 0};
const STOCK = {pexels: 'Pexels', pixabay: 'Pixabay', openverse: 'Openverse', wikimedia: 'Wikimedia Commons', nasa: 'NASA'};
let stockState = {q: '', kind: 'image', res: [], src: 'openverse'};
async function stockSearch(src, q, kind){
  const k = LSK(src + '-key');
  if (src === 'pexels'){ if (!k) throw new Error('key'); const H = {headers: {Authorization: k}};
    if (kind === 'video'){ const j = await (await fetch(`https://api.pexels.com/videos/search?query=${encodeURIComponent(q)}&per_page=30`, H)).json(); return (j.videos || []).map(v => { const f = (v.video_files || []).filter(x => x.file_type === 'video/mp4').sort((a, b) => Math.abs((a.width || 0) - 1920) - Math.abs((b.width || 0) - 1920))[0]; return {thumb: v.image, url: f && f.link, video: true, credit: `${v.user && v.user.name} / Pexels`}; }); }
    const j = await (await fetch(`https://api.pexels.com/v1/search?query=${encodeURIComponent(q)}&per_page=30`, H)).json(); return (j.photos || []).map(x => ({thumb: x.src.medium, url: x.src.large2x, credit: `${x.photographer} / Pexels`})); }
  if (src === 'pixabay'){ if (!k) throw new Error('key');
    if (kind === 'video'){ const j = await (await fetch(`https://pixabay.com/api/videos/?key=${k}&q=${encodeURIComponent(q)}&per_page=30`)).json(); return (j.hits || []).map(v => ({thumb: v.videos.medium.thumbnail || `https://i.vimeocdn.com/video/${v.picture_id}_640x360.jpg`, url: v.videos.medium.url, video: true, credit: `${v.user} / Pixabay`})); }
    const j = await (await fetch(`https://pixabay.com/api/?key=${k}&q=${encodeURIComponent(q)}&image_type=photo&per_page=30`)).json(); return (j.hits || []).map(x => ({thumb: x.webformatURL, url: x.largeImageURL, credit: `${x.user} / Pixabay`})); }
  if (src === 'openverse'){ const j = await (await fetch(`https://api.openverse.org/v1/images/?q=${encodeURIComponent(q)}&page_size=30`)).json(); return (j.results || []).map(x => ({thumb: x.thumbnail || x.url, url: x.url, credit: `${x.creator || ''} · ${(x.license || '').toUpperCase()} / Openverse`})); }
  if (src === 'wikimedia'){ const j = await (await fetch(`https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(q + (kind === 'video' ? ' filetype:video' : ' filetype:bitmap'))}&gsrlimit=30&prop=imageinfo&iiprop=url|mime&iiurlwidth=480&format=json&origin=*`)).json();
    return Object.values((j.query && j.query.pages) || {}).map(p => p.imageinfo && p.imageinfo[0]).filter(Boolean).map(i => ({thumb: i.thumburl || i.url, url: /video/.test(i.mime) ? i.url : (i.thumburl ? i.thumburl.replace(/\/\d+px-/, '/1600px-') : i.url), video: /video/.test(i.mime), credit: 'Wikimedia Commons'})); }
  if (src === 'nasa'){ const j = await (await fetch(`https://images-api.nasa.gov/search?q=${encodeURIComponent(q)}&media_type=${kind}`)).json(); return ((j.collection && j.collection.items) || []).slice(0, 30).map(it => ({thumb: it.links && it.links[0] && it.links[0].href, nasa: it.data[0].nasa_id, video: kind === 'video', credit: 'NASA'})); }
}
async function stockImport(r){
  let u = r.url; if (r.nasa){ try { const j = await (await fetch(`https://images-api.nasa.gov/asset/${r.nasa}`)).json(); const hs = j.collection.items.map(x => x.href); u = r.video ? (hs.find(h => /~medium\.mp4$/.test(h)) || hs.find(h => /\.mp4$/.test(h))) : (hs.find(h => /~large\.jpg$/.test(h)) || hs.find(h => /~orig\.jpg$/.test(h)) || hs[0]); } catch(e){ return toast(t('netFail')); } }
  if (!u) return toast(t('netFail'));
  const s = selEls(), tgt = s.length === 1 && ['image', 'carousel', 'compare', 'gallery', 'video'].includes(s[0].type) ? s[0] : null;
  if (r.video){ const id = uid('vid'); doc.assets[id] = u; MK.addAsset(id, u); if (r.thumb){ doc.assets[id + '~p'] = r.thumb; MK.addAsset(id + '~p', r.thumb); }
    if (tgt && tgt.type !== 'image' && tgt.type !== 'video') assignAsset(tgt, id, null); else { const e = mkVideo(center(960, 540), {embed: u, poster: r.thumb ? id + '~p' : null, name: r.credit, caption: r.credit}); addEls([e]); setSel([e.id]); } return; }
  await importRemote({url: u, credit: r.credit}, null, tgt && tgt.type !== 'video' ? tgt : null);
}
const _renderImages7 = renderImages;
renderImages = function(){
  const p = $('#p-images'); if (!p || !doc) return;
  const srcs = [['lib', t('it_lib')], ['uns', 'Unsplash'], ...Object.entries(STOCK), ['ico', 'Iconify'], ['ri', 'React Icons'], ['pdf', 'PDF']];
  const cur7 = window.__imgSrc || imgTab || 'lib';
  if (['lib', 'uns', 'ico', 'pdf'].includes(cur7)){ imgTab = cur7; _renderImages7(); p.querySelector('.seg')?.remove(); }
  else p.innerHTML = '<div id="imgPane"></div>';
  p.insertAdjacentHTML('afterbegin', `<div class="r srcsel"><label>${t('source')}</label>${sel_('imgSrc', cur7, srcs)}</div>`);
  p.querySelector('select[data-k="imgSrc"]').onchange = ev => { window.__imgSrc = ev.target.value; renderImages(); };
  const q = $('#imgPane');
  if (cur7 === 'ri'){
    q.innerHTML = `<div class="urlrow"><input class="in-t" id="riQ" placeholder="${t('searchIco')}" value="${esc(riState.q)}"></div><div class="r">${sel_('riSet', riState.set, Object.entries(RI_SETS).map(([k, v]) => [k, v + (isOfflineSet(k) ? '' : ' · online')]))}</div>
      <div class="r"><label>${t('color')}</label><input type="color" id="riC" value="${riState.c || '#378ef0'}"></div><div class="imgs icons6 riG"><p class="hint">…</p></div><p class="hint">${t('riHint')}</p>`;
    const draw = async () => { const g = q.querySelector('.riG'); let S; try { S = await riSet(riState.set); } catch(e){ g.innerHTML = `<p class="hint warn">${t('netFail')}</p>`; return; }
      const names = Object.keys(S.i).filter(n => !riState.q || n.toLowerCase().includes(riState.q.toLowerCase().replace(/\s+/g, ''))).slice(0, 600);
      g.innerHTML = names.map(n => { const [vb, at, inner] = riIcon(S, n); return `<div class="im ri" draggable="true" data-n="${n}" data-tip2="${n}" title="${n}" style="color:${riState.c || '#378ef0'}">${MK.svgIcon([vb, at, inner], 0)}</div>`; }).join('') || `<p class="hint">${t('noResults')}</p>`;
      g.querySelectorAll('.ri').forEach(d => { const add = at => { const [vb, a, inner] = riIcon(S, d.dataset.n); const e = mkIcon('star', at ? {x: at.x - 70, y: at.y - 70, w: 140, h: 140} : null); Object.assign(e, {svg: [vb, a, inner], name: d.dataset.n, color: riState.c || 'accent', pad: 0, radius: 0}); addEls([e]); setSel([e.id]); };
        d.onclick = () => add(); d.ondragstart = ev => { ev.dataTransfer.setData('text/x-insert', 'ri:' + riState.set + ':' + d.dataset.n); }; }); };
    q.querySelector('#riQ').oninput = ev => { riState.q = ev.target.value; clearTimeout(riState.t); riState.t = setTimeout(draw, 200); };
    q.querySelector('select').onchange = ev => { riState.set = ev.target.value; draw(); }; q.querySelector('#riC').oninput = ev => { riState.c = ev.target.value; q.querySelectorAll('.ri').forEach(x => x.style.color = riState.c); };
    draw();
  }
  if (STOCK[cur7]){
    stockState.src = cur7; const needKey = cur7 === 'pexels' || cur7 === 'pixabay';
    q.innerHTML = `<div class="urlrow"><input class="in-t" id="stQ" placeholder="${t('searchPh')}" value="${esc(stockState.q)}"><button class="btn" id="stGo">${IC.search}</button></div>
      <div class="r">${seg('stKind', stockState.kind, cur7 === 'openverse' ? [['image', t('image')]] : [['image', t('image')], ['video', t('video')]])}</div>
      ${needKey ? `<details class="keybox" ${LSK(cur7 + '-key') ? '' : 'open'}><summary>${IC.key2}API key</summary><input class="in-t" id="stKey" value="${esc(LSK(cur7 + '-key'))}"><p class="hint">${t('stockKeyHint').replace('{site}', cur7 === 'pexels' ? 'pexels.com/api' : 'pixabay.com/api/docs')}</p></details>` : ''}
      <div id="stRes" class="imgs"></div><p class="hint">${t('stockHint')}</p>`;
    const res = q.querySelector('#stRes');
    const show = () => { res.innerHTML = stockState.res.map((r, i) => `<div class="im" data-i="${i}" title="${esc(r.credit || '')}">${r.thumb ? `<img src="${r.thumb}" loading="lazy">` : ''}${r.video ? '<b class="vb">▶</b>' : ''}</div>`).join('') || `<p class="hint">${t('stockIntro')}</p>`; res.querySelectorAll('.im').forEach(d => d.onclick = () => stockImport(stockState.res[+d.dataset.i])); };
    const go = async () => { stockState.q = q.querySelector('#stQ').value.trim(); if (!stockState.q) return; res.innerHTML = `<p class="hint">${t('searching')}</p>`;
      try { stockState.res = (await stockSearch(cur7, stockState.q, stockState.kind)).filter(r => r.thumb || r.url); show(); } catch(e){ res.innerHTML = `<p class="hint warn">${e.message === 'key' ? t('stockNeedKey') : t('netFail')}</p>`; } };
    q.querySelector('#stGo').onclick = go; q.querySelector('#stQ').onkeydown = ev => { if (ev.key === 'Enter') go(); };
    q.querySelectorAll('.seg button[data-k]').forEach(b => b.onclick = () => { stockState.kind = b.dataset.v; stockState.res = []; renderImages(); });
    const kk = q.querySelector('#stKey'); if (kk) kk.onchange = () => LSK(cur7 + '-key', kk.value.trim());
    if (stockState.src === cur7) show();
  }
};
// insert drag of a react icon
const _insertKind7 = insertKind;
insertKind = function(k, at){ if (k.startsWith('ri:')){ const [, s, n] = k.split(':'); riSet(s).then(S => { const [vb, a, inner] = riIcon(S, n); const e = mkIcon('star', at ? {x: at.x - 70, y: at.y - 70, w: 140, h: 140} : null); Object.assign(e, {svg: [vb, a, inner], name: n, color: riState.c || 'accent', pad: 0, radius: 0}); addEls([e]); setSel([e.id]); }); return; } return _insertKind7(k, at); };
// exports need the 3D runtime when a document holds models
const _buildHTML7 = buildHTML;
buildHTML = function(d){ const blob = _buildHTML7(d); const has3D = [...d.pages.flatMap(p => p.elements), ...d.master.elements].some(e => e.type === 'model' && e.asset);
  const hasMap = [...d.pages.flatMap(p => p.elements), ...d.master.elements].some(e => e.type === 'map' && e.provider === '2gis' && e.key);
  if (!has3D && !hasMap) return blob;
  return blob.text().then(txt => new Blob([txt.replace('</head>', () => (has3D ? `<script id="js-three" type="text/x-lib">${$('#js-three').textContent}</` + 'script>' : '') + `<script>${$('#js-3d').textContent}</` + 'script>\n</head>')], {type: 'text/html'})); };
const _runExport7 = runExport;
runExport = async function(F, idx){ if (F === 'html'){ try { const b = await buildHTML(subDoc(idx, true)); await deliver(fname('.html'), b, 'text/html'); } catch(e){ console.error(e); toast(t('exportFail')); } return; } return _runExport7(F, idx); };
window.__v7 = {mkModel, mkAudio, mkWidget, mkMap, addEls: l => addEls(l), chartDataDialog, makePoster, open3DView, riSet, mkChart, mkGallery: (s) => mkGallery(s), addAsset: (id, d) => { doc.assets[id] = d; MK.addAsset(id, d); }, render: () => { renderStage(); renderInspector(); }, buildHTML: () => buildHTML(subDoc(doc.pages.map((_, i) => i), true))};
