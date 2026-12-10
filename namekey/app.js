import * as THREE from './vendor/three.module.js';
import { OrbitControls } from './vendor/OrbitControls.js';
import { FontLoader } from './vendor/FontLoader.js';
import { TextGeometry } from './vendor/TextGeometry.js';
import { STLExporter } from './vendor/STLExporter.js';
import { buildStencil } from './stencil.js';
import { parseFont, buildOT } from './otfont.js';
import { ACC, buildAccessory, tabGeometry } from './accessories.js';
import ClipperLib from './vendor/clipper.module.js';
import { checkProof } from './ocr.js';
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
    else if (f.kind === 'ot') fontCache[key] = Promise.resolve(parseFont(b64ToBuf(f.b64)));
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
TTF_FONTS.forEach((f, i) => { const k = 'ot_' + i; FONTS[k] = { label: f.name, kind: 'ot', b64: f.b64, solid: f.solid, bevelScale: 1 }; addFontOption(k, f.name); });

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
renderer.setAnimationLoop(() => { if (!view.clientWidth) return; controls.update(); renderer.render(scene, camera); });   // tidak digambar saat layar pilihan ukuran tampil

// ---- kesatuan model: bagian terpisah pada alas cetak (z=0) ----
function footprintPolys(parts) {          // parts: [{geo, x, y}] -> segitiga alas (z=0) sebagai poligon bilangan bulat
  const polys = [];
  for (const { geo, x, y } of parts) {
    const pos = geo.attributes.position, idx = geo.index, n = idx ? idx.count : pos.count;
    const V = i => { const k = idx ? idx.getX(i) : i; return [pos.getX(k) + x, pos.getY(k) + y, pos.getZ(k)]; };
    for (let i = 0; i < n; i += 3) {
      const v = [V(i), V(i + 1), V(i + 2)];
      if (!v.every(q => Math.abs(q[2]) < 1e-4)) continue;
      let pts = v.map(q => ({ X: Math.round(q[0] * 1000), Y: Math.round(q[1] * 1000) }));
      if (ClipperLib.Clipper.Area(pts) < 0) pts = pts.reverse();
      polys.push(pts);
    }
  }
  return polys;
}
function unionPaths(polys) {
  const c = new ClipperLib.Clipper(); c.AddPaths(polys, ClipperLib.PolyType.ptSubject, true);
  const out = []; c.Execute(ClipperLib.ClipType.ctUnion, out, ClipperLib.PolyFillType.pftNonZero, ClipperLib.PolyFillType.pftNonZero);
  return out;
}
function compsOf(polys0, shrink = 50, minArea = 0.5) {
  // pertama gabungkan, lalu susutkan 0,05 mm: bagian yang hanya bersentuhan di garis/titik dihitung terpisah (slicer juga memperlakukannya terpisah)
  const polys = (() => {
    const u = unionPaths(polys0), co = new ClipperLib.ClipperOffset(2, 0.25 * 1000), out = [];
    co.AddPaths(u, ClipperLib.JoinType.jtMiter, ClipperLib.EndType.etClosedPolygon); co.Execute(out, -shrink);
    return out;
  })();
  const c = new ClipperLib.Clipper(); c.AddPaths(polys, ClipperLib.PolyType.ptSubject, true);
  const tree = new ClipperLib.PolyTree();
  c.Execute(ClipperLib.ClipType.ctUnion, tree, ClipperLib.PolyFillType.pftNonZero, ClipperLib.PolyFillType.pftNonZero);
  const out = [];
  const walk = node => { for (const n of node.Childs()) { if (!n.IsHole()) { const pts = n.Contour(); const area = Math.abs(ClipperLib.Clipper.Area(pts)) / 1e6; if (area >= minArea) out.push({ pts, area }); } walk(n); } };
  walk(tree);
  return out;
}
function outerComponents(parts) { return compsOf(footprintPolys(parts)); }

