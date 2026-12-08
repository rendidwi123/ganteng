// Aksesoris 2D (tinggi ≈ 1, berpusat di 0) → di-extrude jadi 3D
import * as THREE from './vendor/three.module.js';
import { mergeGeometries } from './vendor/BufferGeometryUtils.js';

const P = (pts) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); s.closePath(); return s; };
const ell = (cx, cy, rx, ry, rot = 0) => { const s = new THREE.Shape(); s.absellipse(cx, cy, rx, ry, 0, Math.PI * 2, false, rot); return s; };
const hole = (s, path) => { s.holes.push(path); return s; };
const circH = (cx, cy, r) => { const p = new THREE.Path(); p.absarc(cx, cy, r, 0, Math.PI * 2, true); return p; };
const rectH = (x0, y0, x1, y1) => { const p = new THREE.Path(); p.moveTo(x0, y0); p.lineTo(x0, y1); p.lineTo(x1, y1); p.lineTo(x1, y0); p.closePath(); return p; };
const quad = (x1, y1, x2, y2, w) => { const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = -dy / L * w / 2, ny = dx / L * w / 2; return P([[x1 + nx, y1 + ny], [x2 + nx, y2 + ny], [x2 - nx, y2 - ny], [x1 - nx, y1 - ny]]); };
const rrect = (x0, y0, x1, y1, r) => { const s = new THREE.Shape(); s.moveTo(x0 + r, y0); s.lineTo(x1 - r, y0); s.quadraticCurveTo(x1, y0, x1, y0 + r); s.lineTo(x1, y1 - r); s.quadraticCurveTo(x1, y1, x1 - r, y1); s.lineTo(x0 + r, y1); s.quadraticCurveTo(x0, y1, x0, y1 - r); s.lineTo(x0, y0 + r); s.quadraticCurveTo(x0, y0, x0 + r, y0); return s; };
const starPts = (R, r, n = 5, off = Math.PI / 2) => Array.from({ length: n * 2 }, (_, i) => { const a = off + i * Math.PI / n, k = i % 2 ? r : R; return [Math.cos(a) * k, Math.sin(a) * k]; });
const arcStrip = (cx, cy, r, w, a0, a1, n = 24) => { const o = [], i = []; for (let k = 0; k <= n; k++) { const a = a0 + (a1 - a0) * k / n; o.push([cx + Math.cos(a) * (r + w / 2), cy + Math.sin(a) * (r + w / 2)]); i.push([cx + Math.cos(a) * (r - w / 2), cy + Math.sin(a) * (r - w / 2)]); } return P([...o, ...i.reverse()]); };

function flower(n, layers) {
  const out = [];
  for (let L = 0; L < layers; L++) {
    const k = L ? 0.62 : 1, off = L ? Math.PI / n : 0;
    for (let i = 0; i < n; i++) { const a = off + i * 2 * Math.PI / n; out.push(ell(Math.cos(a) * .27 * k, Math.sin(a) * .27 * k, .2 * k, .13 * k, a)); }
  }
  out.push(ell(0, 0, .13, .13)); return out;
}

function crescent() {
  const c2 = [0.2, 0], r1 = 0.5, r2 = 0.42, outer = [], inner = [];
  for (let a = 0; a < Math.PI * 2; a += 0.02) {
    const p = [Math.cos(a) * r1, Math.sin(a) * r1];
    if (Math.hypot(p[0] - c2[0], p[1] - c2[1]) >= r2) outer.push(p);     // sisi luar (kiri), urut top→bottom
    const q = [c2[0] + Math.cos(a) * r2, c2[1] + Math.sin(a) * r2];
    if (Math.hypot(q[0], q[1]) <= r1) inner.push(q);                       // sisi dalam, urut top→bottom lewat kiri
  }
  return [P([...outer, ...inner.reverse()])];
}

