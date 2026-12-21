export interface GuideStep {
  title: string;
  body: string;
}

export interface CodeBlock {
  title: string;
  lang: string;
  content: string;
}

export interface BelajarModule {
  id: number;
  code: string;
  title: string;
  duration: string;
  freePreview?: boolean;
  summary: string;
  outcomes: string[];
  guideSteps: GuideStep[];
  pitfallTip: string;
  videoLabel: string;
  videoEmbedUrl?: string;
  diagramSteps: { label: string; sub: string }[];
  promptAi?: {
    title: string;
    content: string;
  };
  codeSnippets?: CodeBlock[];
}

export const BELAJAR_CONFIG = {
  pricePromo: 'Rp 29.000',
  priceNormal: 'Rp 99.000',
  // Halaman utama toko digital Lynk.id (ganti dengan URL produk spesifik begitu produk aktif di Lynk.id)
  lynkCheckoutUrl: 'https://lynk.id/madebyaapri',
  whatsappOrderUrl:
    'https://wa.me/6282118313655?text=Halo%20Kang%20Apri,%20saya%20mau%20tanya%20%2F%20beli%20akses%20Portal%20Belajar%201%20Data%20Google%20Sheets%20(Rp%2029.000).',
  // Endpoint Live Verifikasi Kode Akses Unik Per Pembeli (Database: tab BELAJAR_LICENSES)
  licenseVerifyApiUrl:
    'https://script.google.com/macros/s/AKfycbxQndJTNuQaJ3t4dpe7IG6dMUMynvvcU_smzx2KjREV2A_uZF0HlX57-6WgRbFTx2B7/exec',
  communityGroupUrl: 'https://wa.me/6282118313655?text=Halo%20Kang%20Apri,%20saya%20member%20Portal%20Belajar%20ingin%20gabung%20grup%20diskusi.',
};

