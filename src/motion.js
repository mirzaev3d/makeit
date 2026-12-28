/* ===== MakeIt Motion engine (Web Animations API) =====
   Entrance presets, emphasis loops, text splitting, springs, page transitions.
   Inspired by Animate.css, Framer Motion springs, GSAP SplitText and Tailwind. */
window.MKMotion = (function(){
'use strict';
/* ---------- easing ---------- */
function spring(stiff, damp, mass){ // sampled spring → CSS linear() easing
  const pts = [], w0 = Math.sqrt(stiff / mass), z = damp / (2 * Math.sqrt(stiff * mass)), N = 60;
  let T = 0; for (let t = 0; t < 10; t += 0.01){ const env = Math.exp(-z * w0 * t); if (env < 0.0008){ T = t; break; } T = t; }
  for (let i = 0; i <= N; i++){ const t = T * i / N; let x;
    if (z < 1){ const wd = w0 * Math.sqrt(1 - z * z); x = 1 - Math.exp(-z * w0 * t) * (Math.cos(wd * t) + (z * w0 / wd) * Math.sin(wd * t)); }
    else x = 1 - Math.exp(-w0 * t) * (1 + w0 * t);
    pts.push(+x.toFixed(4)); }
  pts[N] = 1; return {css: `linear(${pts.join(', ')})`, dur: T};
}
const SPR = {gentle: spring(120, 14, 1), wobbly: spring(180, 12, 1), stiff: spring(260, 20, 1), bouncy: spring(300, 10, 1), snappy: spring(400, 28, 1)};
const EASE = {
  out: 'cubic-bezier(.22,1,.36,1)', 'in-out': 'cubic-bezier(.65,0,.35,1)', inout: 'cubic-bezier(.65,0,.35,1)', in: 'cubic-bezier(.55,0,1,.45)', linear: 'linear', ease: 'ease',
  expo: 'cubic-bezier(.16,1,.3,1)', quart: 'cubic-bezier(.25,1,.5,1)', circ: 'cubic-bezier(0,.55,.45,1)', back: 'cubic-bezier(.34,1.56,.64,1)', anticipate: 'cubic-bezier(.68,-0.55,.27,1.55)',
  'tw-linear': 'linear', 'tw-in': 'cubic-bezier(0.4,0,1,1)', 'tw-out': 'cubic-bezier(0,0,0.2,1)', 'tw-in-out': 'cubic-bezier(0.4,0,0.2,1)',
  spring: SPR.gentle.css, 'spring-gentle': SPR.gentle.css, 'spring-wobbly': SPR.wobbly.css, 'spring-stiff': SPR.stiff.css, 'spring-bouncy': SPR.bouncy.css, 'spring-snappy': SPR.snappy.css
};
const easeOf = k => EASE[k] || k || EASE.out;
const EASE_LIST = [['out', 'Ease out'], ['in-out', 'Ease in-out'], ['in', 'Ease in'], ['linear', 'Linear'], ['expo', 'Expo out'], ['quart', 'Quart out'], ['circ', 'Circ out'], ['back', 'Back out'], ['anticipate', 'Anticipate'],
  ['spring-gentle', 'Spring · gentle'], ['spring-wobbly', 'Spring · wobbly'], ['spring-stiff', 'Spring · stiff'], ['spring-bouncy', 'Spring · bouncy'], ['spring-snappy', 'Spring · snappy'],
  ['tw-out', 'Tailwind ease-out'], ['tw-in', 'Tailwind ease-in'], ['tw-in-out', 'Tailwind ease-in-out'], ['tw-linear', 'Tailwind ease-linear']];

/* ---------- entrance presets: kf(p) → keyframes, p.d = distance (px), p.i = intensity ---------- */
const O = (o, t) => ({opacity: o, transform: t || 'none'});
const P = {};
const add = (id, cat, kf, x) => P[id] = Object.assign({cat, kf, dur: 0.8, ease: 'out'}, x || {});
// fade
add('fade', 'fade', () => [{opacity: 0}, {opacity: 1}], {dur: 0.7});
add('up', 'fade', p => [O(0, `translateY(${p.d}px)`), O(1)]);
add('down', 'fade', p => [O(0, `translateY(${-p.d}px)`), O(1)]);
add('left', 'fade', p => [O(0, `translateX(${p.d}px)`), O(1)]);
add('right', 'fade', p => [O(0, `translateX(${-p.d}px)`), O(1)]);
add('upBig', 'fade', p => [O(0, `translateY(${p.d * 4}px)`), O(1)], {dur: 1, ease: 'expo'});
add('softRise', 'fade', p => [{opacity: 0, transform: `translateY(${p.d * 0.5}px) scale(.98)`, filter: 'blur(6px)'}, {opacity: 1, transform: 'none', filter: 'blur(0)'}], {dur: 1, ease: 'expo'});
add('scaleFade', 'fade', () => [O(0, 'scale(.95)'), O(1)], {dur: 0.5, ease: 'tw-out'});
add('modal', 'fade', p => [O(0, `translateY(${p.d * 0.3}px) scale(.95)`), O(1)], {dur: 0.5, ease: 'tw-out'});
// slide (from outside, no fade)
add('slideUp', 'slide', () => [{transform: 'translateY(110%)'}, {transform: 'none'}], {dur: 0.9, ease: 'expo', clip: true});
add('slideDown', 'slide', () => [{transform: 'translateY(-110%)'}, {transform: 'none'}], {dur: 0.9, ease: 'expo', clip: true});
add('slideLeft', 'slide', () => [{transform: 'translateX(110%)'}, {transform: 'none'}], {dur: 0.9, ease: 'expo', clip: true});
add('slideRight', 'slide', () => [{transform: 'translateX(-110%)'}, {transform: 'none'}], {dur: 0.9, ease: 'expo', clip: true});
add('flyIn', 'slide', p => [O(0, `translate(${-p.d * 6}px, ${p.d}px) rotate(-6deg)`), O(1)], {dur: 1, ease: 'expo'});
add('lightSpeed', 'slide', () => [{opacity: 0, transform: 'translateX(100%) skewX(-30deg)'}, {opacity: 1, transform: 'skewX(20deg)', offset: .6}, {transform: 'skewX(-5deg)', offset: .8}, {opacity: 1, transform: 'none'}], {dur: 0.9, ease: 'out'});
add('backUp', 'slide', p => [{opacity: .7, transform: `translateY(${p.d * 8}px) scale(.7)`}, {opacity: .7, transform: 'translateY(0) scale(.7)', offset: .8}, O(1, 'scale(1)')], {dur: 1, ease: 'in-out'});
// zoom
add('zoom', 'zoom', () => [O(0, 'scale(.6)'), O(1)]);
add('zoomout', 'zoom', () => [O(0, 'scale(1.25)'), O(1)], {dur: 1});
add('pop', 'zoom', () => [O(0, 'scale(.4)'), O(1)], {dur: 0.7, ease: 'spring-bouncy'});
add('zoomBlur', 'zoom', () => [{opacity: 0, transform: 'scale(1.4)', filter: 'blur(14px)'}, {opacity: 1, transform: 'none', filter: 'blur(0)'}], {dur: 1, ease: 'expo'});
add('scale50', 'zoom', () => [O(0, 'scale(.5)'), O(1)], {dur: 0.5, ease: 'tw-out'});
add('jackInTheBox', 'zoom', () => [{opacity: 0, transform: 'scale(.1) rotate(30deg)', transformOrigin: 'center bottom'}, {transform: 'rotate(-10deg)', offset: .5}, {transform: 'rotate(3deg)', offset: .7}, {opacity: 1, transform: 'scale(1)'}], {dur: 1});
// rotate & 3D
add('rotate', 'rotate', () => [O(0, 'rotate(-12deg) scale(.9)'), O(1)]);
add('rotateIn', 'rotate', () => [O(0, 'rotate(-200deg)'), O(1)], {dur: 1, ease: 'expo'});
add('rollIn', 'rotate', () => [O(0, 'translateX(-100%) rotate(-120deg)'), O(1)], {dur: 1, ease: 'expo'});
add('flip', 'rotate', () => [O(0, 'perspective(900px) rotateX(90deg)'), O(1, 'perspective(900px) rotateX(0)')], {dur: 0.9, ease: 'back'});
add('flipy', 'rotate', () => [O(0, 'perspective(900px) rotateY(90deg)'), O(1, 'perspective(900px) rotateY(0)')], {dur: 0.9, ease: 'back'});
add('swingIn', 'rotate', () => [O(0, 'perspective(900px) rotateX(-90deg)'), O(1, 'perspective(900px) rotateX(0)')], {dur: 1, ease: 'spring-wobbly', origin: 'top center'});
add('tiltIn', 'rotate', p => [O(0, `perspective(1200px) translateY(${p.d}px) rotateX(35deg) scale(.92)`), O(1, 'perspective(1200px)')], {dur: 1.1, ease: 'expo'});
// bounce & spring
add('bounce', 'bounce', () => [{opacity: 0, transform: 'scale(.3)'}, {opacity: 1, transform: 'scale(1.1)', offset: .2}, {transform: 'scale(.9)', offset: .4}, {transform: 'scale(1.03)', offset: .6}, {transform: 'scale(.97)', offset: .8}, {opacity: 1, transform: 'none'}], {dur: 0.9, ease: 'out'});
add('bounceUp', 'bounce', p => [{opacity: 0, transform: `translateY(${p.d * 5}px)`}, {opacity: 1, transform: 'translateY(-20px)', offset: .6}, {transform: 'translateY(8px)', offset: .75}, {transform: 'translateY(-4px)', offset: .9}, {opacity: 1, transform: 'none'}], {dur: 1});
add('drop', 'bounce', p => [{opacity: 0, transform: `translateY(${-p.d * 5}px)`}, {opacity: 1, transform: 'none'}], {dur: 0.9, ease: 'spring-bouncy'});
add('springUp', 'bounce', p => [O(0, `translateY(${p.d * 1.5}px) scale(.9)`), O(1)], {dur: 0.9, ease: 'spring-wobbly'});
add('elastic', 'bounce', () => [O(0, 'scaleX(.2) scaleY(.6)'), O(1)], {dur: 1, ease: 'spring-wobbly'});
add('rubberIn', 'bounce', () => [{opacity: 0, transform: 'scale3d(.3,.3,1)'}, {opacity: 1, transform: 'scale3d(1.25,.75,1)', offset: .3}, {transform: 'scale3d(.75,1.25,1)', offset: .4}, {transform: 'scale3d(1.15,.85,1)', offset: .5}, {transform: 'scale3d(.95,1.05,1)', offset: .65}, {transform: 'scale3d(1.05,.95,1)', offset: .75}, {opacity: 1, transform: 'none'}], {dur: 1});
// reveal (clip-path masks)
const C = (a, b) => () => [{clipPath: a}, {clipPath: b}];
add('wipe', 'reveal', C('inset(0 100% 0 0)', 'inset(0 0 0 0)'), {dur: 0.9, ease: 'expo'});
add('wipeleft', 'reveal', C('inset(0 0 0 100%)', 'inset(0 0 0 0)'), {dur: 0.9, ease: 'expo'});
add('wipeup', 'reveal', C('inset(100% 0 0 0)', 'inset(0 0 0 0)'), {dur: 0.9, ease: 'expo'});
add('wipedown', 'reveal', C('inset(0 0 100% 0)', 'inset(0 0 0 0)'), {dur: 0.9, ease: 'expo'});
add('wipediag', 'reveal', C('polygon(0 0, 0 0, 0 0, 0 0)', 'polygon(0 0, 200% 0, 0 200%, 0 0)'), {dur: 1, ease: 'expo'});
add('iris', 'reveal', C('circle(0% at 50% 50%)', 'circle(75% at 50% 50%)'), {dur: 1, ease: 'expo'});
add('irisSquare', 'reveal', C('inset(50% 50% 50% 50%)', 'inset(0 0 0 0)'), {dur: 0.9, ease: 'expo'});
add('curtain', 'reveal', C('inset(0 50% 0 50%)', 'inset(0 0 0 0)'), {dur: 0.9, ease: 'expo'});
add('maskUp', 'reveal', p => [{clipPath: 'inset(100% 0 0 0)', transform: `translateY(${p.d * 0.6}px)`}, {clipPath: 'inset(0 0 0 0)', transform: 'none'}], {dur: 1, ease: 'expo'});
add('revealZoom', 'reveal', () => [{clipPath: 'inset(12% 12% 12% 12%)', transform: 'scale(1.25)', opacity: 0}, {clipPath: 'inset(0 0 0 0)', transform: 'none', opacity: 1}], {dur: 1.2, ease: 'expo'});
add('draw', 'reveal', C('inset(0 100% 0 0)', 'inset(0 0 0 0)'), {dur: 1.4, ease: 'in-out', draw: true});
// blur & light
add('blur', 'blur', () => [{opacity: 0, filter: 'blur(18px)'}, {opacity: 1, filter: 'blur(0)'}], {dur: 0.9});
add('blurUp', 'blur', p => [{opacity: 0, filter: 'blur(12px)', transform: `translateY(${p.d * 0.6}px)`}, {opacity: 1, filter: 'blur(0)', transform: 'none'}], {dur: 1, ease: 'expo'});
add('focus', 'blur', () => [{opacity: 0, filter: 'blur(20px)', transform: 'scale(1.15)'}, {opacity: 1, filter: 'blur(0)', transform: 'none'}], {dur: 1.2, ease: 'expo'});
add('brighten', 'blur', () => [{opacity: 0, filter: 'brightness(2.5) saturate(0)'}, {opacity: 1, filter: 'brightness(1) saturate(1)'}], {dur: 1.2});
add('glitch', 'blur', () => [{opacity: 0, transform: 'translate(-8px,0) skewX(20deg)', filter: 'hue-rotate(90deg)'}, {opacity: 1, transform: 'translate(6px,0) skewX(-10deg)', offset: .3}, {transform: 'translate(-3px,0)', offset: .5, filter: 'hue-rotate(-60deg)'}, {transform: 'translate(2px,0)', offset: .7}, {opacity: 1, transform: 'none', filter: 'none'}], {dur: 0.6, ease: 'linear'});
// text (split into words / characters)
add('typewriter', 'text', () => [{opacity: 0}, {opacity: 1}], {dur: 0.01, ease: 'linear', split: 'chars', stagger: 0.045});
add('charUp', 'text', () => [O(0, 'translateY(.6em)'), O(1)], {dur: 0.6, ease: 'expo', split: 'chars', stagger: 0.025});
add('charWave', 'text', () => [O(0, 'translateY(1em) rotate(8deg)'), O(1)], {dur: 0.8, ease: 'spring-wobbly', split: 'chars', stagger: 0.03});
add('charBlur', 'text', () => [{opacity: 0, filter: 'blur(10px)', transform: 'scale(1.6)'}, {opacity: 1, filter: 'blur(0)', transform: 'none'}], {dur: 0.6, ease: 'out', split: 'chars', stagger: 0.03});
add('wordUp', 'text', () => [{transform: 'translateY(110%)'}, {transform: 'none'}], {dur: 0.9, ease: 'expo', split: 'words', stagger: 0.07, mask: true});
add('wordFade', 'text', p => [O(0, `translateY(${p.d * 0.3}px)`), O(1)], {dur: 0.7, ease: 'out', split: 'words', stagger: 0.08});
add('wordBlur', 'text', () => [{opacity: 0, filter: 'blur(8px)'}, {opacity: 1, filter: 'blur(0)'}], {dur: 0.8, ease: 'out', split: 'words', stagger: 0.08});
add('wordPop', 'text', () => [O(0, 'scale(.3)'), O(1)], {dur: 0.6, ease: 'spring-bouncy', split: 'words', stagger: 0.06});
// legacy ids from older projects
const LEGACY = {'tw-fade': 'fade', 'tw-up': 'up', 'tw-down': 'down', 'tw-left': 'left', 'tw-right': 'right', 'tw-scale95': 'scaleFade', 'tw-scale50': 'scale50', 'tw-modal': 'modal', 'tw-slideover': 'slideLeft'};
const CATS = [['fade', 'Fade'], ['slide', 'Slide'], ['zoom', 'Zoom'], ['rotate', 'Rotate & 3D'], ['bounce', 'Bounce & spring'], ['reveal', 'Reveal'], ['blur', 'Blur & light'], ['text', 'Text']];

/* ---------- emphasis (looping) presets ---------- */
const L = {};
const addL = (id, kf, x) => L[id] = Object.assign({kf, dur: 2, dir: 'alternate', ease: 'in-out'}, x || {});
addL('pulse', i => [{transform: 'scale(1)'}, {transform: `scale(${1 + 0.05 * i})`}]);
addL('breathe', i => [{transform: 'scale(1)', opacity: 1}, {transform: `scale(${1 + 0.03 * i})`, opacity: 0.8}], {dur: 3});
addL('float', i => [{transform: 'translateY(0)'}, {transform: `translateY(${-12 * i}px)`}], {dur: 2.4});
addL('drift', i => [{transform: 'translate(0,0)'}, {transform: `translate(${10 * i}px, ${-8 * i}px)`}], {dur: 4});
addL('spin', () => [{transform: 'rotate(0)'}, {transform: 'rotate(360deg)'}], {dur: 4, dir: 'normal', ease: 'linear'});
addL('swing', i => [{transform: `rotate(${-6 * i}deg)`}, {transform: `rotate(${6 * i}deg)`}], {dur: 1.6, origin: 'top center'});
addL('heartBeat', i => [{transform: 'scale(1)'}, {transform: `scale(${1 + .2 * i})`, offset: .14}, {transform: 'scale(1)', offset: .28}, {transform: `scale(${1 + .2 * i})`, offset: .42}, {transform: 'scale(1)', offset: .7}, {transform: 'scale(1)'}], {dur: 1.4, dir: 'normal'});
addL('wobble', i => [{transform: 'none'}, {transform: `translateX(${-15 * i}%) rotate(-5deg)`, offset: .15}, {transform: `translateX(${10 * i}%) rotate(3deg)`, offset: .3}, {transform: `translateX(${-8 * i}%) rotate(-3deg)`, offset: .45}, {transform: `translateX(${5 * i}%) rotate(2deg)`, offset: .6}, {transform: 'none', offset: .75}, {transform: 'none'}], {dur: 2, dir: 'normal'});
addL('jello', i => [{transform: 'none'}, {transform: `skewX(${-12.5 * i}deg) skewY(${-12.5 * i}deg)`, offset: .22}, {transform: `skewX(${6.25 * i}deg) skewY(${6.25 * i}deg)`, offset: .33}, {transform: `skewX(${-3 * i}deg) skewY(${-3 * i}deg)`, offset: .44}, {transform: 'none', offset: .66}, {transform: 'none'}], {dur: 2, dir: 'normal'});
addL('rubberBand', i => [{transform: 'none'}, {transform: `scale3d(${1 + .25 * i},${1 - .25 * i},1)`, offset: .3}, {transform: `scale3d(${1 - .25 * i},${1 + .25 * i},1)`, offset: .4}, {transform: `scale3d(${1 + .15 * i},${1 - .15 * i},1)`, offset: .5}, {transform: 'none', offset: .75}, {transform: 'none'}], {dur: 2, dir: 'normal'});
addL('tada', i => [{transform: 'none'}, {transform: `scale(.9) rotate(${-3 * i}deg)`, offset: .1}, {transform: `scale(1.1) rotate(${3 * i}deg)`, offset: .3}, {transform: `scale(1.1) rotate(${-3 * i}deg)`, offset: .5}, {transform: `scale(1.1) rotate(${3 * i}deg)`, offset: .7}, {transform: 'none', offset: .9}, {transform: 'none'}], {dur: 2, dir: 'normal'});
addL('shake', i => [{transform: 'none'}, ...[.1, .2, .3, .4, .5, .6, .7, .8, .9].map((o, k) => ({transform: `translateX(${(k % 2 ? 1 : -1) * 8 * i}px)`, offset: o * .5})), {transform: 'none', offset: .5}, {transform: 'none'}], {dur: 2, dir: 'normal'});
addL('flash', () => [{opacity: 1}, {opacity: 0, offset: .25}, {opacity: 1, offset: .5}, {opacity: 0, offset: .75}, {opacity: 1}], {dur: 2, dir: 'normal', comp: 'replace'});
addL('ping', i => [{transform: 'scale(1)', opacity: 1}, {transform: `scale(${1 + .4 * i})`, opacity: 0, offset: .75}, {transform: `scale(${1 + .4 * i})`, opacity: 0}], {dur: 1.2, dir: 'normal', ease: 'tw-out', comp: 'replace'});
addL('glow', i => [{filter: 'drop-shadow(0 0 0 rgba(255,255,255,0))'}, {filter: `drop-shadow(0 0 ${18 * i}px var(--t-accent))`}], {dur: 1.8, comp: 'replace'});
addL('bounceLoop', i => [{transform: `translateY(${-25 * i}%)`, easing: 'cubic-bezier(.8,0,1,1)'}, {transform: 'none', easing: 'cubic-bezier(0,0,.2,1)', offset: .5}, {transform: `translateY(${-25 * i}%)`}], {dur: 1, dir: 'normal', ease: 'linear'});
addL('kenburns', i => [{transform: 'scale(1) translate(0,0)'}, {transform: `scale(${1 + .15 * i}) translate(-2%, -2%)`}], {dur: 12, ease: 'linear', target: 'img'});
addL('gradientShift', () => [{filter: 'hue-rotate(0deg)'}, {filter: 'hue-rotate(360deg)'}], {dur: 8, dir: 'normal', ease: 'linear', comp: 'replace'});
const LEGACY_L = {'tw-spin': 'spin', 'tw-ping': 'ping', 'tw-pulse': 'breathe', 'tw-bounce': 'bounceLoop'};

const isLoop = type => !!(type && (L[type] || LEGACY_L[type]));
const isEnter = type => !!(type && type !== 'none' && (P[type] || LEGACY[type]));
const entryOf = e => { const a = e && e.anim; return a && isEnter(a.type) ? a : null; };
const loopOf = e => { if (e && e.emph && isLoop(e.emph.type)) return e.emph; const a = e && e.anim; return a && isLoop(a.type) ? a : null; };

/* ---------- text splitting ---------- */
function split(inn, mode, mask){
  if (inn._split) return inn._split;
  inn._orig = inn.innerHTML; const out = [];
  const walk = node => { [...node.childNodes].forEach(ch => {
    if (ch.nodeType === 3){ const txt = ch.textContent; if (!txt.trim()){ return; } const frag = document.createDocumentFragment();
      txt.split(/(\s+)/).forEach(w => { if (!w) return; if (/^\s+$/.test(w)){ frag.appendChild(document.createTextNode(w)); return; }
        if (mode === 'chars'){ const word = document.createElement('span'); word.style.cssText = 'display:inline-block;white-space:nowrap';
          [...w].forEach(c => { const s = document.createElement('span'); s.textContent = c; s.style.display = 'inline-block'; word.appendChild(s); out.push(s); }); frag.appendChild(word); }
        else { const s = document.createElement('span'); s.textContent = w; s.style.display = 'inline-block';
          if (mask){ const m = document.createElement('span'); m.style.cssText = 'display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.08em;margin-bottom:-.08em'; m.appendChild(s); frag.appendChild(m); } else frag.appendChild(s); out.push(s); } });
      ch.replaceWith(frag); }
    else if (ch.nodeType === 1 && !['svg', 'IMG', 'VIDEO'].includes(ch.tagName)) walk(ch); }); };
  walk(inn); inn._split = out; return out;
}
function unsplit(inn){ if (inn._orig != null){ inn.innerHTML = inn._orig; } inn._orig = null; inn._split = null; }

/* ---------- play ---------- */
function stop(inn){ (inn._anims || []).forEach(a => { try { a.cancel(); } catch(e){} }); inn._anims = []; }
function enter(inn, a, o){
  o = o || {}; if (!inn || !a) return null; const id = LEGACY[a.type] || a.type, pr = P[id]; if (!pr) return null;
  stop(inn); inn.classList.remove('a-wait');
  const dur = Math.max(10, (a.dur ?? pr.dur) * 1000), delay = Math.max(0, ((o.delay ?? a.delay) || 0) * 1000), easing = easeOf(a.ease && a.ease !== 'auto' ? a.ease : pr.ease);
  const p = {d: a.dist ?? 60, i: a.int ?? 1}, kf = pr.kf(p), opts = {duration: dur, delay, easing, fill: 'backwards'};
  const anims = []; const splitMode = a.split && a.split !== 'none' ? a.split : pr.split;
  const prevOrigin = inn.style.transformOrigin; if (pr.origin) inn.style.transformOrigin = pr.origin;
  const clipHost = pr.clip ? inn.parentElement : null; if (clipHost){ clipHost._ov = clipHost.style.overflow; clipHost.style.overflow = 'hidden'; }
  const pathEl = pr.draw ? inn.querySelector('svg path, svg polyline, svg line') : null;
  if (pathEl){ let len = 1000; try { len = pathEl.getTotalLength(); } catch(e){} pathEl.style.strokeDasharray = len; anims.push(pathEl.animate([{strokeDashoffset: len}, {strokeDashoffset: 0}], opts)); }
  else if (splitMode && inn.textContent.trim() && !inn.isContentEditable){
    const parts = split(inn, splitMode, pr.mask), st = ((a.stagger ?? pr.stagger ?? (splitMode === 'chars' ? 0.03 : 0.07)) * 1000);
    parts.forEach((s, i) => anims.push(s.animate(kf, Object.assign({}, opts, {delay: delay + i * st}))));
  } else anims.push(inn.animate(kf, opts));
  inn._anims = anims;
  const done = Promise.all(anims.map(x => x.finished.catch(() => {}))).then(() => {
    if (pr.origin) inn.style.transformOrigin = prevOrigin; if (clipHost) clipHost.style.overflow = clipHost._ov || '';
    if (pathEl) pathEl.style.strokeDasharray = ''; if (o.restore) unsplit(inn); });
  return {anims, done, total: delay + dur + (anims.length - 1) * ((a.stagger ?? pr.stagger ?? 0.05) * 1000)};
}
function loop(inn, a, o){
  o = o || {}; if (!inn || !a) return null; const id = LEGACY_L[a.type] || a.type, pr = L[id]; if (!pr) return null;
  const el = pr.target === 'img' ? (inn.querySelector('img,video') || inn) : inn;
  const prevOrigin = el.style.transformOrigin; if (pr.origin) el.style.transformOrigin = pr.origin;
  const anim = el.animate(pr.kf(a.int ?? 1), {duration: Math.max(100, (a.dur ?? pr.dur) * 1000), delay: ((o.delay ?? a.delay) || 0) * 1000, iterations: a.repeat ? a.repeat : Infinity, direction: pr.dir, easing: easeOf(pr.ease), composite: pr.comp || 'add'});
  inn._loops = (inn._loops || []).concat(anim);
  anim.finished.catch(() => {}).then(() => { el.style.transformOrigin = prevOrigin; });
  return anim;
}
function stopLoops(inn){ (inn._loops || []).forEach(a => { try { a.cancel(); } catch(e){} }); inn._loops = []; }

/* ---------- groups: members without their own entrance follow the group's first animated member ---------- */
function groupAnims(els){
  const by = {}; els.forEach(e => { const a = entryOf(e); if (!e.gid || !a) return; const g = by[e.gid]; if (!g || (a.delay || 0) < (g.delay || 0)) by[e.gid] = a; });
  const out = {}; els.forEach(e => { out[e.id] = entryOf(e) || (e.gid && by[e.gid]) || null; }); return out;
}

/* ---------- page motion templates: whole-page choreography ---------- */
const PAGE_TPL = {
  rise: {label: 'Smooth rise', pick: e => e.type === 'image' ? 'softRise' : 'up', ease: 'expo', dur: 0.9, step: 0.08},
  cascade: {label: 'Cascade', pick: () => 'right', ease: 'expo', dur: 0.8, step: 0.1},
  editorial: {label: 'Editorial', pick: e => e.type === 'text' && (e.size || 0) >= 48 ? 'wordUp' : e.type === 'image' ? 'revealZoom' : e.type === 'shape' ? 'wipe' : 'blurUp', ease: 'expo', dur: 1, step: 0.12},
  pop: {label: 'Pop', pick: () => 'pop', ease: 'spring-bouncy', dur: 0.7, step: 0.07},
  cinematic: {label: 'Cinematic', pick: e => e.type === 'image' ? 'focus' : 'blur', ease: 'out', dur: 1.4, step: 0.18},
  reveal: {label: 'Mask reveal', pick: e => e.type === 'text' ? 'maskUp' : 'wipeup', ease: 'expo', dur: 1, step: 0.1},
  typewriter: {label: 'Typewriter', pick: e => e.type === 'text' && (e.size || 0) >= 48 ? 'typewriter' : 'fade', ease: 'linear', dur: 0.6, step: 0.15},
  bouncy: {label: 'Bouncy', pick: () => 'springUp', ease: 'spring-wobbly', dur: 0.9, step: 0.08},
  tailwind: {label: 'Tailwind UI', pick: e => e.type === 'image' ? 'scaleFade' : 'modal', ease: 'tw-out', dur: 0.4, step: 0.075},
  threeD: {label: '3D tilt', pick: () => 'tiltIn', ease: 'expo', dur: 1.1, step: 0.09}
};
function orderEls(list, order){
  const c = e => ({x: e.x + e.w / 2, y: e.y + e.h / 2}); const L_ = list.slice();
  if (order === 'reading') L_.sort((a, b) => (Math.round(a.y / 60) - Math.round(b.y / 60)) || (a.x - b.x));
  else if (order === 'left') L_.sort((a, b) => a.x - b.x);
  else if (order === 'center'){ const W = Math.max(...list.map(e => e.x + e.w)), H = Math.max(...list.map(e => e.y + e.h)); L_.sort((a, b) => Math.hypot(c(a).x - W / 2, c(a).y - H / 2) - Math.hypot(c(b).x - W / 2, c(b).y - H / 2)); }
  else if (order === 'size') L_.sort((a, b) => b.w * b.h - a.w * a.h);
  else if (order === 'random') L_.sort(() => Math.random() - .5);
  return L_;
}
function applyPageTpl(els, key, o){
  o = o || {}; const T = PAGE_TPL[key]; if (!T) return 0;
  const list = orderEls(els.filter(e => !e.hidden && !(e.type === 'shape' && e.w * e.h > (o.area || 1e9) * 0.5)), o.order || 'reading');
  let k = 0; const step = o.step ?? T.step, base = o.base || 0; const seenG = {};
  list.forEach(e => { if (e.gid){ if (seenG[e.gid] != null){ e.anim = null; return; } seenG[e.gid] = k; }
    e.anim = {type: T.pick(e), dur: o.dur ?? T.dur, delay: +(base + k * step).toFixed(2), ease: T.ease, trigger: 'enter'}; k++; });
  return k;
}

/* ---------- page transitions ---------- */
const TR = {
  none: null,
  fade: () => ({out: [{opacity: 1}, {opacity: 0}], in: [{opacity: 0}, {opacity: 1}]}),
  dissolve: () => ({out: [{opacity: 1, filter: 'blur(0)'}, {opacity: 0, filter: 'blur(12px)'}], in: [{opacity: 0, filter: 'blur(12px)'}, {opacity: 1, filter: 'blur(0)'}]}),
  slide: d => ({out: [{transform: 'none'}, {transform: `translate(${-d.x * 100}%, ${-d.y * 100}%)`}], in: [{transform: `translate(${d.x * 100}%, ${d.y * 100}%)`}, {transform: 'none'}]}),
  push: d => ({out: [{transform: 'none', opacity: 1}, {transform: `translate(${-d.x * 30}%, ${-d.y * 30}%) scale(.9)`, opacity: .4}], in: [{transform: `translate(${d.x * 100}%, ${d.y * 100}%)`}, {transform: 'none'}], top: 'in'}),
  cover: d => ({out: [{filter: 'brightness(1)'}, {filter: 'brightness(.5)'}], in: [{transform: `translate(${d.x * 100}%, ${d.y * 100}%)`, boxShadow: '0 0 80px rgba(0,0,0,.5)'}, {transform: 'none', boxShadow: '0 0 0 rgba(0,0,0,0)'}], top: 'in'}),
  uncover: d => ({out: [{transform: 'none'}, {transform: `translate(${-d.x * 100}%, ${-d.y * 100}%)`}], in: [{filter: 'brightness(.5)'}, {filter: 'brightness(1)'}], top: 'out'}),
  zoom: () => ({out: [{opacity: 1, transform: 'none'}, {opacity: 0, transform: 'scale(1.15)'}], in: [{opacity: 0, transform: 'scale(.85)'}, {opacity: 1, transform: 'none'}]}),
  zoomOut: () => ({out: [{opacity: 1, transform: 'none'}, {opacity: 0, transform: 'scale(.8)'}], in: [{opacity: 0, transform: 'scale(1.2)'}, {opacity: 1, transform: 'none'}]}),
  scale: () => ({out: [{transform: 'none', opacity: 1, borderRadius: '0px'}, {transform: 'scale(.88)', opacity: 0, borderRadius: '24px'}], in: [{transform: 'scale(1.06)', opacity: 0}, {transform: 'none', opacity: 1}]}),
  flip: d => ({out: [{transform: 'perspective(2000px) rotateY(0)', opacity: 1}, {transform: `perspective(2000px) rotateY(${-d.x * 90 || 90}deg)`, opacity: 0, offset: 1}], in: [{transform: `perspective(2000px) rotateY(${d.x * 90 || -90}deg)`, opacity: 0}, {transform: 'perspective(2000px) rotateY(0)', opacity: 1}]}),
  cube: d => ({out: [{transform: 'perspective(2400px) translateZ(0) rotateY(0)'}, {transform: `perspective(2400px) translateX(${-d.x * 50}%) translateZ(-200px) rotateY(${-d.x * 90}deg)`}], in: [{transform: `perspective(2400px) translateX(${d.x * 50}%) translateZ(-200px) rotateY(${d.x * 90}deg)`}, {transform: 'perspective(2400px) translateZ(0) rotateY(0)'}], originOut: d.x > 0 ? 'left center' : 'right center', originIn: d.x > 0 ? 'right center' : 'left center'}),
  door: d => ({out: [{transform: 'perspective(2000px) rotateY(0)'}, {transform: `perspective(2000px) rotateY(${d.x * 80}deg)`, opacity: 0}], in: [{opacity: 0}, {opacity: 1}], originOut: 'left center', top: 'out'}),
  wipe: d => ({out: [{opacity: 1}, {opacity: 1}], in: [{clipPath: d.x > 0 ? 'inset(0 0 0 100%)' : d.x < 0 ? 'inset(0 100% 0 0)' : d.y > 0 ? 'inset(100% 0 0 0)' : 'inset(0 0 100% 0)'}, {clipPath: 'inset(0 0 0 0)'}], top: 'in'}),
  circle: d => ({out: [{opacity: 1}, {opacity: 1}], in: [{clipPath: `circle(0% at ${d.cx}% ${d.cy}%)`}, {clipPath: `circle(150% at ${d.cx}% ${d.cy}%)`}], top: 'in'}),
  split: () => ({out: [{opacity: 1}, {opacity: 1}], in: [{clipPath: 'inset(0 50% 0 50%)'}, {clipPath: 'inset(0 0 0 0)'}], top: 'in'}),
  diagonal: () => ({out: [{opacity: 1}, {opacity: 1}], in: [{clipPath: 'polygon(0 0, 0 0, 0 0, 0 0)'}, {clipPath: 'polygon(0 0, 200% 0, 0 200%, 0 0)'}], top: 'in'}),
  blinds: () => ({out: [{opacity: 1}, {opacity: 1}], in: [{clipPath: 'polygon(0 0,100% 0,100% 0,0 0,0 25%,100% 25%,100% 25%,0 25%,0 50%,100% 50%,100% 50%,0 50%,0 75%,100% 75%,100% 75%,0 75%)'}, {clipPath: 'polygon(0 0,100% 0,100% 25%,0 25%,0 25%,100% 25%,100% 50%,0 50%,0 50%,100% 50%,100% 75%,0 75%,0 75%,100% 75%,100% 100%,0 100%)'}], top: 'in'}),
  morph: () => ({out: [{opacity: 1, transform: 'none', filter: 'blur(0)'}, {opacity: 0, transform: 'scale(1.04)', filter: 'blur(6px)'}], in: [{opacity: 0, transform: 'scale(.97)', filter: 'blur(6px)'}, {opacity: 1, transform: 'none', filter: 'blur(0)'}]}),
  swap: d => ({out: [{transform: 'none', zIndex: 2}, {transform: `translateX(${-d.x * 60}%) scale(.8)`, zIndex: 1}], in: [{transform: `translateX(${d.x * 60}%) scale(.8)`, opacity: .6}, {transform: 'none', opacity: 1}], top: 'in'})
};
const TR_LIST = ['none', 'fade', 'dissolve', 'slide', 'push', 'cover', 'uncover', 'zoom', 'zoomOut', 'scale', 'morph', 'flip', 'cube', 'door', 'swap', 'wipe', 'circle', 'split', 'diagonal', 'blinds'];
const TR_LEGACY = {iris: 'circle'};
function transitionSpec(doc, page){
  const pt = page && page.transition && page.transition.type ? page.transition : null, dt = doc.trans || {};
  const type = TR_LEGACY[(pt && pt.type) || doc.transition] || (pt && pt.type) || doc.transition || 'fade';
  return {type, dur: (pt && pt.dur) || dt.dur || 0.7, ease: (pt && pt.ease) || dt.ease || 'in-out', dir: (pt && pt.dir) || dt.dir || 'auto'};
}
function runTransition(prevEl, nextEl, spec, nav){
  const f = TR[spec.type]; if (!f || !prevEl) return Promise.resolve();
  const dirs = {left: [1, 0], right: [-1, 0], up: [0, 1], down: [0, -1]}, dv = spec.dir === 'auto' ? [nav >= 0 ? 1 : -1, 0] : (dirs[spec.dir] || [1, 0]);
  const T = f({x: dv[0], y: dv[1], cx: spec.cx ?? 50, cy: spec.cy ?? 50}), o = {duration: spec.dur * 1000, easing: easeOf(spec.ease), fill: 'both'};
  if (T.top === 'out'){ prevEl.style.zIndex = 2; nextEl.style.zIndex = 1; } else { prevEl.style.zIndex = 1; nextEl.style.zIndex = 2; }
  if (T.originOut) prevEl.style.transformOrigin = T.originOut; if (T.originIn) nextEl.style.transformOrigin = T.originIn;
  const a = prevEl.animate(T.out, o), b = nextEl.animate(T.in, o);
  return Promise.all([a.finished, b.finished]).catch(() => {}).then(() => { b.cancel(); nextEl.style.zIndex = ''; nextEl.style.transformOrigin = ''; });
}
return {P, L, CATS, EASE, EASE_LIST, SPR, PAGE_TPL, TR, TR_LIST, easeOf, isLoop, isEnter, entryOf, loopOf, enter, loop, stop, stopLoops, split, unsplit, groupAnims, orderEls, applyPageTpl, transitionSpec, runTransition};
})();
