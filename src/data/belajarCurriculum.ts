export interface VideoEpisode {
  code: string;
  num: number;
  title: string;
  duration: string;
  goal: string;
  screenDemo: string[];
  assets: string;
}

export interface CurriculumLevel {
  id: string;
  levelNumber: number;
  badge: string;
  tierName: string;
  shortTitle: string;
  subtitle: string;
  targetAudience: string;
  status: 'ready' | 'upcoming';
  statusLabel: string;
  pricePromo: string;
  priceNormal: string;
  priceNumber: number;
  upgradeNoteFromL1: string;
  totalDuration: string;
  outputApp: string;
  accent: 'emerald' | 'cyan' | 'indigo' | 'amber';
  whatsappText: string;
  highlights: string[];
  episodes: VideoEpisode[];
}

export const ACADEMY_PRICING = {
  bundleTitle: 'Paket All-Access Early Bird (Level 1-4)',
  bundleSubtitle: 'Kunci Semua 4 Level Lebih Awal · Rilis Bertahap · Bisa Upgrade Bayar Selisih',
  bundlePricePromo: 'Rp 149.000',
  bundlePriceEceran: 'Rp 316.000',
  bundlePriceNormal: 'Rp 676.000',
  bundlePriceNumber: 149000,
  bundleUpgradeFromL1: 'Rp 120.000',
  bundleSavings: 'Hemat Rp 167.000 dari beli eceran',
  lynkStoreUrl: 'https://lynk.id/madebyaapri/28erj9d0ewxq',
  whatsappBase: 'https://wa.me/6282118313655?text=',
  bundleWhatsappText:
    'Halo Kang Apri, saya mau ambil Paket All-Access Early Bird (Level 1-4, Rp 149.000) / upgrade bayar selisih.',
};

export const PRODUCTION_SOP = {
  preRecord: [
    'Resolusi layar 1920x1080 (Full HD), zoom browser/editor 125% agar teks tetap terbaca jelas di HP.',
    'Tutup semua tab pribadi & notifikasi, pastikan tidak ada API Key / token asli yang terlihat di layar.',
    'Gunakan Google Sheet dummy khusus rekaman (bukan data rahasia sekolah/klien asli).',
    'Jaga durasi tiap video ringkas 5-8 menit (micro-learning) supaya penonton fokus & tidak lelah.',
    'Tes mic 10 detik sebelum rekam penuh dan siapkan file Starter Kit/Prompt di 1 folder episode.',
  ],
  videoFormula: [
    {
      part: '1. Hook & Target (0:00 - 0:25)',
      desc: 'Tunjukkan hasil akhirnya dulu (10 detik), lalu sebutkan 1 target konkret yang bakal selesai di video pendek ini.',
    },
    {
      part: '2. Praktek Layar Ringkas (0:25 - 85%)',
      desc: 'Langsung praktik klik demi klik tanpa bertele-tele. Ucapkan nama tombol/menu dengan jelas.',
    },
    {
      part: '3. Uji Jalan & Tugas Mini (15% Akhir)',
      desc: 'Buktikan hasilnya jalan di browser/HP, lalu beri 1 tugas kecil 2 menit sebelum lanjut video berikutnya.',
    },
  ],
  postRecord: [
    'Potong jeda diam (>2 detik) atau loading lama agar tempo tetap padat 5-8 menit.',
    'Export MP4 1080p 30fps dengan volume suara stabil (-14 LUFS).',
    'Upload ke YouTube Unlisted / Google Drive lalu tempel link embed di Portal Belajar.',
    'Lampirkan file pendamping (Starter Kit / Prompt AI) tepat di bawah video.',
  ],
};

