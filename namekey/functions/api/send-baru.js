// Menerima pesanan (nama lengkap, cohort, bukti pembayaran, file STL) lalu meneruskannya ke Telegram pemilik.
// Rahasia di Environment Variables (BUKAN di kode): TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID
const MAX_BYTES = 5 * 1024 * 1024;
const UKURAN = {
  kecil: { label: 'Kecil (panjang maks. 60 mm)', harga: 'Rp 7.000' },
  besar: { label: 'Besar (panjang maks. 110 mm)', harga: 'Rp 12.000' },
};
const cekText = (key, harga) => key === 'ok' ? `Cek otomatis: nominal ${harga} terbaca ✓`
  : key === 'ok_success' ? `Cek otomatis: nominal ${harga} terbaca ✓ (kata "berhasil" terdeteksi)`
  : '⚠ Cek otomatis: nominal TIDAK terbaca, periksa manual';   // nilai tak dikenal dianggap belum terverifikasi
const WARNA = { bw: 'Hitam (bawah) + Putih (atas)', wb: 'Putih (bawah) + Hitam (atas)' };
const json = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { 'content-type': 'application/json' } });
const clean = (s, n) => String(s || '').replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);

// jenis gambar dari isi file (bukan dari nama/tipe yang dikirim klien)
function imageKind(b) {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { ext: 'jpg', photo: true };
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return { ext: 'png', photo: true };
  if (b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50) return { ext: 'webp', photo: false };
  return null;
}

async function tg(token, method, fields) {
  const fd = new FormData();
  for (const [k, v] of Object.entries(fields)) fd.set(k, v);
  const r = await fetch(`https://api.telegram.org/bot${token}/${method}`, { method: 'POST', body: fd });
  if (r.ok) return null;
  const t = await r.json().catch(() => ({}));
  const d = String(t.description || '');
  const hint = r.status === 401 || r.status === 404 ? 'Token bot salah (periksa TELEGRAM_BOT_TOKEN).'
    : /chat not found/i.test(d) ? 'Chat id salah (periksa TELEGRAM_CHAT_ID) atau Start di bot belum ditekan.'
    : r.status === 403 ? 'Bot diblokir atau Start di bot belum ditekan.'
    : 'Telegram menolak pengiriman.';
  return json({ error: `${hint} [${r.status}${d ? ': ' + d : ''}]`, status: r.status }, 502);
}

export async function onRequestPost({ request, env }) {
  const token = env.TELEGRAM_BOT_TOKEN, chat = env.TELEGRAM_CHAT_ID;
  if (!token || !chat) return json({ error: 'Server belum dikonfigurasi (TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID).' }, 500);

  let form;
  try { form = await request.formData(); } catch { return json({ error: 'Permintaan tidak valid.' }, 400); }
  if (form.get('website')) return json({ ok: true });          // kolom jebakan untuk bot: diabaikan diam-diam

  const nama = clean(form.get('nama'), 80), cohort = clean(form.get('cohort'), 40);
  if (!nama) return json({ error: 'Nama lengkap wajib diisi.' }, 400);
  if (!cohort) return json({ error: 'Cohort wajib diisi.' }, 400);

  const warnaKey = form.get('warna'), ukuranKey = form.get('ukuran');
  if (!warnaKey || !ukuranKey) return json({ error: 'Halaman Anda versi lama. Muat ulang halaman (tekan Ctrl+Shift+R, atau tutup lalu buka lagi) dan coba lagi.' }, 400);
  const warna = WARNA[String(warnaKey)];
  if (!warna) return json({ error: 'Warna tidak valid.' }, 400);

  const ukuran = UKURAN[String(ukuranKey)];
  if (!ukuran) return json({ error: 'Ukuran tidak valid.' }, 400);

  const stl = form.get('stl');
  if (!stl || typeof stl === 'string' || stl.size === 0 || stl.size > MAX_BYTES) return json({ error: 'File STL tidak valid (maks. 5 MB).' }, 400);

  const model = clean(form.get('name'), 40).replace(/[^\w-]+/g, '_') || 'keychain';
  const head = `Pesanan (versi baru, tanpa pembayaran)\nNama Lengkap: ${nama}\nCohort: ${cohort}\nWarna: ${warna}\nUkuran: ${ukuran.label}`;
  const e = await tg(token, 'sendDocument', { chat_id: chat, document: new File([await stl.arrayBuffer()], `${model}.stl`, { type: 'model/stl' }), caption: `${head}\nFile STL: ${model}` });
  if (e) return e;
  return json({ ok: true });
}

export const onRequest = () => json({ error: 'Gunakan POST.' }, 405);
