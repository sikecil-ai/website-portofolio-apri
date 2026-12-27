// ================================================================
//  INKARSA /belajar - Unique Per-Buyer License API (Google Apps Script)
//  - Otomatis menerima Webhook Lynk.id lewat proxy Vercel:
//    https://madebyaapri.vercel.app/api/lynk-webhook
//  - Otomatis generate kode unik INK-XXXX-XXXX (anti-duplikat per refId)
//  - Otomatis kirim email kode akses ke pembeli via MailApp (Rp 0 server)
//  - Verifikasi kode/email dari /belajar (GET ?action=verify&code=...&email=...)
// ================================================================

const SHEET_LICENSES = 'BELAJAR_LICENSES';
const ADMIN_SECRET_KEY = 'GANTI_DENGAN_RAHASIA_WEBHOOK_ANDA';
const PORTAL_BELAJAR_URL = 'https://madebyaapri.vercel.app/belajar#akses-member';
const SUPPORT_WA_URL = 'https://wa.me/6282118313655';

function _getLicenseSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_LICENSES);
  if (!sh) {
    sh = ss.insertSheet(SHEET_LICENSES);
    sh.appendRow([
      'kode_akses',
      'email_pembeli',
      'nama_pembeli',
      'order_id',
      'status',
      'dibuat_pada',
      'terakhir_dipakai',
      'jumlah_akses',
      'catatan',
    ]);
    sh.getRange('A1:I1').setFontWeight('bold').setBackground('#d1fae5');
    sh.setFrozenRows(1);
  }
  return sh;
}

/**
 * Generator kode akses unik per pembeli: format INK-XXXX-XXXX (tanpa huruf ambigu O/0/I/1)
 */
function _buatKodeUnik(existingSet) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  for (let attempt = 0; attempt < 50; attempt++) {
    let part1 = '';
    let part2 = '';
    for (let i = 0; i < 4; i++) {
      part1 += chars.charAt(Math.floor(Math.random() * chars.length));
      part2 += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    const code = 'INK-' + part1 + '-' + part2;
    if (!existingSet || !existingSet.has(code)) {
      return code;
    }
  }
  return 'INK-' + Utilities.getUuid().replace(/-/g, '').slice(0, 8).toUpperCase();
}

/**
 * Kirim email kode akses otomatis ke pembeli (Rp 0 via Gmail / Workspace MailApp)
 */
function _kirimEmailKodeAkses(email, nama, kodeAkses, orderId, productTitle) {
  if (!email || email.indexOf('@') === -1) {
    return 'Skip email (alamat kosong/tidak valid)';
  }

  const buyerName = nama || 'Pembelajar INKARSA';
  const produk = productTitle || 'Portal Belajar 1 Data Google Sheets (INKARSA)';
  const subject = 'Kode Akses Portal Belajar INKARSA Anda: ' + kodeAkses;

  const plainBody = [
    'Halo ' + buyerName + ',',
    '',
    'Terima kasih atas pembelian ' + produk + '.',
    'Pembayaran Anda telah kami terima. Berikut kode akses unik pribadi Anda:',
    '',
    'KODE AKSES: ' + kodeAkses,
    orderId ? 'No. Referensi: ' + orderId : '',
    '',
    'Cara membuka akses penuh:',
    '1. Buka halaman: ' + PORTAL_BELAJAR_URL,
    '2. Masukkan kode akses di atas pada kolom Kode Unik lalu klik "Buka Akses".',
    '',
    'Jika ada kendala, silakan hubungi Kang Apri via WhatsApp: ' + SUPPORT_WA_URL,
    '',
    'Salam hangat,',
    'M. Apriyanto Wijaya (Kang Apri) - INKARSA',
  ].filter(Boolean).join('\n');

  const htmlBody =
    '<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px;background:#F7FAFC;color:#141D21;border:1px solid #D3DFE4;border-radius:14px;">' +
      '<div style="font-size:12px;font-weight:700;color:#00576C;letter-spacing:0.6px;text-transform:uppercase;">INKARSA ACADEMY · AKSES AKTIF</div>' +
      '<h2 style="margin:8px 0 12px;font-size:20px;color:#141D21;">Halo ' + _escapeHtml(buyerName) + ',</h2>' +
      '<p style="margin:0 0 14px;font-size:14px;line-height:1.6;color:#435056;">' +
        'Terima kasih atas pembelian <strong>' + _escapeHtml(produk) + '</strong>. Gunakan kode akses unik pribadi Anda di bawah ini untuk membuka seluruh modul di Portal Belajar:' +
      '</p>' +
      '<div style="background:#FFFFFF;border:2px dashed #00576C;border-radius:12px;padding:18px;text-align:center;margin:18px 0;">' +
        '<div style="font-size:11px;font-weight:700;color:#435056;text-transform:uppercase;letter-spacing:1px;">Kode Akses Unik Anda</div>' +
        '<div style="font-family:monospace;font-size:28px;font-weight:800;color:#00576C;letter-spacing:2px;margin-top:6px;">' + _escapeHtml(kodeAkses) + '</div>' +
        (orderId ? '<div style="font-size:11px;color:#6F797D;margin-top:6px;">Ref: ' + _escapeHtml(orderId) + '</div>' : '') +
      '</div>' +
      '<div style="text-align:center;margin:20px 0;">' +
        '<a href="' + PORTAL_BELAJAR_URL + '" style="display:inline-block;background:#00576C;color:#FFFFFF;text-decoration:none;font-weight:700;font-size:14px;padding:12px 24px;border-radius:999px;">Buka Portal Belajar Sekarang</a>' +
      '</div>' +
      '<p style="margin:16px 0 0;font-size:12px;line-height:1.6;color:#435056;border-top:1px solid #D3DFE4;padding-top:14px;">' +
        'Butuh bantuan? Balas email ini atau hubungi Kang Apri di <a href="' + SUPPORT_WA_URL + '" style="color:#00576C;font-weight:700;">WhatsApp +62 821-1831-3655</a>.' +
      '</p>' +
    '</div>';

  try {
    MailApp.sendEmail({
      to: email,
      subject: subject,
      body: plainBody,
      htmlBody: htmlBody,
      name: 'Kang Apri - INKARSA',
    });
    return 'Email terkirim ke ' + email;
  } catch (err) {
    return 'Gagal kirim email: ' + (err && err.message ? err.message : String(err));
  }
}

