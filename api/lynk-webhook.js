// Vercel Serverless Function (Rp 0 Hobby Plan)
// Proxy untuk Webhook Lynk.id -> Google Apps Script /exec?action=lynk_webhook
// Mengatasi kendala Lynk.id yang gagal saat menerima HTTP 302 redirect bawaan Apps Script.

const DEFAULT_GAS_WEBHOOK_URL =
  'https://script.google.com/macros/s/AKfycbxQndJTNuQaJ3t4dpe7IG6dMUMynvvcU_smzx2KjREV2A_uZF0HlX57-6WgRbFTx2B7/exec?action=lynk_webhook';

module.exports = async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method === 'GET' || req.method === 'HEAD') {
    return res.status(200).json({
      ok: true,
      service: 'INKARSA Lynk.id Webhook Proxy',
      target: 'Google Apps Script Portal Belajar',
    });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  try {
    const rawBody =
      typeof req.body === 'string'
        ? req.body
        : JSON.stringify(req.body && Object.keys(req.body).length > 0 ? req.body : { event: 'test' });

    const targetUrl = process.env.GAS_BELAJAR_WEBHOOK_URL || DEFAULT_GAS_WEBHOOK_URL;
    const secret = process.env.LYNK_WEBHOOK_SECRET || '';
    const finalUrl = secret
      ? `${targetUrl}${targetUrl.includes('?') ? '&' : '?'}secret=${encodeURIComponent(secret)}`
      : targetUrl;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 9000);

    let gasResp;
    try {
      gasResp = await fetch(finalUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: rawBody,
        redirect: 'follow',
        signal: controller.signal,
      });
    } finally {
      clearTimeout(timer);
    }

    const gasText = await gasResp.text();
    let gasJson = null;
    try {
      gasJson = JSON.parse(gasText);
    } catch {
      gasJson = { raw: gasText.slice(0, 300) };
    }

    return res.status(200).json({
      success: true,
      proxied: true,
      upstreamStatus: gasResp.status,
      result: gasJson,
    });
  } catch (err) {
    // Kembalikan 200 dengan detail error jika timeout/network sementara agar mudah didiagnosa di Webhook History
    return res.status(502).json({
      success: false,
      message: err && err.message ? err.message : String(err),
    });
  }
};
