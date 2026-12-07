import * as THREE from './vendor/three.module.js';
import { OrbitControls } from './vendor/OrbitControls.js';
import { FontLoader } from './vendor/FontLoader.js';
import { TextGeometry } from './vendor/TextGeometry.js';
import { STLExporter } from './vendor/STLExporter.js';
import { buildStencil } from './stencil.js';

const $ = id => document.getElementById(id);

// Font UI -> file + gaya
const FONTS = {
  stencil: { file: null,              bevelScale: 0 },
  basic:   { file: 'helvetiker_bold', bevelScale: 1 },
  elegant: { file: 'gentilis_bold',   bevelScale: 1 },
  super:   { file: 'optimer_bold',    bevelScale: 2 },
  playful: { file: 'droid_serif_bold',bevelScale: 1 },
  clean:   { file: 'droid_sans_bold', bevelScale: 1 },
};
const fontCache = {};
const loader = new FontLoader();
function loadFont(key) {
  const f = FONTS[key].file;
  if (!fontCache[f]) fontCache[f] = fetch(`vendor/fonts/${f}.typeface.json`).then(r => r.json()).then(j => loader.parse(j));
  return fontCache[f];
}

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
let first = true, seq = 0, lastW = 0;
async function rebuild() {
  const my = ++seq;
  const p = readParams();
  const font = p.font === 'stencil' ? null : await loadFont(p.font);
  if (my !== seq) return;

  const text = ((p.caps || p.font === 'stencil') ? p.name.toUpperCase() : p.name).trim();
  while (model.children.length) { const m = model.children.pop(); m.geometry.dispose(); }
  if (!text) { $('dims').textContent = ''; return; }

  const bev = p.font === 'stencil' ? 0 : p.bevel * FONTS[p.font].bevelScale;
  const bevOn = bev > 0;
  const tg = p.font === 'stencil'
    ? buildStencil(text, p.size, p.depth, p.spacing)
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

  for (const g of meshes) {
    model.add(new THREE.Mesh(g, flat.has(g) ? matAll : matLow), new THREE.Mesh(g, matHigh));
    if (flat.has(g)) model.children[model.children.length - 1].visible = false;
  }
  // ekspor hanya satu mesh per geometri -> tandai duplikat preview
  model.children.forEach((m, i) => { m.userData.dup = i % 2 === 1; });

  const split = Math.min(p.split, p.depth);
  planeLow.constant = split; planeHigh.constant = -split;
  matLow.color.set(p.c1); matAll.color.set(p.c1); matHigh.color.set(p.c2);

  const box = new THREE.Box3().setFromObject(model);
  const size = box.getSize(new THREE.Vector3()), ctr = box.getCenter(new THREE.Vector3());
  $('dims').textContent = `${size.x.toFixed(1)} × ${size.y.toFixed(1)} × ${size.z.toFixed(1)} mm`;
  if (first || Math.abs(size.x - lastW) > 1) {
    const d = size.x * 1.05 + 25;
    camera.position.set(ctr.x - d * 0.12, ctr.y - d * 0.55, d * 0.8);
    lastW = size.x; first = false;
  }
  controls.target.copy(ctr);
  controls.update();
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
$('dl').addEventListener('click', () => {
  const g = new THREE.Group();
  model.children.filter(m => !m.userData.dup).forEach(m => g.add(new THREE.Mesh(m.geometry)));
  if (!g.children.length) return;
  const data = new STLExporter().parse(g, { binary: true });
  const blob = new Blob([data], { type: 'model/stl' });
  const a = document.createElement('a');
  const safe = ($('name').value.trim() || 'name').replace(/[^\w-]+/g, '_');
  a.href = URL.createObjectURL(blob); a.download = `${safe}_keychain.stl`; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
});

resize(); rebuild();
$('theme').dispatchEvent(new Event('input'));
window.__ready = () => seq > 0 && model.children.length > 0;
window.__stl = () => { const g = new THREE.Group(); model.children.filter(m => !m.userData.dup).forEach(m => g.add(new THREE.Mesh(m.geometry))); return new STLExporter().parse(g, { binary: true }).byteLength; };