function _escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Parsing payload dari Lynk.id (event: payment.received) maupun fallback flat JSON
 */
function _parseWebhookPayload(body) {
  const eventName = String(body.event || '').trim().toLowerCase();

  // Format resmi Lynk.id: { event: "payment.received", data: { message_data: { refId, customer: { email, name, phone }, items: [...] } } }
  const msgData = (body.data && body.data.message_data) ? body.data.message_data : (body.data || {});
  const customer = msgData.customer || body.customer || {};
  const items = Array.isArray(msgData.items) ? msgData.items : [];
  const firstItem = items.length > 0 ? items[0] : {};

  const email = String(
    customer.email || msgData.email || body.customer_email || body.email || ''
  ).trim().toLowerCase();

  const nama = String(
    customer.name || msgData.name || body.customer_name || body.name || 'Pembeli Lynk.id'
  ).trim();

  const orderId = String(
    msgData.refId || msgData.ref_id || msgData.order_id || body.order_id || body.refId || body.id || ''
  ).trim();

  const productTitle = String(
    firstItem.title || firstItem.name || msgData.product_name || body.product_name || 'Portal Belajar INKARSA'
  ).trim();

  return { eventName, email, nama, orderId, productTitle };
}

/**
 * Jalankan manual di editor Apps Script untuk:
 * 1) Memicu otorisasi izin Gmail/MailApp pertama kali
 * 2) Menerbitkan & mengirim kode akses ke transaksi uji coba Anda
 */
function testKirimLisensiManual() {
  const emailTujuan = 'sohibwijaya@gmail.com'; // Ganti sesuai email pembeli
  const namaPembeli = 'M. Apriyanto Wijaya';
  const orderId = 'MANUAL-TEST-' + Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyyMMddHHmm');
  const res = _terbitkanLisensi({
    email: emailTujuan,
    nama: namaPembeli,
    orderId: orderId,
    productTitle: 'Portal Belajar 1 Data Google Sheets (INKARSA)',
    sourceLabel: 'Manual Test',
  });
  Logger.log(JSON.stringify(res));
  return res;
}

/**
 * Jalankan manual dari editor Apps Script untuk mencetak N kode unik cadangan
 */
function generateBatchKodeUnik(jumlah) {
  const count = Number(jumlah) || 50;
  const sh = _getLicenseSheet();
  const existing = new Set(
    sh.getLastRow() > 1
      ? sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues().map(function(r) { return String(r[0]).trim().toUpperCase(); })
      : []
  );
  const nowStr = Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyy-MM-dd HH:mm:ss');
  const newRows = [];
  while (newRows.length < count) {
    const code = _buatKodeUnik(existing);
    existing.add(code);
    newRows.push([code, '', '', '', 'aktif', nowStr, '', 0, 'Batch Cadangan']);
  }
  sh.getRange(sh.getLastRow() + 1, 1, newRows.length, 9).setValues(newRows);
  Logger.log('Berhasil mencetak ' + newRows.length + ' kode akses unik.');
  return { success: true, generated: newRows.length };
}

/**
 * Core generator + anti-duplikat per order_id + auto-email
 */
