/* ===== MakeIt 3D runtime: GLB / GLTF / OBJ / STL / PLY / FBX via three.js (loaded on demand) ===== */
window.MK3D = (function(){
'use strict';
function ensure(){
  if (window.THREE && THREE.GLTFLoader) return true;
  const src = document.getElementById('js-three'); if (!src) return false;
  const s = document.createElement('script'); s.textContent = src.textContent; document.head.appendChild(s); return !!window.THREE;
}
const FMT = {glb: 'gltf', gltf: 'gltf', obj: 'obj', stl: 'stl', ply: 'ply', fbx: 'fbx'};
async function bufferOf(src){ const r = await fetch(src); return r.arrayBuffer(); }
async function load(src, fmt){
  const T = THREE; fmt = FMT[fmt] || 'gltf';
  if (fmt === 'gltf'){ const buf = await bufferOf(src); return new Promise((res, rej) => new T.GLTFLoader().parse(buf, '', g => res({obj: g.scene, clips: g.animations || []}), rej)); }
  if (fmt === 'obj'){ const txt = new TextDecoder().decode(await bufferOf(src)); const o = new T.OBJLoader().parse(txt); return {obj: o, clips: []}; }
  if (fmt === 'stl' || fmt === 'ply'){ const g = (fmt === 'stl' ? new T.STLLoader() : new T.PLYLoader()).parse(await bufferOf(src)); g.computeVertexNormals();
    const m = new T.Mesh(g, new T.MeshStandardMaterial({color: 0xbfc4cc, roughness: .55, metalness: .1, vertexColors: !!g.attributes.color})); return {obj: m, clips: []}; }
  if (fmt === 'fbx'){ const o = new T.FBXLoader().parse(await bufferOf(src), ''); return {obj: o, clips: o.animations || []}; }
}
const cache = {};
/* mount a live viewer inside `host`. opts: {interactive, onPoster(dataURL), onView({yaw,pitch,dist})} */
async function mount(host, e, src, opts){
  opts = opts || {}; if (!ensure()) throw new Error('three.js missing'); const T = THREE;
  const W = Math.max(2, host.clientWidth), H = Math.max(2, host.clientHeight);
  const renderer = new T.WebGLRenderer({antialias: true, alpha: true, preserveDrawingBuffer: !!opts.onPoster});
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); renderer.setSize(W, H, false);
  renderer.outputEncoding = T.sRGBEncoding; renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = e.exposure ?? 1;
  renderer.shadowMap.enabled = e.shadow !== false; host.appendChild(renderer.domElement);
  const scene = new T.Scene(); if (e.bg) scene.background = new T.Color(opts.bgColor || e.bg).convertSRGBToLinear();
  const pm = new T.PMREMGenerator(renderer); scene.environment = pm.fromScene(new T.RoomEnvironment(), 0.04).texture;
  const cam = new T.PerspectiveCamera(e.fov || 35, W / H, 0.01, 1000);
  const key = new T.DirectionalLight(0xffffff, (e.light ?? 1) * 1.4); key.position.set(3, 6, 4); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); scene.add(key);
  scene.add(new T.HemisphereLight(0xffffff, 0x444444, (e.light ?? 1) * 0.4));
  let res = cache[src]; if (!res){ res = await load(src, e.fmt); cache[src] = res; }
  const obj = res.obj.clone(true); scene.add(obj);
  // normalise size and centre
  const box = new T.Box3().setFromObject(obj), size = box.getSize(new T.Vector3()), ctr = box.getCenter(new T.Vector3()), r = Math.max(size.x, size.y, size.z) || 1;
  obj.position.sub(ctr); obj.position.y += size.y / 2 - size.y / 2; const s = 2 / r; obj.scale.multiplyScalar(s); obj.position.multiplyScalar(s);
  obj.traverse(m => { if (m.isMesh){ m.castShadow = true; m.receiveShadow = true; if (e.wire) (Array.isArray(m.material) ? m.material : [m.material]).forEach(x => x.wireframe = true);
    if (e.tint) (Array.isArray(m.material) ? m.material : [m.material]).forEach(x => { if (x.color) x.color = new T.Color(e.tint).convertSRGBToLinear(); }); } });
  if (e.shadow !== false){ const g = new T.Mesh(new T.PlaneGeometry(10, 10), new T.ShadowMaterial({opacity: 0.25})); g.rotation.x = -Math.PI / 2; g.position.y = -size.y * s / 2 - 0.001; g.receiveShadow = true; scene.add(g); }
  const dist = e.dist ?? 5.5, yaw = (e.yaw ?? 30) * Math.PI / 180, pitch = (e.pitch ?? 18) * Math.PI / 180;
  cam.position.set(dist * Math.sin(yaw) * Math.cos(pitch), dist * Math.sin(pitch), dist * Math.cos(yaw) * Math.cos(pitch)); cam.lookAt(0, 0, 0);
  let ctl = null; if (opts.interactive){ ctl = new T.OrbitControls(cam, renderer.domElement); ctl.enableDamping = true; ctl.enablePan = !!opts.pan; ctl.autoRotate = e.autoRotate !== false; ctl.autoRotateSpeed = (e.speed ?? 1) * 2; ctl.enableZoom = e.zoomable !== false; }
  let mixer = null; if (res.clips.length && e.anim3d !== false){ mixer = new T.AnimationMixer(obj); mixer.clipAction(res.clips[Math.min(res.clips.length - 1, e.clip || 0)]).play(); }
  const clock = new T.Clock(); let raf = 0, alive = true, spin = !opts.interactive && e.autoRotate !== false && opts.live;
  const loop = () => { if (!alive) return; const dt = clock.getDelta(); if (mixer) mixer.update(dt); if (ctl) ctl.update(); else if (spin){ obj.rotation.y += dt * 0.5 * (e.speed ?? 1); } renderer.render(scene, cam); raf = requestAnimationFrame(loop); };
  renderer.render(scene, cam); if (opts.onPoster) opts.onPoster(renderer.domElement.toDataURL('image/png'));
  if (opts.live !== false) loop();
  const ro = new ResizeObserver(() => { const w = host.clientWidth, h = host.clientHeight; if (w < 2 || h < 2) return; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }); ro.observe(host);
  return {
    clips: res.clips.map(c => c.name || 'clip'),
    view(){ const v = cam.position, d = v.length(); return {yaw: Math.round(Math.atan2(v.x, v.z) * 180 / Math.PI), pitch: Math.round(Math.asin(v.y / d) * 180 / Math.PI), dist: +d.toFixed(2)}; },
    snapshot(){ renderer.render(scene, cam); return renderer.domElement.toDataURL('image/png'); },
    dispose(){ alive = false; cancelAnimationFrame(raf); ro.disconnect(); if (ctl) ctl.dispose(); pm.dispose(); renderer.dispose(); renderer.forceContextLoss && renderer.forceContextLoss(); renderer.domElement.remove(); }
  };
}
/* 2GIS MapGL (3D buildings when pitched); needs the user's MapGL key */
function loadScript(src){ return new Promise((res, rej) => { if ([...document.scripts].some(s => s.src === src)) return res(); const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
async function map2gis(host, e, opts){
  await loadScript('https://mapgl.2gis.com/api/js/v1');
  host.innerHTML = ''; const box = document.createElement('div'); box.style.cssText = 'position:absolute;inset:0'; host.appendChild(box);
  const m = new mapgl.Map(box, {center: [+e.lng, +e.lat], zoom: +e.zoom || 16, pitch: +e.pitch || 0, rotation: +e.rotation || 0, key: e.key, zoomControl: !!(opts && opts.interactive), style: e.styleId || undefined, lang: e.lang || 'ru'});
  (e.markers || []).forEach(k => new mapgl.Marker(m, {coordinates: [+k.lng, +k.lat], label: k.label ? {text: k.label, offset: [0, -60], relativeAnchor: [0.5, 0], fontSize: 14} : undefined}));
  if (opts && opts.interactive === false){ ['scrollZoom', 'dragRotate'].forEach(() => {}); box.style.pointerEvents = 'none'; }
  const A = e.mapAnim; if (A && A.type && A.type !== 'none'){ const z0 = +e.zoom || 16, dur = (A.dur ?? 8) * 1000, i = A.int ?? 1;
    setTimeout(() => { try { if (A.type === 'zoomIn' || A.type === 'kenburns' || A.type === 'dive') m.setZoom(z0 + 1.2 * i, {duration: dur}); else if (A.type === 'zoomOut'){ m.setZoom(z0 + 1.2 * i, {duration: 0}); m.setZoom(z0, {duration: dur}); } else if (A.type === 'orbit' || A.type === 'swing') m.setRotation((+e.rotation || 0) + (A.type === 'orbit' ? 359 : 25 * i), {duration: dur}); else if (A.type === 'panL' || A.type === 'panR') m.setCenter([+e.lng + (A.type === 'panL' ? -1 : 1) * 0.004 * i, +e.lat], {duration: dur}); } catch(x){} }, (A.delay || 0) * 1000 + 400); }
  if (e.orbit){ let a = +e.rotation || 0; const it = setInterval(() => { a += 0.15; m.setRotation(a, {duration: 0}); }, 30); return {dispose(){ clearInterval(it); m.destroy(); }}; }
  return {dispose(){ m.destroy(); }};
}
return {ensure, mount, map2gis, FMT};
})();
