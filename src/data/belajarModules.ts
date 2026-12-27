export interface GuideStep {
  title: string;
  body: string;
}

export interface CodeBlock {
  title: string;
  lang: string;
  content: string;
}

export interface TroubleshootingItem {
  symptom: string;
  fix: string;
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
  troubleshooting?: TroubleshootingItem[];
  pitfallTip: string;
  videoLabel: string;
  videoStatus?: string;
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
  projectGoalName: 'Si Paling Lapor (Aplikasi Laporan & Rekap Harian)',
  lynkCheckoutUrl: 'https://lynk.id/madebyaapri/28erj9d0ewxq',
  whatsappOrderUrl:
    'https://wa.me/6282118313655?text=Halo%20Kang%20Apri,%20saya%20mau%20tanya%20%2F%20beli%20akses%20Portal%20Belajar%201%20Data%20Google%20Sheets%20(Rp%2029.000).',
  // Server-side content gate (Vercel Serverless Function)
  contentGateApiUrl: '/api/belajar-content',
  // Template Google Sheets resmi siap duplikat (/copy) ke Google Drive pembeli
  templateSheetCopyUrl:
    'https://docs.google.com/spreadsheets/d/1d89jPpRN6wzAosqGtQN_n1wx1KN28P14L9DH4F7miLw/copy',
  communityGroupUrl:
    'https://wa.me/6282118313655?text=Halo%20Kang%20Apri,%20saya%20member%20Portal%20Belajar%20ingin%20gabung%20grup%20diskusi.',
};

