// Cloudflare Pages Function: menerima file STL dari website lalu mengirimnya ke Telegram.
// Rahasia disimpan di Environment Variables (BUKAN di kode):
//   TELEGRAM_BOT_TOKEN  token dari @BotFather
//   TELEGRAM_CHAT_ID    id chat Anda
//   ACCESS_CODE         (opsional) kode akses agar orang lain tidak bisa memakai endpoint ini
const MAX_BYTES = 5 * 1024 * 1024;
const json = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { 'content-type': 'application/json' } });

export async function onRequestPost({ request, env }) {
  const token = env.TELEGRAM_BOT_TOKEN, chat = env.TELEGRAM_CHAT_ID;
  if (!token || !chat) return json({ error: 'Server belum dikonfigurasi (TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID).' }, 500);
  if (env.ACCESS_CODE && request.headers.get('x-access-code') !== env.ACCESS_CODE) return json({ error: 'Kode akses salah.' }, 401);

  let form;
  try { form = await request.formData(); } catch { return json({ error: 'Permintaan tidak valid.' }, 400); }
  const file = form.get('file');
  if (!file || typeof file === 'string') return json({ error: 'File tidak ada.' }, 400);
  if (file.size === 0 || file.size > MAX_BYTES) return json({ error: 'Ukuran file tidak valid (maks. 5 MB).' }, 413);

  const name = String(form.get('name') || 'keychain').replace(/[^\w-]+/g, '_').slice(0, 40) || 'keychain';
  const out = new FormData();
  out.set('chat_id', chat);
  out.set('document', new File([await file.arrayBuffer()], `${name}.stl`, { type: 'model/stl' }));
  out.set('caption', `Keychain Name Tag 3D: ${name}`);
  const r = await fetch(`https://api.telegram.org/bot${token}/sendDocument`, { method: 'POST', body: out });
  if (!r.ok) {
    const t = await r.json().catch(() => ({}));
    const d = String(t.description || '');
    const hint = r.status === 401 || r.status === 404 ? 'Token bot salah (periksa TELEGRAM_BOT_TOKEN).'
      : /chat not found/i.test(d) ? 'Chat id salah (periksa TELEGRAM_CHAT_ID) atau Anda belum menekan Start di bot.'
      : r.status === 403 ? 'Bot diblokir atau Anda belum menekan Start di bot.'
      : 'Telegram menolak pengiriman.';
    return json({ error: `${hint} [${r.status}${d ? ': ' + d : ''}]`, status: r.status }, 502);
  }
  return json({ ok: true });
}

export const onRequest = () => json({ error: 'Gunakan POST.' }, 405);
