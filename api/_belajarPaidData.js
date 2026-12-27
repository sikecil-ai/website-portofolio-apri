// Server-side ONLY paid course content (Pos 2-7 + Assessments)
// Prefix "_" ensures Vercel does NOT expose this file as a public HTTP route.
// Delivered strictly via /api/belajar-content after server-side license verification.

export const PAID_MODULES = [
  {
    id: 2,
    code: 'MODUL 02',
    title: 'Desain Database Google Sheets Anti-Lemot (3 Tab Standar)',
    duration: '15 menit',
    summary:
      'Menyiapkan fondasi 3 tab Google Sheets untuk proyek "Si Paling Lapor" agar bebas merge cell, bebas rumus berat di tab transaksi, dan tetap ringan meski baris terus bertambah.',
    outcomes: [
      'Menyusun skema 3 tab inti (Master_Data, Transaksi, Users_Admin) tanpa merge cell.',
      'Menjaga tab Transaksi tetap berupa data mentah bersih (plain values) tanpa VLOOKUP berlapis.',
      'Memahami cara arsip periodik (tutup buku bulanan/tahunan) agar performa sheet tetap cepat.',
    ],
    guideSteps: [
      {
        title: '1. Duplikat Template Google Sheets Resmi (3 Tab Sudah Siap)',
        body: 'Gunakan tombol "Duplikat Template Google Sheets" di Pos 1 agar 3 tab standar langsung tersalin ke Google Drive Anda: (a) Master_Data untuk daftar nama & divisi/kelas pelapor, (b) Transaksi untuk catatan laporan harian, dan (c) Users_Admin untuk akun pengelola. Baris 1 WAJIB header murni, freeze row 1, dan DILARANG ada merge cell. (Script setupDatabaseAwal() di bawah juga tetap tersedia jika ingin membangun dari sheet kosong.)',
      },
      {
        title: '2. Jangan Taruh Rumus Berat di Tab Transaksi',
        body: 'Hindari menaruh ribuan VLOOKUP/QUERY di dalam tab Transaksi karena setiap kali 1 baris masuk, Google Sheets menghitung ulang semua sel. Biarkan tab Transaksi berisi plain values bersih, lalu biarkan Apps Script menghitung ringkasannya saat dibutuhkan.',
      },
      {
        title: '3. Strategi Arsip Periodik (Tutup Buku)',
        body: 'Setiap pergantian periode (misal akhir semester atau akhir tahun), duplikasi tab Transaksi menjadi "Transaksi_Arsip_2025", lalu kosongkan isi tab Transaksi aktif (sisakan header baris 1). Dengan begitu, jumlah baris aktif selalu ringan.',
      },
    ],
    pitfallTip:
      'Google Sheets sering otomatis mengubah teks "2026-12-27" menjadi objek Date. Di Pos 4, 5, dan 7 kita memakai helper tglStr(v) agar pembacaan tanggal selalu konsisten menjadi YYYY-MM-DD.',
    videoLabel: 'Video Segmen 2: Bedah Struktur 3 Tab Google Sheets "Si Paling Lapor"',
    videoStatus: 'Video Menyusul (Dijadwalkan)',
    videoEmbedUrl: '',
    codeSnippets: [
      {
        title: 'Script Inisialisasi Otomatis 3 Tab Standar + Data Contoh (00_Setup.gs)',
        lang: 'javascript',
        content: `function setupDatabaseAwal() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const schemas = {
    Master_Data: ['No', 'Nama', 'Kategori', 'Status'],
    Transaksi: ['Timestamp', 'Tanggal', 'Kategori', 'Nama', 'Catatan', 'Status'],
    Users_Admin: ['No', 'Nama_Lengkap', 'Username', 'Password_Hash', 'Salt', 'Role', 'Status']
  };

  Object.keys(schemas).forEach(function(name) {
    let sh = ss.getSheetByName(name);
    if (!sh) sh = ss.insertSheet(name);
    if (sh.getLastRow() === 0) {
      sh.appendRow(schemas[name]);
      sh.getRange(1, 1, 1, schemas[name].length)
        .setFontWeight('bold')
        .setBackground('#0f766e')
        .setFontColor('#ffffff');
      sh.setFrozenRows(1);
    }
  });

  const shMaster = ss.getSheetByName('Master_Data');
  if (shMaster && shMaster.getLastRow() === 1) {
    shMaster.getRange(2, 1, 3, 4).setValues([
      [1, 'Aditya Pratama', 'Divisi Operasional', 'Aktif'],
      [2, 'Nabila Azzahra', 'Divisi Administrasi', 'Aktif'],
      [3, 'Rafi Fauzan', 'Divisi Lapangan', 'Aktif']
    ]);
  }
  Logger.log('Database 3 tab Si Paling Lapor siap digunakan!');
}`,
      },
    ],
    promptAi: {
      title: 'Prompt Gemini / Antigravity: Rapikan Spreadsheet Lama Anda',
      content: `Saya punya file Excel/Google Sheets lama dengan kolom: [TEMPEL NAMA KOLOM LAMA ANDA].
Tolong ubah menjadi desain 3 tab Google Sheets (Master_Data, Transaksi, Users_Admin) yang bebas merge cell, ramah Google Apps Script, dan siap dipakai untuk Web App "Si Paling Lapor". Buatkan juga fungsi setupDatabaseAwal() dalam Google Apps Script.`,
    },
  },
  {
    id: 3,
    code: 'MODUL 03',
    title: 'Setup Apps Script & Deploy Web App Pertama (doGet)',
    duration: '18 menit',
    summary:
      'Membuat Web App mobile-first untuk "Si Paling Lapor" dengan pemisahan file .gs (server) dan .html (tampilan), lalu deploy Execute as: Me agar Google Sheets tetap privat.',
    outcomes: [
      'Menulis fungsi doGet(e) & include() modular di editor Apps Script.',
      'Mengatur Deploy Web App (Execute as: Me, Who has access: Anyone) serta paham implikasi privasinya.',
      'Memperbarui versi deployment lewat Manage deployments tanpa mengubah URL Web App.',
    ],
    guideSteps: [
      {
        title: '1. Buka Editor Apps Script dari Google Sheets',
        body: 'Di Google Sheets Anda, klik menu Extensions (Ekstensi) -> Apps Script. Tambahkan file Script (.gs) untuk logika server dan file HTML (.html) untuk tampilan di HP.',
      },
      {
        title: '2. Buat Entry Point doGet(e) yang Mendukung Multi-Halaman',
        body: 'Dengan parameter URL ?page=dashboard atau default Index, 1 proyek Apps Script bisa melayani halaman Form Laporan sekaligus halaman Dashboard Rekap secara terpisah.',
      },
      {
        title: '3. Konfigurasi Deploy & Peringatan Privasi Penting',
        body: 'Klik Deploy -> New deployment -> pilih Web app. Pilih Execute as: "Me" (akun Anda) dan Who has access: "Anyone". File Google Sheets tetap privat (tidak perlu di-share ke publik). PERINGATAN PRIVASI: Karena akses "Anyone", siapa pun yang memegang link Web App bisa melihat daftar nama & mengirim laporan atas nama orang lain. Untuk data sensitif (misal data siswa/keuangan), wajib tambahkan gerbang PIN/Login di aplikasi sebelum menampilkan data.',
      },
    ],
    pitfallTip:
      'Setiap kali Anda mengubah kode di Apps Script, jangan klik "New deployment" terus-menerus karena URL /exec akan berubah. Klik Deploy -> Manage deployments -> ikon pensil (Edit) -> Version: New version -> Deploy agar URL tetap sama.',
    videoLabel: 'Video Segmen 3: Dari Sheet Kosong Jadi Web App Pertama',
    videoStatus: 'Video Menyusul (Dijadwalkan)',
    videoEmbedUrl: '',
    codeSnippets: [
      {
        title: 'Boilerplate doGet() Modular (00_Router.gs)',
        lang: 'javascript',
        content: `function doGet(e) {
  const page = (e && e.parameter && e.parameter.page === 'dashboard')
    ? 'Dashboard'
    : 'Index';
  return HtmlService.createTemplateFromFile(page)
    .evaluate()
    .setTitle('Si Paling Lapor | Web App Rp 0 Server')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, maximum-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}`,
      },
    ],
    promptAi: {
      title: 'Prompt Gemini: Buat Halaman Mobile-First untuk Apps Script',
      content: `Buatkan 1 file Index.html untuk Google Apps Script Web App "Si Paling Lapor" menggunakan Tailwind CSS CDN (catatan: CDN cocok untuk latihan & prototipe cepat).
Desain harus bersih, mobile-first (nyaman di layar HP 375px), dengan:
- Header nama tim/instansi & kartu statistik hari ini
- Form input 3 field: [SEBUTKAN FIELD ANDA]
- Tombol Kirim dengan state loading (disabled saat proses)
- Render daftar riwayat memakai textContent (bukan innerHTML) agar aman dari XSS
Gunakan google.script.run.withSuccessHandler().withFailureHandler() untuk memanggil simpanLaporan(payload).`,
    },
  },
  {
    id: 4,
    code: 'MODUL 04',
    title: 'Form Input 1 Menit + Dashboard Rekap Real-Time (Batch I/O)',
    duration: '22 menit',
    summary:
      'Menghubungkan tombol kirim di HP ke backend Google Apps Script lewat google.script.run, membaca seluruh baris sekali jalan pakai getValues(), dan menangani tipe objek Date Google Sheets dengan aman.',
    outcomes: [
      'Mengirim payload form dari HP ke backend GAS dengan feedback loading & validasi.',
      'Membaca data sekali jalan pakai getValues() (menghindari loop getRange per sel yang lambat).',
      'Menormalkan objek Date Google Sheets ke string YYYY-MM-DD menggunakan helper tglStr(v).',
    ],
    guideSteps: [
      {
        title: '1. Komunikasi Frontend <-> Backend dengan google.script.run',
        body: 'Di Apps Script HTML Service, Anda tidak perlu setup REST API atau CORS untuk form internal. Panggil google.script.run.withSuccessHandler(onOk).withFailureHandler(onErr).simpanLaporan(payload) langsung dari JavaScript di browser.',
      },
      {
        title: '2. Aturan Emas Performa: 1x getValues() di Memori',
        body: 'Membaca ratusan baris satu per satu di dalam loop sangat lambat karena setiap getValue() memicu panggilan server Google. Tarik seluruh rentang data 1 kali dengan sheet.getRange(2, 1, lastRow - 1, 6).getValues(), lalu olah di memori JavaScript. Anda bisa mengukur selisih waktunya langsung di Execution Log Apps Script.',
      },
      {
        title: '3. Wajib Konversi Objek Date dengan Helper tglStr(v)',
        body: 'Google Sheets sering otomatis mengubah teks "2026-12-27" menjadi objek Date. Jika langsung di-String(), hasilnya menjadi "Sun Dec 27 2026..." sehingga .substring(0, 10) tidak pernah cocok dengan "2026-12-27". Selalu gunakan helper tglStr(v) dengan Utilities.formatDate() sebelum membandingkan atau mengirim ke frontend.',
      },
    ],
    pitfallTip:
      'Objek Date() bawaan JavaScript di Apps Script sering berubah menjadi null jika langsung dikembalikan lewat google.script.run. Pastikan semua nilai tanggal sudah diubah menjadi string YYYY-MM-DD sebelum return.',
    videoLabel: 'Video Segmen 4: Simulasi Input HP Langsung Muncul di Dashboard',
    videoStatus: 'Video Menyusul (Dijadwalkan)',
    videoEmbedUrl: '',
    codeSnippets: [
      {
        title: 'Fungsi Statistik Dashboard Cepat + Helper tglStr() (Batch Read 1x)',
        lang: 'javascript',
        content: `function tglStr(v) {
  if (v instanceof Date) {
    return Utilities.formatDate(
      v,
      SpreadsheetApp.getActive().getSpreadsheetTimeZone(),
      'yyyy-MM-dd'
    );
  }
  return String(v || '').substring(0, 10);
}

function getRingkasanHariIni() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const shMaster = ss.getSheetByName('Master_Data');
  const shTrx = ss.getSheetByName('Transaksi');
  const tz = ss.getSpreadsheetTimeZone();

  const totalTarget = shMaster ? Math.max(0, shMaster.getLastRow() - 1) : 0;
  if (!shTrx || shTrx.getLastRow() < 2) {
    return { success: true, totalTarget: totalTarget, totalHariIni: 0, persentase: 0, terbaru: [] };
  }

  const today = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
  // 1x Batch Read seluruh baris transaksi ke memori
  const rows = shTrx.getRange(2, 1, shTrx.getLastRow() - 1, 6).getValues();

  const unikHariIni = new Set();
  const terbaru = [];

  for (let i = rows.length - 1; i >= 0; i--) {
    const tgl = tglStr(rows[i][1]);
    const nama = String(rows[i][3] || '').trim();
    if (tgl === today && nama) unikHariIni.add(nama.toLowerCase());
    if (terbaru.length < 15) {
      terbaru.push({
        waktu: rows[i][0] instanceof Date
          ? Utilities.formatDate(rows[i][0], tz, 'yyyy-MM-dd HH:mm')
          : String(rows[i][0] || ''),
        tanggal: tgl,
        kategori: String(rows[i][2] || ''),
        nama: nama,
        catatan: String(rows[i][4] || '')
      });
    }
  }

  return {
    success: true,
    tanggal: today,
    totalTarget: totalTarget,
    totalHariIni: unikHariIni.size,
    persentase: totalTarget > 0 ? Math.round((unikHariIni.size / totalTarget) * 100) : 0,
    terbaru: terbaru
  };
}`,
      },
    ],
    promptAi: {
      title: 'Prompt Gemini: Tambah Filter Kategori & Leaderboard di Dashboard',
      content: `Berdasarkan fungsi getRingkasanHariIni() di Google Apps Script ini, tambahkan:
1. Rekap jumlah pelapor per Kategori (diurutkan dari tertinggi untuk Leaderboard)
2. Filter berdasarkan rentang tanggal (startDate dan endDate)
Pastikan tetap menggunakan 1x batch getValues() tanpa loop getRange() dan gunakan helper tglStr(v) agar aman dari objek Date Google Sheets.`,
    },
  },
  {
    id: 5,
    code: 'MODUL 05',
    title: 'Proteksi Data: LockService, Anti-Duplikat, Cache & Hash Dasar',
    duration: '20 menit',
    summary:
      'Mencegah data bentrok saat banyak orang input bersamaan, mencegah baris ganda, mempercepat baca master data dengan CacheService, dan memahami pengaman password dasar SHA-256 + salt.',
    outcomes: [
      'Mengamankan jalur tulis dengan LockService.getScriptLock() + SpreadsheetApp.flush() + finally releaseLock().',
      'Menerapkan pola Idempotent Upsert berbasis helper tglStr(v) agar klik 2x tidak membuat baris duplikat.',
      'Menggunakan CacheService untuk data master dan memahami peran SHA-256 + salt sebagai pengaman dasar.',
    ],
    guideSteps: [
      {
        title: '1. Cegah Race Condition dengan LockService + SpreadsheetApp.flush()',
        body: 'Jika beberapa orang menekan Kirim bersamaan, bungkus operasi tulis dengan lock.waitLock(15000). Panggil SpreadsheetApp.flush() sebelum lock.releaseLock() di blok finally agar semua perubahan benar-benar tertulis ke Google Sheets sebelum antrean berikutnya masuk.',
      },
      {
        title: '2. Cegah Data Ganda dengan Idempotent Upsert (Aman Objek Date)',
        body: 'Di dalam blok lock, cek apakah kombinasi (Tanggal + Kategori + Nama) sudah ada memakai tglStr(cek[i][0]). Jika sudah ada, perbarui baris lama (setValues); jika belum ada, tambah baris baru (appendRow).',
      },
      {
        title: '3. Percepat Baca Data Master dengan CacheService',
        body: 'Daftar nama di Master_Data jarang berubah tiap menit. Simpan hasil bacanya di CacheService.getScriptCache() selama 10 menit (600 detik) agar tidak perlu membaca Spreadsheet di setiap bukaan halaman.',
      },
      {
        title: '4. Pengaman Dasar Password dengan SHA-256 + Salt',
        body: 'Jangan pernah menyimpan password teks polos di Google Sheets. Gunakan Utilities.computeDigest(SHA_256, salt + ":" + password) sebagai pengaman dasar bawaan GAS. Catatan jujur: SHA-256 adalah pengaman dasar (bukan pengganti bcrypt/Argon2 untuk sistem perbankan), tetapi jauh lebih aman daripada plain text untuk panel admin internal.',
      },
    ],
    pitfallTip:
      'Selalu letakkan SpreadsheetApp.flush() sebelum melepaskan kunci, dan letakkan lock.releaseLock() di dalam blok finally agar kunci tidak pernah macet meski terjadi error di tengah jalan.',
    videoLabel: 'Video Segmen 5: Proteksi Race Condition, Flush & CacheService',
    videoStatus: 'Video Menyusul (Dijadwalkan)',
    videoEmbedUrl: '',
    codeSnippets: [
      {
        title: 'Pola Aman: LockService + flush() + Upsert tglStr() + SHA-256 Dasar (02_Security.gs)',
        lang: 'javascript',
        content: `function tglStr(v) {
  if (v instanceof Date) {
    return Utilities.formatDate(
      v,
      SpreadsheetApp.getActive().getSpreadsheetTimeZone(),
      'yyyy-MM-dd'
    );
  }
  return String(v || '').substring(0, 10);
}

// Pengaman dasar password admin (SHA-256 + salt)
function hashPasswordDasar(plainText, salt) {
  const raw = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    String(salt) + ':' + String(plainText)
  );
  return raw.map(function(b) {
    const v = (b < 0 ? b + 256 : b).toString(16);
    return v.length === 1 ? '0' + v : v;
  }).join('');
}

function simpanLaporanAman(payload) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName('Transaksi');
    const tz = ss.getSpreadsheetTimeZone();
    const ts = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd HH:mm:ss');
    const tgl = tglStr(payload.tanggal || ts.substring(0, 10));
    const kat = String(payload.kategori || '-').trim();
    const nama = String(payload.nama || '').trim();
    const catatan = String(payload.catatan || '').trim();

    if (!kat || !nama) return { success: false, message: 'Kategori dan Nama wajib diisi.' };

    const rowBaru = [ts, tgl, kat, nama, catatan, 'Terkirim'];
    const lastRow = sh.getLastRow();
    let existingRowIdx = -1;

    if (lastRow >= 2) {
      const cek = sh.getRange(2, 2, lastRow - 1, 3).getValues();
      for (let i = 0; i < cek.length; i++) {
        if (
          tglStr(cek[i][0]) === tgl &&
          String(cek[i][1] || '').trim().toLowerCase() === kat.toLowerCase() &&
          String(cek[i][2] || '').trim().toLowerCase() === nama.toLowerCase()
        ) {
          existingRowIdx = i + 2;
          break;
        }
      }
    }

    if (existingRowIdx > 0) {
      sh.getRange(existingRowIdx, 1, 1, rowBaru.length).setValues([rowBaru]);
    } else {
      sh.appendRow(rowBaru);
    }

    SpreadsheetApp.flush(); // Pastikan data tertulis sebelum lock dilepas
    return {
      success: true,
      updated: existingRowIdx > 0,
      message: existingRowIdx > 0 ? 'Laporan hari ini berhasil diperbarui!' : 'Laporan baru berhasil disimpan!'
    };
  } catch (err) {
    return { success: false, message: 'Server sibuk / error: ' + err.message };
  } finally {
    lock.releaseLock();
  }
}`,
      },
    ],
    promptAi: {
      title: 'Prompt Gemini: Audit Keamanan & Concurrency Script Anda',
      content: `Tolong audit kode Google Apps Script saya di bawah ini:
1. Apakah jalur tulis sudah memakai LockService.getScriptLock() + SpreadsheetApp.flush() + finally releaseLock()?
2. Apakah perbandingan tanggal sudah aman terhadap objek Date Google Sheets (pakai Utilities.formatDate)?
3. Apakah ada loop getRange() yang membuat script lambat?
4. Apakah tampilan HTML bebas dari celah XSS (memakai textContent, bukan innerHTML untuk input user)?
Tunjukkan baris yang perlu diperbaiki beserta kode perbaikannya.`,
    },
  },
  {
    id: 6,
    code: 'MODUL 06',
    title: 'The AI Multiplier: 1 Data Murni -> PDF Rekap, Presentasi & Konten',
    duration: '25 menit',
    summary:
      'Cara mengolah 1 database "Si Paling Lapor" yang sama menjadi dokumen PDF otomatis dari Google Docs, ringkasan rapat, hingga naskah presentasi dengan GAS + AI.',
    outcomes: [
      'Menghasilkan dokumen PDF otomatis dari template Google Docs dengan replaceText() + saveAndClose().',
      'Memanfaatkan ringkasan 1 tab Transaksi untuk menyusun laporan periodik rapi tanpa input ulang.',
      'Mengubah ringkasan data menjadi outline presentasi dan narasi evaluasi bersama Gemini/Antigravity.',
    ],
    guideSteps: [
      {
        title: '1. Cetak Dokumen PDF Otomatis dari Template Google Docs',
        body: 'Siapkan 1 template Google Docs dengan placeholder seperti {{NAMA}}, {{KATEGORI}}, {{TOTAL}}, dan {{TANGGAL}}. Apps Script menggandakan template, mengganti seluruh placeholder dari baris Google Sheets, lalu mengekspornya menjadi PDF di Google Drive.',
      },
      {
        title: '2. Laporan Rekap Periodik Tanpa Kerja Ulang',
        body: 'Karena semua laporan harian sudah tercatat bersih di 1 tab Transaksi, Anda cukup menarik ringkasan agregat per periode untuk bahan evaluasi pimpinan atau laporan kegiatan.',
      },
      {
        title: '3. Olah Ringkasan Data Bersama Gemini / Antigravity',
        body: 'Dari ringkasan data yang sama (tanpa menyertakan data pribadi sensitif), minta AI menyusun narasi evaluasi, poin rapat pimpinan, hingga naskah presentasi.',
      },
    ],
    pitfallTip:
      'Wajib panggil doc.saveAndClose() sebelum mengambil copyFile.getAs("application/pdf")! Tanpa saveAndClose(), teks hasil replaceText() belum tersimpan sehingga PDF masih berisi placeholder {{NAMA}}.',
    videoLabel: 'Video Segmen 6: Mengubah 1 Database Menjadi PDF & Presentasi',
    videoStatus: 'Video Menyusul (Dijadwalkan)',
    videoEmbedUrl: '',
    codeSnippets: [
      {
        title: 'Generator Dokumen PDF Otomatis dari Template Google Docs',
        lang: 'javascript',
        content: `function buatPdfDariTemplate(templateDocId, folderOutputId, dataRow) {
  const folder = DriveApp.getFolderById(folderOutputId);
  const copyFile = DriveApp.getFileById(templateDocId)
    .makeCopy('Laporan_' + (dataRow.nama || 'Rekap'), folder);

  const doc = DocumentApp.openById(copyFile.getId());
  const body = doc.getBody();
  body.replaceText('{{NAMA}}', dataRow.nama || '-');
  body.replaceText('{{KATEGORI}}', dataRow.kategori || '-');
  body.replaceText('{{TOTAL}}', String(dataRow.total || 0));
  body.replaceText('{{TANGGAL}}', Utilities.formatDate(new Date(), 'Asia/Jakarta', 'dd MMM yyyy'));
  doc.saveAndClose(); // WAJIB sebelum convert ke PDF!

  const pdfBlob = copyFile.getAs('application/pdf').setName('Laporan_' + (dataRow.nama || 'Rekap') + '.pdf');
  const pdfFile = folder.createFile(pdfBlob);
  copyFile.setTrashed(true); // Hapus file sementara Docs agar Drive rapi
  return pdfFile.getUrl();
}`,
      },
    ],
    promptAi: {
      title: 'Prompt Gemini: Ubah Ringkasan Sheet Jadi Narasi & Outline Slide',
      content: `Saya memiliki ringkasan data anonim dari database Google Sheets "Si Paling Lapor":
[TEMPEL RINGKASAN ANGKA / CSV ANONIM ANDA]

Bantu saya menghasilkan 2 output sekaligus:
1. Narasi evaluasi singkat (2 kalimat objektif) untuk laporan bulanan.
2. Outline 6 slide presentasi rapat (Judul, Angka Kunci, Temuan, & Rekomendasi).`,
    },
  },
  {
    id: 7,
    code: 'MODUL 07',
    title: 'Starter Kit Siap Copy ("Si Paling Lapor") & Panduan Kalau Error',
    duration: '15 menit · Full Source Starter Kit',
    summary:
      'Salin langsung Starter Kit 2 file (Code.gs + Index.html) yang sudah diperbaiki total: bebas bug objek Date, bebas celah XSS (pakai textContent), dilengkapi LockService + flush() + CacheService nyata, serta panduan troubleshooting "Kalau Error".',
    outcomes: [
      'Menjalankan aplikasi "Si Paling Lapor" end-to-end di Google Drive sendiri dalam < 10 menit.',
      'Memahami cara mengatasi 3 error paling sering ditemui pemula saat deploy Apps Script.',
      'Siap memodifikasi Starter Kit untuk kebutuhan tim/sekolah/usaha memakai Prompt AI.',
    ],
    guideSteps: [
      {
        title: '1. Buka Salinan Template Google Sheets Anda & Tempel 2 File Starter Kit',
        body: 'Buka salinan Google Sheets hasil duplikat dari Pos 1 -> buka Extensions -> Apps Script. Ganti seluruh isi Code.gs dengan Starter Kit #1 di bawah, lalu buat file HTML baru bernama "Index" dan tempel Starter Kit #2.',
      },
      {
        title: '2. Jalankan setupDatabaseAwal() 1 Kali, Lalu Deploy Web App',
        body: 'Pilih fungsi setupDatabaseAwal di dropdown atas editor Apps Script -> klik Run (izinkan akses Google Anda). Setelah tab Master_Data dan Transaksi terbentuk otomatis, klik Deploy -> New deployment -> Web app (Execute as: Me, Who has access: Anyone).',
      },
      {
        title: '3. Uji di HP & Cek Panduan "Kalau Error" Jika Ada Kendala',
        body: 'Buka URL /exec di HP Anda. Kirim 1 laporan -> cek angka "Lapor Hari Ini" langsung naik dan baris baru muncul di tab Transaksi. Catatan: Tailwind CDN di Index.html cocok untuk latihan & prototipe; untuk produksi trafik besar sebaiknya kompilasi CSS lokal. Untuk data sensitif, tambahkan gerbang PIN/Login sebelum membagikan link.',
      },
    ],
    troubleshooting: [
      {
        symptom: 'Muncul layar "Google hasn\'t verified this app" / Izin ditolak',
        fix: 'Klik "Advanced" (Lanjutan) -> klik "Go to [Nama Project] (unsafe)" -> klik "Allow". Ini wajar karena script dibuat di akun Google pribadi Anda sendiri, bukan aplikasi pihak ketiga.',
      },
      {
        symptom: 'Halaman Web App blank putih atau error "Script function not found: doGet"',
        fix: 'Pastikan nama file HTML persis "Index" (huruf I kapital, tanpa .html ganda) dan fungsi doGet() di Code.gs sudah disimpan (Ctrl+S) sebelum Deploy.',
      },
      {
        symptom: 'Kode sudah diedit, tapi tampilan di link Web App tidak berubah',
        fix: 'Apps Script tidak otomatis memperbarui link /exec saat Ctrl+S. Klik Deploy -> Manage deployments -> ikon pensil (Edit) -> Version: New version -> Deploy.',
      },
    ],
    pitfallTip:
      'Uji Starter Kit Anda dari tab Incognito / HP lain untuk memastikan alur persis seperti pengguna nyata. Jika mengubah daftar nama di Master_Data, tunggu 10 menit atau jalankan fungsi hapusCacheMaster() agar cache langsung segar.',
    videoLabel: 'Video Segmen 7: Walkthrough Copy, Deploy & Troubleshooting Starter Kit',
    videoStatus: 'Video Menyusul (Dijadwalkan)',
    videoEmbedUrl: '',
    codeSnippets: [
      {
        title: 'STARTER KIT #1: Code.gs (Sudah Fix Date, flush(), & CacheService)',
        lang: 'javascript',
        content: `// ============================================================
// STARTER KIT "SI PALING LAPOR" - INKARSA /belajar (Rp 0 Server)
// Fitur: Batch getValues(), tglStr() anti-Date bug, LockService + flush(),
//        Idempotent Upsert anti-duplikat, dan CacheService 10 menit.
// ============================================================

function tglStr(v) {
  if (v instanceof Date) {
    return Utilities.formatDate(
      v,
      SpreadsheetApp.getActive().getSpreadsheetTimeZone(),
      'yyyy-MM-dd'
    );
  }
  return String(v || '').substring(0, 10);
}

function setupDatabaseAwal() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let shMaster = ss.getSheetByName('Master_Data');
  if (!shMaster) {
    shMaster = ss.insertSheet('Master_Data');
    shMaster.appendRow(['No', 'Nama', 'Kategori', 'Status']);
    shMaster.getRange('A1:D1').setFontWeight('bold').setBackground('#0f766e').setFontColor('#ffffff');
    shMaster.setFrozenRows(1);
    shMaster.getRange(2, 1, 3, 4).setValues([
      [1, 'Aditya Pratama', 'Divisi Operasional', 'Aktif'],
      [2, 'Nabila Azzahra', 'Divisi Administrasi', 'Aktif'],
      [3, 'Rafi Fauzan', 'Divisi Lapangan', 'Aktif']
    ]);
  }
  let shTrx = ss.getSheetByName('Transaksi');
  if (!shTrx) {
    shTrx = ss.insertSheet('Transaksi');
    shTrx.appendRow(['Timestamp', 'Tanggal', 'Kategori', 'Nama', 'Catatan', 'Status']);
    shTrx.getRange('A1:F1').setFontWeight('bold').setBackground('#0284c7').setFontColor('#ffffff');
    shTrx.setFrozenRows(1);
  }
  hapusCacheMaster();
  return 'Setup berhasil!';
}

function hapusCacheMaster() {
  CacheService.getScriptCache().remove('MASTER_DATA_V1');
}

function getMasterDataCached_() {
  const cache = CacheService.getScriptCache();
  const cached = cache.get('MASTER_DATA_V1');
  if (cached) {
    try { return JSON.parse(cached); } catch (e) {}
  }

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const shMaster = ss.getSheetByName('Master_Data');
  const masterRows = (shMaster && shMaster.getLastRow() >= 2)
    ? shMaster.getRange(2, 1, shMaster.getLastRow() - 1, 4).getValues()
    : [];
  const daftarNama = masterRows
    .filter(function(r) { return r[1]; })
    .map(function(r) { return { nama: String(r[1]).trim(), kategori: String(r[2] || '-').trim() }; });

  try { cache.put('MASTER_DATA_V1', JSON.stringify(daftarNama), 600); } catch (e) {}
  return daftarNama;
}

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Si Paling Lapor | Starter App Rp 0 Server')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, maximum-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function getAppData() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const shTrx = ss.getSheetByName('Transaksi');
  const tz = ss.getSpreadsheetTimeZone();
  const today = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');

  const daftarNama = getMasterDataCached_();
  const trxRows = (shTrx && shTrx.getLastRow() >= 2)
    ? shTrx.getRange(2, 1, shTrx.getLastRow() - 1, 6).getValues()
    : [];

  const unikHariIni = new Set();
  const terbaru = [];
  for (let i = trxRows.length - 1; i >= 0; i--) {
    const tgl = tglStr(trxRows[i][1]);
    const nm = String(trxRows[i][3] || '').trim();
    if (tgl === today && nm) unikHariIni.add(nm.toLowerCase());
    if (terbaru.length < 10) {
      terbaru.push({
        tanggal: tgl,
        kategori: String(trxRows[i][2] || ''),
        nama: nm,
        catatan: String(trxRows[i][4] || '')
      });
    }
  }

  return {
    tanggal: today,
    totalMaster: daftarNama.length,
    totalHariIni: unikHariIni.size,
    daftarNama: daftarNama,
    terbaru: terbaru
  };
}

function simpanLaporan(payload) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName('Transaksi');
    const tz = ss.getSpreadsheetTimeZone();
    const ts = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd HH:mm:ss');
    const tgl = ts.substring(0, 10);
    const kat = String(payload.kategori || '-').trim();
    const nama = String(payload.nama || '').trim();
    const catatan = String(payload.catatan || '').trim();

    if (!nama || !catatan) return { success: false, message: 'Nama dan catatan wajib diisi.' };

    const rowBaru = [ts, tgl, kat, nama, catatan, 'Terkirim'];
    const lastRow = sh.getLastRow();
    let idxAda = -1;
    if (lastRow >= 2) {
      const cek = sh.getRange(2, 2, lastRow - 1, 3).getValues();
      for (let i = 0; i < cek.length; i++) {
        if (tglStr(cek[i][0]) === tgl && String(cek[i][2] || '').trim().toLowerCase() === nama.toLowerCase()) {
          idxAda = i + 2;
          break;
        }
      }
    }
    if (idxAda > 0) {
      sh.getRange(idxAda, 1, 1, 6).setValues([rowBaru]);
    } else {
      sh.appendRow(rowBaru);
    }

    SpreadsheetApp.flush(); // Pastikan tersimpan sebelum melepas lock
    return {
      success: true,
      message: idxAda > 0
        ? 'Laporan hari ini diperbarui (anti-duplikat aktif)!'
        : 'Laporan berhasil tersimpan ke Google Sheets!'
    };
  } catch (e) {
    return { success: false, message: e.message };
  } finally {
    lock.releaseLock();
  }
}`,
      },
      {
        title: 'STARTER KIT #2: Index.html (Bebas XSS dengan textContent)',
        lang: 'html',
        content: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <!-- Catatan: Tailwind CDN praktis untuk latihan/prototipe cepat -->
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-slate-950 text-slate-100 min-h-screen p-4">
  <div class="max-w-md mx-auto space-y-4">
    <div class="p-5 rounded-2xl bg-slate-900 border border-slate-800">
      <div class="text-xs font-bold text-emerald-400 uppercase tracking-wider">Starter Kit Rp 0 Server</div>
      <h1 class="text-xl font-black mt-1">Si Paling Lapor</h1>
      <div class="grid grid-cols-2 gap-3 mt-4">
        <div class="p-3 rounded-xl bg-slate-950 border border-slate-800">
          <div class="text-xs text-slate-400">Lapor Hari Ini</div>
          <div id="stat-today" class="text-2xl font-black text-emerald-400">0</div>
        </div>
        <div class="p-3 rounded-xl bg-slate-950 border border-slate-800">
          <div class="text-xs text-slate-400">Total Anggota</div>
          <div id="stat-total" class="text-2xl font-black text-cyan-400">0</div>
        </div>
      </div>
    </div>

    <form id="form-lapor" class="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
      <div>
        <label class="text-xs font-semibold text-slate-400">Pilih Nama</label>
        <select id="inp-nama" class="w-full mt-1 px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm"></select>
      </div>
      <div>
        <label class="text-xs font-semibold text-slate-400">Laporan / Aktivitas Hari Ini</label>
        <textarea id="inp-catatan" rows="3" required placeholder="Tulis ringkasan aktivitas hari ini..." class="w-full mt-1 px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm"></textarea>
      </div>
      <button id="btn-kirim" type="submit" class="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm">
        Kirim Laporan ->
      </button>
      <p id="msg" class="text-xs font-semibold hidden"></p>
    </form>

    <div class="p-5 rounded-2xl bg-slate-900 border border-slate-800">
      <div class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">10 Laporan Terbaru</div>
      <div id="list-terbaru" class="space-y-2 text-xs"></div>
    </div>
  </div>

  <script>
    let masterMap = {};

    function renderListTerbaru(items) {
      const list = document.getElementById('list-terbaru');
      list.textContent = '';
      if (!items || !items.length) {
        const empty = document.createElement('div');
        empty.className = 'text-slate-500';
        empty.textContent = 'Belum ada laporan.';
        list.appendChild(empty);
        return;
      }
      items.forEach(function(r) {
        const card = document.createElement('div');
        card.className = 'p-2.5 rounded-xl bg-slate-950 border border-slate-800';

        const head = document.createElement('div');
        head.className = 'font-bold text-white';
        head.textContent = r.nama + ' ';

        const meta = document.createElement('span');
        meta.className = 'text-slate-400 font-normal';
        meta.textContent = '· ' + r.tanggal;
        head.appendChild(meta);

        const body = document.createElement('div');
        body.className = 'text-slate-300 mt-0.5';
        body.textContent = r.catatan;

        card.appendChild(head);
        card.appendChild(body);
        list.appendChild(card);
      });
    }

    function loadData() {
      google.script.run.withSuccessHandler(function(d) {
        document.getElementById('stat-today').textContent = d.totalHariIni;
        document.getElementById('stat-total').textContent = d.totalMaster;
        const sel = document.getElementById('inp-nama');
        sel.textContent = '';
        masterMap = {};
        d.daftarNama.forEach(function(item) {
          masterMap[item.nama] = item.kategori;
          const opt = document.createElement('option');
          opt.value = item.nama;
          opt.textContent = item.nama + ' (' + item.kategori + ')';
          sel.appendChild(opt);
        });
        renderListTerbaru(d.terbaru);
      }).getAppData();
    }

    document.getElementById('form-lapor').addEventListener('submit', function(e) {
      e.preventDefault();
      const btn = document.getElementById('btn-kirim');
      const nama = document.getElementById('inp-nama').value;
      const catatan = document.getElementById('inp-catatan').value;
      btn.disabled = true;
      btn.textContent = 'Menyimpan...';
      google.script.run.withSuccessHandler(function(res) {
        btn.disabled = false;
        btn.textContent = 'Kirim Laporan ->';
        const m = document.getElementById('msg');
        m.textContent = res.message;
        m.className = 'text-xs font-semibold ' + (res.success ? 'text-emerald-400' : 'text-rose-400');
        if (res.success) {
          document.getElementById('inp-catatan').value = '';
          loadData();
        }
      }).simpanLaporan({ nama: nama, kategori: masterMap[nama] || '-', catatan: catatan });
    });

    loadData();
  </script>
</body>
</html>`,
      },
    ],
    promptAi: {
      title: 'Prompt Gemini: Modifikasi Starter Kit Jadi Aplikasi Bisnis/Sekolah Anda',
      content: `Saya memiliki Starter Kit Google Apps Script "Si Paling Lapor" (Code.gs + Index.html) dengan 2 tab: Master_Data dan Transaksi.
Tolong modifikasi Starter Kit ini untuk kebutuhan: [CONTOH: Presensi Piket / Jurnal Harian / Rekap Kas Harian].
Tambahkan field input: [SEBUTKAN FIELD BARU], lalu tetap pertahankan LockService.getScriptLock(), SpreadsheetApp.flush(), helper tglStr(v), CacheService, dan render aman pakai textContent.`,
    },
  },
];

export const PAID_ASSESSMENTS = {
  2: {
    moduleId: 2,
    learningGoal:
      'Di pos ini kamu akan menyiapkan 3 tab Google Sheets standar untuk proyek "Si Paling Lapor" yang bebas merge cell, bersih dari rumus berat, dan siap dihubungkan ke Apps Script.',
    competencies: [
      'Mampu membuat 3 tab standar (Master_Data, Transaksi, Users_Admin) tanpa merge cell.',
      'Mampu menjaga tab Transaksi tetap berupa plain values tanpa rumus berat berlapis.',
      'Mampu menerapkan strategi arsip periodik agar performa sheet tetap ringan.',
    ],
    practiceTask:
      'Saya sudah menyiapkan 1 Google Spreadsheet baru (atau menyalin script setupDatabaseAwal) dengan 3 tab standar tanpa merge cell.',
    quiz: [
      {
        id: 'm2q1',
        question: 'Format tanggal apa yang paling aman disimpan di kolom Tanggal tab Transaksi?',
        options: [
          '19 Desember 2026 (teks panjang)',
          'YYYY-MM-DD (misal 2026-12-27)',
          '19/12/26 atau 12/19/26 bebas tergantung HP',
        ],
        correctIndex: 1,
        explanation:
          'Mantap! Format ISO YYYY-MM-DD mencegah tertukarnya hari dan bulan serta konsisten saat difilter di JavaScript.',
      },
      {
        id: 'm2q2',
        question: 'Apa yang harus dilakukan pada tab Transaksi saat berganti periode (tutup buku)?',
        options: [
          'Biarkan menumpuk sampai jutaan baris di 1 tab',
          'Hapus semua data lama tanpa backup',
          'Duplikat menjadi tab Arsip (misal Transaksi_Arsip_2025), lalu kosongkan tab Transaksi aktif (sisakan header)',
        ],
        correctIndex: 2,
        explanation:
          'Betul! Arsip periodik membuat data lama tetap aman terdokumentasi sementara tab aktif selalu ringan.',
      },
    ],
  },
  3: {
    moduleId: 3,
    learningGoal:
      'Di pos ini kamu akan belajar membuka Google Apps Script, menulis entry point doGet(e), dan melakukan Deploy Web App dengan setelan yang tepat serta memahami catatan privasinya.',
    competencies: [
      'Mampu membuat file server (.gs) dan file tampilan (.html) di editor Google Apps Script.',
      'Mampu mengatur Deploy Web App dengan Execute as: Me dan Who has access: Anyone.',
      'Mampu memperbarui versi deployment lewat Manage deployments tanpa mengubah URL Web App.',
    ],
    practiceTask:
      'Saya sudah memahami dialog New Deployment (Execute as: Me + Anyone), peringatan privasinya, dan cara update versi tanpa mengganti link /exec.',
    quiz: [
      {
        id: 'm3q1',
        question: 'Agar pengguna bisa mengisi Web App di HP TANPA diberi akses edit ke file Google Sheets Anda, setelan Deploy mana yang dipilih?',
        options: [
          'Execute as: User accessing the web app + Who has access: Only myself',
          'Execute as: Me (email Anda) + Who has access: Anyone',
          'Share Google Sheets menjadi Anyone with link = Editor',
        ],
        correctIndex: 1,
        explanation:
          'Tepat! Dengan Execute as: Me dan Access: Anyone, file Sheets tetap privat (ingat: tambahkan PIN/Login jika datanya sensitif).',
      },
      {
        id: 'm3q2',
        question: 'Jika Anda memperbaiki kode dan ingin update aplikasi TANPA membuat link /exec berubah, menu mana yang harus diklik?',
        options: [
          'Deploy -> Manage deployments -> Edit (ikon pensil) -> New version -> Deploy',
          'Deploy -> New deployment setiap kali edit kode',
          'File -> Make a copy',
        ],
        correctIndex: 0,
        explanation:
          'Benar! Manage deployments menjaga URL produksi Anda tetap sama selamanya.',
      },
    ],
  },
  4: {
    moduleId: 4,
    learningGoal:
      'Di pos ini kamu akan belajar menghubungkan form HP ke server Google Apps Script memakai google.script.run, membaca data dengan Batch I/O, dan menangani objek Date dengan helper tglStr(v).',
    competencies: [
      'Mampu mengirim data form dari browser HP ke fungsi .gs menggunakan google.script.run.',
      'Mampu menggunakan 1x batch getValues() sebagai pengganti loop getRange() yang lambat.',
      'Mampu mengonversi objek Date Google Sheets ke string YYYY-MM-DD dengan tglStr(v).',
    ],
    practiceTask:
      'Saya sudah memahami alur google.script.run, batch getValues(), dan helper tglStr(v).',
    quiz: [
      {
        id: 'm4q1',
        question: 'Mengapa membaca data menggunakan 1x getValues() jauh lebih cepat dibanding loop getRange(i, 1).getValue()?',
        options: [
          'Karena 1x getValues() hanya melakukan 1 kali panggilan ke server Google lalu diproses di memori',
          'Karena getValues() menghapus baris kosong otomatis',
          'Karena loop tidak didukung di Google Apps Script',
        ],
        correctIndex: 0,
        explanation:
          'Tepat! Mengurangi bolak-balik I/O dari ratusan kali menjadi 1 kali memangkas waktu muat secara signifikan.',
      },
      {
        id: 'm4q2',
        question: 'Mengapa kita butuh helper tglStr(v) saat membaca kolom Tanggal dari Google Sheets?',
        options: [
          'Karena Google Sheets sering otomatis mengubah teks tanggal menjadi objek Date sehingga String(v).substring(0,10) jadi salah',
          'Karena browser HP tidak mendukung teks',
          'Karena kolom tanggal tidak bisa disimpan di Sheets',
        ],
        correctIndex: 0,
        explanation:
          'Benar! Helper tglStr(v) memakai Utilities.formatDate() agar objek Date selalu konsisten menjadi YYYY-MM-DD.',
      },
    ],
  },
  5: {
    moduleId: 5,
    learningGoal:
      'Di pos ini kamu akan belajar tameng keamanan & concurrency: LockService + SpreadsheetApp.flush(), Idempotent Upsert, CacheService, serta pengaman password dasar SHA-256 + salt.',
    competencies: [
      'Mampu membungkus operasi tulis dengan LockService.getScriptLock() + SpreadsheetApp.flush() + finally releaseLock().',
      'Mampu membangun Idempotent Upsert agar klik ganda tidak membuat baris duplikat.',
      'Mampu menerapkan CacheService untuk data master dan SHA-256 + salt sebagai pengaman dasar.',
    ],
    practiceTask:
      'Saya sudah memahami fungsi ScriptLock, flush(), Upsert anti-duplikat, CacheService, dan SHA-256 dasar pada 02_Security.gs.',
    quiz: [
      {
        id: 'm5q1',
        question: 'Apa fungsi memanggil SpreadsheetApp.flush() tepat sebelum lock.releaseLock()?',
        options: [
          'Menghapus seluruh isi sheet',
          'Memastikan perubahan benar-benar tertulis ke Google Sheets sebelum antrean pengguna berikutnya masuk',
          'Mengganti warna header tabel',
        ],
        correctIndex: 1,
        explanation:
          'Tepat! flush() memastikan penulisan sudah selesai ke server Sheets sebelum lock dilepas di blok finally.',
      },
      {
        id: 'm5q2',
        question: 'Bagaimana pola Idempotent Upsert mencegah data duplikat saat user klik tombol Kirim 2 kali?',
        options: [
          'Menolak semua input baru di hari itu',
          'Mengecek kunci komposit (Tanggal + Kategori + Nama) di dalam lock; jika sudah ada cukup update baris lama',
          'Menghapus seluruh sheet lalu menulis ulang',
        ],
        correctIndex: 1,
        explanation:
          'Benar! Dengan upsert di dalam ScriptLock, klik ganda tetap menghasilkan tepat 1 baris bersih.',
      },
    ],
  },
  6: {
    moduleId: 6,
    learningGoal:
      'Di pos ini kamu akan belajar "The AI Multiplier": mengubah 1 database Google Sheets murni menjadi dokumen PDF otomatis dari Google Docs dan bahan presentasi bersama AI.',
    competencies: [
      'Mampu membuat generator PDF otomatis dari template Google Docs menggunakan replaceText() + saveAndClose().',
      'Mampu memanfaatkan ringkasan 1 data murni untuk menyusun laporan & outline presentasi.',
      'Mengetahui langkah wajib sebelum mengekspor Google Docs menjadi file PDF.',
    ],
    practiceTask:
      'Saya sudah menyalin script generator PDF & prompt AI Multiplier untuk diterapkan pada proyek saya.',
    quiz: [
      {
        id: 'm6q1',
        question: 'Perintah apa yang WAJIB dipanggil setelah body.replaceText() sebelum mengekspor Google Docs ke PDF?',
        options: [
          'doc.saveAndClose()',
          'SpreadsheetApp.flush()',
          'DriveApp.createFolder()',
        ],
        correctIndex: 0,
        explanation:
          'Betul! Tanpa doc.saveAndClose(), perubahan teks belum tersimpan ke file sehingga PDF masih berisi placeholder {{NAMA}}.',
      },
      {
        id: 'm6q2',
        question: 'Mengapa konsep "1 Data Murni" mempercepat pembuatan laporan dan presentasi?',
        options: [
          'Karena semua dokumen ditarik otomatis dari 1 sumber data bersih tanpa rekap ulang manual',
          'Karena tidak perlu mengumpulkan data sama sekali',
          'Karena AI menebak angka secara acak',
        ],
        correctIndex: 0,
        explanation:
          'Tepat sekali! Input sekali di sumber yang rapi, lalu GAS + AI membantu melahirkan dokumen turunannya.',
      },
    ],
  },
  7: {
    moduleId: 7,
    learningGoal:
      'Di pos terakhir ini kamu akan langsung mempraktikkan seluruh ilmu dengan menyalin Starter Kit 2 file ("Si Paling Lapor") yang sudah bebas bug tanggal & bebas XSS, lalu menayangkan Web App pertamamu di HP!',
    competencies: [
      'Berhasil menempelkan Code.gs dan Index.html ke Google Apps Script milik sendiri.',
      'Berhasil menjalankan setupDatabaseAwal() dan Deploy Web App yang bisa dibuka di HP.',
      'Mampu mengatasi error umum (izin ditolak, halaman blank, update belum muncul) dengan panduan Kalau Error.',
    ],
    practiceTask:
      'Saya sudah menyalin Starter Kit (Code.gs + Index.html), memahami panduan Kalau Error, dan siap menayangkan Web App pertama saya!',
    quiz: [
      {
        id: 'm7q1',
        question: 'Mengapa Starter Kit Index.html memakai textContent (bukan innerHTML) saat menampilkan nama dan catatan?',
        options: [
          'Agar ukuran file lebih besar',
          'Untuk mencegah celah keamanan XSS (injeksi script jahat lewat teks input pengguna)',
          'Karena innerHTML tidak ada di browser',
        ],
        correctIndex: 1,
        explanation:
          'Tepat! textContent selalu memperlakukan input pengguna sebagai teks murni sehingga aman dari injeksi script XSS.',
      },
    ],
  },
};