// ---- bangun model ----
let first = true, seq = 0, lastW = 0, textW = 0, textH = 0;
const accs = [];            // {id,type,size,rot,x,y}
const accMeshes = new Map();
let accSeq = 0;
let autoSize = 15, modelW = 0;
const SIZES = {
  kecil: { label: 'Kecil', maxLen: 60, maxH: 17, depth: 7, price: 7000 },
  besar: { label: 'Besar', maxLen: 110, maxH: 0, depth: 10, price: 12000 },
};
let sizeKey = 'besar';
const SZ = () => SIZES[sizeKey];
const rupiah = n => 'Rp ' + n.toLocaleString('id-ID');
async function rebuild(t, quick) {
  const tries = typeof t === 'number' ? t : 0;
  if (tries === 0) autoSize = 15;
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
    : FD.kind === 'ot' ? buildOT(font, text, p.size, p.depth, p.spacing, bev, FD.solid || 0)
    : new TextGeometry(text, {
        font, size: p.size, height: p.depth - 2 * bev, curveSegments: 8,
        bevelEnabled: bevOn, bevelThickness: bev, bevelSize: bev * 0.8, bevelSegments: 2,
      });
  if (!tg) { $('dims').textContent = ''; return; }
  tg.computeBoundingBox();
  let bb = tg.boundingBox;
  const glyphs = tg.userData.glyphs ? tg.userData.glyphs.map(g => ({ pieces: g.pieces.map(pc => pc.map(poly => poly.map(q => [q[0] - bb.min.x, q[1] - bb.min.y]))) })) : null;
  const cells = tg.userData.cells ? tg.userData.cells.map(c => [c[0] - bb.min.x, c[1] - bb.min.x]) : null;   // rentang x tiap huruf
  tg.translate(-bb.min.x, -bb.min.y, bevOn ? 0 : 0);
  // bevel membuat z mulai dari -bevelThickness; geser agar dasar di Z=0
  tg.computeBoundingBox();
  tg.translate(0, 0, -tg.boundingBox.min.z);
  tg.computeBoundingBox();
  const W = tg.boundingBox.max.x, H = tg.boundingBox.max.y;
  textW = W; textH = H;
  {   // perkiraan awal: bila teks + pangkal sudah lebih dari batas, kecilkan dulu tanpa membangun bagian lain (hemat waktu)
    const extra = p.ring ? p.ringd : 0;
    const { maxLen, maxH } = SZ();
    if ((W + extra > maxLen + 0.05 || (maxH && H > maxH + 0.05)) && tries < 6 && autoSize > 4) {
      autoSize = Math.max(4, autoSize * Math.min((maxLen - extra) / W, maxH ? maxH / H : 9) * 0.995);
      return rebuild(tries + 1, true);
    }
  }
  const meshes = [tg]; const flat = new Set(); // bagian yang tidak punya lapisan atas

  const bh = Math.max(2, H * 0.28), bd = Math.min(p.depth, Math.max(1.2, Math.min(p.split || 1.2, p.depth)));
  {
    const g = new THREE.BoxGeometry(W, bh, bd); g.translate(W / 2, bh / 2, bd / 2); meshes.push(g); if (bd <= p.split + 1e-6) flat.add(g);
  }
  // penyambung tipis (setebal pelat) yang selalu turun ke pelat nama: vertikal di x=px, lalu mendatar ke pelat
  const LT = 5, yb = bh / 2;       // lebar penyambung pangkal/aksesori (mm)
  const slab = (x0, x1, y0, y1) => {
    y0 = Math.max(0, y0);
    if (x1 - x0 < 0.05 || y1 - y0 < 0.05) return;
    const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, bd); g.translate((x0 + x1) / 2, (y0 + y1) / 2, bd / 2);
    meshes.push(g); if (bd <= p.split + 1e-6) flat.add(g);
  };
  const linkToPlate = (px, y0, y1) => {
    if (window.__noLink) return;   // hanya untuk kontrol uji
    slab(px - LT / 2, px + LT / 2, Math.min(yb - LT / 2, y0), Math.max(yb + LT / 2, y1));
    const xb = Math.min(Math.max(px, LT), W - LT);
    slab(Math.min(px, xb) - LT / 2, Math.max(px, xb) + LT / 2, yb - LT / 2, yb + LT / 2);
  };

  hardware.clear();
  if (p.ring) {
    const Ri = Math.max(1.6, p.ringd * 0.18), overlap = 2, rd = Math.min(p.depth, 5);
    const t = tabGeometry(p.shape, p.ringd, Ri, rd);
    t.geo.computeBoundingBox(); const tb = t.geo.boundingBox;
    const sx = overlap - tb.max.x, sy = H / 2 - (tb.min.y + tb.max.y) / 2;
    t.geo.translate(sx, sy, 0);
    meshes.push(t.geo); if (rd <= p.split + 1e-6) flat.add(t.geo);
    const hx = t.hole[0] + sx, hy = t.hole[1] + sy;
    linkToPlate(hx + Ri + 1.5, hy, hy);   // selalu tersambung ke pelat, apa pun bentuk pangkalnya
    // cincin kunci logam (hanya preview, tidak ikut di STL)
    const R = 9, ringMesh = new THREE.Mesh(new THREE.TorusGeometry(R, 0.8, 12, 56), metal);
    ringMesh.rotation.x = Math.PI / 2;
    ringMesh.position.set(hx + Ri * 0.4 - R, hy, rd / 2);
    hardware.add(ringMesh);
  }

  // aksesori: posisi mengikuti preset, jarak ke nama maks 1 mm, disambung pelat tipis
  accs.forEach(a => { a.bb = accBB(a); if (a.where) place(a, a.where); else clampAcc(a); });
  for (const a of accs) {
    const x0 = a.x + a.bb.min.x, x1 = a.x + a.bb.max.x, y0 = a.y + a.bb.min.y, y1 = a.y + a.bb.max.y;
    if (x1 > 0 && x0 < W && y0 < bh && y1 > 0) continue;       // sudah menumpang langsung di pelat
    linkToPlate((x0 + x1) / 2, y0, y1);
  }
  const accItems = accs.map(a => ({ g: buildAccessory(a.type, a.size, p.depth, a.rot), acc: a }));
  // bagian yang masih terpisah (huruf stensil seperti Z Black Ops, apostrof, pulau ornamen) diikat dengan jembatan tebal ke bagian terdekat
  window.__fills = [];
  if (!quick) {
    const BW = 5, NECK = 1.6;       // lebar jembatan huruf terpisah; sambungan lebih sempit dari 2xNECK mm diperkuat
    const dense = pts => { const o = []; for (let i = 0; i < pts.length; i++) { const A = pts[i], B = pts[(i + 1) % pts.length], n = Math.max(1, Math.ceil(Math.hypot(B.X - A.X, B.Y - A.Y) / 1500)); for (let k = 0; k < n; k++) o.push([(A.X + (B.X - A.X) * k / n) / 1000, (A.Y + (B.Y - A.Y) * k / n) / 1000]); } return o; };
    const over = (q, m, d) => {
      const L = d + BW, ang = Math.atan2(m[1] - q[1], m[0] - q[0]), cx = (q[0] + m[0]) / 2, cy = (q[1] + m[1]) / 2;
      const hx = Math.abs(L / 2 * Math.cos(ang)) + Math.abs(BW / 2 * Math.sin(ang)), hy = Math.abs(L / 2 * Math.sin(ang)) + Math.abs(BW / 2 * Math.cos(ang));
      return Math.max(0, -(cy - hy), cy + hy - H, -(cx - hx), cx + hx - W);
    };
    const base = unionPaths(footprintPolys([...meshes.map(g => ({ geo: g, x: 0, y: 0 })), ...accItems.map(i2 => ({ geo: i2.g, x: i2.acc.x, y: i2.acc.y }))]));
    const bridges = [];
    // satu putaran: tiap bagian dihubungkan ke bagian lain yang terdekat. clip: batasi jembatan hanya di sekitar bahan (menjaga bentuk asli)
    const link = (comps, bw, clip) => {
      const D = comps.map(c => dense(c.pts));
      const done = new Set();
      let region = null;
      const cc = comps.map(c => cellOf(c.pts));
      comps.forEach((c, ci) => {
        let best = null;
        for (const strict of [true, false]) {          // dahulukan jembatan di dalam huruf yang sama, baru ke mana saja
          comps.forEach((o, oi) => {
            if (oi === ci) return;
            for (const q of D[ci]) for (const m of D[oi]) {
              const dx = q[0] - m[0], dy = q[1] - m[1], d2 = dx * dx + dy * dy;
              if (best && d2 > best.s2) continue;
              if (strict) { const mx = (q[0] + m[0]) / 2; if ((cc[ci] && (mx < cc[ci][0] - 0.6 || mx > cc[ci][1] + 0.6)) || (cc[oi] && (mx < cc[oi][0] - 0.6 || mx > cc[oi][1] + 0.6))) continue; }
              const d = Math.sqrt(d2);
              const s = d + 4 * over(q, m, d);
              if (!best || s < best.s) best = { s, s2: s * s, d, q, m, oi };
            }
          });
          if (best) break;
        }
        const key = Math.min(ci, best.oi) + '-' + Math.max(ci, best.oi);
        if (done.has(key)) return; done.add(key);
        const [qx, qy] = best.q, [mx, my2] = best.m;
        const ang = Math.atan2(my2 - qy, mx - qx), cx = (qx + mx) / 2, cy = (qy + my2) / 2, hl = (best.d + bw) / 2, hw = bw / 2, ca = Math.cos(ang), sa = Math.sin(ang);
        const rect = [[-hl, -hw], [hl, -hw], [hl, hw], [-hl, hw]].map(([u, v]) => ({ X: Math.round((cx + u * ca - v * sa) * 1000), Y: Math.round((cy + u * sa + v * ca) * 1000) }));
        if (!clip) {
          const g = new THREE.BoxGeometry(best.d + bw, bw, bd);
          g.rotateZ(ang); g.translate(cx, cy, bd / 2);
          bridges.push(rect); (window.__fills = window.__fills || []).push({ kind: 'persegi', h: bd, pts: rect.map(q => [q.X / 1000, q.Y / 1000]) }); meshes.push(g); if (bd <= p.split + 1e-6) flat.add(g);
          return;
        }
        // jembatan penguat: hanya bagian yang dekat (<= clip mm) dengan bahan, jadi menempel pada leher sambungan dan tidak mengubah bentuk huruf
        if (!region) { const co = new ClipperLib.ClipperOffset(2, 250), u = unionPaths([...base, ...bridges]); region = []; co.AddPaths(u, ClipperLib.JoinType.jtMiter, ClipperLib.EndType.etClosedPolygon); co.Execute(region, clip * 1000); }
        const cl = new ClipperLib.Clipper(); cl.AddPath(rect, ClipperLib.PolyType.ptSubject, true); cl.AddPaths(region, ClipperLib.PolyType.ptClip, true);
        const inter = []; cl.Execute(ClipperLib.ClipType.ctIntersection, inter, ClipperLib.PolyFillType.pftNonZero, ClipperLib.PolyFillType.pftNonZero);
        for (const path of inter) {
          if (ClipperLib.Clipper.Area(path) < 2e6) continue;         // abaikan serpihan < 2 mm²
          const pts = ClipperLib.Clipper.Orientation(path) ? path : path.slice().reverse();
          const shape = new THREE.Shape(pts.map(q => new THREE.Vector2(q.X / 1000, q.Y / 1000)));
          const g = new THREE.ExtrudeGeometry(shape, { depth: bd, bevelEnabled: false });
          bridges.push(pts); meshes.push(g); if (bd <= p.split + 1e-6) flat.add(g);
        }
      });
    };
    // Menutup SATU celah per pasangan bagian (mis. salah satu celah huruf D stensil): isi celah = penutupan morfologis (tutup celah < 2r) dikurangi bentuk asli,
    // jadi lebarnya sama persis dengan goresan huruf dan tidak menonjol. Celah lain pada huruf yang sama dibiarkan terbuka (gaya stensil tetap).
    const offs = (paths, d) => { const co = new ClipperLib.ClipperOffset(2, 250), o = []; co.AddPaths(paths, ClipperLib.JoinType.jtMiter, ClipperLib.EndType.etClosedPolygon); co.Execute(o, d * 1000); return o; };
    const clipOp = (type, subj, clp) => { const c = new ClipperLib.Clipper(); c.AddPaths(subj, ClipperLib.PolyType.ptSubject, true); c.AddPaths(clp, ClipperLib.PolyType.ptClip, true); const o = []; c.Execute(type, o, ClipperLib.PolyFillType.pftNonZero, ClipperLib.PolyFillType.pftNonZero); return o; };
    // huruf pemilik sebuah bagian kecil (pulau): rentang x huruf tempat titik tengahnya berada; celah hanya boleh ditutup di dalam huruf itu
    const cellOf = pts => {
      if (!cells) return null;
      const xs = pts.map(q => q.X / 1000), x0 = Math.min(...xs), x1 = Math.max(...xs), cx = (x0 + x1) / 2;
      let best = null; for (const c of cells) { const d = cx < c[0] ? c[0] - cx : cx > c[1] ? cx - c[1] : 0; if (!best || d < best.d) best = { d, c }; }
      return best && (x1 - x0) <= (best.c[1] - best.c[0]) + 1.5 ? best.c : null;      // hanya untuk bagian kecil (bukan gabungan banyak huruf)
    };
    const fillGaps = (shrink, minArea, r, ownerGrow, fh, win) => {
      const comps = compsOf([...base, ...bridges], shrink, minArea);
      if (comps.length < 2) return 0;
      const F = unionPaths([...base, ...bridges]);
      const fillers = clipOp(ClipperLib.ClipType.ctDifference, offs(offs(F, r), -r), F).filter(pa => ClipperLib.Clipper.Orientation(pa) && ClipperLib.Clipper.Area(pa) > 0.3e6);
      const owners = comps.map(c => offs([c.pts], (shrink / 1000) + 0.25));
      const ccell = comps.map(c => cellOf(c.pts));
      const root = comps.map((_, i) => i), find = i => root[i] === i ? i : (root[i] = find(root[i]));
      const cand = fillers.map(f => { const g = offs([f], 0.2); const hit = []; owners.forEach((ow, i) => { if (clipOp(ClipperLib.ClipType.ctIntersection, g, ow).some(q => Math.abs(ClipperLib.Clipper.Area(q)) > 1e3)) hit.push(i); }); return { f, hit, area: ClipperLib.Clipper.Area(f) }; })
        .filter(c => c.hit.length >= 2)
        .filter(c => { const fx = c.f.reduce((s, q) => s + q.X, 0) / c.f.length / 1000; return c.hit.every(i => !ccell[i] || (fx >= ccell[i][0] - 0.6 && fx <= ccell[i][1] + 0.6)); })
        .map(c => {
          let per = 0; for (let i = 0; i < c.f.length; i++) { const A = c.f[i], B = c.f[(i + 1) % c.f.length]; per += Math.hypot(A.X - B.X, A.Y - B.Y); }
          return { ...c, q: Math.round((2 * c.area / per) / 0.25), cx: c.f.reduce((s, q) => s + q.X, 0) / c.f.length };   // q = tebal rata-rata celah (kelipatan 0,25 mm)
        })
        .sort((x, y) => (x.q - y.q) || (y.cx - x.cx));      // celah tersempit (celah stensil sungguhan, bukan relung lebar) dulu; bila setara pilih yang di kanan
      let added = 0;
      for (const c of cand) {
        const rs = new Set(c.hit.map(find)); if (rs.size < 2) continue;
        const [r0, ...rest] = [...rs]; rest.forEach(x => { root[x] = r0; });
        // diperbesar 0,12 mm agar benar-benar bertumpang tindih dengan bagian huruf (tidak hanya bersinggungan di tepi)
        // jembatan pendek: hanya sepanjang ~2*win mm di tengah celah, supaya garis celah stensil tetap terlihat dan huruf (mis. diagonal Z) tetap terbaca
        let fp = [c.f];
        if (win) {
          const cx = c.f.reduce((s, q) => s + q.X, 0) / c.f.length, cy = c.f.reduce((s, q) => s + q.Y, 0) / c.f.length;
          const circle = Array.from({ length: 24 }, (_, k) => ({ X: Math.round(cx + Math.cos(k / 24 * Math.PI * 2) * win * 1000), Y: Math.round(cy + Math.sin(k / 24 * Math.PI * 2) * win * 1000) }));
          const cut = clipOp(ClipperLib.ClipType.ctIntersection, [c.f], [circle]).filter(pa => ClipperLib.Clipper.Orientation(pa) && ClipperLib.Clipper.Area(pa) > 0.3e6);
          if (cut.length) fp = cut;
        }
        for (const f of offs(fp, 0.12).filter(pa => ClipperLib.Clipper.Orientation(pa))) {
          const shape = new THREE.Shape(f.map(q => new THREE.Vector2(q.X / 1000, q.Y / 1000)));
          const g = new THREE.ExtrudeGeometry(shape, { depth: fh, bevelEnabled: false });
          bridges.push(f); meshes.push(g); if (fh <= p.split + 1e-6) flat.add(g);
          (window.__fills = window.__fills || []).push({ kind: 'celah', h: fh, pts: f.map(q => [q.X / 1000, q.Y / 1000]) });
        }
        added++;
      }
      return added;
    };
    // 1) 5 mm bagian bawah: tiap huruf menyatu seperti huruf biasa. Celah stensil di antara potongan huruf yang sama diisi penuh (hanya setinggi bd);
    //    desain terpisah dari font hanya terlihat di bagian atas. Lubang di dalam huruf (mis. O, A, R) dan celah antar huruf tidak disentuh.
    if (glyphs) for (const g of glyphs) {
      if (g.pieces.length < 2) continue;
      const toI = poly => { let pts = poly.map(q => ({ X: Math.round(q[0] * 1000), Y: Math.round(q[1] * 1000) })); if (ClipperLib.Clipper.Area(pts) < 0) pts = pts.reverse(); return pts; };
      const pcs = g.pieces.map(pc => unionPaths(pc.map(toI)));
      const U = unionPaths(pcs.flat());
      const fillers = clipOp(ClipperLib.ClipType.ctDifference, offs(offs(U, 2.5), -2.5), U).filter(pa => ClipperLib.Clipper.Orientation(pa) && ClipperLib.Clipper.Area(pa) > 0.3e6);
      for (const f of fillers) {
        const grown = offs([f], 0.2);
        const touch = pcs.filter(pp => clipOp(ClipperLib.ClipType.ctIntersection, grown, pp).some(q => Math.abs(ClipperLib.Clipper.Area(q)) > 1e3)).length;
        if (touch < 2) continue;                 // bukan celah di antara dua potongan (mis. hanya relung satu potongan)
        for (const ff of offs([f], 0.12).filter(pa => ClipperLib.Clipper.Orientation(pa))) {
          const g3 = new THREE.ExtrudeGeometry(new THREE.Shape(ff.map(q => new THREE.Vector2(q.X / 1000, q.Y / 1000))), { depth: bd, bevelEnabled: false });
          bridges.push(ff); meshes.push(g3); if (bd <= p.split + 1e-6) flat.add(g3);
          (window.__fills = window.__fills || []).push({ kind: 'celah', h: bd, pts: ff.map(q => [q.X / 1000, q.Y / 1000]) });
        }
      }
    }
    // bagian yang masih berdiri sendiri (titik huruf i, tanda ', ornamen terpisah): kaki tipis lurus ke pelat, hanya setinggi bd
    for (let it = 0; it < 3; it++) {
      const comps = compsOf([...base, ...bridges]);
      if (comps.length < 2) break;
      const main = comps.reduce((m, c) => c.area > m.area ? c : m);
      for (const c of comps) {
        if (c === main) continue;
        const low = c.pts.reduce((m, q) => q.Y < m.Y ? q : m);
        const near = c.pts.filter(q => q.Y < low.Y + 1000);
        const lx = near.reduce((s, q) => s + q.X, 0) / near.length / 1000, ly = low.Y / 1000;
        const x0 = lx - 1, x1 = lx + 1, y1 = ly + 1.5;
        const g4 = new THREE.BoxGeometry(x1 - x0, y1, bd); g4.translate((x0 + x1) / 2, y1 / 2, bd / 2);
        bridges.push([[x0, 0], [x1, 0], [x1, y1], [x0, y1]].map(([X, Y]) => ({ X: Math.round(X * 1000), Y: Math.round(Y * 1000) })));
        meshes.push(g4); if (bd <= p.split + 1e-6) flat.add(g4);
        (window.__fills = window.__fills || []).push({ kind: 'kaki', h: bd, pts: [[x0, 0], [x1, 0], [x1, y1], [x0, y1]] });
      }
    }
    // cadangan: bila masih terpisah, jembatan persegi seperti sebelumnya
    for (let it = 0; it < 12; it++) {
      const comps = compsOf([...base, ...bridges]);
      if (comps.length < 2) break;
      link(comps, 3.5, 0);
    }
    // 2) sambungan yang terlalu tipis (huruf hanya bersentuhan di sudut): isi relung kecil di sekitar sambungan, hanya di setengah bawah agar bentuk atas tidak berubah
    for (let it = 0; it < 3; it++) if (!fillGaps(NECK * 1000, 1.5, 1.0, NECK, bd)) break;
  }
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
  if (modelW > SZ().maxLen + 0.05 && tries < 6 && autoSize > 4) {
    autoSize = Math.max(4, autoSize * SZ().maxLen / modelW * 0.997);
    return rebuild(tries + 1, true);        // lintasan cepat tanpa jembatan sampai ukuran pas
  }
  if (quick) { return rebuild(tries + 1, false); }   // lintasan akhir lengkap pada ukuran final
  if (first || Math.abs(W - lastW) > 1) {
    const d = ((W + 20) / 2) / (Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect) * 1.05 + 10;   // muat di lebar layar (laptop & HP)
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
  modelW = size.x;
  $('dims').textContent = `${size.x.toFixed(1)} × ${size.y.toFixed(1)} × ${size.z.toFixed(1)} mm`;
  return box.getCenter(new THREE.Vector3());
}

