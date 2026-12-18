export interface BelajarModule {
  id: number;
  code: string;
  title: string;
  duration: string;
  freePreview?: boolean;
  summary: string;
  outcomes: string[];
  videoLabel: string;
  videoEmbedUrl?: string; // Isi URL embed YouTube Unlisted nanti, misal: https://www.youtube.com/embed/VIDEO_ID
  diagramSteps: { label: string; sub: string }[];
  promptAi?: {
    title: string;
    content: string;
  };
  codeSnippet?: {
    title: string;
    lang: string;
    content: string;
  };
}

export const BELAJAR_CONFIG = {
  pricePromo: 'Rp 29.000',
  priceNormal: 'Rp 99.000',
  // Ganti 1 baris ini dengan URL produk Scalev Anda setelah dibuat
  scalevCheckoutUrl:
    'https://wa.me/6282118313655?text=Halo%20Kang%20Apri,%20saya%20mau%20beli%20akses%20Portal%20Belajar%201%20Data%20Google%20Sheets%20(Rp%2029.000)%20via%20Scalev.',
  // Isi URL Web App GAS dari scripts/gas-belajar-license-api.gs setelah di-deploy agar verifikasi kode unik berjalan real-time dari Google Sheets
  licenseVerifyApiUrl: '',
  communityGroupUrl: 'https://t.me/+INKARSA_KOMUNITAS_BELAJAR',
  starterKitUrl: '#starter-kit',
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
      'Menghitung efisiensi nyata: Rp 0 biaya server bulanan vs langganan SaaS/VPS.',
      'Memetakan 1 sumber data murni (Single Source of Truth) untuk melahirkan Web App, Rapor, Sertifikat, SPJ, dan Presentasi.',
      'Memahami sweet-spot Google Sheets (ratusan–ribuan user aktif) agar tidak salah pilih arsitektur.',
    ],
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
    title: 'Desain Database Google Sheets Anti-Lemot',
    duration: '15 menit',
    summary:
      'Menghindari 5 kesalahan fatal pemula (merge cell, VLOOKUP berlapis di ribuan baris, dan baca sel satu per satu) supaya database 871+ pengguna tetap ringan.',
    outcomes: [
      'Menyusun skema 3 tab inti yang siap dipakai Web App maupun AI.',
      'Memisahkan data transaksi aktif dan arsip tahunan (tahun ajaran / tutup buku).',
      'Menyiapkan Google Sheets 100% privat tanpa perlu dibuka ke publik.',
    ],
    videoLabel: 'Video Segmen 2: Bedah Struktur Sheet 871 Siswa yang Tetap Kencang',
    videoEmbedUrl: '',
    diagramSteps: [
      { label: 'Master_Data', sub: '871 Baris Referensi' },
      { label: 'Transaksi_Aktif', sub: 'Append-Only Bersih' },
      { label: 'Arsip_Tahunan', sub: 'Ringankan Sheet Aktif' },
    ],
  },
  {
    id: 3,
    code: 'MODUL 03',
    title: 'Setup Apps Script & Deploy Web App Pertama (doGet)',
    duration: '18 menit',
    summary:
      'Membuat Web App mobile-first yang rapi di HP dengan pemisahan file .gs (server) dan .html (tampilan), lalu deploy Execute as Owner agar data tetap aman.',
    outcomes: [
      'Menulis fungsi doGet(e) & include() modular seperti aplikasi profesional.',
      'Mengatur izin Execute as: Me dan Who has access: Anyone secara aman.',
      'Mengetes tampilan langsung dari HP tanpa instalasi server apa pun.',
    ],
    videoLabel: 'Video Segmen 3: Dari Sheet Kosong Jadi Web App dalam 10 Menit',
    videoEmbedUrl: '',
    diagramSteps: [
      { label: '00_Router.gs', sub: 'doGet() Entry Point' },
      { label: 'Index.html', sub: 'UI Mobile-First' },
      { label: 'Deploy Web App', sub: 'Execute as Owner' },
    ],
    codeSnippet: {
      title: 'Boilerplate doGet() Modular (00_Router.gs)',
      lang: 'javascript',
      content: `function doGet(e) {
  const page = (e && e.parameter && e.parameter.page) ? e.parameter.page : 'Index';
  return HtmlService.createTemplateFromFile(page)
    .evaluate()
    .setTitle('Aplikasi Web App Rp 0 Server')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}`,
    },
  },
  {
    id: 4,
    code: 'MODUL 04',
    title: 'Form Input 1 Menit + Dashboard Rekap Real-Time',
    duration: '22 menit',
    summary:
      'Menghubungkan tombol kirim di HP ke backend Google Apps Script lewat google.script.run dan menampilkan grafik/rekap otomatis tanpa reload halaman.',
    outcomes: [
      'Mengirim payload form dari HP ke backend GAS dengan feedback loading & toast.',
      'Membaca ribuan baris sekali jalan pakai getValues() (Batch I/O).',
      'Membuat kartu ringkasan, filter kategori/kelas, dan tabel riwayat.',
    ],
    videoLabel: 'Video Segmen 4: Simulasi Input HP Langsung Muncul di Dashboard',
    videoEmbedUrl: '',
    diagramSteps: [
      { label: 'Form HP', sub: 'google.script.run' },
      { label: 'Batch Write', sub: 'Validasi & Simpan' },
      { label: 'Dashboard Live', sub: 'getValues() 1x Baca' },
    ],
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
      'Menggunakan CacheService dan hashing password native SHA-256 (Utilities.computeDigest).',
    ],
    videoLabel: 'Video Segmen 5: Proteksi Race Condition & Keamanan Password',
    videoEmbedUrl: '',
    diagramSteps: [
      { label: 'ScriptLock', sub: 'Antre Tulis Aman' },
      { label: 'Idempotent Upsert', sub: '0 Data Duplikat' },
      { label: 'CacheService', sub: 'Baca Instan' },
      { label: 'SHA-256 Hash', sub: 'Password Terlindungi' },
    ],
    codeSnippet: {
      title: 'Pola Produksi: ScriptLock + SHA-256 Native GAS',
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

function simpanAmanAntiBentrok(payload) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    // Cek duplikat lalu update/append di dalam lock
    return { success: true };
  } finally {
    lock.releaseLock();
  }
}`,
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
      'Menghasilkan Rapor Evaluasi & Sertifikat PDF otomatis siap cetak dari baris Sheets.',
      'Menyusun Laporan SPJ / Pertanggungjawaban rapi dalam 5 menit.',
      'Mengubah data murni menjadi draf Slide Presentasi, Naskah Video, dan Konten Sharing dengan AI.',
    ],
    videoLabel: 'Video Segmen 6: Demo Nyata 1 Database KOMANDO Melahirkan 6 Produk',
    videoEmbedUrl: '',
    diagramSteps: [
      { label: '1 Sheet Murni', sub: 'Data Anggota & Aktivitas' },
      { label: 'Gemini / Antigravity', sub: 'Prompt Terstruktur' },
      { label: 'Dokumen Resmi', sub: 'Rapor, Sertifikat, SPJ' },
      { label: 'Media & Sharing', sub: 'Slide, Video, Utas' },
    ],
    promptAi: {
      title: 'Prompt Gemini / Antigravity — Ubah 1 Data Sheet Jadi Rapor & Presentasi',
      content: `Saya memiliki 1 tabel data Google Sheets dengan kolom: [SEBUTKAN KOLOM].
