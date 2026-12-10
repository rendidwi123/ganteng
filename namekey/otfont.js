// Teks 3D dari font TTF/OTF memakai opentype.js
import * as THREE from './vendor/three.module.js';
import { mergeGeometries } from './vendor/BufferGeometryUtils.js';
import opentype from './vendor/opentype.module.js';
import ClipperLib from './vendor/clipper.module.js';

export function parseFont(buf) { return opentype.parse(buf); }

function glyphShapes(path) {
  const sp = new THREE.ShapePath();
  let open = false;
  for (const c of path.commands) {
    if (c.type === 'M') { if (open) sp.currentPath.closePath(); sp.moveTo(c.x, -c.y); open = true; }
    else if (c.type === 'L') sp.lineTo(c.x, -c.y);
    else if (c.type === 'Q') sp.quadraticCurveTo(c.x1, -c.y1, c.x, -c.y);
    else if (c.type === 'C') sp.bezierCurveTo(c.x1, -c.y1, c.x2, -c.y2, c.x, -c.y);
    else if (c.type === 'Z') { sp.currentPath.closePath(); open = false; }
  }
  if (open) sp.currentPath.closePath();
  return sp.toShapes(false);
}

// ---- "solidify": tebalkan garis tipis, tutup lubang/celah kecil, buang pulau kecil yang tidak menempel pelat ----
const SC = 1000;                                       // mm -> unit integer Clipper
function flatten(path, steps = 10) {
  const polys = []; let cur = null, px = 0, py = 0;
  for (const c of path.commands) {
    if (c.type === 'M') { cur = [{ X: c.x * SC, Y: -c.y * SC }]; polys.push(cur); px = c.x; py = c.y; }
    else if (c.type === 'L') { cur.push({ X: c.x * SC, Y: -c.y * SC }); px = c.x; py = c.y; }
    else if (c.type === 'Q') { for (let i = 1; i <= steps; i++) { const t = i / steps, u = 1 - t; cur.push({ X: (u * u * px + 2 * u * t * c.x1 + t * t * c.x) * SC, Y: -(u * u * py + 2 * u * t * c.y1 + t * t * c.y) * SC }); } px = c.x; py = c.y; }
    else if (c.type === 'C') { for (let i = 1; i <= steps; i++) { const t = i / steps, u = 1 - t; cur.push({ X: (u * u * u * px + 3 * u * u * t * c.x1 + 3 * u * t * t * c.x2 + t * t * t * c.x) * SC, Y: -(u * u * u * py + 3 * u * u * t * c.y1 + 3 * u * t * t * c.y2 + t * t * t * c.y) * SC }); } px = c.x; py = c.y; }
  }
  return polys.filter(p => p.length > 2);
}
const area = p => Math.abs(ClipperLib.Clipper.Area(p)) / (SC * SC);
const toPath = pts => { const p = new THREE.Path(); pts.forEach((q, i) => i ? p.lineTo(q.X / SC, q.Y / SC) : p.moveTo(q.X / SC, q.Y / SC)); p.closePath(); return p; };

