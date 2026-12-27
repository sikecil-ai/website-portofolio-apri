// Vercel Serverless Function (Rp 0 Hobby Plan)
// Server-side Content Gate untuk Portal Belajar (/belajar)
// Pos 2-7 & Starter Kit HANYA dikirim setelah kode akses unik diverifikasi di GAS.

import { PAID_MODULES, PAID_ASSESSMENTS } from './_belajarPaidData.js';

const DEFAULT_VERIFY_URL =
  'https://script.google.com/macros/s/AKfycbxQndJTNuQaJ3t4dpe7IG6dMUMynvvcU_smzx2KjREV2A_uZF0HlX57-6WgRbFTx2B7/exec';

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, max-age=0');

  if (req.method !== 'POST') {
    return res.status(405).json({ valid: false, message: 'Method not allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const code = String(body.code || '').trim().toUpperCase();

    if (!code || code.length < 5) {
      return res.status(400).json({ valid: false, message: 'Masukkan kode akses unik Anda (contoh: INK-XXXX-XXXX).' });
    }

    const baseUrl = process.env.GAS_BELAJAR_VERIFY_URL || DEFAULT_VERIFY_URL;
    const verifyUrl = `${baseUrl}${baseUrl.includes('?') ? '&' : '?'}action=verify_belajar&code=${encodeURIComponent(code)}`;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 9000);

    let gasResp;
    try {
      gasResp = await fetch(verifyUrl, {
        method: 'GET',
        redirect: 'follow',
        signal: controller.signal,
      });
    } finally {
      clearTimeout(timer);
    }

    const gasText = await gasResp.text();
    let gasData = null;
    try {
      gasData = JSON.parse(gasText);
    } catch {
      return res.status(502).json({
        valid: false,
        message: 'Server verifikasi sedang sibuk. Coba beberapa detik lagi.',
      });
    }

    if (!gasData || !gasData.valid) {
      return res.status(403).json({
        valid: false,
        message: (gasData && gasData.message) || 'Kode akses tidak valid. Cek kembali email konfirmasi INKARSA Anda.',
      });
    }

    return res.status(200).json({
      valid: true,
      code: gasData.code || code,
      buyerName: gasData.buyerName || 'Member INKARSA',
      tier: gasData.tier || 'L1',
      message: gasData.message || 'Akses penuh berhasil dibuka! Selamat belajar.',
      modules: PAID_MODULES,
      assessments: PAID_ASSESSMENTS,
    });
  } catch (err) {
    return res.status(502).json({
      valid: false,
      message: 'Gagal menghubungi server verifikasi. Coba lagi sebentar.',
    });
  }
}
