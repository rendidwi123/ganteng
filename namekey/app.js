import * as THREE from './vendor/three.module.js';
import { OrbitControls } from './vendor/OrbitControls.js';
import { FontLoader } from './vendor/FontLoader.js';
import { TextGeometry } from './vendor/TextGeometry.js';
import { STLExporter } from './vendor/STLExporter.js';
import { buildStencil } from './stencil.js';
import { parseFont, buildOT } from './otfont.js';
import { ACC, buildAccessory } from './accessories.js';
import { THREE_FONTS, TTF_FONTS } from './fontdata.js';

const $ = id => document.getElementById(id);

// ---- registri font ----
const FONTS = {
  stencil: { label: 'Militer (Stencil)', kind: 'stencil', bevelScale: 0 },
  basic:   { label: 'Basic',   kind: 'three', file: 'helvetiker_bold',  bevelScale: 1 },
  elegant: { label: 'Elegant', kind: 'three', file: 'gentilis_bold',    bevelScale: 1 },
  super:   { label: 'Super',   kind: 'three', file: 'optimer_bold',     bevelScale: 2 },
  playful: { label: 'Playful', kind: 'three', file: 'droid_serif_bold', bevelScale: 1 },
  clean:   { label: 'Clean',   kind: 'three', file: 'droid_sans_bold',  bevelScale: 1 },
};
const fontCache = {};
const loader = new FontLoader();
const b64ToBuf = b64 => { const bin = atob(b64), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u.buffer; };
function loadFont(key) {
  const f = FONTS[key];
  if (!fontCache[key]) {
    if (f.kind === 'three') fontCache[key] = Promise.resolve(loader.parse(THREE_FONTS[key]));
    else if (f.kind === 'ot') fontCache[key] = Promise.resolve(parseFont(f.buf || b64ToBuf(f.b64)));
  }
  return fontCache[key];
}
function addFontOption(key, label) {
  const o = document.createElement('option'); o.value = key; o.textContent = label; $('font').appendChild(o);
}
function fillFontMenu() {
  $('font').innerHTML = '';
  for (const k in FONTS) addFontOption(k, FONTS[k].label);
}
fillFontMenu();
TTF_FONTS.forEach((f, i) => { const k = 'ot_' + i; FONTS[k] = { label: f.name, kind: 'ot', b64: f.b64, bevelScale: 1 }; addFontOption(k, f.name); });
$('fontfile').addEventListener('change', async e => {
  for (const file of e.target.files) {
    try {
      const buf = await file.arrayBuffer(); parseFont(buf.slice(0));
      const k = 'up_' + Date.now(); FONTS[k] = { label: file.name.replace(/\.\w+$/, '') + ' (unggahan)', kind: 'ot', buf, bevelScale: 1 };
      addFontOption(k, FONTS[k].label); $('font').value = k;
    } catch { alert('File font tidak bisa dibaca: ' + file.name); }
  }
  e.target.value = ''; rebuild();
});

// ---- scene (Z-up, sama seperti printer 3D) ----
const view = $('view');
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.localClippingEnabled = true;
view.prepend(renderer.domElement);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(35, 1, 1, 1000);
camera.up.set(0, 0, 1);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
scene.add(new THREE.HemisphereLight(0xffffff, 0x8892a0, 1.1));
const dir = new THREE.DirectionalLight(0xffffff, 1.6); dir.position.set(-40, -60, 90); scene.add(dir);

const hardware = new THREE.Group(); scene.add(hardware);
const metal = new THREE.MeshStandardMaterial({ color: 0xc3c8cf, metalness: .35, roughness: .3 });
const model = new THREE.Group();   // dasar yang diekspor
scene.add(model);
const planeLow = new THREE.Plane(new THREE.Vector3(0, 0, -1), 3);
const planeHigh = new THREE.Plane(new THREE.Vector3(0, 0, 1), -3);
const matLow = new THREE.MeshStandardMaterial({ roughness: .55, side: THREE.DoubleSide, clippingPlanes: [planeLow] });
const matAll = new THREE.MeshStandardMaterial({ roughness: .55, side: THREE.DoubleSide });
const matHigh = new THREE.MeshStandardMaterial({ roughness: .55, side: THREE.DoubleSide, clippingPlanes: [planeHigh] });

