# Memasang online (laptop + HP) dan kirim STL ke Telegram

Hosting: **Cloudflare Pages** (gratis, bisa dari repo privat). Tidak ada build.

## 1. Buat bot Telegram
1. Di Telegram buka **@BotFather** → `/newbot` → ikuti langkahnya → salin **token** (jangan dibagikan).
2. Buka bot baru Anda, tekan **Start** / kirim pesan apa saja.
3. Dapatkan **chat id**: kirim pesan ke **@userinfobot** (ia membalas dengan `Id: 123456789`).

## 2. Pasang di Cloudflare Pages
1. dash.cloudflare.com → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** → pilih repo ini.
2. Pilih branch yang dipakai (mis. `claude/zen-meitner-e227e9` atau `main` setelah di-merge).
3. Pengaturan build:
   - **Framework preset:** None
   - **Build command:** (kosongkan)
   - **Build output directory:** `.`
   - **Root directory (advanced):** `namekey`
4. **Settings → Variables and Secrets** (Production), tambahkan sebagai *Secret*:
   - `TELEGRAM_BOT_TOKEN` = token dari BotFather
   - `TELEGRAM_CHAT_ID` = id chat Anda
   - `ACCESS_CODE` = kata sandi bebas (disarankan; pengunjung lain tidak bisa menembak bot Anda)
5. **Save and Deploy**. Alamatnya `https://<nama>.pages.dev` — buka dari laptop atau HP.

## Cara pakai
- **Unduh STL**: simpan file di perangkat.
- **Kirim ke Telegram**: file masuk ke chat Anda dengan bot. Pertama kali akan diminta kode akses.
- **Bagikan (HP)**: muncul di HP; membuka menu share, pilih Telegram. Tidak butuh bot.

## Catatan
- Font berlisensi pribadi/All Rights Reserved ikut terunggah ke web publik. Batasi akses atau ganti font
  sebelum dibagikan luas (lihat `fonts/README.md`).
- Tanpa server (file `dist/namekey.html` atau `python3 -m http.server`) tombol Telegram menampilkan
  "hanya tersedia di versi online"; unduh dan bagikan tetap jalan.
