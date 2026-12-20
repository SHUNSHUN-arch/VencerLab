/* VencerLab AI proxy (Cloudflare Worker)
 * Menyimpan kunci API di server, bukan di aplikasi. Aplikasi hanya memanggil URL Worker ini.
 *
 * Variabel/secret (Cloudflare dashboard atau `wrangler secret put`):
 *   ANTHROPIC_API_KEY  (secret, wajib)
 *   ALLOWED_ORIGINS    (wajib) contoh: https://shunshun-arch.github.io,https://localhost
 *   ALLOWED_MODELS     (opsional) daftar dipisah koma; default di bawah
 *
 * Catatan keamanan: pengecekan Origin hanya mencegah pemakaian dari situs lain di browser.
 * Klien non-browser bisa memalsukan Origin, jadi aktifkan Rate Limiting / WAF di Cloudflare
 * dan pasang batas pengeluaran (spend limit) pada akun API-mu.
 */
const DEFAULT_MODELS = ['claude-sonnet-5-5', 'claude-haiku-5-5'];
const MAX_TOKENS_CAP = 1500;
const MAX_MESSAGES = 24;
const MAX_TOTAL_CHARS = 30000;

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const allowed = String(env.ALLOWED_ORIGINS || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const originOk = allowed.includes(origin);

    const cors = {
      'Access-Control-Allow-Origin': originOk ? origin : 'null',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'content-type',
      'Access-Control-Max-Age': '86400',
      Vary: 'Origin',
    };
    const json = (obj, status) =>
      new Response(JSON.stringify(obj), { status, headers: { ...cors, 'content-type': 'application/json' } });

    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (!originOk) return json({ error: 'Origin tidak diizinkan.' }, 403);
    if (request.method !== 'POST') return json({ error: 'Gunakan POST.' }, 405);
    if (!env.ANTHROPIC_API_KEY) return json({ error: 'Server belum dikonfigurasi.' }, 500);

    let body;
    try {
      body = await request.json();
    } catch (e) {
      return json({ error: 'Body bukan JSON.' }, 400);
    }

    const models = env.ALLOWED_MODELS ? String(env.ALLOWED_MODELS).split(',').map((s) => s.trim()) : DEFAULT_MODELS;
    if (!models.includes(body.model)) return json({ error: 'Model tidak diizinkan.' }, 400);

    const messages = Array.isArray(body.messages) ? body.messages : [];
    if (messages.length === 0 || messages.length > MAX_MESSAGES) return json({ error: 'Jumlah pesan tidak valid.' }, 400);
    const clean = [];
    let total = typeof body.system === 'string' ? body.system.length : 0;
    for (const m of messages) {
      if (!m || (m.role !== 'user' && m.role !== 'assistant') || typeof m.content !== 'string') {
        return json({ error: 'Format pesan tidak valid.' }, 400);
      }
      total += m.content.length;
      clean.push({ role: m.role, content: m.content });
    }
    if (total > MAX_TOTAL_CHARS) return json({ error: 'Permintaan terlalu panjang.' }, 413);

    const payload = {
      model: body.model,
      max_tokens: Math.min(Number(body.max_tokens) || 1000, MAX_TOKENS_CAP),
      system: typeof body.system === 'string' ? body.system : undefined,
      messages: clean,
    };

    const upstream = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify(payload),
    });

    return new Response(upstream.body, {
      status: upstream.status,
      headers: { ...cors, 'content-type': upstream.headers.get('content-type') || 'application/json' },
    });
  },
};
