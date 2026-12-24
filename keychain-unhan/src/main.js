import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { STLExporter } from 'three/examples/jsm/exporters/STLExporter.js';
import { buildParts, RANKS } from './geometry.js';
import { makeZip } from './zip.js';

const $ = (id) => document.getElementById(id);

const COLORS = [
  ['base', 'Alas / dasar', '#3f4a2c'],
  ['shirt', 'Baju (putih PDH)', '#f3f3f0'],
  ['trim', 'Kerah & saku', '#d8d8d3'],
  ['epaulet', 'Pundak (merah)', '#c0121c'],
  ['rank', 'Strip pangkat', '#e2b407'],
  ['tag', 'Papan nama', '#141414'],
  ['nameText', 'Teks nama', '#ffffff'],
  ['extraText', 'Teks tambahan', '#3f4a2c'],
];
const PRESETS = {
  'PDH Unhan (putih)': { base: '#3f4a2c', shirt: '#f3f3f0', trim: '#d8d8d3', epaulet: '#c0121c', rank: '#e2b407', tag: '#141414', nameText: '#ffffff', extraText: '#3f4a2c' },
  'Baret coklat': { base: '#6b5a3a', shirt: '#f3f3f0', trim: '#d8d8d3', epaulet: '#c0121c', rank: '#e2b407', tag: '#141414', nameText: '#ffffff', extraText: '#6b5a3a' },
  'Biru-kuning (contoh)': { base: '#eeeeee', shirt: '#0a2a8a', trim: '#e0c040', epaulet: '#e0c040', rank: '#0a2a8a', tag: '#0a2a8a', nameText: '#e0c040', extraText: '#e0c040' },
};

// ---------- UI ----------
const state = { colors: {} };
COLORS.forEach(([k, , c]) => (state.colors[k] = c));

$('rank').innerHTML = RANKS.map((r) => `<option value="${r.id}">${r.label}</option>`).join('');
$('rank').value = 'kopral';
$('presets').innerHTML = Object.keys(PRESETS).map((p) => `<option>${p}</option>`).join('');
$('colors').innerHTML = COLORS.map(([k, label, c]) =>
  `<label class="color"><input type="color" id="c_${k}" value="${c}"><span>${label}</span></label>`).join('');

const material = {};
const getMat = (key) => (material[key] ||= new THREE.MeshStandardMaterial({ color: state.colors[key], roughness: 0.55, metalness: 0.0 }));

// ---------- Three.js ----------
const stage = $('stage');
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
stage.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xf0f1f3);
const camera = new THREE.PerspectiveCamera(35, 1, 1, 1000);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
scene.add(new THREE.AmbientLight(0xffffff, 1.1));
const sun = new THREE.DirectionalLight(0xffffff, 2.2);
sun.position.set(-40, 60, 90);
scene.add(sun);
const fill = new THREE.DirectionalLight(0xffffff, 0.6);
fill.position.set(60, -30, 40);
scene.add(fill);
const grid = new THREE.GridHelper(300, 60, 0xcfd2d8, 0xdfe1e6);
grid.rotation.x = Math.PI / 2;
grid.position.z = -0.01;
scene.add(grid);

const group = new THREE.Group();
scene.add(group);
let parts = [];

function setView(kind) {
  const d = 150;
  if (kind === 'front') camera.position.set(0, 0, d);
  else if (kind === 'iso') camera.position.set(-55, -75, 105);
  else if (kind === 'back') camera.position.set(0, 0, -d);
  controls.target.set(0, 2, 1);
  camera.up.set(0, 1, 0);
  camera.lookAt(controls.target);
  controls.update();
}
function resize() {
  const w = stage.clientWidth, h = stage.clientHeight;
  renderer.setSize(w, h);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
addEventListener('resize', resize);
(function loop() {
  requestAnimationFrame(loop);
  controls.autoRotate = $('spin').checked;
  controls.update();
  renderer.render(scene, camera);
})();

// ---------- Bangun ulang ----------
const num = (id) => Math.max(0.1, parseFloat($(id).value) || 0.1);
function options() {
  return {
    name: $('name').value,
    extra: $('extra').value,
    rankId: $('rank').value,
    width: num('width'),
    showPockets: $('pockets').checked,
    showCollar: $('collar').checked,
    showRank: $('showRank').checked,
    layers: { base: num('lBase'), shirt: num('lShirt'), detail: num('lDetail'), top: num('lTop') },
  };
}
let queued = false;
function rebuild() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => {
    queued = false;
    group.clear();
    parts.forEach((p) => p.geometry.dispose());
    parts = buildParts(options());
    parts.forEach((p) => {
      p.mesh = new THREE.Mesh(p.geometry, getMat(p.color));
      group.add(p.mesh);
    });
    const box = new THREE.Box3().setFromObject(group);
    const s = box.getSize(new THREE.Vector3());
    $('dims').textContent = `${s.x.toFixed(1)} × ${s.y.toFixed(1)} × ${s.z.toFixed(1)} mm`;
    const rank = RANKS.find((r) => r.id === $('rank').value);
    $('rankInfo').textContent = `${rank.stripes} strip emas di setiap pundak`;
  });
}

['name', 'extra', 'rank', 'width', 'pockets', 'collar', 'showRank', 'lBase', 'lShirt', 'lDetail', 'lTop']
  .forEach((id) => $(id).addEventListener('input', rebuild));

COLORS.forEach(([k]) => {
  $(`c_${k}`).addEventListener('input', (e) => {
    state.colors[k] = e.target.value;
    getMat(k).color.set(e.target.value);
  });
});
$('presets').addEventListener('change', (e) => {
  const p = PRESETS[e.target.value];
  Object.entries(p).forEach(([k, v]) => {
    state.colors[k] = v;
    $(`c_${k}`).value = v;
    getMat(k).color.set(v);
  });
});
document.querySelectorAll('[data-view]').forEach((b) => b.addEventListener('click', () => setView(b.dataset.view)));

// ---------- Ekspor ----------
// Di artifact claude.ai unduhan lewat kemampuan "downloads"; di buka lokal pakai tautan biasa.
let cap = null;
Promise.resolve(window.claude?.use?.('downloads')).then((c) => { cap = c; }).catch(() => {});
async function download(blob, filename) {
  if (cap) {
    try { await cap.save({ filename, data: blob }); } catch (e) { if (e?.code !== 'declined') console.warn(e); }
    return;
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
const slug = () => ($('name').value.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'kadet');
const stl = (objs) => {
  const g = new THREE.Group();
  objs.forEach((m) => g.add(new THREE.Mesh(m.geometry)));
  const view = new STLExporter().parse(g, { binary: true });
  return new Uint8Array(view.buffer, view.byteOffset, view.byteLength);
};
$('dlZip').addEventListener('click', () => {
  const files = parts.map((p, i) => ({ name: `${String(i + 1).padStart(2, '0')}-${p.key}.stl`, data: stl([p]) }));
  download(makeZip(files), `gantungan-${slug()}-stl.zip`);
});
$('dlStl').addEventListener('click', () => {
  download(new Blob([stl(parts)], { type: 'model/stl' }), `gantungan-${slug()}.stl`);
});
$('dlPng').addEventListener('click', () => {
  renderer.render(scene, camera);
  renderer.domElement.toBlob((b) => download(b, `gantungan-${slug()}.png`));
});

resize();
setView('front');
rebuild();
window.__app = { setView, rebuild, get parts() { return parts; } };