function resize() {
  const w = view.clientWidth, h = view.clientHeight;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(view);
renderer.setAnimationLoop(() => { controls.update(); renderer.render(scene, camera); });

// ---- bangun model ----
let first = true, seq = 0, lastW = 0, textW = 0, textH = 0;
const accs = [];            // {id,type,size,rot,x,y}
const accMeshes = new Map();
let accSeq = 0;
async function rebuild() {
  const my = ++seq;
  const p = readParams();
  const FD = FONTS[p.font] || FONTS.stencil;
  const font = FD.kind === 'stencil' ? null : await loadFont(p.font);
  if (my !== seq) return;

  const text = ((p.caps || FD.kind === 'stencil') ? p.name.toUpperCase() : p.name).trim();
  while (model.children.length) model.children.pop();
  accMeshes.clear();
  if (!text) { $('dims').textContent = ''; return; }

  const bev = FD.kind === 'stencil' ? 0 : p.bevel * FD.bevelScale;
  const bevOn = bev > 0;
  const tg = FD.kind === 'stencil' ? buildStencil(text, p.size, p.depth, p.spacing)
    : FD.kind === 'ot' ? buildOT(font, text, p.size, p.depth, p.spacing, bev)
    : new TextGeometry(text, {
        font, size: p.size, height: p.depth - 2 * bev, curveSegments: 8,
        bevelEnabled: bevOn, bevelThickness: bev, bevelSize: bev * 0.8, bevelSegments: 2,
      });
  if (!tg) { $('dims').textContent = ''; return; }
  tg.computeBoundingBox();
  let bb = tg.boundingBox;
  tg.translate(-bb.min.x, -bb.min.y, bevOn ? 0 : 0);
  // bevel membuat z mulai dari -bevelThickness; geser agar dasar di Z=0
  tg.computeBoundingBox();
  tg.translate(0, 0, -tg.boundingBox.min.z);
  tg.computeBoundingBox();
  const W = tg.boundingBox.max.x, H = tg.boundingBox.max.y;
  textW = W; textH = H;
  const meshes = [tg]; const flat = new Set(); // bagian yang tidak punya lapisan atas

  if (p.bar) {
    const bh = Math.max(2, H * 0.28), bd = Math.min(p.depth, Math.max(1.2, Math.min(p.split || 1.2, p.depth)));
    const g = new THREE.BoxGeometry(W, bh, bd); g.translate(W / 2, bh / 2, bd / 2); meshes.push(g); if (bd <= p.split + 1e-6) flat.add(g);
  }
  hardware.clear();
  if (p.ring) {
    const Ro = p.ringd / 2, Ri = Math.max(1.6, Ro * 0.36), overlap = 2;
    const hx = -Ro + overlap, hy = H / 2;
    const s = new THREE.Shape();
    if (p.shape === 'star') {
      const Rs = Ro * 1.25, rs = Rs * 0.5;
      for (let i = 0; i < 10; i++) {
        const a = Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? rs : Rs;
        i ? s.lineTo(Math.cos(a) * r, Math.sin(a) * r) : s.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      s.closePath();
    } else s.absarc(0, 0, Ro, 0, Math.PI * 2, false);
    const hole = new THREE.Path(); hole.absarc(0, 0, Ri, 0, Math.PI * 2, true); s.holes.push(hole);
    const rd = Math.min(p.depth, 3);
    const g = new THREE.ExtrudeGeometry(s, { depth: rd, bevelEnabled: false, curveSegments: 40 });
    g.translate(hx, hy, 0); meshes.push(g); if (rd <= p.split + 1e-6) flat.add(g);
    // cincin kunci logam (hanya preview, tidak ikut di STL)
    const R = 9, ringGeo = new THREE.TorusGeometry(R, 0.8, 12, 56);
    const ringMesh = new THREE.Mesh(ringGeo, metal);
    ringMesh.rotation.x = Math.PI / 2;
    ringMesh.position.set(hx + Ri * 0.4 - R, hy, rd / 2);
    hardware.add(ringMesh);
  }

  const accItems = accs.map(a => ({ g: buildAccessory(a.type, a.size, p.depth, a.rot), acc: a }));
  const addPair = (g, flatPart, acc) => {
    const lo = new THREE.Mesh(g, flatPart ? matAll : matLow), hi = new THREE.Mesh(g, matHigh);
    hi.userData.dup = true; hi.visible = !flatPart;
    if (acc) { lo.position.set(acc.x, acc.y, 0); hi.position.copy(lo.position); lo.userData.accId = hi.userData.accId = acc.id; accMeshes.set(acc.id, [lo, hi]); }
    model.add(lo, hi);
  };
  for (const g of meshes) addPair(g, flat.has(g), null);
  for (const it of accItems) addPair(it.g, p.depth <= p.split + 1e-6, it.acc);

  const split = Math.min(p.split, p.depth);
  planeLow.constant = split; planeHigh.constant = -split;
  matLow.color.set(p.c1); matAll.color.set(p.c1); matHigh.color.set(p.c2);

  const ctr = updateDims();
  if (first || Math.abs(W - lastW) > 1) {
    const d = W * 1.05 + 25;
    camera.position.set(ctr.x - d * 0.12, ctr.y - d * 0.55, d * 0.8);
    lastW = W; first = false;
  }
  controls.target.copy(ctr);
  controls.update();
}

function updateDims() {
  const box = new THREE.Box3();
  model.children.filter(m => !m.userData.dup).forEach(m => box.union(new THREE.Box3().setFromObject(m)));
  const size = box.getSize(new THREE.Vector3());
  $('dims').textContent = `${size.x.toFixed(1)} × ${size.y.toFixed(1)} × ${size.z.toFixed(1)} mm`;
  return box.getCenter(new THREE.Vector3());
}

function readParams() {
  return {
    name: $('name').value, font: $('font').value, c1: $('c1').value, c2: $('c2').value,
    size: +$('size').value, depth: +$('depth').value, split: +$('split').value, bevel: +$('bevel').value,
    bar: $('bar').checked, spacing: +$('spacing').value, shape: $('shape').value, caps: $('caps').checked, ring: $('ring').checked, ringd: +$('ringd').value,
    fit: false,
  };
}

// ---- UI ----
const units = { spacing: 'u', size: 'mm', depth: 'mm', split: 'mm', bevel: 'mm', ringd: 'mm' };
for (const id in units) {
  const el = $(id), out = $('o_' + id);
  const upd = () => out.textContent = (+el.value).toFixed(1) + (units[id] === 'u' ? '' : ' ' + units[id]);
  el.addEventListener('input', upd); upd();
}
const THEMES = {
  desert: ['#6b4a2b', '#cdb27a'], od: ['#1f2218', '#6b7340'],
  black: ['#2b2e33', '#9aa1a8'], navy: ['#e8e8e8', '#1f3a68'], video: ['#ececec', '#4a63d8'],
};
$('theme').addEventListener('input', () => { const t = THEMES[$('theme').value]; $('c1').value = t[0]; $('c2').value = t[1]; });
document.querySelectorAll('input,select').forEach(el => el.addEventListener('input', rebuild));
document.querySelectorAll('.tab').forEach(t => t.addEventListener('click', () => {
  document.querySelectorAll('.tab').forEach(x => x.classList.toggle('on', x === t));
  document.querySelectorAll('.panel').forEach(p => p.classList.toggle('on', p.id === t.dataset.tab));
}));

// ---- ekspor STL biner ----
function exportGroup(g) {
  model.children.filter(m => !m.userData.dup).forEach(m => { const c = new THREE.Mesh(m.geometry); c.position.copy(m.position); g.add(c); });
  g.updateMatrixWorld(true);
}
$('dl').addEventListener('click', () => {
  const g = new THREE.Group();
  exportGroup(g);
  if (!g.children.length) return;
  const data = new STLExporter().parse(g, { binary: true });
  const blob = new Blob([data], { type: 'model/stl' });
  const a = document.createElement('a');
  const safe = ($('name').value.trim() || 'name').replace(/[^\w-]+/g, '_');
  a.href = URL.createObjectURL(blob); a.download = `${safe}_keychain.stl`; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
});

// ---- aksesoris: daftar, preset posisi, geser di preview ----
const accSel = $('acctype');
for (const k in ACC) { const o = document.createElement('option'); o.value = k; o.textContent = ACC[k][0]; accSel.appendChild(o); }
function place(a, where) {
  const ov = 1.5, h = a.size / 2;
  if (where === 'left')   { const edge = $('ring').checked ? 2 - $('ringd').value * 1.125 * 1.25 - 0 : 0; a.x = edge + ov - h - ($('ring').checked ? 0 : 0); a.y = textH / 2; }
  if (where === 'right')  { a.x = textW - ov + h; a.y = textH / 2; }
  if (where === 'top')    { a.x = textW / 2; a.y = textH - ov + h; }
  if (where === 'bottom') { a.x = textW / 2; a.y = ov - h; }
}
$('addacc').addEventListener('click', () => {
  const a = { id: ++accSeq, type: accSel.value, size: 12, rot: 0, x: 0, y: 0 };
  place(a, 'right'); a.x += (accs.filter(q => q.x > textW).length) * (a.size * 0.9);
  accs.push(a); renderAccList(); rebuild();
});
function renderAccList() {
  const box = $('acclist'); box.innerHTML = '';
  accs.forEach(a => {
    const d = document.createElement('div'); d.className = 'card acc'; d.dataset.id = a.id;
    d.innerHTML = `<div class="row" style="justify-content:space-between"><b>${ACC[a.type][0]}</b><button class="mini del" title="Hapus">✕</button></div>
      <div class="row"><span class="lbl">Ukuran</span><input type="range" data-k="size" min="5" max="40" step="0.5" value="${a.size}"><output>${a.size.toFixed(1)}</output></div>
      <div class="row"><span class="lbl">Putar</span><input type="range" data-k="rot" min="-180" max="180" step="5" value="${a.rot}"><output>${a.rot}°</output></div>
      <div class="row"><span class="lbl">X / Y</span><input type="number" data-k="x" step="0.5" value="${a.x.toFixed(1)}"><input type="number" data-k="y" step="0.5" value="${a.y.toFixed(1)}"></div>
      <div class="row presets"><button class="mini" data-p="left">◀ Kiri</button><button class="mini" data-p="right">Kanan ▶</button><button class="mini" data-p="top">▲ Atas</button><button class="mini" data-p="bottom">▼ Bawah</button></div>`;
    box.appendChild(d);
  });
}
$('acclist').addEventListener('input', e => {
  const t = e.target, card = t.closest('.acc'); if (!card || !t.dataset.k) return;
  const a = accs.find(q => q.id == card.dataset.id); a[t.dataset.k] = +t.value;
  const out = t.parentElement.querySelector('output'); if (out) out.textContent = t.dataset.k === 'rot' ? t.value + '°' : (+t.value).toFixed(1);
  rebuild();
});
$('acclist').addEventListener('click', e => {
  const card = e.target.closest('.acc'); if (!card) return;
  const i = accs.findIndex(q => q.id == card.dataset.id);
  if (e.target.classList.contains('del')) { accs.splice(i, 1); renderAccList(); rebuild(); }
  else if (e.target.dataset.p) { place(accs[i], e.target.dataset.p); renderAccList(); rebuild(); }
});
// geser langsung di preview
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), zero = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), hit = new THREE.Vector3();
let drag = null;
const setNdc = e => { const r = renderer.domElement.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, camera); };
renderer.domElement.addEventListener('pointerdown', e => {
  setNdc(e);
  const hits = ray.intersectObjects(model.children.filter(m => m.visible && m.userData.accId), false);
  if (!hits.length) return;
  const id = hits[0].object.userData.accId, a = accs.find(q => q.id === id);
  ray.ray.intersectPlane(zero, hit);
  drag = { a, dx: a.x - hit.x, dy: a.y - hit.y };
  controls.enabled = false; renderer.domElement.setPointerCapture(e.pointerId);
});
renderer.domElement.addEventListener('pointermove', e => {
  if (!drag) return;
  setNdc(e); if (!ray.ray.intersectPlane(zero, hit)) return;
  drag.a.x = Math.round((hit.x + drag.dx) * 10) / 10; drag.a.y = Math.round((hit.y + drag.dy) * 10) / 10;
  (accMeshes.get(drag.a.id) || []).forEach(m => m.position.set(drag.a.x, drag.a.y, 0));
});
const endDrag = () => { if (!drag) return; drag = null; controls.enabled = true; renderAccList(); updateDims(); };
renderer.domElement.addEventListener('pointerup', endDrag);
renderer.domElement.addEventListener('pointercancel', endDrag);
renderer.domElement.addEventListener('pointermove', e => {
  if (drag) return; setNdc(e);
  renderer.domElement.style.cursor = ray.intersectObjects(model.children.filter(m => m.visible && m.userData.accId), false).length ? 'grab' : '';
});
window.__addAcc = (type, where) => { const a = { id: ++accSeq, type, size: 12, rot: 0, x: 0, y: 0 }; place(a, where); accs.push(a); renderAccList(); return rebuild(); };

resize(); rebuild();
$('theme').dispatchEvent(new Event('input'));
window.__ready = () => seq > 0 && model.children.length > 0;
window.__stl = () => { const g = new THREE.Group(); exportGroup(g); return new STLExporter().parse(g, { binary: true }).byteLength; };
