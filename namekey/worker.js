// Cloudflare Worker: melayani file statis + endpoint /api/send (kirim STL ke Telegram).
import { onRequestPost } from './functions/api/send.js';
import { onRequestPost as onRequestPostBaru } from './functions/api/send-baru.js';

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === '/api/send') {
      if (request.method !== 'POST') return new Response(JSON.stringify({ error: 'Gunakan POST.' }), { status: 405, headers: { 'content-type': 'application/json' } });
      return onRequestPost({ request, env });
    }
    if (pathname === '/api/send-baru') {
      if (request.method !== 'POST') return new Response(JSON.stringify({ error: 'Gunakan POST.' }), { status: 405, headers: { 'content-type': 'application/json' } });
      return onRequestPostBaru({ request, env });
    }
    return env.ASSETS.fetch(request);
  },
};