export const BELAJAR_MODULES: BelajarModule[] = [
  {
    id: 1,
    code: 'MODUL 01',
    title: 'Pola Pikir "1 Data Murni" & Arsitektur Rp 0 Server',
    duration: '12 menit · Gratis Preview',
    freePreview: true,
    summary:
      'Memahami kenapa 1 Google Sheet yang rapi + Google Apps Script + AI bisa menggantikan software langganan jutaan per bulan, sekaligus batas jujur kapan harus pindah ke database SQL.',
    outcomes: [
      'Menghitung efisiensi nyata: Rp 0 biaya server bulanan vs sewa VPS/SaaS Rp 300rb–jutaan/bulan.',
      'Memetakan 1 sumber data murni (Single Source of Truth) untuk melahirkan Web App, Dashboard, Rapor, Sertifikat, SPJ, dan Presentasi.',
      'Memahami sweet-spot Google Sheets (ratusan–ribuan user aktif) agar tidak salah pilih arsitektur.',
    ],
    guideSteps: [
      {
        title: '1. Pisahkan "Wajah" (UI) dari "Gudang" (Google Sheets)',
        body: 'Kesalahan paling umum sekolah dan UMKM adalah menyuruh 50–800 orang mengetik langsung di dalam Google Sheets. Hasilnya: rumus rusak, baris terhapus, dan tampilan berantakan di HP. Solusinya: jadikan Google Sheets sebagai gudang database privat, sementara pengguna hanya berinteraksi lewat Web App mobile-first.',
      },
      {
        title: '2. Konsep "1 Data Murni" (Single Source of Truth)',
        body: 'Setiap kali ada kejadian baru (siswa lapor jurnal, anggota presensi, atau kasir input penjualan), simpan datanya ke 1 tabel transaksi yang rapi tanpa merge cell. Dari 1 tabel bersih ini, Google Apps Script dan AI (Gemini/Antigravity) bisa melahirkan Dashboard, PDF Rapor, Sertifikat, SPJ 5 menit, hingga Slide Presentasi tanpa input ulang.',
      },
      {
        title: '3. Pahami Batas Jujur Google Sheets + Apps Script',
        body: 'Arsitektur ini paling ideal untuk ratusan hingga beberapa ribu pengguna aktif harian (sekolah, organisasi, UMKM, event). Batas resmi Google Sheets adalah 10 juta sel per file dan eksekusi GAS 6 menit/request. Jika bisnis Anda sudah mencapai puluhan ribu transaksi per jam dengan relasi kompleks, saatnya migrasi ke Postgres/Supabase.',
      },
    ],
    pitfallTip:
      'Jangan pernah langsung membuat tampilan sebelum struktur 3 tab Google Sheets Anda bersih. 80% bug di aplikasi Apps Script berasal dari header kolom yang berubah-ubah atau ada sel yang di-merge.',
    videoLabel: 'Video Segmen 1: Peta Besar 1 Data Murni → 7 Output Otomatis',
    videoEmbedUrl: '',
    diagramSteps: [
      { label: 'Input HP (1 Menit)', sub: 'Web App Mobile' },
      { label: 'Apps Script Gate', sub: 'Validasi + LockService' },
      { label: '1 Data Murni', sub: 'Google Sheets Privat' },
      { label: 'Multi-Output AI', sub: 'Dashboard, PDF, SPJ, Video' },
    ],
    promptAi: {
      title: 'Prompt Gemini / Antigravity — Rancang Struktur 1 Data Murni',
      content: `Kamu adalah arsitek sistem Google Sheets + Google Apps Script.
Saya ingin membangun sistem untuk [SEKOLAH / ORGANISASI / USAHA SAYA] dengan jumlah pengguna sekitar [JUMLAH] orang.

Tolong rancang struktur 3 tab Google Sheets (Single Source of Truth):
1. Tab MASTER_DATA (referensi tetap, tanpa merge cell)
2. Tab TRANSAKSI (append-only, kolom Timestamp, Tanggal, ID_Unik, dan data inti)
3. Tab CONFIG_USERS (pengaturan & akun pengelola)

Berikan nama kolom yang bersih (snake_case), tipe datanya, dan jelaskan bagaimana 1 tab TRANSAKSI ini bisa dipakai ulang untuk menghasilkan Dashboard, Laporan PDF, dan Rekap Bulanan tanpa rumus berat di dalam sel.`,
    },
  },
  {
    id: 2,
    code: 'MODUL 02',
    title: 'Desain Database Google Sheets Anti-Lemot (Skala 871+ User)',
    duration: '15 menit',
    summary:
      'Menghindari 5 kesalahan fatal pemula (merge cell, rumus berlapis di tab transaksi, baca sel satu per satu) supaya database ratusan hingga ribuan baris tetap responsif.',
    outcomes: [
      'Menyusun skema 3 tab inti yang siap dipakai Web App maupun AI.',
      'Memisahkan tab transaksi aktif dari tab arsip tahunan (ganti tahun ajaran / tutup buku).',
      'Menyiapkan Google Sheets 100% privat tanpa perlu di-share ke publik.',
    ],
    guideSteps: [
      {
        title: '1. Aturan Wajib 3 Tab Standar',
        body: 'Buat 1 Google Spreadsheet baru lalu siapkan tepat 3 tab: (a) Master_Data untuk daftar nama/kelas/produk yang jarang berubah, (b) Transaksi untuk catatan harian yang terus bertambah ke bawah, dan (c) Users_Admin untuk akun pengelola. Baris 1 WAJIB header murni, freeze row 1, dan DILARANG ada merge cell.',
      },
      {
        title: '2. Haram Taruh Rumus Berat di Tab Transaksi',
        body: 'Jangan menaruh ribuan VLOOKUP/QUERY di dalam tab Transaksi karena setiap kali 1 baris masuk, Google Sheets akan menghitung ulang semua sel. Biarkan tab Transaksi berisi data mentah bersih (plain values), lalu biarkan Apps Script atau tab Rekap terpisah yang menghitung statistiknya.',
      },
      {
        title: '3. Strategi Arsip Tahunan (Agar Tidak Pernah Lemot)',
        body: 'Setiap pergantian tahun ajaran atau tutup buku tahunan, duplikasi tab Transaksi menjadi "Transaksi_2025", lalu kosongkan isi tab Transaksi aktif (sisakan header baris 1). Dengan cara ini, jumlah baris aktif selalu ringan dan loading Web App konsisten di bawah 1 detik.',
      },
    ],
    pitfallTip:
      'Gunakan format tanggal konsisten YYYY-MM-DD (misal 2026-12-19) sebagai teks/ISO di kolom Tanggal agar tidak pernah tertukar antara format DD/MM dan MM/DD saat difilter.',
    videoLabel: 'Video Segmen 2: Bedah Struktur Sheet 871 Siswa yang Tetap Kencang',
    videoEmbedUrl: '',
    diagramSteps: [
      { label: 'Master_Data', sub: 'Referensi Tetap' },
      { label: 'Transaksi_Aktif', sub: 'Plain Values Bersih' },
      { label: 'Arsip_Tahunan', sub: 'Jaga Sheet Tetap Ringan' },
    ],
    codeSnippets: [
      {
        title: 'Script Inisialisasi Otomatis 3 Tab Standar (00_Setup.gs)',
        lang: 'javascript',
        content: `function setupDatabaseAwal() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const schemas = {
    Master_Data: ['No', 'Nama', 'Kategori_Kelas', 'Status'],
    Transaksi: ['Timestamp', 'Tanggal', 'Kategori_Kelas', 'Nama', 'Catatan', 'Status'],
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
  Logger.log('Database 3 tab siap digunakan!');
}`,
      },
    ],
    promptAi: {
      title: 'Prompt Gemini — Audit & Rapikan Spreadsheet Lama Anda',
      content: `Saya punya file Excel/Google Sheets lama dengan kolom: [TEMPEL NAMA KOLOM LAMA ANDA].
Tolong ubah menjadi desain 3 tab Google Sheets (Master_Data, Transaksi, Users_Admin) yang bebas merge cell, ramah Google Apps Script, dan siap dipakai untuk Web App mobile. Buatkan juga fungsi setupDatabaseAwal() dalam Google Apps Script.`,
    },
  },
  {
    id: 3,
    code: 'MODUL 03',
    title: 'Setup Apps Script & Deploy Web App Pertama (doGet)',
    duration: '18 menit',
    summary:
      'Membuat Web App mobile-first yang rapi di HP dengan pemisahan file .gs (server) dan .html (tampilan), lalu deploy Execute as Owner agar Google Sheets tetap 100% privat.',
    outcomes: [
      'Menulis fungsi doGet(e) & include() modular seperti aplikasi profesional.',
      'Mengatur izin Execute as: Me dan Who has access: Anyone secara aman.',
      'Membuka Web App langsung dari HP tanpa instalasi APK dan tanpa biaya hosting.',
    ],
    guideSteps: [
      {
        title: '1. Buka Editor Apps Script dari Google Sheets',
        body: 'Di Google Sheets Anda, klik menu Extensions (Ekstensi) → Apps Script. Di sisi kiri, Anda bisa menambahkan file Script (.gs) untuk logika server dan file HTML (.html) untuk antarmuka pengguna.',
      },
      {
        title: '2. Buat Entry Point doGet(e) yang Mendukung Multi-Halaman',
        body: 'Dengan parameter URL ?page=dashboard atau default Index, 1 proyek Apps Script bisa melayani halaman Form Siswa/Umum sekaligus halaman Dashboard Admin secara terpisah.',
      },
      {
        title: '3. Konfigurasi Deploy yang Benar (Rahasia Keamanan Privat)',
        body: 'Klik Deploy → New deployment → pilih Web app. Pilih Execute as: "Me" (akun Anda) dan Who has access: "Anyone". Dengan setelan ini, pengguna TIDAK perlu diberi akses edit ke Google Sheets Anda — Spreadsheet tetap 100% privat!',
      },
    ],
    pitfallTip:
      'Setiap kali Anda mengubah kode di Apps Script, jangan klik "New deployment" terus-menerus (URL akan berubah). Klik Deploy → Manage deployments → ikon pensil (Edit) → Version: New version → Deploy. URL Web App akan tetap sama selamanya!',
    videoLabel: 'Video Segmen 3: Dari Sheet Kosong Jadi Web App dalam 10 Menit',
    videoEmbedUrl: '',
    diagramSteps: [
      { label: '00_Router.gs', sub: 'doGet() Entry Point' },
      { label: 'Index.html', sub: 'UI Mobile-First' },
      { label: 'Deploy Web App', sub: 'Execute as: Me' },
    ],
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
    .setTitle('Aplikasi Web App Rp 0 Server')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, maximum-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}`,
      },
    ],
    promptAi: {
      title: 'Prompt Gemini — Buat Halaman Mobile-First Tailwind untuk Apps Script',
      content: `Buatkan 1 file Index.html untuk Google Apps Script Web App menggunakan Tailwind CSS CDN.
Desain harus bersih, mobile-first (nyaman dibuka di layar HP 375px), dark/light rapi, dengan:
- Header nama instansi & badge status hari ini
- Form input 3 field: [SEBUTKAN FIELD ANDA]
- Tombol Kirim dengan state loading (disabled saat proses)
- Notifikasi toast sukses/gagal
Gunakan google.script.run.withSuccessHandler().withFailureHandler() untuk memanggil fungsi server simpanLaporan(payload).`,
    },
  },
  {
    id: 4,
    code: 'MODUL 04',
    title: 'Form Input 1 Menit + Dashboard Rekap Real-Time (Batch I/O)',
    duration: '22 menit',
    summary:
      'Menghubungkan tombol kirim di HP ke backend Google Apps Script lewat google.script.run dan membaca ribuan baris sekali jalan pakai getValues() agar dashboard instan.',
    outcomes: [
      'Mengirim payload form dari HP ke backend GAS dengan feedback loading & validasi.',
      'Membaca ribuan baris sekali jalan pakai getValues() (haram loop getRange per sel).',
      'Menampilkan kartu statistik harian, persentase capaian, dan daftar riwayat terbaru.',
    ],
    guideSteps: [
      {
        title: '1. Komunikasi Frontend ↔ Backend dengan google.script.run',
        body: 'Di Apps Script HTML Service, Anda tidak perlu repot setup REST API atau CORS untuk form internal. Cukup panggil google.script.run.withSuccessHandler(onOk).withFailureHandler(onErr).simpanLaporan(payload) langsung dari JavaScript di browser.',
      },
      {
        title: '2. Aturan Emas Performa: 1x getValues() di Memori',
        body: 'Membaca 871 baris satu per satu dalam loop membutuhkan 25–40 detik. Membaca 871 baris sekaligus dalam 1 perintah sheet.getRange(2, 1, lastRow - 1, 6).getValues() lalu memfilternya di array JavaScript hanya butuh kurang dari 0,3 detik!',
      },
      {
        title: '3. Hitung Ringkasan di Server, Kirim JSON Ringan ke HP',
        body: 'Jangan kirim seluruh 5.000 baris mentah ke HP pengguna. Lakukan agregasi (total hari ini, persentase, 15 baris terbaru) di sisi server .gs lalu kembalikan objek JSON kecil agar kuota internet HP pengguna hemat dan render instan.',
      },
    ],
    pitfallTip:
      'Objek Date() bawaan JavaScript di Apps Script sering gagal terkirim (menjadi null) lewat google.script.run. Selalu ubah tanggal menjadi string dengan Utilities.formatDate(val, "Asia/Jakarta", "yyyy-MM-dd") sebelum return ke frontend!',
    videoLabel: 'Video Segmen 4: Simulasi Input HP Langsung Muncul di Dashboard',
    videoEmbedUrl: '',
    diagramSteps: [
      { label: 'Form HP', sub: 'google.script.run' },
      { label: 'Batch Read', sub: 'getValues() 1x Baca' },
      { label: 'JSON Ringan', sub: 'Render Instan di HP' },
    ],
    codeSnippets: [
      {
        title: 'Fungsi Statistik Dashboard Cepat (Batch Read 1x)',
        lang: 'javascript',
        content: `function getRingkasanHariIni() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const shMaster = ss.getSheetByName('Master_Data');
  const shTrx = ss.getSheetByName('Transaksi');

  const totalTarget = shMaster ? Math.max(0, shMaster.getLastRow() - 1) : 0;
  if (!shTrx || shTrx.getLastRow() < 2) {
    return { success: true, totalTarget: totalTarget, totalHariIni: 0, terbaru: [] };
  }

  const today = Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyy-MM-dd');
  // 1x Batch Read seluruh baris transaksi ke memori
  const rows = shTrx.getRange(2, 1, shTrx.getLastRow() - 1, 6).getValues();

  const unikHariIni = new Set();
  const terbaru = [];

  for (let i = rows.length - 1; i >= 0; i--) {
    const tgl = String(rows[i][1] || '').substring(0, 10);
    const nama = String(rows[i][3] || '').trim();
    if (tgl === today && nama) unikHariIni.add(nama.toLowerCase());
    if (terbaru.length < 15) {
      terbaru.push({
        waktu: String(rows[i][0] || ''),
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
      title: 'Prompt Gemini — Tambah Filter Kelas/Kategori & Grafik di Dashboard',
      content: `Berdasarkan fungsi getRingkasanHariIni() di Google Apps Script ini, tambahkan:
1. Rekap jumlah pelapor per Kategori_Kelas (diurutkan dari tertinggi untuk Leaderboard)
2. Filter berdasarkan rentang tanggal (startDate dan endDate)
Pastikan tetap menggunakan 1x batch getValues() tanpa loop getRange() dan format semua tanggal menjadi string YYYY-MM-DD.`,
    },
  },
  {
    id: 5,
    code: 'MODUL 05',
    title: 'Standar Produksi: LockService, Anti-Duplikat, Cache & SHA-256',
    duration: '20 menit',
    summary:
      'Menjawab pertanyaan wajib developer: mencegah data bentrok saat ratusan orang input bersamaan, mencegah baris ganda, mempercepat loading, dan hashing password.',
    outcomes: [
      'Mengamankan jalur tulis serentak dengan LockService.getScriptLock().',
      'Menerapkan pola Idempotent Upsert agar klik 2x tidak menciptakan data duplikat.',
      'Menggunakan CacheService untuk data master dan hashing password native SHA-256.',
    ],
    guideSteps: [
      {
        title: '1. Cegah Race Condition dengan LockService.getScriptLock()',
        body: 'Jika 30 siswa menekan tombol Kirim di detik yang sama, tanpa lock baris bisa saling menimpa. Bungkus operasi tulis dengan lock.waitLock(15000) dan wajib lepaskan di blok finally { lock.releaseLock(); } agar antrean masuk selalu serial dan aman.',
      },
      {
        title: '2. Cegah Data Ganda dengan Pola Idempotent Upsert',
        body: 'Di dalam blok lock, cek apakah kombinasi (Tanggal + Kategori + Nama) sudah ada. Jika sudah ada, perbarui baris lama (setValues); jika belum ada, baru tambah baris baru (appendRow). Klik tombol 2–3 kali karena sinyal lemot tidak akan pernah menghasilkan data duplikat.',
      },
      {
        title: '3. Percepat Baca Data Master dengan CacheService',
        body: 'Daftar 871 nama siswa jarang berubah tiap menit. Simpan hasil baca Master_Data di CacheService.getScriptCache() selama 10 menit (600 detik). Loading halaman jadi 3–5x lebih cepat dan kuota baca Spreadsheet jauh lebih hemat.',
      },
      {
        title: '4. Keamanan Password dengan SHA-256 Native GAS',
        body: 'Untuk akun admin/operator di lingkungan produksi, jangan simpan password plain text. Gunakan Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, salt + ":" + password) bawaan Google Apps Script tanpa perlu library eksternal apa pun.',
      },
    ],
    pitfallTip:
      'Selalu letakkan lock.releaseLock() di dalam blok finally — bukan hanya di akhir try. Jika terjadi error di tengah proses, finally menjamin kunci tetap dilepas sehingga pengguna lain tidak ikut macet.',
    videoLabel: 'Video Segmen 5: Proteksi Race Condition & Keamanan Password',
    videoEmbedUrl: '',
    diagramSteps: [
      { label: 'ScriptLock', sub: 'Antre Tulis Aman' },
      { label: 'Idempotent Upsert', sub: '0 Data Duplikat' },
      { label: 'CacheService', sub: 'Baca Instan' },
      { label: 'SHA-256 Hash', sub: 'Password Terlindungi' },
    ],
    codeSnippets: [
      {
        title: 'Pola Produksi Lengkap: LockService + Upsert + SHA-256 (02_Security.gs)',
        lang: 'javascript',
        content: `function hashPasswordSha256(plainText, salt) {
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
    lock.waitLock(15000); // Antre maksimal 15 detik
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName('Transaksi');
    const ts = Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyy-MM-dd HH:mm:ss');
    const tgl = String(payload.tanggal || ts.substring(0, 10)).substring(0, 10);
    const kat = String(payload.kategori || '').trim();
    const nama = String(payload.nama || '').trim();
    const catatan = String(payload.catatan || '').trim();

    if (!kat || !nama) return { success: false, message: 'Kategori dan Nama wajib diisi.' };

    const rowBaru = [ts, tgl, kat, nama, catatan, 'Terkirim'];
    const lastRow = sh.getLastRow();
    let existingRowIdx = -1;

    // Idempotent Upsert: cek duplikat (Tanggal + Kategori + Nama)
    if (lastRow >= 2) {
      const cek = sh.getRange(2, 2, lastRow - 1, 3).getValues();
      for (let i = 0; i < cek.length; i++) {
        if (
          String(cek[i][0]).substring(0, 10) === tgl &&
          String(cek[i][1]).trim().toLowerCase() === kat.toLowerCase() &&
          String(cek[i][2]).trim().toLowerCase() === nama.toLowerCase()
        ) {
          existingRowIdx = i + 2;
          break;
        }
      }
    }

    if (existingRowIdx > 0) {
      sh.getRange(existingRowIdx, 1, 1, rowBaru.length).setValues([rowBaru]);
      return { success: true, updated: true, message: 'Laporan hari ini berhasil diperbarui!' };
    }
    sh.appendRow(rowBaru);
    return { success: true, updated: false, message: 'Laporan baru berhasil disimpan!' };
  } catch (err) {
    return { success: false, message: 'Server sibuk / error: ' + err.message };
  } finally {
    lock.releaseLock();
  }
}`,
      },
    ],
    promptAi: {
      title: 'Prompt Gemini — Audit Keamanan & Concurrency Script Anda',
      content: `Tolong audit kode Google Apps Script saya di bawah ini terhadap 4 standar produksi:
1. Apakah jalur tulis sudah memakai LockService.getScriptLock() + finally releaseLock()?
2. Apakah ada potensi data duplikat jika user klik kirim 2x?
3. Apakah ada loop getRange() yang membuat script lambat?
4. Apakah autentikasi admin sudah memakai hash SHA-256 (Utilities.computeDigest)?
Tunjukkan baris yang perlu diperbaiki beserta kode perbaikannya.`,
    },
  },
  {
    id: 6,
    code: 'MODUL 06',
    title: 'The AI Multiplier: 1 Data Murni → Rapor, Sertifikat, SPJ, Presentasi & Video',
    duration: '25 menit',
    summary:
      'Studi kasus nyata ekosistem KOMANDO + Gemini/Antigravity: cara mengolah 1 database Google Sheets yang sama menjadi puluhan output bernilai tinggi tanpa kerja ulang.',
    outcomes: [
      'Menghasilkan Rapor Evaluasi & Sertifikat PDF otomatis siap cetak dari baris Google Sheets.',
      'Menyusun Laporan SPJ / Pertanggungjawaban rapi dalam 5 menit.',
      'Mengubah data murni menjadi Slide Presentasi, Naskah Video, Lirik Persembahan, dan Konten Sharing.',
    ],
    guideSteps: [
      {
        title: '1. Cetak Rapor & Sertifikat PDF Otomatis 1-Klik',
        body: 'Siapkan 1 template Google Docs/Slides dengan placeholder seperti {{NAMA}}, {{KELAS}}, {{TOTAL_HADIR}}, dan {{PREDIKAT}}. Apps Script cukup menggandakan template, mengganti seluruh placeholder dari baris Google Sheets, lalu mengekspornya langsung menjadi PDF rapi di Google Drive.',
      },
      {
        title: '2. Laporan SPJ / Pertanggungjawaban dalam 5 Menit',
        body: 'Karena semua transaksi kehadiran, iuran, atau pengeluaran sudah tercatat bersih di 1 tab Transaksi, Anda tidak perlu lagi rekap ulang tiap akhir semester. Cukup tarik ringkasan agregat → cetak PDF resmi lengkap dengan tanda tangan & nomor surat.',
      },
      {
        title: '3. Ekspor Ringkasan Data ke Gemini / Antigravity untuk Presentasi & Video',
        body: 'Dari data murni yang sama (misal rekap 1 tahun kegiatan organisasi/sekolah), minta AI merangkum capaian tertinggi, cerita transformasi, naskah slide rapat pimpinan, hingga naskah video apresiasi / lirik persembahan. 1 sumber data murni melahirkan seluruh ekosistem komunikasi Anda.',
      },
    ],
    pitfallTip:
      'Jangan lupa memanggil doc.saveAndClose() sebelum mengambil file.getAs("application/pdf") di Apps Script! Tanpa saveAndClose(), teks hasil replaceText() tidak akan muncul di PDF.',
    videoLabel: 'Video Segmen 6: Demo Nyata 1 Database KOMANDO Melahirkan 6 Produk',
    videoEmbedUrl: '',
    diagramSteps: [
      { label: '1 Sheet Murni', sub: 'Data Anggota & Aktivitas' },
      { label: 'GAS PDF Engine', sub: 'Rapor, Sertifikat, SPJ' },
      { label: 'Gemini / Antigravity', sub: 'Slide, Video, Lirik' },
      { label: 'Publikasi & Sharing', sub: 'Nilai Tambah Maksimal' },
    ],
    codeSnippets: [
      {
        title: 'Generator Sertifikat / Rapor PDF Otomatis dari 1 Baris Sheet',
        lang: 'javascript',
        content: `function buatPdfDariTemplate(templateDocId, folderOutputId, dataRow) {
  const folder = DriveApp.getFolderById(folderOutputId);
  const copyFile = DriveApp.getFileById(templateDocId)
    .makeCopy('Dokumen_' + dataRow.nama, folder);

  const doc = DocumentApp.openById(copyFile.getId());
  const body = doc.getBody();
  body.replaceText('{{NAMA}}', dataRow.nama || '-');
  body.replaceText('{{KELAS}}', dataRow.kategori || '-');
  body.replaceText('{{TOTAL}}', String(dataRow.total || 0));
  body.replaceText('{{TANGGAL}}', Utilities.formatDate(new Date(), 'Asia/Jakarta', 'dd MMM yyyy'));
  doc.saveAndClose(); // WAJIB sebelum convert ke PDF!

  const pdfBlob = copyFile.getAs('application/pdf').setName('Dokumen_' + dataRow.nama + '.pdf');
  const pdfFile = folder.createFile(pdfBlob);
  copyFile.setTrashed(true); // Hapus file temp Docs agar Drive tetap rapi
  return pdfFile.getUrl();
}`,
      },
    ],
    promptAi: {
      title: 'Prompt Gemini / Antigravity — Ubah 1 Data Sheet Jadi Rapor, Presentasi & Naskah Video',
      content: `Saya memiliki data ringkasan dari 1 database Google Sheets berikut:
[TEMPEL RINGKASAN DATA / CSV ANDA]

Bantu saya menghasilkan 3 output sekaligus dari data murni ini:
1. Narasi evaluasi singkat (2 kalimat personal) untuk masing-masing peserta/anggota di Rapor PDF.
2. Outline 6 slide presentasi rapat pimpinan (Judul, Angka Kunci, Temuan, & Rekomendasi).
3. Naskah video apresiasi 60 detik yang hangat dan membanggakan untuk dibagikan ke orang tua / tim.`,
    },
  },
  {
    id: 7,
    code: 'MODUL 07',
    title: 'Starter Kit Siap Copy ("Si Paling Lapor") & Modifikasi 15 Menit',
    duration: '15 menit · Full Source Starter Kit',
    summary:
      'Salin langsung Starter Kit 2 file (Code.gs + Index.html) ke Google Sheets baru Anda — sudah dilengkapi Form Mobile 1 Menit, Dashboard Live, LockService, Upsert, dan CacheService.',
    outcomes: [
      'Menjalankan 1 aplikasi end-to-end pertama Anda dalam waktu kurang dari 10 menit.',
      'Memodifikasi label & kolom untuk kasus sekolah, UMKM, atau organisasi pakai prompt AI.',
      'Checklist serah terima ke pengguna/klien agar sistem langsung dipakai di lapangan.',
    ],
    guideSteps: [
      {
        title: '1. Buat 1 Google Spreadsheet Baru & Tempel 2 File Starter Kit',
        body: 'Buat Spreadsheet baru → buka Extensions → Apps Script. Ganti seluruh isi Code.gs dengan kode Starter Kit #1 di bawah, lalu buat file HTML baru bernama "Index" dan tempel kode Starter Kit #2.',
      },
      {
        title: '2. Jalankan setupDatabaseAwal() 1 Kali, Lalu Deploy Web App',
        body: 'Pilih fungsi setupDatabaseAwal di dropdown atas editor Apps Script → klik Run (izinkan akses Google Anda). Setelah tab Master_Data dan Transaksi otomatis terbentuk, klik Deploy → New deployment → Web app (Execute as: Me, Access: Anyone).',
      },
      {
        title: '3. Buka URL Web App dari HP & Uji Coba Real-Time!',
        body: 'Buka URL hasil deploy di HP Anda. Kirim 1 laporan → lihat angka statistik di bagian atas langsung naik dan baris baru langsung muncul di Google Sheets Anda secara real-time!',
      },
    ],
    pitfallTip:
      'Setelah Starter Kit ini jalan mulus di Google Drive Anda, gunakan Prompt Modifikasi di bawah bersama Gemini/Antigravity untuk mengubahnya menjadi aplikasi kasir, absensi, inventaris, atau jurnal sekolah sesuai kebutuhan Anda.',
    videoLabel: 'Video Segmen 7: Walkthrough Copy & Modifikasi Starter Kit dalam 10 Menit',
    videoEmbedUrl: '',
    diagramSteps: [
      { label: 'Copy Code.gs & Index.html', sub: '2 File Utuh Siap Jalan' },
      { label: 'Run Setup & Deploy', sub: 'Execute as: Me' },
      { label: 'Modifikasi via AI', sub: 'Sesuaikan Kebutuhan Anda' },
    ],
    codeSnippets: [
      {
        title: 'STARTER KIT #1 — Code.gs (Salin Utuh ke Editor Apps Script)',
        lang: 'javascript',
        content: `// ============================================================
// STARTER KIT "SI PALING LAPOR" — INKARSA /belajar (Rp 0 Server)
// ============================================================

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
  return 'Setup berhasil!';
}

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Si Paling Lapor — Starter App Rp 0 Server')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, maximum-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function getAppData() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const shMaster = ss.getSheetByName('Master_Data');
  const shTrx = ss.getSheetByName('Transaksi');
  const today = Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyy-MM-dd');

  const masterRows = (shMaster && shMaster.getLastRow() >= 2)
    ? shMaster.getRange(2, 1, shMaster.getLastRow() - 1, 4).getValues()
    : [];
  const daftarNama = masterRows.filter(r => r[1]).map(r => ({ nama: String(r[1]), kategori: String(r[2] || '-') }));

  const trxRows = (shTrx && shTrx.getLastRow() >= 2)
    ? shTrx.getRange(2, 1, shTrx.getLastRow() - 1, 6).getValues()
    : [];

  const unikHariIni = new Set();
  const terbaru = [];
  for (let i = trxRows.length - 1; i >= 0; i--) {
    const tgl = String(trxRows[i][1] || '').substring(0, 10);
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
    const ts = Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyy-MM-dd HH:mm:ss');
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
        if (String(cek[i][0]).substring(0, 10) === tgl && String(cek[i][2]).trim().toLowerCase() === nama.toLowerCase()) {
          idxAda = i + 2;
          break;
        }
      }
    }
    if (idxAda > 0) {
      sh.getRange(idxAda, 1, 1, 6).setValues([rowBaru]);
      return { success: true, message: 'Laporan hari ini diperbarui (anti-duplikat aktif)!' };
    }
    sh.appendRow(rowBaru);
    return { success: true, message: 'Laporan berhasil tersimpan ke Google Sheets!' };
  } catch (e) {
    return { success: false, message: e.message };
  } finally {
    lock.releaseLock();
  }
}`,
      },
      {
        title: 'STARTER KIT #2 — Index.html (Buat File HTML "Index" di Apps Script)',
        lang: 'html',
        content: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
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
        Kirim Laporan →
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
    function loadData() {
      google.script.run.withSuccessHandler(function(d) {
        document.getElementById('stat-today').textContent = d.totalHariIni;
        document.getElementById('stat-total').textContent = d.totalMaster;
        const sel = document.getElementById('inp-nama');
        sel.innerHTML = '';
        masterMap = {};
        d.daftarNama.forEach(function(item) {
          masterMap[item.nama] = item.kategori;
          const opt = document.createElement('option');
          opt.value = item.nama;
          opt.textContent = item.nama + ' (' + item.kategori + ')';
          sel.appendChild(opt);
        });
        const list = document.getElementById('list-terbaru');
        list.innerHTML = d.terbaru.map(function(r) {
          return '<div class="p-2.5 rounded-xl bg-slate-950 border border-slate-800"><div class="font-bold text-white">' + r.nama + ' <span class="text-slate-400 font-normal">• ' + r.tanggal + '</span></div><div class="text-slate-300 mt-0.5">' + r.catatan + '</div></div>';
        }).join('') || '<div class="text-slate-500">Belum ada laporan.</div>';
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
        btn.textContent = 'Kirim Laporan →';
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
      title: 'Prompt Gemini — Modifikasi Starter Kit Jadi Aplikasi Bisnis/Sekolah Anda',
      content: `Saya memiliki Starter Kit Google Apps Script (Code.gs + Index.html) dengan 2 tab: Master_Data dan Transaksi.
Tolong modifikasi Starter Kit ini untuk kebutuhan: [CONTOH: Kasir Kedai Kopi / Presensi Ekskul / Jurnal Piket Guru].
Tambahkan field input: [SEBUTKAN FIELD BARU], lalu tetap pertahankan LockService.getScriptLock(), anti-duplikat upsert, dan batch getValues().`,
    },
  },
];
