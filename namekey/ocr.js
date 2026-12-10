// Membaca bukti pembayaran (gambar) di browser dengan Tesseract OCR, lalu mencari nominal sesuai ukuran pesanan (Rp 7.000 / Rp 12.000).
// CATATAN: ini hanya penyaring. Gambar editan bisa lolos; pemilik tetap memeriksa di Telegram.
export const PRICE = 12000;

// true bila teks memuat "12.000" sebagai nominal utuh (bukan 112.000 / 12.000.000)
export function hasAmount(text, price = PRICE) {
  const t = String(text).replace(/(?<=[\d.,\s])[OoQ](?=[\d.,\s]|$)/g, '0').replace(/(?<=\d)[Il|](?=[\d.,])/g, '1');
  const s = String(price);                                    // "12000"
  const head = s.slice(0, s.length - 3), tail = s.slice(-3);  // "12", "000"
  const re = new RegExp(`(?<![\\d.,])${head}[.,\\s]?${tail}(?!\\d|[.,]\\d{3})`, 'g');
  return re.test(t);
}
export const hasSuccessWord = text => /berhasil|sukses|success|selesai|lunas|dibayar|completed|paid/i.test(text);

let workerP = null;
function getWorker() {
  if (!workerP) workerP = (async () => {
    const base = new URL('ocr/', document.baseURI).href;
    const T = await import(base + 'tesseract.esm.min.js');            // jalur dinamis: tidak ikut ter-bundle
    const create = T.createWorker || (T.default && T.default.createWorker);
    return create('eng', 1, { workerPath: base + 'worker.min.js', corePath: base, langPath: base, gzip: true, workerBlobURL: false });
  })();
  return workerP;
}

async function toCanvas(file, maxW = 1400) {
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, maxW / bmp.width), c = document.createElement('canvas');
  c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
  c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
  return c;
}

// abu-abu + perenggangan kontras; invert=true untuk teks putih di latar berwarna
function prep(src, invert) {
  const c = document.createElement('canvas'); c.width = src.width; c.height = src.height;
  const g = c.getContext('2d'); g.drawImage(src, 0, 0);
  const img = g.getImageData(0, 0, c.width, c.height), d = img.data;
  let lo = 255, hi = 0;
  for (let i = 0; i < d.length; i += 4) { const v = (d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114) | 0; d[i] = v; if (v < lo) lo = v; if (v > hi) hi = v; }
  const span = Math.max(1, hi - lo);
  for (let i = 0; i < d.length; i += 4) { let v = ((d[i] - lo) * 255 / span) | 0; if (invert) v = 255 - v; d[i] = d[i + 1] = d[i + 2] = v; }
  g.putImageData(img, 0, 0); return c;
}

/** @returns {{state:'ok'|'fail', success:boolean, reason?:string}} */
export async function checkProof(file, price = PRICE) {
  let found = false, success = false, all = '';
  try {
    const w = await getWorker();
    const base = await toCanvas(file);
    // beberapa putaran dengan pengaturan berbeda; berhenti begitu nominal ditemukan
    const passes = [[prep(base, false), '11'], [prep(base, true), '11'], [base, '6'], [base, '11']];
    for (const [img, psm] of passes) {
      await w.setParameters({ tessedit_pageseg_mode: psm });
      const { data } = await w.recognize(img);
      const text = data.text || ''; all += '\n' + text;
      if (hasSuccessWord(text)) success = true;
      if (hasAmount(text, price)) { found = true; break; }
    }
  } catch (e) {
    workerP = null;
    return { state: 'fail', success: false, reason: 'unavailable' };
  }
  window.__ocrText = all;
  if (found) return { state: 'ok', success: success || hasSuccessWord(all) };
  return { state: 'fail', success: false, reason: 'no-amount' };
}
