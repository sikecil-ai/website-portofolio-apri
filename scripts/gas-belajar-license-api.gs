// ================================================================
//  INKARSA /belajar — Unique Per-Buyer License API (Google Apps Script)
//  - Setiap pembeli Scalev mendapat KODE AKSES UNIK berbeda-beda
//  - Mendukung:
//    1) Scalev Webhook otomatis (POST action=scalev_webhook) -> auto-generate kode unik per transaksi
//    2) Batch generator kode unik (generateBatchKodeUnik(50)) -> untuk fitur Digital Code Scalev
//    3) Verifikasi dari halaman madebyaapri.vercel.app/belajar (GET ?action=verify&code=...&email=...)
//  - 100% Rp 0 Biaya Server (Database di Google Sheets)
// ================================================================

const SHEET_LICENSES = 'BELAJAR_LICENSES';
const ADMIN_SECRET_KEY = 'GANTI_DENGAN_RAHASIA_WEBHOOK_ANDA';

function _getLicenseSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_LICENSES);
  if (!sh) {
    sh = ss.insertSheet(SHEET_LICENSES);
    sh.appendRow([
      'kode_akses',
      'email_pembeli',
      'nama_pembeli',
      'order_id_scalev',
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
function _buatKodeUnik() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let part1 = '';
  let part2 = '';
  for (let i = 0; i < 4; i++) {
    part1 += chars.charAt(Math.floor(Math.random() * chars.length));
    part2 += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return 'INK-' + part1 + '-' + part2;
}

/**
 * Jalankan manual dari editor Apps Script untuk mencetak N kode unik siap pakai di Scalev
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
    const code = _buatKodeUnik();
    if (!existing.has(code)) {
      existing.add(code);
      newRows.push([code, '', '', '', 'aktif', nowStr, '', 0, 'Batch Scalev']);
    }
  }
  sh.getRange(sh.getLastRow() + 1, 1, newRows.length, 9).setValues(newRows);
  Logger.log('Berhasil mencetak ' + newRows.length + ' kode akses unik.');
  return { success: true, generated: newRows.length };
}

/**
 * Endpoint GET: Verifikasi kode akses unik (atau email pembeli Scalev) dari /belajar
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
        // Catat jejak pemakaian (anti-abuse monitoring)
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

    return _jsonResponse({ valid: false, message: 'Kode akses tidak ditemukan. Cek kembali pesan konfirmasi Scalev Anda.' });
  }

  return _jsonResponse({ ok: true, service: 'INKARSA Belajar Unique License API' });
}

/**
 * Endpoint POST: Webhook otomatis dari Scalev saat pembayaran sukses (paid)
 * Otomatis membuat 1 kode unik baru untuk pembeli tersebut.
 */
function doPost(e) {
  try {
    const body = e && e.postData && e.postData.contents ? JSON.parse(e.postData.contents) : {};
    const secret = (e && e.parameter && e.parameter.secret) || body.secret || '';
    if (ADMIN_SECRET_KEY !== 'GANTI_DENGAN_RAHASIA_WEBHOOK_ANDA' && secret !== ADMIN_SECRET_KEY) {
      return _jsonResponse({ success: false, message: 'Unauthorized' });
    }

    const email = String(body.customer_email || body.email || '').trim().toLowerCase();
    const nama = String(body.customer_name || body.name || 'Pembeli Scalev').trim();
    const orderId = String(body.order_id || body.id || '').trim();

    const sh = _getLicenseSheet();
    const code = _buatKodeUnik();
    const nowStr = Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyy-MM-dd HH:mm:ss');
    sh.appendRow([code, email, nama, orderId, 'aktif', nowStr, '', 0, 'Auto Scalev Webhook']);

    return _jsonResponse({ success: true, kode_akses: code, email: email, order_id: orderId });
  } catch (err) {
    return _jsonResponse({ success: false, error: err.message });
  }
}

function _jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