export const CURRICULUM_LEVELS: CurriculumLevel[] = [
  {
    id: 'level-1',
    levelNumber: 1,
    badge: 'LEVEL 1 · BASIC',
    tierName: 'GAS Murni All-in-One',
    shortTitle: 'Level 1: GAS All-in-One',
    subtitle: 'Pondasi 1 Data Google Sheets → Web App Rp 0 Server (0% Koding)',
    targetAudience: 'Pemula total, guru, admin, UMKM, & pengurus organisasi pengguna Excel/Sheets.',
    status: 'ready',
    statusLabel: 'Aktif · Promo Launch',
    pricePromo: 'Rp 29.000',
    priceNormal: 'Rp 99.000',
    priceNumber: 29000,
    upgradeNoteFromL1: 'Level awal · sudah termasuk Portal Praktik 7 Pos + Starter Kit "Si Paling Lapor"',
    totalDuration: '7 Pos Praktik + 5 Video Pendek (Menyusul)',
    outputApp: 'Web App "Si Paling Lapor" (Input HP + Dashboard Live + LockService + CacheService + PDF Docs)',
    accent: 'emerald',
    whatsappText:
      'Halo Kang Apri, saya mau ambil Kelas Level 1 (Basic: GAS Murni All-in-One - Promo Rp 29.000).',
    highlights: [
      'Akses penuh Portal Interaktif 7 Pos + Kuis + Starter Kit "Si Paling Lapor" (Code.gs + Index.html)',
      'Struktur 1 Data Murni Google Sheets anti-lemot (3 tab bersih, tanpa merge cell)',
      'Proteksi LockService + flush(), Anti-Duplikat aman objek Date, CacheService, dan bebas XSS',
      'Deploy Web App resmi, Generator PDF Google Docs, & panduan troubleshooting "Kalau Error"',
    ],
    episodes: [
      {
        code: 'L1-E01',
        num: 1,
        title: 'Pola Pikir "1 Data Murni" & Cara Kerja Mandor AI',
        duration: '5 mnt',
        goal: 'Paham kenapa 1 Google Sheets + Apps Script + AI bisa menggantikan software mahal dengan biaya Rp 0.',
        screenDemo: [
          'Tunjukkan contoh aplikasi jadi di layar HP (G-7KAIH / Si Paling Lapor).',
          'Bandingkan spreadsheet berantakan vs 3 tab bersih (Master, Transaksi, Config).',
        ],
        assets: 'Diagram 1 Data Murni + Prompt Dasar',
      },
      {
        code: 'L1-E02',
        num: 2,
        title: 'Bikin Blueprint 1 Halaman & Database 3 Tab di Google Sheets',
        duration: '6 mnt',
        goal: 'Peserta selesai menyiapkan Google Spreadsheet bersih siap disambungkan ke Web App.',
        screenDemo: [
          'Isi blueprint singkat (Masalah, Pengguna, 3 Fitur Inti).',
          'Buat 3 tab (MASTER_DATA, TRANSAKSI, CONFIG_USERS) + freeze row 1.',
        ],
        assets: 'Template Blueprint + Contoh Google Sheet',
      },
      {
        code: 'L1-E03',
        num: 3,
        title: 'Pasang Starter Kit Code.gs & Tampilan HP (HTMLService)',
        duration: '7 mnt',
        goal: 'Form di HP berhasil mengirim data ke Google Sheets dengan aman memakai LockService.',
        screenDemo: [
          'Buka Extensions → Apps Script, salin Code.gs dan Index.html.',
          'Uji kirim 1 data → langsung masuk ke baris baru di Google Sheets.',
        ],
        assets: 'Starter Kit Code.gs + Index.html',
      },
      {
        code: 'L1-E04',
        num: 4,
        title: 'Proteksi LockService, Anti-Duplikat Date, CacheService & Ekspor PDF Docs',
        duration: '7 mnt',
        goal: 'Peserta mengamankan jalur tulis serentak, mencegah bug tanggal Sheets, dan mencetak PDF dari Google Docs.',
        screenDemo: [
          'Tambahkan helper tglStr(), LockService + flush(), dan CacheService.',
          'Demo fungsi buatPdfDariTemplate() dengan replaceText() + saveAndClose().',
        ],
        assets: 'Snippet Security, CacheService & PDF Docs',
      },
      {
        code: 'L1-E05',
        num: 5,
        title: 'Deploy ke HP & Update Fitur Tanpa Ganti Alamat Link',
        duration: '5 mnt',
        goal: 'Aplikasi resmi online di HP dan peserta paham cara update versi yang benar.',
        screenDemo: [
          'Klik Deploy → New Deployment → Web App (Anyone).',
          'Demo Manage Deployments → Edit → New Version agar link tetap sama.',
        ],
        assets: 'Checklist Go-Live Level 1',
      },
    ],
  },
  {
    id: 'level-2',
    levelNumber: 2,
    badge: 'LEVEL 2 · MEDIUM',
    tierName: 'GAS × GitHub Pages (Decoupled)',
    shortTitle: 'Level 2: GitHub Pages',
    subtitle: 'Tampilan Bersih Bebas Banner Biru GAS + Login Aman SHA-256 & RBAC',
    targetAudience: 'Yang ingin tampilan profesional bebas iframe Google, lebih ngebut, dan aman untuk banyak peran.',
    status: 'upcoming',
    statusLabel: 'Rilis Bertahap',
    pricePromo: 'Rp 59.000',
    priceNormal: 'Rp 129.000',
    priceNumber: 59000,
    upgradeNoteFromL1: 'Sudah punya Level 1? Upgrade cukup tambah selisih Rp 30.000',
    totalDuration: '±35 menit (5 Video Pendek)',
    outputApp: 'Web App Decoupled di GitHub Pages (Bebas Banner GAS) + Login Multi-Role',
    accent: 'cyan',
    whatsappText:
      'Halo Kang Apri, saya tertarik Level 2 (GAS x GitHub Pages - Rp 59.000 / upgrade selisih Rp 30.000 dari Level 1).',
    highlights: [
      'Bebas banner peringatan Google & bebas batas iframe Google Apps Script',
      'Ubah GAS jadi REST API JSON murni tanpa drama error CORS',
      'Login aman pakai Hash SHA-256 + beda menu Admin vs User (RBAC)',
      'Caching browser agar loading aplikasi di HP terasa instan',
    ],
    episodes: [
      {
        code: 'L2-E01',
        num: 1,
        title: 'Beda GAS All-in-One vs Decoupled (Bebas Banner Biru)',
        duration: '5 mnt',
        goal: 'Paham kapan perlu memisahkan tampilan (Frontend) dari backend Google Apps Script.',
        screenDemo: [
          'Bandingkan tampilan script.google.com vs GitHub Pages yang bersih.',
          'Alur singkat: GitHub Pages ↔ fetch() JSON ↔ GAS ↔ Sheets.',
        ],
        assets: 'Diagram Arsitektur Decoupled',
      },
      {
        code: 'L2-E02',
        num: 2,
        title: 'Ubah GAS Jadi REST API JSON Bebas Error CORS',
        duration: '8 mnt',
        goal: 'Backend GAS siap menerima GET/POST dari luar tanpa terblokir CORS.',
        screenDemo: [
          'Tulis router action di doGet/doPost + ContentService JSON.',
          'Trik fetch() POST text/plain agar lolos CORS di Apps Script.',
        ],
        assets: 'Template Backend API Router (api.gs)',
      },
      {
        code: 'L2-E03',
        num: 3,
        title: 'Deploy Frontend Gratis Selamanya di GitHub Pages',
        duration: '7 mnt',
        goal: 'Kode tampilan tayang di alamat GitHub Pages bersih tanpa banner Google.',
        screenDemo: [
          'Buat repo GitHub, push index.html + app.js, aktifkan GitHub Pages.',
          'Uji kirim dan baca data langsung dari URL GitHub Pages.',
        ],
        assets: 'Starter Kit Frontend Decoupled',
      },
      {
        code: 'L2-E04',
        num: 4,
        title: 'Amankan Rahasia (ScriptProperties) + Login SHA-256 & RBAC',
        duration: '8 mnt',
        goal: 'Password tidak disimpan polos & menu Admin terpisah rapi dari User biasa.',
        screenDemo: [
          'Simpan secret di ScriptProperties, terapkan hash SHA-256 saat login.',
          'Demo login Admin vs User dengan hak akses berbeda.',
        ],
        assets: 'Modul Auth SHA-256 & RBAC',
      },
      {
        code: 'L2-E05',
        num: 5,
        title: 'Caching Lokal & Migrasi Mulus dari Level 1 ke Level 2',
        duration: '7 mnt',
        goal: 'Loading HP makin cepat dan data Google Sheets dari Level 1 langsung terhubung.',
        screenDemo: [
          'Pasang cache localStorage sederhana + sambungkan Spreadsheet Level 1.',
          'Uji data lama tetap utuh saat berpindah ke frontend baru.',
        ],
        assets: 'Snippet Cache & Checklist Migrasi',
      },
    ],
  },
  {
    id: 'level-3',
    levelNumber: 3,
    badge: 'LEVEL 3 · ADVANCE',
    tierName: 'Vercel Edge + Supabase + AI/WA',
    shortTitle: 'Level 3: Vercel & AI/WA',
    subtitle: 'Custom Domain, Auto-Deploy CI/CD, Database SQL & Integrasi WA/Gemini',
    targetAudience: 'Freelancer & praktisi sistem yang menangani ribuan user atau membangun jasa aplikasi klien.',
    status: 'upcoming',
    statusLabel: 'Rilis Bertahap',
    pricePromo: 'Rp 99.000',
    priceNormal: 'Rp 199.000',
    priceNumber: 99000,
    upgradeNoteFromL1: 'Bisa upgrade bayar selisih kapan saja dari level sebelumnya',
    totalDuration: '±40 menit (5 Video Pendek)',
    outputApp: 'Web App Custom Domain di Vercel + Supabase + Notif WA & AI Gemini',
    accent: 'indigo',
    whatsappText:
      'Halo Kang Apri, saya tertarik Level 3 (Vercel Edge + Supabase + AI/WA - Rp 99.000 / upgrade bayar selisih).',
    highlights: [
      'Auto-deploy CI/CD ke Vercel + pasang Custom Domain (.com/.id)',
      'Migrasi/Hybrid Database Google Sheets → Supabase PostgreSQL + RLS',
      'Kirim notifikasi WhatsApp otomatis & pasang AI Gemini API di aplikasi',
      'Bikin Custom Skill AI Agent sendiri agar pengerjaan proyek 3x lebih cepat',
    ],
    episodes: [
      {
        code: 'L3-E01',
        num: 1,
        title: 'Deploy Otomatis ke Vercel & Pasang Custom Domain (.com / .id)',
        duration: '7 mnt',
        goal: 'Push ke GitHub langsung tayang otomatis di domain sendiri lengkap HTTPS.',
        screenDemo: [
          'Hubungkan repo ke Vercel, atur Environment Variables & Custom Domain DNS.',
          'Uji push perubahan kecil → auto-deploy selesai dalam hitungan detik.',
        ],
        assets: 'Template vercel.json & Checklist DNS',
      },
      {
        code: 'L3-E02',
        num: 2,
        title: 'Migrasi Database ke Supabase (PostgreSQL + RLS Aman)',
        duration: '9 mnt',
        goal: 'Siap pindah ke database SQL modern saat transaksi sudah ribuan baris per hari.',
        screenDemo: [
          'Buat tabel di Supabase, aktifkan Row Level Security (RLS), import CSV dari Sheets.',
          'Sambungkan baca/tulis data dari frontend.',
        ],
        assets: 'SQL Schema Starter + Panduan RLS',
      },
      {
        code: 'L3-E03',
        num: 3,
        title: 'Notifikasi WhatsApp Otomatis saat Form / Transaksi Masuk',
        duration: '8 mnt',
        goal: 'Setiap input/transaksi langsung mengirim pesan WA otomatis ke admin atau pelanggan.',
        screenDemo: [
          'Pasang API key WA Gateway di server/Env + tulis fungsi kirimNotifWA().',
          'Demo submit form → pesan WA langsung masuk ke HP.',
        ],
        assets: 'Snippet Integrasi WA Gateway',
      },
      {
        code: 'L3-E04',
        num: 4,
        title: 'Memasang Otak AI Gemini API di Dalam Aplikasi Web',
        duration: '8 mnt',
        goal: 'Aplikasi bisa merangkum laporan atau menganalisis data otomatis dengan 1 klik.',
        screenDemo: [
          'Buat proxy aman Gemini API dan tampilkan hasil ringkasan AI di UI.',
        ],
        assets: 'Snippet Proxy Gemini API Aman',
      },
      {
        code: 'L3-E05',
        num: 5,
        title: 'Bikin Custom Skill AI Agent Sendiri + Cara Jual Jasa (Audit 1 Lembar)',
        duration: '8 mnt',
        goal: 'Punya SOP otak AI pribadi & tahu cara menawarkan jasa ke sekolah/UMKM tanpa perang harga.',
        screenDemo: [
          'Bedah file SKILL.md sederhana + contoh Template Peta Solusi 1 Lembar INKARSA.',
        ],
        assets: 'Template SKILL.md + Peta Solusi 1 Lembar',
      },
    ],
  },
  {
    id: 'level-4',
    levelNumber: 4,
    badge: 'LEVEL 4 · SIGNATURE',
    tierName: 'Web App → APK Android (Capacitor + OTA)',
    shortTitle: 'Level 4: APK Android + OTA',
    subtitle: 'Bungkus Jadi APK Android Berlogo, Pengingat Harian Native & Update OTA',
    targetAudience: 'Yang ingin aplikasinya terpasang resmi di HP Android siswa/tim lengkap dengan notifikasi & update otomatis.',
    status: 'upcoming',
    statusLabel: 'Rilis Bertahap',
    pricePromo: 'Rp 129.000',
    priceNormal: 'Rp 249.000',
    priceNumber: 129000,
    upgradeNoteFromL1: 'Bisa upgrade bayar selisih kapan saja dari level sebelumnya',
    totalDuration: '±40 menit (5 Video Pendek)',
    outputApp: 'File .apk Android Berlogo + Reminder Native + Update OTA',
    accent: 'amber',
    whatsappText:
      'Halo Kang Apri, saya tertarik Level 4 (Signature INKARSA: Web App ke APK Android + OTA - Rp 129.000 / upgrade bayar selisih).',
    highlights: [
      'Bungkus Web App jadi APK Android pakai Capacitor (1 codebase Web + Android)',
      'Gerbang Pilih Sekolah/Instansi (Multi-Tenant) + ikon & splash screen branded',
      'Notifikasi pengingat harian native (AlarmManager) meski aplikasi ditutup',
      'Sistem cek Update OTA otomatis + trik build bersih anti-error OneDrive',
    ],
    episodes: [
      {
        code: 'L4-E01',
        num: 1,
        title: 'Arsitektur Hybrid Capacitor & Setup Build Anti-Error OneDrive',
        duration: '8 mnt',
        goal: 'Laptop siap build APK tanpa error folder OneDrive / Gradle.',
        screenDemo: [
          'Demo nyata APK G-7KAIH / Iuran Paskibra di HP.',
          'Setup folder staging bersih (C:\\BuildAPK) + inisialisasi Capacitor.',
        ],
        assets: 'Checklist Setup Build Android Windows',
      },
      {
        code: 'L4-E02',
        num: 2,
        title: 'Pasang Ikon Branded, Splash Screen & Bebas Banner Web',
        duration: '7 mnt',
        goal: 'APK tampil profesional seperti aplikasi Play Store saat pertama dibuka.',
        screenDemo: [
          'Generate ikon 512px + splash screen + set App ID di capacitor.config.ts.',
        ],
        assets: 'Template Aset Ikon & Config Capacitor',
      },
      {
        code: 'L4-E03',
        num: 3,
        title: 'Gerbang Pilih Instansi/Sekolah (Multi-Tenant + Ganti Akun)',
        duration: '8 mnt',
        goal: '1 file APK bisa dipakai banyak sekolah/cabang berbeda lewat kode akses.',
        screenDemo: [
          'Demo layar School Picker + fitur Ganti Sekolah di menu Pengaturan.',
        ],
        assets: 'Starter Kit Multi-Tenant Picker',
      },
      {
        code: 'L4-E04',
        num: 4,
        title: 'Notifikasi Pengingat Harian Native (AlarmManager Pasca-Login)',
        duration: '9 mnt',
        goal: 'HP berbunyi otomatis setiap hari di jam pilihan pengguna untuk mengisi laporan.',
        screenDemo: [
          'Pasang Local Notifications setelah login + uji notifikasi muncul dengan ikon brand.',
        ],
        assets: 'Snippet Native Reminder Scheduler',
      },
      {
        code: 'L4-E05',
        num: 5,
        title: 'Cek Update OTA Otomatis & Build Signed APK Release',
        duration: '8 mnt',
        goal: 'APK final siap sebar lewat link Drive lengkap dengan notifikasi update otomatis.',
        screenDemo: [
          'Pasang cek versi OTA + jalankan build release APK + uji install di HP.',
        ],
        assets: 'Snippet OTA Checker + Checklist Rilis APK',
      },
    ],
  },
];

export const ALL_PRODUCTION_EPISODES = CURRICULUM_LEVELS.flatMap((lvl) =>
  lvl.episodes.map((ep) => ({
    ...ep,
    levelId: lvl.id,
    levelNumber: lvl.levelNumber,
    levelBadge: lvl.badge,
    levelName: lvl.tierName,
  }))
);
