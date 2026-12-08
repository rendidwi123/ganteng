#!/usr/bin/env python3
"""Membuat fontdata.js: semua font ditanam di kode (tanpa fetch). Jalankan ulang bila menambah font."""
import base64, json, os, sys
here = os.path.dirname(os.path.abspath(__file__))
three = {k: f for k, f in {
  'basic': 'vendor/fonts/helvetiker_bold.typeface.json', 'elegant': 'vendor/fonts/gentilis_bold.typeface.json',
  'super': 'vendor/fonts/optimer_bold.typeface.json', 'playful': 'vendor/fonts/droid_serif_bold.typeface.json',
  'clean': 'vendor/fonts/droid_sans_bold.typeface.json'}.items()}
man = json.load(open(os.path.join(here, 'fonts/manifest.json')))
out = ['// DIHASILKAN OTOMATIS oleh tools-gen-fontdata.py — jangan edit manual', 'export const THREE_FONTS = {']
for k, f in three.items():
    out.append(f'  {json.dumps(k)}: {json.dumps(json.load(open(os.path.join(here, f))), separators=(",", ":"))},')
out.append('};\nexport const TTF_FONTS = [')
for m in man:
    b = base64.b64encode(open(os.path.join(here, 'fonts', m['file']), 'rb').read()).decode()
    out.append(f'  {{ name: {json.dumps(m["name"])}, solid: {m.get("solid", 0)}, b64: "{b}" }},')
out.append('];\n')
open(os.path.join(here, 'fontdata.js'), 'w').write('\n'.join(out))
print('ok', os.path.getsize(os.path.join(here, 'fontdata.js')) // 1024, 'KB')