function readParams() {
  return {
    name: $('name').value.slice(0, 8), font: $('font').value, c1: $('c1').value, c2: $('c2').value,
    size: autoSize, depth: SZ().depth, split: 5, bevel: +$('bevel').value,
    bar: true, spacing: +$('spacing').value, shape: $('shape').value, caps: $('caps').checked, ring: $('ring').checked, ringd: +$('ringd').value,
    fit: false,
  };
}

// ---- UI ----
const units = { spacing: 'u', bevel: 'mm', ringd: 'mm' };
for (const id in units) {
  const el = $(id), out = $('o_' + id);
  const upd = () => out.textContent = (+el.value).toFixed(1) + (units[id] === 'u' ? '' : ' ' + units[id]);
  el.addEventListener('input', upd); upd();
}
const THEMES = { bw: ['#1b1b1b', '#f2f2f2'], wb: ['#f2f2f2', '#1b1b1b'] };   // [bawah, atas]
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
function makeStl() {
  const g = new THREE.Group(); exportGroup(g);
  if (!g.children.length) return null;
  const data = new STLExporter().parse(g, { binary: true });
  const safe = ($('name').value.trim().slice(0, 8) || 'name').replace(/[^\w-]+/g, '_');
  return { blob: new Blob([data], { type: 'model/stl' }), safe, filename: `${safe}_keychain.stl` };
}
const say = (msg, ok) => { const el = $('status'); el.textContent = msg; el.style.setProperty('--c', ok === false ? '#dc2626' : ok ? '#16a34a' : '#2563eb'); };