function _terbitkanLisensi(opts) {
  const sh = _getLicenseSheet();
  const rows = sh.getDataRange().getValues();
  const existingCodes = new Set();

  for (let i = 1; i < rows.length; i++) {
    const rowCode = String(rows[i][0] || '').trim().toUpperCase();
    const rowOrderId = String(rows[i][3] || '').trim();
    if (rowCode) existingCodes.add(rowCode);

    // Anti-duplikat jika Lynk.id melakukan retry webhook untuk order yang sama
    if (opts.orderId && rowOrderId && rowOrderId === opts.orderId) {
      return {
        success: true,
        duplicate: true,
        kode_akses: rowCode,
        email: String(rows[i][1] || ''),
        order_id: rowOrderId,
        note: 'Order sudah tercatat sebelumnya (idempotent)',
      };
    }
  }

  const code = _buatKodeUnik(existingCodes);
  const nowStr = Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyy-MM-dd HH:mm:ss');
  const emailStatus = _kirimEmailKodeAkses(
    opts.email,
    opts.nama,
    code,
    opts.orderId,
    opts.productTitle
  );
  const catatan = (opts.sourceLabel || 'Webhook') + ' | ' + emailStatus;

  sh.appendRow([code, opts.email, opts.nama, opts.orderId, 'aktif', nowStr, '', 0, catatan]);

  return {
    success: true,
    duplicate: false,
    kode_akses: code,
    email: opts.email,
    order_id: opts.orderId,
    email_status: emailStatus,
  };
}

/**
 * Endpoint GET: Verifikasi kode akses unik (atau email pembeli) dari /belajar
 * Contoh: ?action=verify&code=INK-7K4M-9P2Q
 */
function doGet(e) {
  const params = (e && e.parameter) ? e.parameter : {};
  if (params.action === 'verify') {
    const inputCode = String(params.code || '').trim().toUpperCase();
    const inputEmail = String(params.email || '').trim().toLowerCase();
    if (!inputCode && !inputEmail) {
      return _jsonResponse({ valid: false, message: 'Masukkan kode akses unik Anda.' });
    }

    const sh = _getLicenseSheet();
    const data = sh.getDataRange().getValues();
    const nowStr = Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyy-MM-dd HH:mm:ss');

    for (let i = 1; i < data.length; i++) {
      const rowCode = String(data[i][0] || '').trim().toUpperCase();
      const rowEmail = String(data[i][1] || '').trim().toLowerCase();
      const rowStatus = String(data[i][4] || '').trim().toLowerCase();

      const matched = (inputCode && rowCode === inputCode) || (inputEmail && rowEmail && rowEmail === inputEmail);
      if (matched) {
        if (rowStatus !== 'aktif') {
          return _jsonResponse({ valid: false, message: 'Kode akses ini sudah dinonaktifkan. Hubungi Kang Apri.' });
        }
        const countNow = (parseInt(data[i][7], 10) || 0) + 1;
        sh.getRange(i + 1, 7, 1, 2).setValues([[nowStr, countNow]]);
        return _jsonResponse({
          valid: true,
          code: rowCode,
          buyerName: String(data[i][2] || 'Pembelajar INKARSA'),
          message: 'Akses berhasil dibuka!',
        });
      }
    }

    return _jsonResponse({ valid: false, message: 'Kode akses tidak ditemukan. Cek email konfirmasi INKARSA Anda.' });
  }

  return _jsonResponse({ ok: true, service: 'INKARSA Belajar Unique License API (Lynk.id Ready)' });
}

/**
 * Endpoint POST: Webhook otomatis dari Lynk.id (via Vercel proxy /api/lynk-webhook)
 * Otomatis membuat 1 kode unik + mengirim email ke pembeli saat payment.received.
 */
function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const body = JSON.parse(raw);

    const secret = (e && e.parameter && e.parameter.secret) || body.secret || '';
    if (ADMIN_SECRET_KEY !== 'GANTI_DENGAN_RAHASIA_WEBHOOK_ANDA' && secret !== ADMIN_SECRET_KEY) {
      return _jsonResponse({ success: false, message: 'Unauthorized' });
    }

    const parsed = _parseWebhookPayload(body);

    // Abaikan ping test kosong agar tidak mengotori sheet
    if (parsed.eventName === 'test' && !parsed.email) {
      return _jsonResponse({ success: true, ignored: true, message: 'Webhook test ping OK' });
    }

    // Untuk Lynk.id, proses hanya event pembayaran masuk (atau payload tanpa field event)
    if (parsed.eventName && parsed.eventName !== 'payment.received' && parsed.eventName !== 'order.paid') {
      return _jsonResponse({ success: true, ignored: true, event: parsed.eventName });
    }

    const result = _terbitkanLisensi({
      email: parsed.email,
      nama: parsed.nama,
      orderId: parsed.orderId,
      productTitle: parsed.productTitle,
      sourceLabel: parsed.eventName ? 'Auto Lynk.id (' + parsed.eventName + ')' : 'Auto Webhook',
    });

    return _jsonResponse(result);
  } catch (err) {
    return _jsonResponse({ success: false, error: err && err.message ? err.message : String(err) });
  }
}

function _jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
