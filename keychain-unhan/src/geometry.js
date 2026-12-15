// Pembentuk geometri gantungan kunci (satuan mm). Sumbu: X kanan, Y atas, Z ke arah penonton.
import * as THREE from 'three';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';
import ClipperLib from 'clipper-lib';
import fontJson from './fonts/helvetiker_bold.typeface.json';

const font = new FontLoader().parse(fontJson);
const K = 1000; // skala integer Clipper

// ---------- Pangkat (jumlah strip emas di pundak) ----------
// CATATAN: jumlah strip hanyalah penanda sementara, sesuaikan dengan tanda pangkat asli.
export const RANKS = [
  { id: 'prajurit', label: 'Prajurit Kadet', stripes: 1 },
  { id: 'kopral', label: 'Kopral Kadet', stripes: 2 },
  { id: 'sersan', label: 'Sersan Kadet', stripes: 3 },
  { id: 'sermadua', label: 'Sersan Mayor Dua Kadet', stripes: 4 },
  { id: 'sermasatu', label: 'Sersan Mayor Satu Kadet', stripes: 5 },
];

// ---------- Helper Clipper ----------
const P = (pts) => {
  let path = pts.map((p) => ({ X: Math.round(p.x * K), Y: Math.round(p.y * K) }));
  if (!ClipperLib.Clipper.Orientation(path)) path.reverse();
  return path;
};
const pt = (x, y) => ({ x, y });

function offset(paths, delta) {
  const co = new ClipperLib.ClipperOffset(2, 0.02 * K);
  co.AddPaths(paths, ClipperLib.JoinType.jtRound, ClipperLib.EndType.etClosedPolygon);
  const out = new ClipperLib.Paths();
  co.Execute(out, delta * K);
  return out;
}
function bool(type, subj, clip) {
  const c = new ClipperLib.Clipper();
  c.AddPaths(subj, ClipperLib.PolyType.ptSubject, true);
  c.AddPaths(clip, ClipperLib.PolyType.ptClip, true);
  const out = new ClipperLib.Paths();
  c.Execute(type, out, ClipperLib.PolyFillType.pftNonZero, ClipperLib.PolyFillType.pftNonZero);
  return out;
}
const union = (a, b) => bool(ClipperLib.ClipType.ctUnion, a, b);
const inter = (a, b) => bool(ClipperLib.ClipType.ctIntersection, a, b);
const diff = (a, b) => bool(ClipperLib.ClipType.ctDifference, a, b);
const round = (paths, r) => offset(offset(paths, -r), r);

function circle(cx, cy, r, n = 48) {
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return pt(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
  });
}
const rect = (cx, cy, w, h) => [
  pt(cx - w / 2, cy - h / 2), pt(cx + w / 2, cy - h / 2),
  pt(cx + w / 2, cy + h / 2), pt(cx - w / 2, cy + h / 2),
];
function pointInPath(p, path) {
  let inside = false;
  for (let i = 0, j = path.length - 1; i < path.length; j = i++) {
    const a = path[i], b = path[j];
    if ((a.Y > p.Y) !== (b.Y > p.Y) && p.X < ((b.X - a.X) * (p.Y - a.Y)) / (b.Y - a.Y) + a.X) inside = !inside;
  }
  return inside;
}
function toShapes(paths) {
  const outers = paths.filter((p) => ClipperLib.Clipper.Orientation(p));
  const holes = paths.filter((p) => !ClipperLib.Clipper.Orientation(p));
  const v = (p) => p.map((q) => new THREE.Vector2(q.X / K, q.Y / K));
  const shapes = outers.map((o) => ({ shape: new THREE.Shape(v(o)), path: o }));
  holes.forEach((h) => {
    const host = shapes.find((s) => pointInPath(h[0], s.path));
    if (host) host.shape.holes.push(new THREE.Path(v(h)));
  });
  return shapes.map((s) => s.shape);
}
function extrude(paths, z, depth) {
  if (!paths.length || depth <= 0) return null;
  const shapes = toShapes(paths);
  if (!shapes.length) return null;
  const g = new THREE.ExtrudeGeometry(shapes, { depth, bevelEnabled: false, curveSegments: 8 });
  g.translate(0, 0, z);
  return g;
}
const mirrorX = (paths) => paths.map((p) => p.map((q) => ({ X: -q.X, Y: q.Y })).reverse());

// ---------- Bentuk kaos / kemeja ----------
const NECK_BEZIER = (() => {
  const pts = [];
  for (let i = 0; i <= 16; i++) {
    const t = i / 16;
    const x = 6 * (1 - t) ** 2 + 0 * 2 * t * (1 - t) + -6 * t * t;
    const y = 26 * (1 - t) ** 2 + 12 * 2 * t * (1 - t) + 26 * t * t;
    pts.push(pt(x, y));
  }
  return pts; // dari (6,26) ke (-6,26)
})();

const SHIRT_POLY = [
  pt(-6, 26), pt(-19, 22), pt(-28, 11), pt(-21, 6.5), pt(-16.5, 10.5),
  pt(-16.5, -26), pt(16.5, -26), pt(16.5, 10.5), pt(21, 6.5), pt(28, 11), pt(19, 22),
  ...NECK_BEZIER,
];
export const BASE_WIDTH = 56 + 3.2;

