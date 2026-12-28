/* ===== Maket player: page transitions, element animations, interactions ===== */
window.MKPlayer = (function(){
'use strict';
const M = window.MKMotion;
const ENTRANCE = M.P, LOOP = Object.assign({}, M.L, {'tw-spin': 1, 'tw-ping': 1, 'tw-pulse': 1, 'tw-bounce': 1}), EASE = M.EASE;
const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const IC = {prev: svg('<path d="m15 6-6 6 6 6"/>'), next: svg('<path d="m9 6 6 6-6 6"/>'), full: svg('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),
  sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  moon: svg('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>'), pdf: svg('<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>'), close: svg('<path d="M18 6 6 18M6 6l12 12"/>'),
  grid: svg('<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>')};

function playAnim(inn, a, delayOverride, o){
  if (!a || !a.type || a.type === 'none') return null;
  if (M.isLoop(a.type)) return M.loop(inn, a, {delay: delayOverride});
  return M.enter(inn, a, Object.assign({delay: delayOverride}, o || {}));
}
const groupAnims = M.groupAnims;

function Player(root, doc, opts){
  opts = opts || {};
  const self = this;
  let dark = !!opts.dark, idx = Math.max(0, Math.min(doc.pages.length - 1, opts.start || 0)), busy = false, cleanups = [], steps = [], stepI = 0, cur = null, idleT;
  root.innerHTML = '';
  const wrap = document.createElement('div'); wrap.className = 'mkp'; root.appendChild(wrap);
  const view = document.createElement('div'); view.className = 'mkp-view'; wrap.appendChild(view);
  const prog = document.createElement('div'); prog.className = 'mkp-prog'; wrap.appendChild(prog);
  const ui = document.createElement('div'); ui.className = 'mkp-ui';
  ui.innerHTML = `<button data-a="prev" title="${opts.t?.prev || 'Previous'}">${IC.prev}</button><div class="mkp-dots"></div><span class="mkp-cnt"></span><button data-a="next" title="${opts.t?.next || 'Next'}">${IC.next}</button>`;
  wrap.appendChild(ui);
  const top = document.createElement('div'); top.className = 'mkp-top';
  top.innerHTML = (opts.themeToggle !== false ? `<button data-a="theme" title="${opts.t?.theme || 'Day / night'}">${dark ? IC.sun : IC.moon}</button>` : '') +
    (opts.pdf ? `<button data-a="pdf" title="${opts.t?.pdf || 'Download PDF'}">${IC.pdf}</button>` : '') +
    `<button data-a="full" title="${opts.t?.full || 'Fullscreen'}">${IC.full}</button>` + (opts.onClose ? `<button data-a="close" title="${opts.t?.close || 'Close'}">${IC.close}</button>` : '');
  wrap.appendChild(top);
  const lb = document.createElement('div'); lb.className = 'mkp-lb';
  lb.innerHTML = '<img alt=""><video controls playsinline></video><iframe allow="autoplay; fullscreen; picture-in-picture" allowfullscreen frameborder="0"></iframe><div class="cap"></div><button class="x">×</button><button class="p">‹</button><button class="n">›</button>'; wrap.appendChild(lb);
  const busyEl = document.createElement('div'); busyEl.className = 'mkp-busy'; wrap.appendChild(busyEl);
  const dotsEl = ui.querySelector('.mkp-dots'), cnt = ui.querySelector('.mkp-cnt');
  doc.pages.forEach((_, i) => { const d = document.createElement('i'); d.onclick = ev => { ev.stopPropagation(); go(i); }; dotsEl.appendChild(d); });
  MK.applyTheme(wrap, doc, dark);

  let S = 1, VW = 0, VH = 0;
  function layout(){
    const W = wrap.clientWidth, H = wrap.clientHeight; S = Math.min(W / doc.w, H / doc.h); VW = doc.w * S; VH = doc.h * S;
    Object.assign(view.style, {width: VW + 'px', height: VH + 'px', left: (W - VW) / 2 + 'px', top: (H - VH) / 2 + 'px'});
    view.querySelectorAll('.mk-stage').forEach(st => st.style.transform = `scale(${S})`);
  }
  const ro = new ResizeObserver(layout); ro.observe(wrap);

  function makePage(i){
    const pg = document.createElement('div'); pg.className = 'mkp-pg';
    const st = document.createElement('div'); st.className = 'mk-stage mk-live'; st.style.transform = `scale(${S})`;
    MK.renderPage(doc.pages[i], doc, st, {mode: 'play', pageNo: i + 1, pages: doc.pages.length, phText: ''});
    pg.appendChild(st); return pg;
  }
  function elData(id){ const p = doc.pages[idx]; return p.elements.find(e => e.id === id) || (doc.master && doc.master.elements.find(e => e.id === id)); }
  let AN = {}; const animOf = e => AN[e.id] !== undefined ? AN[e.id] : e.anim;

  function prepare(pg){
    const st = pg.querySelector('.mk-stage'); steps = []; stepI = 0;
    AN = groupAnims([...(doc.master && doc.pages[idx].useMaster !== false ? doc.master.elements : []), ...doc.pages[idx].elements]);
    st.querySelectorAll('.el').forEach(n => {
      const e = elData(n.dataset.id); if (!e) return; const inn = n.querySelector('.in');
      const a = animOf(e);
      if (a){ inn.classList.add('a-wait'); if (a.trigger === 'click'){ const s = steps.find(x => x.e.gid && x.e.gid === e.gid && !(e.anim && e.anim.type && e.anim.type !== 'none')); if (s) s.more.push(n); else steps.push({n, e, more: []}); } }
      if (e.link && e.link.type && e.link.type !== 'none') n.classList.add('lnk');
    });
  }
  function reveal(n, e, delayOverride){
    const inn = n.querySelector('.in'), A = animOf(e), r = A ? playAnim(inn, A, delayOverride) : null, Lp = M.loopOf(e);
    if (Lp) M.loop(inn, Lp, {delay: (r ? r.total / 1000 : 0) + (Lp.delay || 0)});
    const d = ((delayOverride ?? A?.delay ?? 0) + (A ? (A.dur ?? 0.8) * 0.35 : 0)) * 1000;
    if (e.type === 'counter') setTimeout(() => countUp(n, e), d);
    if (e.type === 'chart') setTimeout(() => n.querySelectorAll('.b,.ln,.sl').forEach((b, i) => { if (b.classList.contains('b')) b.style.animationDelay = (i * 0.08) + 's'; b.classList.add('g'); }), d);
  }
  function countUp(n, e){
    const cv = n.querySelector('.cv'); if (!cv) return; const to = +e.value || 0, dur = (e.countDur ?? 1.6) * 1000, t0 = performance.now();
    const tick = t => { const k = Math.min(1, (t - t0) / dur), v = to * (1 - Math.pow(1 - k, 3)); cv.textContent = MK.fmtNum(v, e.dec, e.sep); if (k < 1 && n.isConnected) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }
  function activate(pg){
    cleanups.forEach(f => f()); cleanups = [];
    const st = pg.querySelector('.mk-stage');
    st.querySelectorAll('.el').forEach(n => {
      const e = elData(n.dataset.id); if (!e) return; const a = animOf(e);
      if (!a){ if (e.type === 'counter' || e.type === 'chart' || M.loopOf(e)) reveal(n, e, 0); }
      else if (a.trigger !== 'click') reveal(n, e);
      if (e.type === 'video'){ const v = n.querySelector('video'); if (v){ if (e.autoplay){ try { v.currentTime = 0; } catch(x){} v.play().catch(() => {}); } cleanups.push(() => v.pause()); } }
      if (e.type === 'carousel') cleanups.push(carousel(n, e));
      if (e.type === 'gallery') cleanups.push(MK.EMBLA[e.style] ? embla(n, e) : gallery(n, e));
      if (e.type === 'model') cleanups.push(model(n, e));
      if (e.type === 'audio') cleanups.push(audio(n, e));
      if (e.type === 'map' && e.provider === '2gis' && e.key && window.MK3D){ let h = null; MK3D.map2gis(n.querySelector('.in'), e, {interactive: e.interactive !== false}).then(x => h = x).catch(() => {}); cleanups.push(() => h && h.dispose()); }
      if (e.type === 'map' && !(e.provider === '2gis' && e.key)){ const inn = n.querySelector('.in'); let an = null, ih = null;
        const startA = () => { an = MK.mapAnimate(n, e, a && a.trigger !== 'click' ? ((a.delay || 0) + (a.dur ?? 0.8) * 0.6) : 0); };
        startA(); if (e.interactive !== false) ih = MK.mapInteract(inn, e, () => { if (an){ an.cancel(); an = null; } }, {});
        cleanups.push(() => { an && an.cancel(); ih && ih.dispose && ih.dispose(); }); }
      if (e.type === 'compare') cleanups.push(compare(n, e));
      if (e.hover === 'tilt' || e.hover === 'magnetic') cleanups.push(pointerFx(n, e.hover));
    });
  }
  function model(n, e){
    if (!window.MK3D || (e.embed && /sketchfab/.test(e.embed))) return () => {};
    const src = e.asset ? MK.url(e.asset) : e.src; if (!src) return () => {}; let h = null, dead = false;
    const host = n.querySelector('.mk-3d') || n.querySelector('.in');
    MK3D.mount(host, e, src, {interactive: e.orbit !== false, live: true}).then(x => { if (dead) x.dispose(); else { h = x; const im = host.querySelector('.mk-img'); if (im) im.style.opacity = 0; } }).catch(err => console.warn('3D', err));
    if (e.orbit !== false) n.addEventListener('click', ev => ev.stopPropagation());
    return () => { dead = true; h && h.dispose(); };
  }
  const AUD = {};
  function audio(n, e){
    const src = e.asset ? MK.url(e.asset) : e.src; if (!src) return () => {};
    let a = e.global ? AUD[src] : null; if (!a){ a = new Audio(src); a.loop = e.loop !== false; if (e.global) AUD[src] = a; }
    a.volume = e.volume ?? 0.8;
    const box = n.querySelector('.mk-aud'), btn = n.querySelector('.ap'), bar = n.querySelector('.pr i'), tm = n.querySelector('.tm');
    const fmt = s => isFinite(s) ? Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0') : '0:00';
    const ui = () => { if (box) box.classList.toggle('on', !a.paused); if (bar) bar.style.width = (a.currentTime / (a.duration || 1) * 100) + '%'; if (tm) tm.textContent = fmt(a.currentTime); };
    ['play', 'pause', 'timeupdate', 'ended'].forEach(k => a.addEventListener(k, ui));
    if (btn) btn.addEventListener('click', ev => { ev.stopPropagation(); a.paused ? a.play().catch(() => {}) : a.pause(); });
    const pr = n.querySelector('.pr'); if (pr) pr.addEventListener('click', ev => { ev.stopPropagation(); const r = pr.getBoundingClientRect(); a.currentTime = (ev.clientX - r.left) / r.width * (a.duration || 0); });
    if (e.autoplay){ if (e.fadeIn){ a.volume = 0; let v = 0; const it = setInterval(() => { v = Math.min(e.volume ?? 0.8, v + 0.05); a.volume = v; if (v >= (e.volume ?? 0.8)) clearInterval(it); }, 80); } a.play().catch(() => { const go = () => { a.play().catch(() => {}); removeEventListener('pointerdown', go, true); }; addEventListener('pointerdown', go, true); }); }
    ui(); return () => { ['play', 'pause', 'timeupdate', 'ended'].forEach(k => a.removeEventListener(k, ui)); if (!e.global) a.pause(); };
  }
  function embla(n, e){
    const box = n.querySelector('.g-embla'); if (!box) return () => {}; const tr = box.querySelector('.etr'), slides = [...tr.children], vert = box.classList.contains('v'), st = e.style;
    const items = (e.items || []).filter(Boolean); let pos = 0, idx = 0, tm = null, raf = 0;
    const view = () => vert ? box.clientHeight : box.clientWidth, maxPos = () => Math.max(0, (vert ? tr.scrollHeight : tr.scrollWidth) - view());
    const off = i => { const s = slides[i]; if (!s) return 0; const c = (vert ? s.offsetTop + s.offsetHeight / 2 : s.offsetLeft + s.offsetWidth / 2) - view() / 2; return st === 'loop' || st === 'cards' || st === 'scale' || st === 'opacity' || st === 'parallax' ? c : Math.max(0, Math.min(maxPos(), c)); };
    const dots = [...n.querySelectorAll('.mk-dots i')];
    const go = i => { const L = st === 'loop' ? (i + slides.length) % slides.length : Math.max(0, Math.min(slides.length - 1, i)); idx = L; pos = off(L); MK.emblaFx(box, e, pos); dots.forEach((d, j) => d.classList.toggle('on', j === idx)); };
    const restart = () => { clearInterval(tm); if (e.auto && st !== 'autoscroll' && slides.length > 1) tm = setInterval(() => go(st === 'loop' || idx < slides.length - 1 ? idx + 1 : 0), (e.interval || 4) * 1000); };
    n.querySelector('.mk-arr.p')?.addEventListener('click', ev => { ev.stopPropagation(); go(idx - 1); restart(); });
    n.querySelector('.mk-arr.n')?.addEventListener('click', ev => { ev.stopPropagation(); go(idx + 1); restart(); });
    dots.forEach((d, j) => d.addEventListener('click', ev => { ev.stopPropagation(); go(j); restart(); }));
    if (st === 'autoscroll'){ tr.innerHTML += tr.innerHTML; const half = () => (vert ? tr.scrollHeight : tr.scrollWidth) / 2; let last = performance.now();
      const step = t => { const dt = t - last; last = t; if (!box.matches(':hover')) { pos += dt * 0.06 * (e.speed ?? 1); if (pos > half()) pos -= half(); MK.emblaFx(box, e, pos); } raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step); }
    let d0 = null;
    box.addEventListener('pointerdown', ev => { ev.stopPropagation(); d0 = {x: vert ? ev.clientY : ev.clientX, p: pos, moved: false, t: performance.now()}; box.classList.add('drag'); box.setPointerCapture(ev.pointerId); });
    box.addEventListener('pointermove', ev => { if (!d0) return; const dx = (vert ? ev.clientY : ev.clientX) - d0.x, k = box.getBoundingClientRect()[vert ? 'height' : 'width'] / view(); if (Math.abs(dx) > 4) d0.moved = true; pos = d0.p - dx / k; MK.emblaFx(box, e, pos); });
    box.addEventListener('pointerup', ev => { if (!d0) return; box.classList.remove('drag'); const moved = d0.moved, dx = pos - d0.p; d0 = null;
      if (moved){ if (st !== 'autoscroll'){ let best = 0, bd = 1e9; slides.forEach((_, i) => { const dd = Math.abs(off(i) - pos - (dx > 0 ? -view() * 0.15 : view() * 0.15)); if (dd < bd){ bd = dd; best = i; } }); go(best); restart(); } box.addEventListener('click', x => x.stopPropagation(), {capture: true, once: true}); } });
    box.addEventListener('click', ev => { ev.stopPropagation(); const s = ev.target.closest('.gi'); if (!s || e.lightbox === false) return; const it = items[+s.dataset.i % items.length]; if (it && typeof it === 'object' && it.k === 'text') return; openList(items.filter(x => typeof x !== 'object' || x.k !== 'text').map(a => itemOf(typeof a === 'object' ? a.id : a, '')), 0); });
    go(e.start || 0); restart(); return () => { clearInterval(tm); cancelAnimationFrame(raf); };
  }
  function carousel(n, e){
    const tr = n.querySelector('.mk-car'), slides = [...tr.children], dots = [...n.querySelectorAll('.mk-dots i')]; let i = 0, t = null;
    const show = k => { i = (k + slides.length) % slides.length; if (tr.classList.contains('fade')) slides.forEach((s, j) => s.classList.toggle('on', j === i)); else tr.style.transform = `translateX(${-100 * i}%)`; dots.forEach((d, j) => d.classList.toggle('on', j === i)); };
    const restart = () => { clearInterval(t); if (e.auto !== false && slides.length > 1) t = setInterval(() => show(i + 1), (e.interval || 4) * 1000); };
    n.querySelector('.mk-arr.p')?.addEventListener('click', ev => { ev.stopPropagation(); show(i - 1); restart(); });
    n.querySelector('.mk-arr.n')?.addEventListener('click', ev => { ev.stopPropagation(); show(i + 1); restart(); });
    dots.forEach((d, j) => d.addEventListener('click', ev => { ev.stopPropagation(); show(j); restart(); }));
    n.addEventListener('click', ev => ev.stopPropagation());
    restart(); return () => clearInterval(t);
  }
  function gallery(n, e){
    const st = e.style || 'grid', items = (e.items || []).filter(Boolean); if (!items.length) return () => {};
    let tm = null; const box = n.querySelector('.g-coverflow,.g-stack,.g-main'), strip = n.querySelector('.g-strip');
    const cur = () => +(box && box.dataset.cur || 0), set = k => box && MK.galPos(box, e, k);
    const restart = () => { clearInterval(tm); if (e.auto && box && items.length > 1) tm = setInterval(() => set(cur() + 1), (e.interval || 4) * 1000); };
    const step = d => { if (strip){ const w = strip.querySelector('.gi')?.offsetWidth || 300; strip.scrollBy({left: d * (w + (e.gap ?? 12)), behavior: 'smooth'}); return; } set(cur() + d); restart(); };
    n.querySelector('.mk-arr.p')?.addEventListener('click', ev => { ev.stopPropagation(); step(-1); });
    n.querySelector('.mk-arr.n')?.addEventListener('click', ev => { ev.stopPropagation(); step(1); });
    n.querySelectorAll('.mk-dots i').forEach((d, j) => d.addEventListener('click', ev => { ev.stopPropagation(); set(j); restart(); }));
    n.querySelectorAll('.g-thumbs .gt').forEach(t => t.addEventListener('click', ev => { ev.stopPropagation(); set(+t.dataset.i); restart(); }));
    n.querySelectorAll('.gi').forEach(g => g.addEventListener('click', ev => { ev.stopPropagation(); const i = +g.dataset.i;
      if ((st === 'coverflow') && i !== cur()){ set(i); restart(); return; }
      if (st === 'stack'){ set(cur() + 1); restart(); return; }
      if (e.lightbox !== false) openList(items.map(a => itemOf(a, e.caption)), st === 'thumbs' || st === 'coverflow' ? cur() : i); }));
    if (strip){ let down = null; strip.addEventListener('pointerdown', ev => { down = {x: ev.clientX, s: strip.scrollLeft, moved: false}; });
      strip.addEventListener('pointermove', ev => { if (!down) return; const dx = ev.clientX - down.x; if (Math.abs(dx) > 4) down.moved = true; strip.scrollLeft = down.s - dx; });
      addEventListener('pointerup', () => { if (down && down.moved) strip.addEventListener('click', ev => ev.stopPropagation(), {capture: true, once: true}); down = null; }); }
    n.addEventListener('click', ev => ev.stopPropagation()); restart(); return () => clearInterval(tm);
  }
  function itemOf(id, cap){ const raw = MK.url(id), d = id && doc.assets && doc.assets[id] || ''; const vid = MK.isVid(id), emb = vid && !String(d).startsWith('data:') ? MK.embedOf(d, {autoplay: true}) : null;
    return {u: raw, c: cap || '', kind: !vid ? 'img' : emb && emb.iframe ? 'embed' : 'video', src: emb && emb.iframe ? emb.src : raw}; }
  function compare(n, e){
    const box = n.querySelector('.mk-cmp'), after = box.querySelector('.after'), bar = box.querySelector('.bar'); let on = false;
    const set = ev => { const r = box.getBoundingClientRect(); const p = Math.max(0, Math.min(100, (ev.clientX - r.left) / r.width * 100)); after.style.clipPath = `inset(0 0 0 ${p}%)`; bar.style.left = p + '%'; };
    const down = ev => { on = true; ev.stopPropagation(); ev.preventDefault(); box.setPointerCapture?.(ev.pointerId); set(ev); };
    const move = ev => { if (on) set(ev); }, up = () => on = false;
    box.addEventListener('pointerdown', down); box.addEventListener('pointermove', move); box.addEventListener('pointerup', up); box.addEventListener('click', ev => ev.stopPropagation());
    box.style.cursor = 'ew-resize'; box.style.touchAction = 'none';
    return () => {};
  }
  function pointerFx(n, kind){
    const inn = n.querySelector('.in');
    const mv = ev => { const r = n.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width - 0.5, y = (ev.clientY - r.top) / r.height - 0.5;
      inn.style.transform = kind === 'tilt' ? `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg) scale(1.02)` : `translate(${x * 18}px, ${y * 18}px)`; };
    const lv = () => inn.style.transform = '';
    n.addEventListener('pointermove', mv); n.addEventListener('pointerleave', lv);
    return () => { n.removeEventListener('pointermove', mv); n.removeEventListener('pointerleave', lv); };
  }

  function updateUI(){
    [...dotsEl.children].forEach((d, i) => { d.classList.toggle('on', i === idx); d.classList.toggle('past', i < idx); }); { const o = dotsEl.children[idx]; if (o && dotsEl.scrollWidth > dotsEl.clientWidth + 2) dotsEl.scrollTo({left: o.offsetLeft - dotsEl.clientWidth / 2 + o.offsetWidth / 2, behavior: 'smooth'}); }
    cnt.textContent = `${idx + 1} / ${doc.pages.length}`; prog.style.width = ((idx + 1) / doc.pages.length * 100) + '%';
    ui.querySelector('[data-a=prev]').disabled = idx === 0;
    if (opts.onChange) opts.onChange(idx);
    if (opts.hash){ try { history.replaceState(null, '', '#' + (idx + 1)); } catch(e){} }
  }
  const NAV = Object.assign({auto: 0, loop: false, progress: 'all', controls: 'auto', click: true, wheel: false}, doc.nav || {});
  wrap.classList.add('np-' + NAV.progress, 'nc-' + NAV.controls);
  const ND = NAV.design && NAV.design !== 'classic' ? NAV.design : null;
  if (ND){ wrap.classList.add('nd-' + ND, 'nt-' + (NAV.tone || 'light'), 'nb-' + (NAV.pos || 'bottom')); if (NAV.always) wrap.classList.add('nv-always'); ui.style.setProperty('--nz', NAV.size || 1); ui.style.setProperty('--np', doc.pages.length);
    const names = doc.pages.map((p, i) => pageName(p, i)), ds = [...dotsEl.children], th = ND === 'thumbs' ? 52 : ND === 'dock' ? 46 : 0; ds.forEach((d, i) => { d.dataset.n = names[i]; d.title = names[i]; if (ND === 'numbers') d.textContent = String(i + 1).padStart(2, '0'); if (ND === 'tabs') d.textContent = names[i]; });
    if (th){ const tw = Math.round(th * doc.w / doc.h), W_ = ND === 'dock' ? Math.max(26, Math.min(tw, 110, ((wrap.clientWidth || 1200) / (NAV.size || 1) - 70) / doc.pages.length - 6)) : Math.min(tw, 130), k = W_ / doc.w; dotsEl.style.setProperty('--tw', W_ + 'px'); dotsEl.style.setProperty('--th', Math.round(doc.h * k) + 'px');
      ds.forEach((d, i) => { const st = document.createElement('div'); st.className = 'mk-stage'; st.style.transform = `scale(${k})`; d.title = names[i]; d.appendChild(st); setTimeout(() => { try { MK.renderPage(doc.pages[i], doc, st, {mode: 'thumb', pageNo: i + 1, pages: doc.pages.length}); } catch(e){} }, 60 + i * 25); }); }
    if (ND === 'dock'){ dotsEl.addEventListener('pointermove', ev => ds.forEach(d => { const r = d.getBoundingClientRect(), x = Math.abs(ev.clientX - (r.left + r.width / 2)); d.style.transform = `scale(${1 + Math.max(0, 1 - x / 160) * .55})`; })); dotsEl.addEventListener('pointerleave', () => ds.forEach(d => d.style.transform = '')); }
    if (ND === 'sides'){ const fit = () => ui.querySelectorAll('button').forEach(b => b.style.bottom = (wrap.clientHeight / 2 - 42) + 'px'); fit(); new ResizeObserver(fit).observe(wrap); }
    if (ND === 'scrub'){ let on = false; const at = ev => { const r = dotsEl.getBoundingClientRect(); const i = Math.max(0, Math.min(doc.pages.length - 1, Math.floor((ev.clientX - r.left) / r.width * doc.pages.length))); if (i !== idx) go(i); }; dotsEl.addEventListener('pointerdown', ev => { on = true; dotsEl.setPointerCapture(ev.pointerId); at(ev); }); dotsEl.addEventListener('pointermove', ev => on && at(ev)); dotsEl.addEventListener('pointerup', () => on = false); }
  }
  function pageName(p, i){ if (p.name) return p.name; const tx = (p.elements || []).filter(e => e.type === 'text' && !e.hidden && (e.size || 0) >= 30).sort((a, b) => (b.size || 0) - (a.size || 0)).map(e => String(e.html || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim()).find(s => s.length > 2); return tx ? (tx.length > 34 ? tx.slice(0, 32) + '…' : tx) : String(i + 1); }
  let autoT = null, lastPt = null;
  function scheduleAuto(){ clearTimeout(autoT); const s = (doc.pages[idx].auto ?? NAV.auto); if (!s || s <= 0) return;
    autoT = setTimeout(() => { if (lb.classList.contains('on')) return scheduleAuto(); if (idx < doc.pages.length - 1) go(idx + 1); else if (NAV.loop) go(0); }, s * 1000); }
  function show(i, dir){
    if (busy && cur) return;
    const prevPg = cur, next = makePage(i);
    idx = i; prepare(next); view.appendChild(next); cur = next; updateUI();
    const spec = M.transitionSpec(doc, doc.pages[i]); if (lastPt){ spec.cx = lastPt.x; spec.cy = lastPt.y; }
    if (!prevPg || spec.type === 'none'){ if (prevPg) prevPg.remove(); activate(next); scheduleAuto(); return; }
    busy = true; view.style.perspective = '2400px';
    setTimeout(() => activate(next), spec.dur * 450);
    M.runTransition(prevPg, next, spec, dir).then(() => { prevPg.remove(); busy = false; view.style.perspective = ''; scheduleAuto(); });
  }
  wrap.addEventListener('pointerdown', ev => { const r = view.getBoundingClientRect(); lastPt = {x: Math.round((ev.clientX - r.left) / r.width * 100), y: Math.round((ev.clientY - r.top) / r.height * 100)}; }, true);
  if (NAV.wheel){ let wl = 0; wrap.addEventListener('wheel', ev => { const now = Date.now(); if (now - wl < 700) return; wl = now; ev.deltaY > 0 ? next() : prev(); }, {passive: true}); }
  function go(i){ if (i < 0 || i >= doc.pages.length || i === idx) return; show(i, i > idx ? 1 : -1); }
  function next(){
    if (busy) return;
    if (stepI < steps.length){ const s = steps[stepI++]; reveal(s.n, s.e, 0); (s.more || []).forEach(m => { const me = elData(m.dataset.id); if (me) reveal(m, me, 0); }); return; }
    if (idx < doc.pages.length - 1) show(idx + 1, 1);
  }
  function prev(){ if (busy) return; if (idx > 0) show(idx - 1, -1); }

  /* links & clicks */
  view.addEventListener('click', ev => {
    const n = ev.target.closest('.el.lnk');
    if (n){ const e = elData(n.dataset.id); const l = e && e.link;
      if (l){ ev.stopPropagation();
        if (l.type === 'next') return next(); if (l.type === 'prev') return prev();
        if (l.type === 'page') return go(Math.max(0, Math.min(doc.pages.length - 1, (+l.value || 1) - 1)));
        if (l.type === 'url' && l.value){ const u = String(l.value); if (/^https?:\/\//i.test(u) || /^mailto:|^tel:/i.test(u)) { const a = document.createElement('a'); a.href = u; a.target = '_blank'; a.rel = 'noopener'; a.click(); } return; }
        if (l.type === 'lightbox') return openLB(n);
        if (l.type === 'video'){ const src = l.value || (e.type === 'video' ? (e.asset || e.embed) : null); if (!src) return; const it = doc.assets && doc.assets[src] ? itemOf(src, e.caption) : (() => { const em = MK.embedOf(src, {autoplay: true}); return {u: src, kind: em.iframe ? 'embed' : 'video', src: em.iframe ? em.src : src, c: e.caption || ''}; })(); return openList([it], 0); }
      } }
    if (opts.clickAdvance !== false && NAV.click !== false) next();
  });
  /* lightbox */
  let lbList = [], lbI = 0;
  function openLB(n){
    const st = cur.querySelector('.mk-stage');
    lbList = [...st.querySelectorAll('.el.t-image')].map(x => ({u: x.querySelector('img')?.src, c: elData(x.dataset.id)?.caption || ''})).filter(x => x.u);
    lbI = Math.max(0, lbList.findIndex(x => x.u === n.querySelector('img')?.src)); showLB(); lb.classList.add('on');
  }
  function openList(list, i){ lbList = list.filter(x => x && x.u); if (!lbList.length) return; lbI = Math.max(0, Math.min(lbList.length - 1, i || 0)); showLB(); lb.classList.add('on'); }
  function stopLB(){ const v = lb.querySelector('video'), f = lb.querySelector('iframe'); v.pause(); v.removeAttribute('src'); v.load(); f.src = 'about:blank'; }
  function closeLB(){ stopLB(); lb.classList.remove('on'); }
  function showLB(){ const it = lbList[lbI]; if (!it) return; stopLB(); const im = lb.querySelector('img'), v = lb.querySelector('video'), f = lb.querySelector('iframe'), k = it.kind || 'img';
    im.style.display = k === 'img' ? '' : 'none'; v.style.display = k === 'video' ? '' : 'none'; f.style.display = k === 'embed' ? '' : 'none';
    if (k === 'img'){ im.src = it.u; im.classList.remove('z'); } else if (k === 'video'){ v.src = it.src || it.u; v.play().catch(() => {}); } else f.src = it.src;
    lb.querySelector('.cap').textContent = it.c || ''; lb.querySelector('.p').style.display = lb.querySelector('.n').style.display = lbList.length > 1 ? '' : 'none'; }
  lb.addEventListener('click', ev => { ev.stopPropagation(); const t = ev.target;
    if (t.tagName === 'IMG') return t.classList.toggle('z'); if (t.classList.contains('p')){ lbI = (lbI - 1 + lbList.length) % lbList.length; return showLB(); }
    if (t.classList.contains('n')){ lbI = (lbI + 1) % lbList.length; return showLB(); } if (t.tagName === 'VIDEO' || t.tagName === 'IFRAME') return; closeLB(); });

  /* ui */
  ui.addEventListener('click', ev => { ev.stopPropagation(); const a = ev.target.closest('button')?.dataset.a; if (a === 'prev') prev(); if (a === 'next') next(); });
  top.addEventListener('click', ev => { ev.stopPropagation(); const b = ev.target.closest('button'); if (!b) return; const a = b.dataset.a;
    if (a === 'theme'){ dark = !dark; MK.applyTheme(wrap, doc, dark); b.innerHTML = dark ? IC.sun : IC.moon; if (opts.onTheme) opts.onTheme(dark); }
    if (a === 'full'){ const el = opts.fullscreenEl || root; document.fullscreenElement ? document.exitFullscreen().catch(() => {}) : (el.requestFullscreen ? el.requestFullscreen().catch(() => {}) : 0); }
    if (a === 'pdf') exportPDF();
    if (a === 'close' && opts.onClose) opts.onClose(idx); });
  function key(ev){
    if (lb.classList.contains('on')){ if (ev.key === 'Escape') closeLB(); if (ev.key === 'ArrowRight') { lbI = (lbI + 1) % lbList.length; showLB(); } if (ev.key === 'ArrowLeft') { lbI = (lbI - 1 + lbList.length) % lbList.length; showLB(); } return; }
    if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(ev.key)){ ev.preventDefault(); next(); }
    else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(ev.key)){ ev.preventDefault(); prev(); }
    else if (ev.key === 'Home') go(0); else if (ev.key === 'End') go(doc.pages.length - 1);
    else if ((ev.key === 'f' || ev.key === 'F') && !ev.ctrlKey && !ev.metaKey) top.querySelector('[data-a=full]').click();
    else if (ev.key === 'Escape' && opts.onClose && !document.fullscreenElement) opts.onClose(idx);
  }
  if (opts.keys !== false) addEventListener('keydown', key);
  let tx = null; wrap.addEventListener('touchstart', ev => { tx = ev.touches[0].clientX; }, {passive: true});
  wrap.addEventListener('touchend', ev => { if (tx == null) return; const dx = ev.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) dx < 0 ? next() : prev(); tx = null; });
  const wake = () => { wrap.classList.remove('idle'); clearTimeout(idleT); idleT = setTimeout(() => wrap.classList.add('idle'), 2800); };
  wrap.addEventListener('pointermove', wake); wake();

  /* PDF (export only; needs html-to-image + jsPDF on the page) */
  async function exportPDF(){
    if (!window.htmlToImage || !window.jspdf) return;
    busyEl.classList.add('on');
    try {
      await document.fonts.ready;
      const host = document.createElement('div'); host.style.cssText = `position:fixed;left:-${doc.w * 3}px;top:0;width:${doc.w}px;height:${doc.h}px`; document.body.appendChild(host);
      MK.applyTheme(host, doc, dark);
      const st = document.createElement('div'); st.className = 'mk-stage'; host.appendChild(st);
      const {jsPDF} = window.jspdf; const pdf = new jsPDF({orientation: doc.w >= doc.h ? 'landscape' : 'portrait', unit: 72 / (doc.dpi || 96), format: [doc.w, doc.h], hotfixes: ['px_scaling'], compress: true});
      const pr = Math.max(1, 1920 / Math.max(doc.w, doc.h)); const fontEmbedCSS = await htmlToImage.getFontEmbedCSS(host);
      for (let i = 0; i < doc.pages.length; i++){
        busyEl.textContent = `PDF · ${i + 1} / ${doc.pages.length}`;
        MK.renderPage(doc.pages[i], doc, st, {mode: 'static', pageNo: i + 1, pages: doc.pages.length});
        await Promise.all([...st.querySelectorAll('img')].map(im => im.complete ? 0 : new Promise(r => { im.onload = im.onerror = r; })));
        const u = await htmlToImage.toJpeg(st, {quality: .93, width: doc.w, height: doc.h, pixelRatio: pr, fontEmbedCSS, style: {left: '0', top: '0', position: 'relative', transform: 'none'}});
        if (i) pdf.addPage([doc.w, doc.h], doc.w >= doc.h ? 'landscape' : 'portrait'); pdf.addImage(u, 'JPEG', 0, 0, doc.w, doc.h, undefined, 'FAST');
      }
      host.remove();
      const blob = pdf.output('blob'), name = (doc.title || 'presentation').replace(/[^\p{L}\p{N} _.-]+/gu, '').trim().replace(/\s+/g, '_') + '.pdf';
      if (opts.save) await opts.save(name, blob); else { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => a.remove(), 2000); }
    } catch(err){ console.error(err); }
    busyEl.classList.remove('on');
  }

  layout(); show(idx, 1);
  self.next = next; self.prev = prev; self.go = go; self.index = () => idx;
  self.destroy = () => { cleanups.forEach(f => f()); ro.disconnect(); removeEventListener('keydown', key); root.innerHTML = ''; };
  self.replay = () => { const i = idx; cur.remove(); cur = null; show(i, 1); };
}
return {groupAnims, Player, playAnim, ENTRANCE, LOOP, EASE};
})();