// ---- pemesanan: data pemesan + bukti pembayaran -> Telegram pemilik ----
const MAX_PROOF = 5 * 1024 * 1024;
let ocr = { state: 'idle', success: false }, ocrSeq = 0;
function orderReady() {
  const f = $('proof').files[0];
  const proofOk = ocr.state === 'ok' || (ocr.state === 'fail' && $('manual').checked);
  return $('fullname').value.trim() && $('cohort').value.trim() && $('name').value.trim() && f && f.type.startsWith('image/') && f.size <= MAX_PROOF && proofOk;
}
function renderOcr() {
  const el = $('ocrstatus'), wrap = $('manualwrap');
  const set = (t, c) => { el.textContent = t; el.style.color = c || ''; };
  wrap.hidden = ocr.state !== 'fail';
  if (ocr.state === 'reading') set('Membaca bukti pembayaran…');
  else if (ocr.state === 'ok') set('✓ Nominal ' + rupiah(SZ().price) + ' terbaca' + (ocr.success ? ' dan status berhasil terdeteksi.' : '.'), '#12a58a');
  else if (ocr.state === 'fail') set(ocr.reason === 'unavailable' ? 'Pembacaan otomatis tidak tersedia di perangkat ini.' : 'Nominal ' + rupiah(SZ().price) + ' tidak terbaca di gambar. Gunakan screenshot yang jelas dan memperlihatkan nominalnya.', '#c0392b');
  else set('');
  $('order').disabled = !orderReady();
}
async function runOcr() {
  const f = $('proof').files[0], my = ++ocrSeq;
  $('manual').checked = false;
  if (!f || !f.type.startsWith('image/') || f.size > MAX_PROOF) { ocr = { state: 'idle', success: false }; return renderOcr(); }
  ocr = { state: 'reading', success: false }; renderOcr();
  const r = await checkProof(f, SZ().price);
  if (my !== ocrSeq) return;          // gambar sudah diganti
  ocr = r; renderOcr();
}
function refreshOrder() {
  const f = $('proof').files[0];
  if (f && !f.type.startsWith('image/')) say('Bukti pembayaran harus berupa gambar (JPG/PNG/WebP).', false);
  else if (f && f.size > MAX_PROOF) say('Bukti pembayaran terlalu besar (maks. 5 MB).', false);
  else say('');
  const pv = $('proofprev');
  if (f && f.type.startsWith('image/')) { pv.src = URL.createObjectURL(f); pv.hidden = false; } else pv.hidden = true;
  if ($('order').classList.contains('done')) { $('order').classList.remove('done'); $('order').textContent = 'PESAN SEKARANG'; $('fillhint').hidden = false; }   // data diubah = pesanan baru
  $('order').disabled = !orderReady();
}
['fullname', 'cohort', 'name'].forEach(id => $(id).addEventListener('input', refreshOrder));
$('proof').addEventListener('change', () => { refreshOrder(); runOcr(); });
$('manual').addEventListener('change', refreshOrder);

