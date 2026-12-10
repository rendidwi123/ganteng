// Font stensil militer: tiap huruf = kumpulan garis (grid 3 x 5, garis tengah) lalu di-extrude.
import * as THREE from './vendor/three.module.js';
import { mergeGeometries } from './vendor/BufferGeometryUtils.js';

const G = {
  A: [[[0,0],[0,4],[1,5],[2,5],[3,4],[3,0]], [[0,2.3],[3,2.3]]],
  B: [[[0,0],[0,5],[2,5],[3,4.2],[3,3.3],[2,2.5],[0,2.5]], [[2,2.5],[3,1.7],[3,0.8],[2,0],[0,0]]],
  C: [[[3,4],[2,5],[1,5],[0,4],[0,1],[1,0],[2,0],[3,1]]],
  D: [[[0,2.9],[0,5],[2,5],[3,4],[3,2.9]], [[3,2.1],[3,1],[2,0],[0,0],[0,2.1]]],
  E: [[[3,5],[0,5],[0,0],[3,0]], [[0,2.5],[2.5,2.5]]],
  F: [[[3,5],[0,5],[0,0]], [[0,2.5],[2.5,2.5]]],
  G: [[[3,4],[2,5],[1,5],[0,4],[0,1],[1,0],[2,0],[3,1],[3,2.3],[1.6,2.3]]],
  H: [[[0,0],[0,5]], [[3,0],[3,5]], [[0,2.5],[3,2.5]]],
  I: [[[0.5,5],[2.5,5]], [[1.5,5],[1.5,0]], [[0.5,0],[2.5,0]]],
  J: [[[0,1],[1,0],[2,0],[3,1],[3,5]]],
  K: [[[0,0],[0,5]], [[3,5],[0.4,2.5],[3,0]]],
  L: [[[0,5],[0,0],[3,0]]],
  M: [[[0,0],[0,5],[1.5,3.2],[3,5],[3,0]]],
  N: [[[0,0],[0,5],[3,0],[3,5]]],
  O: [[[0,2.9],[0,4],[1,5],[2,5],[3,4],[3,2.9]], [[3,2.1],[3,1],[2,0],[1,0],[0,1],[0,2.1]]],
  P: [[[0,0],[0,5],[2,5],[3,4],[3,3.4],[2,2.5],[0,2.5]]],
  Q: [[[0,2.9],[0,4],[1,5],[2,5],[3,4],[3,2.9]], [[3,2.1],[3,1],[2,0],[1,0],[0,1],[0,2.1]], [[2,1.2],[3.2,-0.2]]],
  R: [[[0,0],[0,5],[2,5],[3,4],[3,3.4],[2,2.5],[0,2.5]], [[1.3,2.5],[3,0]]],
  S: [[[3,4],[2,5],[1,5],[0,4],[0,3.4],[1,2.5],[2,2.5],[3,1.6],[3,1],[2,0],[1,0],[0,1]]],
  T: [[[0,5],[3,5]], [[1.5,5],[1.5,0]]],
  U: [[[0,5],[0,1],[1,0],[2,0],[3,1],[3,5]]],
  V: [[[0,5],[1.5,0],[3,5]]],
  W: [[[0,5],[0.7,0],[1.5,2.2],[2.3,0],[3,5]]],
  X: [[[0,5],[3,0]], [[0,0],[3,5]]],
  Y: [[[0,5],[1.5,2.5],[3,5]], [[1.5,2.5],[1.5,0]]],
  Z: [[[0,5],[3,5],[0,0],[3,0]]],
  '0': [[[0,2.9],[0,4],[1,5],[2,5],[3,4],[3,2.9]], [[3,2.1],[3,1],[2,0],[1,0],[0,1],[0,2.1]], [[1,1.6],[2,3.4]]],
  '1': [[[0.5,4],[1.5,5],[1.5,0]], [[0.5,0],[2.5,0]]],
  '2': [[[0,4],[1,5],[2,5],[3,4],[3,3.3],[0,1.2],[0,0],[3,0]]],
  '3': [[[0,5],[3,5],[3,0],[0,0]], [[1,2.5],[3,2.5]]],
  '4': [[[0,5],[0,2.5],[3,2.5]], [[2.3,5],[2.3,0]]],
  '5': [[[3,5],[0,5],[0,2.7],[2,2.7],[3,2],[3,1],[2,0],[0,0]]],
  '6': [[[3,5],[1,5],[0,4],[0,1],[1,0],[2,0],[3,1],[3,2],[2,2.7],[0,2.7]]],
  '7': [[[0,5],[3,5],[3,4],[1.2,0]]],
  '8': [[[0,1],[0,4],[1,5],[2,5],[3,4],[3,1],[2,0],[1,0],[0,1]], [[0,2.5],[3,2.5]]],
  '9': [[[0,0],[2,0],[3,1],[3,4],[2,5],[1,5],[0,4],[0,3],[1,2.3],[3,2.3]]],
  '-': [[[0.3,2.5],[2.7,2.5]]],
  '.': [[[1.5,0],[1.5,0.8]]],
};

