/* ==================================================================
   MakeIt v5 · Motion panel (rewritten): entrance, emphasis, interaction,
   page transitions, navigation, page motion templates, timeline
   ================================================================== */
const MM = window.MKMotion;
const prettify = id => (t('mo_' + id) !== 'mo_' + id && t('mo_' + id)) || id.replace(/^tw-/, '').replace(/([A-Z])/g, ' $1').replace(/^./, c => c.toUpperCase());
let motTab = 'in', motCat = 'all';
function mtile(id, on, kind){ return `<button class="mt ${on ? 'on' : ''}" data-${kind}="${id}" data-tip2="${id}"><span class="mtb"><b>${kind === 'mp' && MM.P[id] && MM.P[id].cat === 'text' ? 'Aa' : ''}</b></span><em>${esc(prettify(id))}</em></button>`; }
function previewTile(btn){
  const box = btn.querySelector('.mtb b'); if (!box) return; const id = btn.dataset.mp || btn.dataset.ml || btn.dataset.mtr; clearInterval(btn._pv);
  const run = () => { if (btn.dataset.mp){ const pr = MM.P[id]; MM.enter(box, {type: id, dur: Math.min(pr.dur, 0.9), dist: 14, stagger: 0.04}, {restore: true}); }
    else if (btn.dataset.ml){ MM.stopLoops(box); MM.loop(box, {type: id, dur: Math.min(MM.L[id].dur, 1.6)}); }
    else if (btn.dataset.mtr){ const pg = btn.querySelector('.mtb'), a = pg.querySelector('i.a'), b = pg.querySelector('i.b'); a.style.zIndex = b.style.zIndex = ''; MM.runTransition(a, b, {type: id, dur: 0.7, ease: 'in-out', dir: 'auto', cx: 50, cy: 50}, 1).then(() => { a.getAnimations().forEach(x => x.cancel()); }); } };
  run(); btn._pv = setInterval(run, 1500);
  btn.addEventListener('mouseleave', () => { clearInterval(btn._pv); MM.stopLoops(box); MM.stop(box); }, {once: true});
}
function animatedOnPage(){ const pg = isMaster() ? doc.master : page(); return pg.elements.filter(e => MM.entryOf(e) || MM.loopOf(e)); }
renderMotion = function(){
  const p = $('#p-motion'); if (!p || !doc) return; const list = selEls(), e = list[0];
  let h = '';
  if (!list.length){
    const pg = isMaster() ? null : page(), spec = MM.transitionSpec(doc, pg), own = pg && pg.transition && pg.transition.type, nav = Object.assign({auto: 0, loop: false, progress: 'all', controls: 'auto', click: true, wheel: false}, doc.nav || {});
    if (pg) h += `<div class="sec"><div class="h5">${t('pageTransition')} · ${cur + 1}<span class="sub">${own ? '' : t('docDefault')}</span></div>
      <div class="mgrid">${MM.TR_LIST.map(k => `<button class="mt tr ${spec.type === k ? 'on' : ''}" data-mtr="${k}"><span class="mtb"><i class="a">A</i><i class="b">B</i></span><em>${esc(t('tr_' + k) !== 'tr_' + k ? t('tr_' + k) : prettify(k))}</em></button>`).join('')}</div>
      <div class="r"><label>${t('duration')}</label>${rng('m_trDur', spec.dur, 0.2, 3, 0.05, v => v + 's')}</div>
      <div class="r"><label>${t('easing')}</label>${sel_('m_trEase', spec.ease, MM.EASE_LIST)}</div>
      <div class="r"><label>${t('direction')}</label>${seg('m_trDir', spec.dir, [['auto', 'Auto'], ['left', '←'], ['right', '→'], ['up', '↑'], ['down', '↓']])}</div>
      <div class="grid g3" style="margin-top:8px"><button class="pb" data-ma="trDoc">${IC.check}${t('setDefault')}</button><button class="pb" data-ma="trAll">${IC.copy}${t('applyAll')}</button><button class="pb" data-ma="trReset">${IC.restore}${t('docDefault')}</button></div></div>`;
    h += `<div class="sec"><div class="h5">${t('navigation')}</div>
      <div class="r"><label>${t('autoAdvance')}</label>${rng('m_auto', nav.auto || 0, 0, 30, 0.5, v => +v ? v + 's' : t('off'))}</div>
      ${pg ? `<div class="r"><label>${t('autoThisPage')}</label>${rng('m_pgAuto', pg.auto ?? -1, -1, 30, 0.5, v => +v < 0 ? t('docDefault') : +v ? v + 's' : t('off'))}</div>` : ''}
      <div class="r"><label>${t('loopEnd')}</label>${seg('m_loop', !!nav.loop, [[true, t('on')], [false, t('off')]])}</div>
      <div class="r"><label>${t('clickAdvance')}</label>${seg('m_click', nav.click !== false, [[true, t('on')], [false, t('off')]])}</div>
      <div class="r"><label>${t('wheelNav')}</label>${seg('m_wheel', !!nav.wheel, [[true, t('on')], [false, t('off')]])}</div>
      <div class="r"><label>${t('progressStyle')}</label>${sel_('m_progress', nav.progress, [['all', t('pr_all')], ['bar', t('pr_bar')], ['dots', t('pr_dots')], ['number', t('pr_number')], ['none', t('pr_none')]])}</div>
      <div class="r"><label>${t('controlsStyle')}</label>${sel_('m_controls', nav.controls, [['auto', t('ctl_auto')], ['minimal', t('ctl_minimal')], ['hidden', t('ctl_hidden')]])}</div></div>`;
    h += `<div class="sec"><div class="h5">${t('pageMotionTpl')}</div><div class="mgrid tpl">${Object.entries(MM.PAGE_TPL).map(([k, v]) => `<button class="mt pt" data-mpt="${k}"><span class="mtb"><b></b><b></b><b></b></span><em>${esc(t('pt_' + k) !== 'pt_' + k ? t('pt_' + k) : v.label)}</em></button>`).join('')}</div>
      <div class="r"><label>${t('order')}</label>${sel_('m_order', MOT.order, [['reading', t('ord_reading')], ['left', t('ord_left')], ['center', t('ord_center')], ['size', t('ord_size')], ['random', t('ord_random')]])}</div>
      <div class="r"><label>${t('stagger')}</label>${rng('m_step', MOT.step, 0, 0.5, 0.01, v => Math.round(v * 1000) + 'ms')}</div>
      <div class="r"><label>${t('startDelay')}</label>${rng('m_base', MOT.base, 0, 2, 0.05, v => v + 's')}</div>
      <div class="grid g2" style="margin-top:8px"><button class="pb" data-ma="playPage">${IC.play}${t('previewPage')}</button><button class="pb dg" data-ma="clearPage">${IC.x}${t('clearAnims')}</button></div></div>`;
    h += timelineHTML();
  } else {
    const A = MM.entryOf(e) || {}, Lp = MM.loopOf(e) || {}, isText = list.some(x => x.type === 'text');
    h += `<div class="mhead"><b>${esc(list.length > 1 ? list.length + ' ' + t('selected') : elName(e))}</b><button class="btn" data-ma="play">${IC.play}${t('preview')}</button></div>
      <div class="seg mtabs">${[['in', t('entrance')], ['loop', t('emphasis')], ['ix', t('interaction')]].map(([k, l]) => `<button data-mtab="${k}" class="${motTab === k ? 'on' : ''}">${l}${k === 'in' && A.type ? ' •' : k === 'loop' && Lp.type ? ' •' : ''}</button>`).join('')}</div>`;
    if (motTab === 'in'){
      const ids = Object.keys(MM.P).filter(k => motCat === 'all' || MM.P[k].cat === motCat);
      h += `<div class="sec"><div class="chips mcat">${[['all', t('all')], ...MM.CATS].map(([k, l]) => `<button class="chip ${motCat === k ? 'on' : ''}" data-mcat="${k}">${esc(t('cat_m_' + k) !== 'cat_m_' + k ? t('cat_m_' + k) : l)}</button>`).join('')}</div>
        <div class="mgrid"><button class="mt ${!A.type ? 'on' : ''}" data-mp="none"><span class="mtb">∅</span><em>${t('an_none')}</em></button>${ids.map(k => mtile(k, (A.type === k), 'mp')).join('')}</div></div>`;
      if (A.type){ const pr = MM.P[A.type] || {};
        h += `<div class="sec"><div class="h5">${t('timing')}</div>
          <div class="r"><label>${t('duration')}</label>${rng('m_dur', A.dur ?? pr.dur ?? 0.8, 0.1, 4, 0.05, v => v + 's')}</div>
          <div class="r"><label>${t('delay')}</label>${rng('m_delay', A.delay || 0, 0, 6, 0.05, v => v + 's')}</div>
          <div class="r"><label>${t('easing')}</label>${sel_('m_ease', A.ease || 'auto', [['auto', t('presetEase')], ...MM.EASE_LIST])}</div>
          <div class="r"><label>${t('distance')}</label>${rng('m_dist', A.dist ?? 60, 0, 400, 2, v => v + 'px')}</div>
          <div class="r"><label>${t('trigger')}</label>${seg('m_trig', A.trigger || 'enter', [['enter', t('onEnter')], ['click', t('onClick')]])}</div>
          ${isText ? `<div class="r"><label>${t('textSplit')}</label>${seg('m_split', A.split || (pr.split ? 'auto' : 'none'), [['none', t('none')], ['words', t('words')], ['chars', t('chars')]].concat(pr.split ? [['auto', 'Auto']] : []))}</div>
          ${(A.split && A.split !== 'none') || pr.split ? `<div class="r"><label>${t('stagger')}</label>${rng('m_stag', A.stagger ?? pr.stagger ?? 0.05, 0.005, 0.3, 0.005, v => Math.round(v * 1000) + 'ms')}</div>` : ''}` : ''}
          <div class="chips twc" style="margin-top:6px">${[150, 300, 500, 700, 1000].map(ms => `<button class="chip" data-mdur="${ms}">${ms}ms</button>`).join('')}</div></div>`; }
    }
    if (motTab === 'loop'){
      h += `<div class="sec"><div class="mgrid"><button class="mt ${!Lp.type ? 'on' : ''}" data-ml="none"><span class="mtb">∅</span><em>${t('an_none')}</em></button>${Object.keys(MM.L).filter(k => k !== 'kenburns' || ['image', 'video'].includes(e.type)).map(k => mtile(k, Lp.type === k, 'ml')).join('')}</div></div>`;
      if (Lp.type){ const pr = MM.L[Lp.type] || MM.L.pulse;
        h += `<div class="sec"><div class="h5">${t('timing')}</div>
          <div class="r"><label>${t('duration')}</label>${rng('m_ldur', Lp.dur ?? pr.dur, 0.2, 20, 0.1, v => v + 's')}</div>
          <div class="r"><label>${t('intensity')}</label>${rng('m_lint', Lp.int ?? 1, 0.2, 3, 0.1, v => Math.round(v * 100) + '%')}</div>
          <div class="r"><label>${t('delay')}</label>${rng('m_ldelay', Lp.delay || 0, 0, 6, 0.1, v => v + 's')}</div>
          <div class="r"><label>${t('repeat')}</label>${seg('m_lrep', Lp.repeat || 0, [[0, '∞'], [1, '1×'], [2, '2×'], [3, '3×']])}</div>
          <p class="hint">${t('emphHint')}</p></div>`; }
    }
    if (motTab === 'ix'){
      const lt = (e.link && e.link.type) || 'none';
      h += `<div class="sec"><div class="h5">${t('hoverFx')}</div><div class="chips">${HOVERS.map(k => `<button class="chip ${(e.hover || 'none') === k ? 'on' : ''}" data-hv="${k}">${t('hv_' + k)}</button>`).join('')}</div></div>
        <div class="sec"><div class="h5">${t('interaction')}</div><div class="r">${sel_('m_lType', lt, [['none', t('ln_none')], ['next', t('ln_next')], ['prev', t('ln_prev')], ['page', t('ln_page')], ['url', t('ln_url')], ['lightbox', t('ln_lightbox')], ['video', t('ln_video')]])}</div>
        ${lt === 'page' ? `<div class="r">${sel_('m_lPage', e.link.value || 1, doc.pages.map((_, i) => [i + 1, t('page') + ' ' + (i + 1)]))}</div>` : ''}
        ${lt === 'url' ? `<div class="r"><input class="in-t" id="m_lUrl" value="${esc(e.link.value || '')}" placeholder="https://"></div>` : ''}
        ${lt === 'video' ? `<div class="vlink"><span>${esc(String(!e.link.value ? (e.type === 'video' ? t('thisVideo') : t('noVideoYet')) : (doc.assets[e.link.value] ? (doc.assets[e.link.value].startsWith('data:') ? t('videoFile') : doc.assets[e.link.value]) : e.link.value)).slice(0, 60))}</span></div><div class="grid g2" style="margin-top:6px"><button class="pb" data-ma="lvFile">${IC.upload}${t('fromFile')}</button><button class="pb" data-ma="lvUrl">${IC.link}${t('videoUrl')}</button></div>` : ''}
        <p class="hint" style="margin-top:6px">${t('interactionHint')}</p></div>`;
    }
    h += timelineHTML();
  }
  p.innerHTML = h; bindMotion(p);
};
const MOT = {order: 'reading', step: 0.08, base: 0};
function timelineHTML(){
  const list = animatedOnPage(); if (!list.length) return `<div class="sec"><div class="h5">${t('timeline')}</div><p class="hint">${t('noAnims')}</p></div>`;
  const span = Math.max(2, ...list.map(e => { const a = MM.entryOf(e); return a ? (a.delay || 0) + (a.dur ?? (MM.P[a.type] || {}).dur ?? 0.8) : 1; }));
  return `<div class="sec"><div class="h5">${t('timeline')}<span class="sub">${span.toFixed(1)}s</span></div><div class="tl" data-span="${span}">${list.map(e => { const a = MM.entryOf(e), L_ = MM.loopOf(e);
    const st = a ? (a.delay || 0) / span * 100 : 0, w = a ? Math.max(2, (a.dur ?? (MM.P[a.type] || {}).dur ?? 0.8) / span * 100) : 0;
    return `<div class="tlr ${sel.includes(e.id) ? 'on' : ''}" data-id="${e.id}"><span class="tln">${a && a.trigger === 'click' ? '⦿ ' : ''}${esc(elName(e))}</span><span class="tlt">${a ? `<i class="tlb" style="left:${st}%;width:${w}%" title="${esc(prettify(a.type))}"></i>` : ''}${L_ ? `<i class="tll" style="left:${a ? st + w : 0}%"></i>` : ''}</span></div>`; }).join('')}</div><p class="hint">${t('timelineHint')}</p></div>`;
}
function bindMotion(p){
  const S_ = () => selEls(), ent = x => { x.anim = x.anim && MM.isEnter(x.anim.type) ? x.anim : null; return x.anim; };
  p.querySelectorAll('.mt').forEach(b => b.addEventListener('mouseenter', () => previewTile(b)));
  p.querySelectorAll('[data-mtab]').forEach(b => b.onclick = () => { motTab = b.dataset.mtab; renderMotion(); });
  p.querySelectorAll('[data-mcat]').forEach(b => b.onclick = () => { motCat = b.dataset.mcat; renderMotion(); });
  p.querySelectorAll('[data-mp]').forEach(b => b.onclick = () => { const k = b.dataset.mp;
    S_().forEach(x => { const prevLoop = x.anim && MM.isLoop(x.anim.type) ? x.anim : null; if (prevLoop && !x.emph) x.emph = prevLoop;
      if (k === 'none'){ x.anim = null; return; } const old = ent(x) || {}; x.anim = {type: k, dur: MM.P[k].dur, delay: old.delay || 0, ease: 'auto', trigger: old.trigger || 'enter', dist: old.dist}; if (old.split && MM.P[k].cat !== 'text') x.anim.split = old.split; });
    commit(); renderMotion(); renderLayers(); renderPages(); testAnim(); });
  p.querySelectorAll('[data-ml]').forEach(b => b.onclick = () => { const k = b.dataset.ml;
    S_().forEach(x => { if (x.anim && MM.isLoop(x.anim.type)) x.anim = null; x.emph = k === 'none' ? null : Object.assign({}, x.emph, {type: k, dur: MM.L[k].dur}); });
    commit(); renderMotion(); renderLayers(); testAnim(); });
  p.querySelectorAll('[data-mtr]').forEach(b => b.onclick = () => { const pg = page(); if (!pg) return; const sp = MM.transitionSpec(doc, pg); pg.transition = {type: b.dataset.mtr, dur: sp.dur, ease: sp.ease, dir: sp.dir}; commit(); renderMotion(); renderPages(); });
  p.querySelectorAll('[data-mpt]').forEach(b => b.onclick = () => { const pg = isMaster() ? doc.master : page(); const n = MM.applyPageTpl(pg.elements, b.dataset.mpt, {order: MOT.order, step: MOT.step, base: MOT.base, area: doc.w * doc.h}); commit(); renderMotion(); renderLayers(); renderPages(); testAnim(pg.elements); toast(t('ptApplied').replace('{n}', n)); });
  p.querySelectorAll('[data-hv]').forEach(b => b.onclick = () => { S_().forEach(x => x.hover = b.dataset.hv === 'none' ? null : b.dataset.hv); commit(); renderMotion(); });
  p.querySelectorAll('[data-mdur]').forEach(b => b.onclick = () => { S_().forEach(x => { if (ent(x)) x.anim.dur = +b.dataset.mdur / 1000; }); commit(); renderMotion(); testAnim(); });
  const setV = (k, v, live) => {
    const pg = isMaster() ? null : page(), nav = doc.nav = Object.assign({auto: 0, loop: false, progress: 'all', controls: 'auto', click: true, wheel: false}, doc.nav || {});
    const trOf = () => { const sp = MM.transitionSpec(doc, pg); return pg.transition = Object.assign({type: sp.type, dur: sp.dur, ease: sp.ease, dir: sp.dir}, pg.transition || {}); };
    switch (k){
      case 'm_trDur': trOf().dur = +v; break; case 'm_trEase': trOf().ease = v; break; case 'm_trDir': trOf().dir = v; break;
      case 'm_auto': nav.auto = +v; break; case 'm_pgAuto': if (+v < 0) delete pg.auto; else pg.auto = +v; break;
      case 'm_loop': nav.loop = v === 'true'; break; case 'm_click': nav.click = v === 'true'; break; case 'm_wheel': nav.wheel = v === 'true'; break;
      case 'm_progress': nav.progress = v; break; case 'm_controls': nav.controls = v; break;
      case 'm_order': MOT.order = v; break; case 'm_step': MOT.step = +v; break; case 'm_base': MOT.base = +v; break;
      case 'm_lType': S_().forEach(x => x.link = v === 'none' ? null : {type: v, value: (x.link && x.link.type === v && x.link.value) || (v === 'page' ? 1 : '')}); break;
      case 'm_lPage': S_().forEach(x => x.link && (x.link.value = +v)); break;
      default: S_().forEach(x => { const a = ent(x), L_ = x.emph || (x.anim && MM.isLoop(x.anim.type) ? x.anim : null);
        if (a){ if (k === 'm_dur') a.dur = +v; if (k === 'm_delay') a.delay = +v; if (k === 'm_ease') a.ease = v; if (k === 'm_dist') a.dist = +v; if (k === 'm_trig') a.trigger = v; if (k === 'm_split') { if (v === 'auto') delete a.split; else a.split = v; } if (k === 'm_stag') a.stagger = +v; }
        if (L_){ if (k === 'm_ldur') L_.dur = +v; if (k === 'm_lint') L_.int = +v; if (k === 'm_ldelay') L_.delay = +v; if (k === 'm_lrep') L_.repeat = +v; } });
    }
  };
  p.querySelectorAll('input[type=range]').forEach(i => { i.addEventListener('input', () => { setV(i.dataset.k, i.value, true); const rv = p.querySelector(`[data-rv="${i.dataset.k}"]`); if (rv && i._fmt) rv.textContent = i._fmt(i.value); });
    i.addEventListener('change', () => { if (!i.dataset.k.startsWith('m_') || ['m_order', 'm_step', 'm_base'].includes(i.dataset.k)) return renderMotion(); commit(); renderMotion(); if (!/^m_(tr|auto|pgAuto|loop|click|wheel)/.test(i.dataset.k)) testAnim(); }); });
  p.querySelectorAll('select.in-s').forEach(s => s.addEventListener('change', () => { setV(s.dataset.k, s.value); if (!['m_order'].includes(s.dataset.k)) commit(); renderMotion(); }));
  p.querySelectorAll('.seg button[data-k]').forEach(b => b.onclick = () => { setV(b.dataset.k, b.dataset.v); commit(); renderMotion(); renderLayers(); });
  const url = p.querySelector('#m_lUrl'); if (url) url.onchange = () => { S_().forEach(x => x.link && (x.link.value = url.value.trim())); commit(); };
  p.querySelectorAll('[data-ma]').forEach(b => b.onclick = async () => { const a = b.dataset.ma, pg = isMaster() ? null : page();
    if (a === 'play') testAnim();
    if (a === 'playPage') testAnim((isMaster() ? doc.master : page()).elements);
    if (a === 'clearPage'){ (isMaster() ? doc.master : page()).elements.forEach(x => { x.anim = null; x.emph = null; }); commit(); renderMotion(); renderLayers(); renderPages(); }
    if (a === 'trDoc' && pg){ const sp = MM.transitionSpec(doc, pg); doc.transition = sp.type; doc.trans = {dur: sp.dur, ease: sp.ease, dir: sp.dir}; doc.pages.forEach(x => { if (x.transition && x.transition.type === sp.type) x.transition = null; }); commit(); renderMotion(); renderPages(); toast(t('applied')); }
    if (a === 'trAll' && pg){ const tr = clone(pg.transition || MM.transitionSpec(doc, pg)); doc.pages.forEach(x => x.transition = clone(tr)); commit(); renderPages(); toast(t('applied')); }
    if (a === 'trReset' && pg){ pg.transition = null; commit(); renderMotion(); renderPages(); }
    if (a === 'lvFile' || a === 'lvUrl'){ const src = a === 'lvFile' ? await pickVideoAsset() : await askMediaUrl(true); if (!src) return; S_().forEach(x => x.link = {type: 'video', value: src}); commit(); renderMotion(); }
  });
  // range value formatting (rng renders the raw value; keep labels readable)
  p.querySelectorAll('input[type=range]').forEach(i => { const f = {m_step: v => Math.round(v * 1000) + 'ms', m_stag: v => Math.round(v * 1000) + 'ms', m_lint: v => Math.round(v * 100) + '%', m_dist: v => v + 'px', m_auto: v => +v ? v + 's' : t('off'), m_pgAuto: v => +v < 0 ? t('docDefault') : +v ? v + 's' : t('off')}[i.dataset.k] || (v => v + 's'); i._fmt = f; const rv = p.querySelector(`[data-rv="${i.dataset.k}"]`); if (rv) rv.textContent = f(i.value); });
  // timeline: click selects, drag moves the start time
  const tl = p.querySelector('.tl'); if (tl){ const span = +tl.dataset.span;
    tl.querySelectorAll('.tlr').forEach(r => { r.querySelector('.tln').onclick = () => { setSel([r.dataset.id]); renderMotion(); };
      const bar = r.querySelector('.tlb'); if (!bar) return;
      bar.onpointerdown = ev => { ev.preventDefault(); bar.setPointerCapture(ev.pointerId); const e = byId(r.dataset.id), a = MM.entryOf(e), track = r.querySelector('.tlt').getBoundingClientRect(), d0 = a.delay || 0, x0 = ev.clientX;
        bar.onpointermove = m => { a.delay = Math.max(0, Math.round((d0 + (m.clientX - x0) / track.width * span) * 20) / 20); bar.style.left = (a.delay / span * 100) + '%'; bar.title = a.delay + 's'; };
        bar.onpointerup = () => { bar.onpointermove = bar.onpointerup = null; commit(); renderMotion(); }; }; }); }
}
testAnim = function(listIn){
  const pool = isMaster() ? doc.master.elements : els(), AN = MM.groupAnims(pool);
  const list = (Array.isArray(listIn) ? listIn : selEls()).filter(e => AN[e.id] || MM.loopOf(e)); if (!list.length) return;
  const d0 = Math.min(...list.map(e => AN[e.id] ? AN[e.id].delay || 0 : 0));
  list.forEach(e => { const n = stage.querySelector(`[data-id="${e.id}"] .in`); if (!n) return; MM.stopLoops(n); const A = AN[e.id];
    const r = A ? MM.enter(n, A, {delay: (A.delay || 0) - d0, restore: true}) : null; const L_ = MM.loopOf(e);
    if (L_){ const lp = MM.loop(n, Object.assign({}, L_, {repeat: L_.repeat || 2}), {delay: (r ? r.total / 1000 : 0)}); } });
};
// migrate legacy looping "anim" into "emph" when documents load
const _normalize5 = normalize;
normalize = function(d){ d = _normalize5(d); [...(d.pages || []).flatMap(p => p.elements || []), ...((d.master && d.master.elements) || [])].forEach(e => { if (e.anim && MM.isLoop(e.anim.type)){ e.emph = e.emph || e.anim; e.anim = null; } }); return d; };