$('order').addEventListener('click', async () => {
  if (!orderReady()) return;
  const s = makeStl(); if (!s) return say('Nama untuk gantungan masih kosong.', false);
  const fd = new FormData();
  fd.set('nama', $('fullname').value.trim()); fd.set('cohort', $('cohort').value.trim());
  fd.set('name', s.safe); fd.set('stl', s.blob, s.filename); fd.set('proof', $('proof').files[0]);
  fd.set('ukuran', sizeKey); fd.set('warna', $('theme').value); fd.set('cek', ocr.state === 'ok' ? (ocr.success ? 'ok_success' : 'ok') : 'manual'); fd.set('website', $('website').value);
  $('order').disabled = true; say('Mengirim pesanan…');
  try {
    const r = await fetch('api/send', { method: 'POST', body: fd });
    if (r.ok) {
      say('Mohon ditunggu maksimal 3 hari pengerjaan', true); $('fillhint').hidden = true;
      $('order').textContent = 'PESANAN TERKONFIRMASI'; $('order').classList.add('done');   // tetap nonaktif agar tidak terkirim dua kali
      return;
    }
    if (r.status === 404 || r.status === 405 || r.status === 501) say('Pemesanan hanya tersedia di versi online.', false);
    else { const j = await r.json().catch(() => ({})); say(j.error || 'Gagal mengirim pesanan (' + r.status + ').', false); }
  } catch { say('Tidak bisa terhubung ke server.', false); }
  $('order').disabled = !orderReady();
});

