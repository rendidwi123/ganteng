#!/bin/sh
# Menghasilkan satu file mandiri: dist/namekey.html (bisa dibuka dengan klik dua kali, tanpa server)
set -e
cd "$(dirname "$0")"
python3 tools-gen-fontdata.py
mkdir -p dist
${ESBUILD:-npx --yes esbuild@0.24} app.js --bundle --minify --format=iife --external:fs --outfile=dist/app.bundle.js
python3 - <<'PY'
h = open('index.html').read()
js = open('dist/app.bundle.js').read().replace('</script', '<\\/script')
h = h.replace('<script type="module" src="app.js"></script>', '<script>' + js + '</script>')
import base64, os, mimetypes
for q in ('qris.png', 'qris.jpg', 'qris.jpeg', 'qris.webp'):
    if os.path.exists(q):   # sematkan QRIS agar file mandiri tetap menampilkannya
        mime = mimetypes.guess_type(q)[0]
        h = h.replace('src="qris.png"', 'src="data:%s;base64,%s"' % (mime, base64.b64encode(open(q, 'rb').read()).decode()))
        break
open('dist/namekey.html', 'w').write(h)
PY
rm dist/app.bundle.js
echo "Selesai: dist/namekey.html"