Bantu saya membuat 2 hal sekaligus dari struktur data ini:
1. Script Google Apps Script untuk mencetak Rapor / Sertifikat PDF otomatis ke Google Drive (1 klik per baris).
2. Ringkasan eksekutif 5 slide presentasi yang menyoroti tren utama, capaian tertinggi, dan rekomendasi tindak lanjut untuk pimpinan.`,
    },
  },
  {
    id: 7,
    code: 'MODUL 07',
    title: 'Starter Kit Siap Copy, Modifikasi Cepat & Paket Serah Terima',
    duration: '15 menit',
    summary:
      'Langkah menyalin Starter Kit Mini-App ke Google Drive Anda sendiri, mengubah warna/judul untuk kasus sekolah/UMKM/organisasi, dan checklist serah terima.',
    outcomes: [
      'Menyalin Starter Kit Mini-App bersih (Form + Dashboard + LockService + SHA-256).',
      'Memodifikasi kolom & label dalam 15 menit dengan bantuan Gemini AI.',
      'Checklist serah terima ke tim/klien agar sistem benar-benar dipakai di lapangan.',
    ],
    videoLabel: 'Video Segmen 7: Walkthrough Copy & Modifikasi Starter Kit',
    videoEmbedUrl: '',
    diagramSteps: [
      { label: 'Copy Starter Kit', sub: 'Ke Google Drive Anda' },
      { label: 'Sesuaikan Kolom', sub: 'Dipandu Prompt AI' },
      { label: 'Go Live!', sub: 'Dipakai Tim / Klien' },
    ],
  },
];