// ---- pilihan ukuran (kecil / besar) sebelum masuk menu utama ----
function applySize() {
  const s = SZ();
  document.querySelectorAll('.price').forEach(e => { e.textContent = rupiah(s.price); });
  $('sizelabel').textContent = s.label; $('sizeprice').textContent = rupiah(s.price);
}
function chooseSize(key) {
  const changed = key !== sizeKey;
  sizeKey = key; applySize();
  $('picker').hidden = true; $('main').hidden = false;
  resize(); first = true; rebuild();
  if (changed) { refreshOrder(); if ($('proof').files[0]) runOcr(); renderOcr(); }
}
document.querySelectorAll('.pick').forEach(b => b.addEventListener('click', () => chooseSize(b.dataset.size)));
$('changesize').addEventListener('click', () => { $('main').hidden = true; $('picker').hidden = false; window.scrollTo(0, 0); });
window.__size = chooseSize;
applySize();

// ---- aksesoris: daftar, preset posisi, geser di preview ----
const accSel = $('acctype');
for (const k in ACC) { const o = document.createElement('option'); o.value = k; o.textContent = ACC[k][0]; accSel.appendChild(o); }
const GAP = 0.5, MAXGAP = 1;
function accBB(a) { const g = buildAccessory(a.type, a.size, 1, a.rot); g.computeBoundingBox(); const b = g.boundingBox.clone(); g.dispose(); return b; }
function place(a, where) {
  a.bb = a.bb || accBB(a); const b = a.bb, cx = (b.min.x + b.max.x) / 2, cy = (b.min.y + b.max.y) / 2;
  a.where = where;
  if (where === 'right')  { a.x = textW + GAP - b.min.x; a.y = textH / 2 - cy; }
  if (where === 'top')    { a.x = textW / 2 - cx;        a.y = textH + GAP - b.min.y; }
  if (where === 'bottom') { a.x = textW / 2 - cx;        a.y = -GAP - b.max.y; }
}
function clampAcc(a) {   // jarak terjauh ke sisi nama = 1 mm
  const b = a.bb;
  if (a.x + b.min.x - textW > MAXGAP) a.x = textW + MAXGAP - b.min.x;
  if (0 - (a.x + b.max.x) > MAXGAP)   a.x = -MAXGAP - b.max.x;
  if (a.y + b.min.y - textH > MAXGAP) a.y = textH + MAXGAP - b.min.y;
  if (0 - (a.y + b.max.y) > MAXGAP)   a.y = -MAXGAP - b.max.y;
  a.x = Math.round(a.x * 10) / 10; a.y = Math.round(a.y * 10) / 10;
}
function updateAddBtn() { $('addacc').disabled = accs.length >= 2; $('addacc').textContent = accs.length >= 2 ? 'Maks. 2' : '+ Tambah'; }
$('addacc').addEventListener('click', () => {
  if (accs.length >= 2) return;
  const a = { id: ++accSeq, type: accSel.value, size: 12, rot: 0, x: 0, y: 0 };
  place(a, accs.some(q => q.where === 'right') ? 'top' : 'right');
  accs.push(a); updateAddBtn(); renderAccList(); rebuild();
});
function renderAccList() {
  const box = $('acclist'); box.innerHTML = '';
  accs.forEach(a => {
    const d = document.createElement('div'); d.className = 'card acc'; d.dataset.id = a.id;
    d.innerHTML = `<div class="row" style="justify-content:space-between"><b>${ACC[a.type][0]}</b><button class="mini del" title="Hapus">✕</button></div>
      <div class="row"><span class="lbl">Ukuran</span><input type="range" data-k="size" min="5" max="40" step="0.5" value="${a.size}"><output>${a.size.toFixed(1)}</output></div>
      <div class="row"><span class="lbl">Putar</span><input type="range" data-k="rot" min="-180" max="180" step="5" value="${a.rot}"><output>${a.rot}°</output></div>
      <div class="row"><span class="lbl">X / Y</span><input type="number" data-k="x" step="0.5" value="${a.x.toFixed(1)}"><input type="number" data-k="y" step="0.5" value="${a.y.toFixed(1)}"></div>
      <div class="row presets"><button class="mini" data-p="right">Kanan ▶</button><button class="mini" data-p="top">▲ Atas</button><button class="mini" data-p="bottom">▼ Bawah</button></div>`;
    box.appendChild(d);
  });
}
$('acclist').addEventListener('input', e => {
  const t = e.target, card = t.closest('.acc'); if (!card || !t.dataset.k) return;
  const a = accs.find(q => q.id == card.dataset.id); a[t.dataset.k] = +t.value;
  if (t.dataset.k === 'x' || t.dataset.k === 'y') a.where = null;
  a.bb = accBB(a);
  const out = t.parentElement.querySelector('output'); if (out) out.textContent = t.dataset.k === 'rot' ? t.value + '°' : (+t.value).toFixed(1);
  rebuild();
});
$('acclist').addEventListener('click', e => {
  const card = e.target.closest('.acc'); if (!card) return;
  const i = accs.findIndex(q => q.id == card.dataset.id);
  if (e.target.classList.contains('del')) { accs.splice(i, 1); updateAddBtn(); renderAccList(); rebuild(); }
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
  drag.a.where = null; drag.a.x = hit.x + drag.dx; drag.a.y = hit.y + drag.dy; drag.a.bb = drag.a.bb || accBB(drag.a); clampAcc(drag.a);
  (accMeshes.get(drag.a.id) || []).forEach(m => m.position.set(drag.a.x, drag.a.y, 0));
});
const endDrag = () => { if (!drag) return; drag = null; controls.enabled = true; renderAccList(); rebuild(); };
renderer.domElement.addEventListener('pointerup', endDrag);
renderer.domElement.addEventListener('pointercancel', endDrag);
renderer.domElement.addEventListener('pointermove', e => {
  if (drag) return; setNdc(e);
  renderer.domElement.style.cursor = ray.intersectObjects(model.children.filter(m => m.visible && m.userData.accId), false).length ? 'grab' : '';
});
window.__addAcc = (type, where) => { if (accs.length >= 2) return; const a = { id: ++accSeq, type, size: 12, rot: 0, x: 0, y: 0 }; place(a, where); accs.push(a); updateAddBtn(); renderAccList(); return rebuild(); };

