# Desainer Gantungan Kunci PDH Unhan RI

Aplikasi web lokal untuk mendesain gantungan kunci berbentuk baju PDH, lalu mengekspornya ke STL untuk cetak 3D multi-warna.

## Menjalankan
Buka `index.html` di browser (klik dua kali). Tidak perlu server atau internet.

## Mengubah kode
```bash
cd keychain-unhan
npm install
npm run build   # menghasilkan dist/app.js
```

## Ekspor
- **STL per warna (ZIP)**: satu STL per bagian (alas, baju, kerah, saku, pundak, strip pangkat, papan nama, teks). Semua memakai koordinat yang sama, jadi impor sekaligus ke slicer sebagai satu objek lalu beri filamen per bagian.
- **STL gabungan** dan **PNG** juga tersedia.

## Pangkat
Daftar pangkat ada di `RANKS` pada `src/geometry.js`. Jumlah strip emas saat ini hanya penanda sementara.