function solidShapes(path, r, minHole) {
  const polys = flatten(path);
  if (!polys.length) return [];
  const c = new ClipperLib.Clipper(); c.AddPaths(polys, ClipperLib.PolyType.ptSubject, true);
  const u = new ClipperLib.Paths(); c.Execute(ClipperLib.ClipType.ctUnion, u, ClipperLib.PolyFillType.pftNonZero, ClipperLib.PolyFillType.pftNonZero);
  const tree = new ClipperLib.PolyTree();
  if (r > 0) {
    const co = new ClipperLib.ClipperOffset(2, 0.25 * SC / 10);
    co.AddPaths(u, ClipperLib.JoinType.jtRound, ClipperLib.EndType.etClosedPolygon);
    co.Execute(tree, r * SC);
  } else {   // hanya normalisasi arah kontur (lubang vs badan) tanpa menebalkan
    const c2 = new ClipperLib.Clipper(); c2.AddPaths(polys, ClipperLib.PolyType.ptSubject, true);
    c2.Execute(ClipperLib.ClipType.ctUnion, tree, ClipperLib.PolyFillType.pftNonZero, ClipperLib.PolyFillType.pftNonZero);
  }
  const out = [];
  const walk = (node, depth) => {
    for (const n of node.Childs()) {
      const pts = n.Contour(), isHole = n.IsHole();
      if (!isHole) {
        // pulau (di dalam lubang, depth>=2) hanya dipertahankan bila menyentuh area pelat
        const keepIsland = depth < 2 || area(pts) > 0.6;   // ornamen dipertahankan
        if (!keepIsland) continue;
        const shape = new THREE.Shape(); toPath(pts).getPoints().forEach((q, i) => i ? shape.lineTo(q.x, q.y) : shape.moveTo(q.x, q.y)); shape.closePath();
        for (const h of n.Childs()) if (h.IsHole() && area(h.Contour()) >= minHole) shape.holes.push(toPath(h.Contour()));
        out.push(shape);
      }
      walk(n, depth + 1);
    }
  };
  walk(tree, 0);
  return out;
}

/** Tinggi huruf kapital = size (mm). Pojok kiri-bawah di (0,0), dasar Z=0. */
export function buildOT(font, text, size, depth, spacing, bev, solid = 0) {
  const cap = (font.tables.os2 && font.tables.os2.sCapHeight) || font.unitsPerEm * 0.7;
  const fs = size / (cap / font.unitsPerEm);
  const gap = spacing * size / 6;
  const bevOn = bev > 0;
  const parts = [], cells = [], glyphs = [];
  let x = 0;
  for (const ch of text) {
    const gl = font.charToGlyph(ch);
    const adv = font.getAdvanceWidth(ch, fs);
    const gp = gl.getPath(x, 0, fs);
    const shapes = solidShapes(gp, solid, 1.0);   // selalu lewat Clipper: arah kontur font OTF/TTF berbeda-beda
    if (shapes.length) {
      const g = new THREE.ExtrudeGeometry(shapes, {
        depth: Math.max(0.2, depth - 2 * bev), curveSegments: 10,
        bevelEnabled: bevOn, bevelThickness: bev, bevelSize: bev * 0.8, bevelSegments: 2,
      });
      g.deleteAttribute('uv'); g.computeBoundingBox(); cells.push([g.boundingBox.min.x, g.boundingBox.max.x]); {
        const pos = g.attributes.position, z0 = g.boundingBox.min.z, polys = [];
        for (let i = 0; i + 2 < pos.count; i += 3) {
          if (Math.abs(pos.getZ(i) - z0) > 1e-4 || Math.abs(pos.getZ(i + 1) - z0) > 1e-4 || Math.abs(pos.getZ(i + 2) - z0) > 1e-4) continue;
          polys.push([[pos.getX(i), pos.getY(i)], [pos.getX(i + 1), pos.getY(i + 1)], [pos.getX(i + 2), pos.getY(i + 2)]]);
        }
        glyphs.push({ polys });
      }
      parts.push(g);
    }
    x += adv + gap;
  }
  if (!parts.length) return null;
  const m = mergeGeometries(parts.map(p => p.index ? p.toNonIndexed() : p), false);
  parts.forEach(p => p.dispose());
  m.computeBoundingBox(); const b = { min: m.boundingBox.min.clone() };   // salinan: boundingBox ikut berubah setelah translate
  m.translate(-b.min.x, -b.min.y, -b.min.z);
  m.userData.cells = cells.map(c => [c[0] - b.min.x, c[1] - b.min.x]);
  m.userData.glyphs = glyphs.map(gl => ({ polys: gl.polys.map(poly => poly.map(q => [q[0] - b.min.x, q[1] - b.min.y])) }));   // alas nyata tiap huruf (untuk menyatukan celah stensil di 5 mm bawah)   // rentang x tiap huruf (untuk menjaga celah hanya ditutup di dalam huruf yang sama)
  return m;
}
