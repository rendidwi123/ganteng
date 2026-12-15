# Memasang online (laptop + HP) dan kirim STL ke Telegram

Hosting: **Cloudflare Pages** (gratis, bisa dari repo privat). Tidak ada build.

## 1. Buat bot Telegram
1. Di Telegram buka **@BotFather** → `/newbot` → ikuti langkahnya → salin **token** (jangan dibagikan).
2. Buka bot baru Anda, tekan **Start** / kirim pesan apa saja.
3. Dapatkan **chat id**: kirim pesan ke **@userinfobot** (ia membalas dengan `Id: 123456789`).

## 2. Pasang di Cloudflare (alur Workers + Git)
1. dash.cloudflare.com → **Workers & Pages** → **Create application** → **Connect to Git** → pilih repo ini.
2. Di halaman *Set up your application*:
   - **Project name:** `keychain-tag` (harus sama dengan `name` di `wrangler.jsonc`)
   - **Build command:** kosongkan
   - **Deploy command:** `npx wrangler deploy` (bawaan)
   - **Advanced settings → Path:** `/namekey`
   - **API token:** biarkan *Create new token* (otomatis)
   - **Build variables:** lewati (itu hanya untuk saat build, bukan untuk rahasia aplikasi)
3. Pastikan **branch** yang dipilih berisi folder `namekey` (mis. `claude/zen-meitner-e227e9`), lalu **Save and Deploy**.

## 3. Masukkan rahasia (setelah deploy pertama selesai)
Worker `keychain-tag` → **Settings** → **Variables and Secrets** → **Add**, tipe **Secret**:
- `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`
- (`ACCESS_CODE` tidak dipakai lagi; kalau sudah pernah dibuat, boleh dihapus.)

Simpan; Cloudflare langsung men-deploy ulang. Alamat: `https://keychain-tag.<akun>.workers.dev`.

## QRIS
Simpan gambar QRIS sebagai `namekey/qris.png` (atau `.jpg` / `.webp`, lalu ubah `src` di `index.html`), commit, push.
Tanpa file itu halaman menampilkan kotak "QRIS akan tampil di sini".

## Alur pemesanan
Pemesan memilih ukuran (Kecil Rp 7.000: panjang maks. 60 mm, tebal 7 mm, tinggi total maks. 17 mm; Besar Rp 12.000: panjang maks. 110 mm, tebal 10 mm), mengisi nama gantungan, Nama Lengkap, Cohort, membayar sesuai ukuran lewat QRIS, lalu mengunggah bukti.
Tombol **PESAN SEKARANG** baru aktif setelah semuanya terisi. Telegram Anda menerima dua pesan:
1. Foto bukti pembayaran, dengan keterangan `Nama Lengkap`, `Cohort`, `Ukuran`, `Bukti Pembayaran (Rp 7.000 atau Rp 12.000)`
2. File `.stl`, dengan keterangan `Nama Lengkap`, `Cohort`, `File STL`

### Cek nominal otomatis (OCR)
Bukti dibaca di browser pelanggan (Tesseract, berkas ada di `ocr/`, tanpa layanan luar). Tombol aktif bila
teks "12.000" terbaca; bila tidak terbaca, pelanggan boleh mencentang "kirim untuk diperiksa manual".
Keterangan di Telegram menandai hasilnya: `Cek otomatis: nominal Rp 12.000 terbaca ✓` atau `⚠ ... periksa manual`.

**Batas penting:** ini hanya penyaring. Gambar bukti yang diedit tetap bisa lolos, dan hasil cek berasal dari
browser pelanggan sehingga bisa dipalsukan. Untuk verifikasi yang pasti, pakai QRIS dinamis dari payment gateway.

## Catatan
- Font berlisensi pribadi/All Rights Reserved ikut terunggah ke web publik. Batasi akses atau ganti font
  sebelum dibagikan luas (lihat `fonts/README.md`).
- Tanpa server (file `dist/namekey.html` atau `python3 -m http.server`) tombol Telegram menampilkan
  "hanya tersedia di versi online"; unduh dan bagikan tetap jalan.

## Pemecahan masalah build
- **`Failed: root directory not found`**: Cloudflare membangun branch bawaan repo yang tidak punya folder `namekey`.
  Set **Settings → Builds → Production branch** ke branch yang berisi `namekey`, lalu picu build **baru**
  dengan push commit ke branch itu. Tombol *Retry build* hanya mengulang build lama dari branch lama.
