// Teks 3D dari font TTF/OTF memakai opentype.js
import * as THREE from './vendor/three.module.js';
import { mergeGeometries } from './vendor/BufferGeometryUtils.js';
import opentype from './vendor/opentype.module.js';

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

/** Tinggi huruf kapital = size (mm). Pojok kiri-bawah di (0,0), dasar Z=0. */
export function buildOT(font, text, size, depth, spacing, bev) {
  const cap = (font.tables.os2 && font.tables.os2.sCapHeight) || font.unitsPerEm * 0.7;
  const fs = size / (cap / font.unitsPerEm);
  const gap = spacing * size / 6;
  const bevOn = bev > 0;
  const parts = [];
  let x = 0;
  for (const ch of text) {
    const gl = font.charToGlyph(ch);
    const adv = font.getAdvanceWidth(ch, fs);
    const shapes = glyphShapes(gl.getPath(x, 0, fs));
    if (shapes.length) {
      const g = new THREE.ExtrudeGeometry(shapes, {
        depth: Math.max(0.2, depth - 2 * bev), curveSegments: 10,
        bevelEnabled: bevOn, bevelThickness: bev, bevelSize: bev * 0.8, bevelSegments: 2,
      });
      g.deleteAttribute('uv'); parts.push(g);
    }
    x += adv + gap;
  }
  if (!parts.length) return null;
  const m = mergeGeometries(parts.map(p => p.index ? p.toNonIndexed() : p), false);
  parts.forEach(p => p.dispose());
  m.computeBoundingBox(); const b = m.boundingBox;
  m.translate(-b.min.x, -b.min.y, -b.min.z);
  return m;
}
