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
open('dist/namekey.html', 'w').write(h)
PY
rm dist/app.bundle.js
echo "Selesai: dist/namekey.html"