// Koordinat lokal pundak kiri: u di sepanjang garis bahu dari leher, v ke dalam badan.
const NECK = pt(-6, 26);
const SH_VEC = { x: -13, y: -4 };
const SH_LEN = Math.hypot(SH_VEC.x, SH_VEC.y);
const D = pt(SH_VEC.x / SH_LEN, SH_VEC.y / SH_LEN);
const N = pt(-D.y, D.x);
const local = (u, v) => pt(NECK.x + u * D.x + v * N.x, NECK.y + u * D.y + v * N.y);
const localRect = (u0, u1, v0, v1) => [local(u0, v0), local(u1, v0), local(u1, v1), local(u0, v1)];

// ---------- Teks ----------
function textGeometry(str, cx, cy, maxW, maxH, z, depth) {
  const text = (str || '').trim().toUpperCase();
  if (!text) return null;
  const shapes = font.generateShapes(text, 10);
  if (!shapes.length) return null;
  const g = new THREE.ExtrudeGeometry(shapes, { depth, bevelEnabled: false, curveSegments: 5 });
  g.computeBoundingBox();
  const b = g.boundingBox;
  const bw = b.max.x - b.min.x, bh = b.max.y - b.min.y;
  g.translate(-(b.min.x + b.max.x) / 2, -(b.min.y + b.max.y) / 2, -b.min.z);
  const s = Math.min(maxW / bw, maxH / bh);
  g.scale(s, s, 1);
  g.translate(cx, cy, z);
  return g;
}

// ---------- Rakit semua bagian ----------
// Mengembalikan [{ key, label, color, geometry }]
export function buildParts(opt) {
  const { name, extra, rankId, layers: L, width, showPockets, showCollar, showRank } = opt;
  const rank = RANKS.find((r) => r.id === rankId) || RANKS[0];
  const zShirt = L.base, zDet = zShirt + L.shirt, zTop = zDet + L.detail;
  const parts = [];
  const add = (key, label, color, g) => { if (g) parts.push({ key, label, color, geometry: g }); };

  const shirt = round([P(SHIRT_POLY)], 0.6);

  // Alas + lubang gantungan
  let base = offset(shirt, 1.6);
  base = union(base, [P([...NECK_BEZIER]), P(circle(0, 29, 4.1))]);
  base = diff(base, [P(circle(0, 29, 1.9))]);
  add('base', 'Alas', 'base', extrude(base, 0, L.base));

  // Badan baju
  add('shirt', 'Baju', 'shirt', extrude(shirt, zShirt, L.shirt));

  // Kerah
  if (showCollar) {
    const flapL = P([pt(-6.3, 26.2), pt(0, 19.3), pt(0, 14), pt(-8.2, 19.2), pt(-9.4, 23.8)]);
    const flaps = inter([flapL, ...mirrorX([flapL])], shirt);
    add('collar', 'Kerah', 'trim', extrude(flaps, zDet, L.detail));
  }

  // Saku dada
  if (showPockets) {
    const frames = [-8.3, 8.3].flatMap((cx) => {
      const r = rect(cx, -4, 10, 8);
      return diff(offset([P(r)], 0.35), offset([P(r)], -0.35));
    });
    add('pockets', 'Saku', 'trim', extrude(frames, zDet, L.detail));
  }

  // Pundak (epaulet) + strip pangkat
  const epL = P(localRect(3.4, 13.1, 0.35, 5.0));
  const epaulet = inter([epL, ...mirrorX([epL])], shirt);
  add('epaulet', 'Pundak', 'epaulet', extrude(epaulet, zDet, L.detail));

  if (showRank && rank.stripes > 0) {
    const w = 0.9, gap = 0.7, n = rank.stripes;
    const span = n * w + (n - 1) * gap;
    const start = 8.25 - span / 2;
    const sl = Array.from({ length: n }, (_, i) =>
      P(localRect(start + i * (w + gap), start + i * (w + gap) + w, 0.9, 4.45)));
    const stripes = inter([...sl, ...mirrorX(sl)], epaulet);
    add('rank', 'Strip pangkat', 'rank', extrude(stripes, zTop, L.top));
  }

  // Papan nama
  const tagCy = 9.5;
  const tag = offset([P(rect(0, tagCy, 25 - 1.6, 7 - 1.6))], 0.8);
  const hasName = (name || '').trim().length > 0;
  if (hasName) {
    add('tag', 'Papan nama', 'tag', extrude(tag, zDet, L.detail));
    add('nameText', 'Teks nama', 'nameText',
      textGeometry(name, 0, tagCy, 22, 4.2, zTop, L.top));
  }

  // Teks tambahan (angkatan / NRP / dll.)
  add('extraText', 'Teks tambahan', 'extraText',
    textGeometry(extra, 0, -17, 24, 8, zDet, L.detail));

  // Skala lebar total (XY saja; ketebalan tetap dalam mm)
  const k = width / BASE_WIDTH;
  if (Math.abs(k - 1) > 1e-6) parts.forEach((p) => p.geometry.scale(k, k, 1));
  return parts;
}