// Catatan Keamanan:
// Hanya Pos 1 (Gratis Preview) yang berisi materi penuh di build statis.
// Isi lengkap Pos 2-7 (materi, kode, prompt, kuis, dan Starter Kit) disimpan di
// server (api/_belajarPaidData.js) dan hanya dikirim lewat /api/belajar-content
// setelah kode akses unik diverifikasi.
export const BELAJAR_MODULES: BelajarModule[] = [
  {
    id: 1,
    code: 'MODUL 01',
    title: 'Peta Proyek "Si Paling Lapor" & Arsitektur 1 Data Murni (Rp 0 Server)',
    duration: '12 menit · Gratis Preview',
    freePreview: true,
    summary:
      'Kenali dulu hasil akhir yang akan kamu bangun dari Pos 1 sampai Pos 7: Web App "Si Paling Lapor" (Form Input HP + Dashboard Rekap Real-Time + Ekspor PDF) dari 1 Google Sheets tanpa sewa server, lengkap dengan batas jujur Google Apps Script.',
    outcomes: [
      'Melihat wujud akhir proyek tunggal "Si Paling Lapor" agar alur belajar dari Pos 1 hingga Pos 7 selalu nyambung.',
      'Memisahkan "Wajah" (Web App HP) dari "Gudang" (Google Sheets Privat) dalam 1 sumber data murni.',
      'Memahami batas jujur Google Apps Script (6 menit/eksekusi, 30 eksekusi simultan per user, dan 10 juta sel).',
    ],
    guideSteps: [
      {
        title: '1. Kenali Hasil Akhirnya Dulu: Aplikasi "Si Paling Lapor"',
        body: 'Supaya belajar terasa nyambung dari awal sampai akhir, di seluruh 7 Pos ini kita fokus membangun 1 aplikasi utuh bernama "Si Paling Lapor": anggota/tim memilih nama di HP, mengisi laporan harian dalam 1 menit, angka statistik harian di Dashboard langsung naik real-time, dan datanya tersimpan rapi di Google Sheets milikmu sendiri.',
      },
      {
        title: '2. Pisahkan "Wajah" (Web App HP) dari "Gudang" (Google Sheets Privat)',
        body: 'Kesalahan umum tim/sekolah/UMKM adalah menyuruh banyak orang mengetik langsung di file Google Sheets. Hasilnya: rumus rusak, baris terhapus, dan tidak nyaman di HP. Solusinya: simpan data di 1 Google Sheets privat (3 tab bersih tanpa merge cell), sedangkan pengguna hanya membuka Web App mobile-first.',
      },
      {
        title: '3. Pahami Batas Jujur Google Sheets + Apps Script',
        body: 'Arsitektur ini ideal untuk puluhan hingga beberapa ratus pengguna aktif harian (sekolah, organisasi, UMKM, event) dengan biaya server Rp 0. Batas resmi Google Apps Script yang wajib diketahui: durasi eksekusi maksimal 6 menit/request, maksimal 30 eksekusi simultan per akun pemilik (karena mode Execute as: Me memakai 1 kuota bersama), dan batas 10 juta sel per file Spreadsheet. Jika ratusan orang menekan Kirim di detik yang persis sama secara terus-menerus, saatnya pindah ke database SQL (Postgres/Supabase).',
      },
    ],
    pitfallTip:
      'Klik tombol "Duplikat Template Google Sheets" di atas agar 3 tab standar (Master_Data, Transaksi, Users_Admin) langsung masuk ke Google Drive Anda tanpa salah nama kolom atau merge cell.',
    videoLabel: 'Video Segmen 1: Peta Proyek "Si Paling Lapor" & Arsitektur 1 Data Murni',
    videoStatus: 'Video Menyusul (Dijadwalkan)',
    videoEmbedUrl: '',
    diagramSteps: [
      { label: 'Input HP (1 Menit)', sub: 'Web App Si Paling Lapor' },
      { label: 'Apps Script Gate', sub: 'Validasi + LockService' },
      { label: '1 Data Murni', sub: 'Google Sheets Privat' },
      { label: 'Output Otomatis', sub: 'Dashboard & PDF' },
    ],
    promptAi: {
      title: 'Prompt Gemini / Antigravity: Rancang Struktur 3 Tab Proyek Anda',
      content: `Kamu adalah arsitek sistem Google Sheets + Google Apps Script.
Saya ingin membangun aplikasi pelaporan harian ala "Si Paling Lapor" untuk [TIM / SEKOLAH / USAHA SAYA] dengan jumlah pengguna sekitar [JUMLAH] orang.

Tolong rancang struktur 3 tab Google Sheets (Single Source of Truth):
1. Tab Master_Data (daftar nama & kategori/divisi, tanpa merge cell)
2. Tab Transaksi (append-only, kolom Timestamp, Tanggal YYYY-MM-DD, Kategori, Nama, Catatan, Status)
3. Tab Users_Admin (akun pengelola)

Berikan contoh 5 baris data dummy agar langsung siap saya uji coba.`,
    },
  },
  {
    id: 2,
    code: 'MODUL 02',
    title: 'Desain Database Google Sheets Anti-Lemot (3 Tab Standar)',
    duration: '15 menit',
    summary:
      'Menyiapkan 3 tab Google Sheets bersih untuk "Si Paling Lapor" lengkap dengan script setupDatabaseAwal() otomatis dan strategi arsip periodik.',
    outcomes: [],
    guideSteps: [],
    pitfallTip: '',
    videoLabel: 'Video Segmen 2: Bedah Struktur 3 Tab Google Sheets',
    videoStatus: 'Video Menyusul (Dijadwalkan)',
    diagramSteps: [],
  },
  {
    id: 3,
    code: 'MODUL 03',
    title: 'Setup Apps Script & Deploy Web App Pertama (doGet)',
    duration: '18 menit',
    summary:
      'Menulis entry point doGet(e), mengatur Deploy Web App (Execute as: Me), memahami peringatan privasi mode Anyone, dan cara update versi tanpa ganti link.',
    outcomes: [],
    guideSteps: [],
    pitfallTip: '',
    videoLabel: 'Video Segmen 3: Deploy Web App Pertama',
    videoStatus: 'Video Menyusul (Dijadwalkan)',
    diagramSteps: [],
  },
  {
    id: 4,
    code: 'MODUL 04',
    title: 'Form Input 1 Menit + Dashboard Rekap Real-Time (Batch I/O)',
    duration: '22 menit',
    summary:
      'Menghubungkan form HP lewat google.script.run, membaca data 1x dengan getValues(), dan memperbaiki jebakan objek Date Google Sheets dengan helper tglStr(v).',
    outcomes: [],
    guideSteps: [],
    pitfallTip: '',
    videoLabel: 'Video Segmen 4: Input HP & Dashboard Batch Read',
    videoStatus: 'Video Menyusul (Dijadwalkan)',
    diagramSteps: [],
  },
  {
    id: 5,
    code: 'MODUL 05',
    title: 'Proteksi Data: LockService, Anti-Duplikat, Cache & Hash Dasar',
    duration: '20 menit',
    summary:
      'Mengamankan jalur tulis dengan LockService + SpreadsheetApp.flush(), Idempotent Upsert anti-duplikat, CacheService untuk Master_Data, dan hash dasar SHA-256 + salt.',
    outcomes: [],
    guideSteps: [],
    pitfallTip: '',
    videoLabel: 'Video Segmen 5: LockService, Flush & CacheService',
    videoStatus: 'Video Menyusul (Dijadwalkan)',
    diagramSteps: [],
  },
  {
    id: 6,
    code: 'MODUL 06',
    title: 'The AI Multiplier: 1 Data Murni -> PDF Rekap, Presentasi & Konten',
    duration: '25 menit',
    summary:
      'Mengolah 1 database "Si Paling Lapor" yang sama menjadi dokumen PDF otomatis dari Google Docs (replaceText + saveAndClose) dan outline presentasi bersama AI.',
    outcomes: [],
    guideSteps: [],
    pitfallTip: '',
    videoLabel: 'Video Segmen 6: Generator PDF & AI Multiplier',
    videoStatus: 'Video Menyusul (Dijadwalkan)',
    diagramSteps: [],
  },
  {
    id: 7,
    code: 'MODUL 07',
    title: 'Starter Kit Siap Copy ("Si Paling Lapor") & Panduan Kalau Error',
    duration: '15 menit · Full Source Starter Kit',
    summary:
      'Salin penuh Starter Kit 2 file (Code.gs + Index.html) bebas bug tanggal & bebas celah XSS (textContent), lengkap dengan CacheService dan panduan troubleshooting "Kalau Error".',
    outcomes: [],
    guideSteps: [],
    pitfallTip: '',
    videoLabel: 'Video Segmen 7: Copy, Deploy & Troubleshooting Starter Kit',
    videoStatus: 'Video Menyusul (Dijadwalkan)',
    diagramSteps: [],
  },
];