resize(); rebuild();
$('theme').dispatchEvent(new Event('input'));
window.__topView = () => { const bx = new THREE.Box3().setFromObject(model), c = bx.getCenter(new THREE.Vector3()); camera.position.set(c.x, c.y - 1, bx.getSize(new THREE.Vector3()).x * 1.05 + 10); controls.target.copy(c); controls.update(); };
// diagnostik: jumlah bagian terpisah pada alas cetak (harus 1 agar semuanya menyatu)
window.__zRanges = () => model.children.filter(m => !m.userData.dup).map(m => { m.geometry.computeBoundingBox(); const b = m.geometry.boundingBox; return [+(b.max.x - b.min.x).toFixed(1), +(b.max.y - b.min.y).toFixed(1), +b.min.z.toFixed(2), +b.max.z.toFixed(2)]; });
window.__components = () => {
  const comps = outerComponents(model.children.filter(m => !m.userData.dup).map(m => ({ geo: m.geometry, x: m.position.x, y: m.position.y })));
  window.__compBoxes = comps.map(c => { const xs = c.pts.map(v => v.X / 1000), ys = c.pts.map(v => v.Y / 1000); return [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)].map(v => +v.toFixed(1)); });
  return comps.length;
};
window.__ecomps = mm => { const c = compsOf(footprintPolys(model.children.filter(m => !m.userData.dup).map(m => ({ geo: m.geometry, x: m.position.x, y: m.position.y }))), mm * 1000, 1.5); window.__ecBoxes = c.map(k => { const xs = k.pts.map(v => v.X / 1000), ys = k.pts.map(v => v.Y / 1000); return [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)].map(v => +v.toFixed(1)); }); return c.length; };
window.__lowOnly = () => model.children.forEach(m => { if (m.userData.dup) m.visible = false; });
window.__fp = (mm) => { const polys = footprintPolys(model.children.filter(m => !m.userData.dup).map(m => ({ geo: m.geometry, x: m.position.x, y: m.position.y }))); const u = unionPaths(polys); let e = u; if (mm > 0) { const co = new ClipperLib.ClipperOffset(2, 250); e = []; co.AddPaths(u, ClipperLib.JoinType.jtMiter, ClipperLib.EndType.etClosedPolygon); co.Execute(e, -mm * 1000); } return e.map(pa => pa.map(q => [q.X / 1000, q.Y / 1000])); };
window.__triArea = () => model.children.filter(m => !m.userData.dup).map(m => { const geo = m.geometry, pos = geo.attributes.position, idx = geo.index, n = idx ? idx.count : pos.count; let A = 0; for (let i = 0; i < n; i += 3) { const k = j => idx ? idx.getX(i + j) : i + j; const P = j => [pos.getX(k(j)), pos.getY(k(j)), pos.getZ(k(j))]; const a = P(0), b = P(1), c = P(2); if ([a, b, c].every(q => Math.abs(q[2]) < 1e-4)) A += Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])) / 2; } return +A.toFixed(1); });
window.__ready = () => seq > 0 && model.children.length > 0;
window.__stl = () => { const s = makeStl(); return s.blob.size; };