export const ACC = {
  heart: ['Hati', () => { const s = new THREE.Shape(); s.moveTo(0, -.5); s.bezierCurveTo(-.15, -.35, -.5, -.1, -.5, .15); s.bezierCurveTo(-.5, .4, -.2, .5, 0, .3); s.bezierCurveTo(.2, .5, .5, .4, .5, .15); s.bezierCurveTo(.5, -.1, .15, -.35, 0, -.5); return [s]; }],
  star: ['Bintang', () => [P(starPts(.5, .2))]],
  flower6: ['Bunga 6 kelopak', () => flower(6, 1)],
  flower5: ['Bunga 5 kelopak', () => flower(5, 1)],
  rose: ['Mawar (berlapis)', () => flower(7, 2)],
  bow: ['Pita (bow)', () => [P([[-.05, .03], [-.5, .3], [-.5, -.3], [-.05, -.03]]), P([[.05, .03], [.5, .3], [.5, -.3], [.05, -.03]]), ell(0, 0, .1, .1), P([[-.08, -.05], [-.32, -.5], [-.12, -.42], [0, -.1]]), P([[.08, -.05], [.32, -.5], [.12, -.42], [0, -.1]])]],
  ribbon: ['Pita pengenal', () => [hole(ell(0, .28, .22, .22), circH(0, .28, .1)), quad(0, .12, -.26, -.5, .16), quad(0, .12, .26, -.5, .16)]],
  ribbonbar: ['Pita pangkat', () => [hole(hole(rrect(-.7, -.25, .7, .25, .03), rectH(-.4, -.17, -.34, .17)), rectH(.34, -.17, .4, .17))]],
  bullet: ['Peluru', () => { const s = new THREE.Shape(); s.moveTo(-.17, -.42); s.lineTo(-.17, .02); s.quadraticCurveTo(-.17, .32, 0, .5); s.quadraticCurveTo(.17, .32, .17, .02); s.lineTo(.17, -.42); s.closePath(); hole(s, circH(0, -.31, .045)); return [s, rrect(-.21, -.5, .21, -.4, .02)]; }],
  shield: ['Tameng', () => { const s = new THREE.Shape(); s.moveTo(-.4, .5); s.lineTo(.4, .5); s.lineTo(.4, .05); s.quadraticCurveTo(.4, -.3, 0, -.5); s.quadraticCurveTo(-.4, -.3, -.4, .05); s.closePath(); const h = new THREE.Path(); starPts(.2, .08).reverse().forEach(([x, y], i) => i ? h.lineTo(x, y + .08) : h.moveTo(x, y + .08)); h.closePath(); return [hole(s, h)]; }],
  dogtag: ['Dog tag', () => [hole(rrect(-.4, -.5, .4, .5, .12), circH(0, .36, .06))]],
  chevron: ['Pangkat (chevron)', () => [0.2, 0, -0.2].map(o => P([[-.5, o], [0, o + .28], [.5, o], [.5, o - .12], [0, o + .16], [-.5, o - .12]]))],
  crosshair: ['Crosshair', () => [hole(ell(0, 0, .45, .45), circH(0, 0, .37)), P([[-.03, -.5], [.03, -.5], [.03, .5], [-.03, .5]]), P([[-.5, -.03], [.5, -.03], [.5, .03], [-.5, .03]])]],
  crown: ['Mahkota', () => [P([[-.5, -.35], [-.5, .25], [-.25, 0], [0, .45], [.25, 0], [.5, .25], [.5, -.35]])]],
  moon: ['Bulan sabit', () => crescent()],
  anchor: ['Jangkar', () => [hole(ell(0, .38, .11, .11), circH(0, .38, .05)), quad(0, .28, 0, -.4, .08), quad(-.2, .16, .2, .16, .07), arcStrip(0, -.05, .33, .08, Math.PI * 1.08, Math.PI * 1.92), P([[-.4, -.2], [-.27, -.3], [-.3, -.12]]), P([[.4, -.2], [.27, -.3], [.3, -.12]])]],
  paw: ['Telapak kaki', () => [ell(0, -.12, .24, .2), ell(-.3, .12, .1, .13, .4), ell(-.11, .27, .1, .13, .1), ell(.11, .27, .1, .13, -.1), ell(.3, .12, .1, .13, -.4)]],
};

/** Geometri berpusat di (0,0), Z dari 0..depth, tinggi ≈ size mm. */
export function buildAccessory(key, size, depth, rotDeg) {
  const shapes = ACC[key][1]();
  const parts = shapes.map(s => {
    const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 16 });
    g.deleteAttribute('uv'); return g.index ? g.toNonIndexed() : g;
  });
  const g = mergeGeometries(parts, false);
  parts.forEach(p => p.dispose());
  g.scale(size, size, 1);
  g.rotateZ(rotDeg * Math.PI / 180);
  return g;
}

/** Bentuk pangkal gantungan (tab) dengan lubang. Mengembalikan {geo, hole:[x,y]} (mm, belum diposisikan). */
export function tabGeometry(kind, ringd, Ri, depth) {
  const circ = (cx, cy, r) => { const s = new THREE.Shape(); s.absarc(cx, cy, r, 0, Math.PI * 2, false); return s; };
  const bulletBody = () => { const s = new THREE.Shape(); s.moveTo(-.17, -.42); s.lineTo(-.17, .02); s.quadraticCurveTo(-.17, .32, 0, .5); s.quadraticCurveTo(.17, .32, .17, .02); s.lineTo(.17, -.42); s.closePath(); return s; };
  const shieldBody = () => { const s = new THREE.Shape(); s.moveTo(-.4, .5); s.lineTo(.4, .5); s.lineTo(.4, .05); s.quadraticCurveTo(.4, -.3, 0, -.5); s.quadraticCurveTo(-.4, -.3, -.4, .05); s.closePath(); return s; };
  const spec = {
    round:  { S: ringd,        shapes: () => [circ(0, 0, .5)],               hole: [0, 0],    rot: 0 },
    star:   { S: ringd * 1.25, shapes: () => [P(starPts(.5, .25))],          hole: [0, 0],    rot: 0 },
    heart:  { S: ringd * 1.2,  shapes: () => [ACC.heart[1]()[0]],            hole: [0, .08],  rot: 0 },
    shield: { S: ringd * 1.25, shapes: () => [shieldBody()],                 hole: [0, .15],  rot: 0 },
    bullet: { S: ringd * 1.5,  shapes: () => [bulletBody(), rrect(-.21, -.5, .21, -.4, .02)], hole: [0, -.2], rot: 90 },
  }[kind] || null;
  const sp = spec || { S: ringd, shapes: () => [circ(0, 0, .5)], hole: [0, 0], rot: 0 };
  const shapes = sp.shapes();
  shapes[0].holes.push(circH(sp.hole[0], sp.hole[1], Ri / sp.S));
  const parts = shapes.map(s => { const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 32 }); g.deleteAttribute('uv'); return g.index ? g.toNonIndexed() : g; });
  const geo = mergeGeometries(parts, false); parts.forEach(p => p.dispose());
  geo.scale(sp.S, sp.S, 1);
  const a = sp.rot * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
  geo.rotateZ(a);
  const hx = sp.hole[0] * sp.S, hy = sp.hole[1] * sp.S;
  return { geo, hole: [hx * c - hy * s, hx * s + hy * c] };
}