/** Mengembalikan BufferGeometry (satuan mm), pojok kiri-bawah di (0,0,0), tinggi Z = depth. */
export function buildStencil(text, size, depth, spacing = -0.1, stroke = 1.1) {
  const u = size / (5 + stroke);          // 1 unit grid = u mm → tinggi total = size
  const t = stroke * u;
  const parts = [], cells = [], glyphs = [];
  let pen = 0;
  for (const ch of text) {
    if (ch === ' ') { pen += 2.5 * u; continue; }
    const strokes = G[ch];
    if (!strokes) continue;
    cells.push([pen, pen + (3 + stroke) * u]);
    const gl = { pieces: [] }; glyphs.push(gl);
    for (const pl of strokes) {
      const piece = []; gl.pieces.push(piece);
      for (let i = 0; i < pl.length - 1; i++) {
        const [x1, y1] = pl[i], [x2, y2] = pl[i + 1];
        const dx = (x2 - x1) * u, dy = (y2 - y1) * u;
        const len = Math.hypot(dx, dy);
        const ang = Math.atan2(dy, dx);
        const e0 = i > 0 ? t / 2 : 0, e1 = i < pl.length - 2 ? t / 2 : 0;
        // ujung bebas diperpanjang sedikit agar sudut luar tidak kosong, kecuali di celah stensil
        
        const L = len + e0 + e1 + (len === 0 ? t : 0);
        const g = new THREE.BoxGeometry(L, t, depth);
        const mid = (e1 - e0) / 2;                 // geser pusat bila perpanjangan tak simetris
        g.translate(mid, 0, 0);
        g.rotateZ(ang);
        g.translate(pen + (x1 + x2) * u / 2 + t / 2, (y1 + y2) * u / 2 + t / 2, depth / 2);
        g.deleteAttribute('uv');
        { const ca = Math.cos(ang), sa = Math.sin(ang), ox = pen + (x1 + x2) * u / 2 + t / 2, oy = (y1 + y2) * u / 2 + t / 2;
          piece.push([[mid - L / 2, -t / 2], [mid + L / 2, -t / 2], [mid + L / 2, t / 2], [mid - L / 2, t / 2]].map(([px, py]) => [ox + px * ca - py * sa, oy + px * sa + py * ca])); }
        parts.push(g.index ? g.toNonIndexed() : g);
      }
    }
    pen += (3 + stroke + spacing) * u;
  }
  if (!parts.length) return null;
  const merged = mergeGeometries(parts, false);
  parts.forEach(p => p.dispose());
  merged.computeBoundingBox();
  merged.userData.cells = cells.map(c => [c[0] - merged.boundingBox.min.x, c[1] - merged.boundingBox.min.x]);
  { const bx = merged.boundingBox.min.x, by = merged.boundingBox.min.y; merged.userData.glyphs = glyphs.map(gl => ({ pieces: gl.pieces.map(pc => pc.map(poly => poly.map(q => [q[0] - bx, q[1] - by]))) })); }
  merged.translate(-merged.boundingBox.min.x, -merged.boundingBox.min.y, 0);
  return merged;
}
