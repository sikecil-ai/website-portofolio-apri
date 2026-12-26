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
  badge: string;
  tierName: string;
  shortTitle: string;
  subtitle: string;
  targetAudience: string;
  pricePromo: string;
  priceNormal: string;
  priceNumber: number;
  totalDuration: string;
  outputApp: string;
  accent: 'indigo' | 'cyan' | 'emerald' | 'amber';
  whatsappText: string;
  highlights: string[];
  episodes: VideoEpisode[];
}

export const ACADEMY_PRICING = {
  bundleTitle: 'Paket Lengkap All-Access (Level 1–4 + Bonus B2B)',
  bundleSubtitle: 'Paling Hemat & Direkomendasikan · 100% Video Self-Paced',
  bundlePricePromo: 'Rp 249.000',
  bundlePriceEceran: 'Rp 436.000',
  bundlePriceNormal: 'Rp 826.000',
  bundleSavings: 'Hemat Rp 187.000 dari beli eceran',
  lynkStoreUrl: 'https://lynk.id/madebyaapri/28erj9d0ewxq',
  whatsappBase: 'https://wa.me/6282118313655?text=',
  bundleWhatsappText:
    'Halo Kang Apri, saya mau ambil Paket Bundling Lengkap All-Access Video Pembelajaran INKARSA (Level 1-4 + Bonus B2B, Rp 249.000).',
};

export const PRODUCTION_SOP = {
  preRecord: [
    'Resolusi layar 1920x1080 (Full HD), skala browser/editor di-zoom 125% agar teks tetap jelas ditonton di HP.',
    'Tutup semua tab pribadi, notifikasi Windows/WA, dan pastikan tidak ada API Key / token asli yang terlihat di layar.',
    'Gunakan akun Google / spreadsheet dummy khusus rekaman (bukan data rahasia klien asli).',
    'Tes suara mic 10 detik (cek tidak ada dengung kipas / clipping) sebelum mulai rekam penuh.',
    'Siapkan folder episode berisi file Starter Kit, Prompt AI, dan link demo supaya tinggal klik tanpa lama mencari.',
  ],
  videoFormula: [
    {
      part: '1. Hook & Masalah (0:00 - 0:30)',
      desc: 'Tunjukkan hasil akhirnya dulu atau masalah manual yang sering bikin pusing, lalu sebutkan target 1 kalimat episode ini.',
    },
    {
      part: '2. Praktek Layar Langsung (0:30 - 85%)',
      desc: 'Demonstrasikan langkah demi langkah dengan tenang. Setiap klik tombol penting, ucapkan nama menunya dengan jelas.',
    },
    {
      part: '3. Uji Hasil & Tugas Kecil (15% Akhir)',
      desc: 'Test langsung di HP/browser sampai terbukti jalan, lalu berikan 1 tugas praktik singkat sebelum lanjut ke episode berikutnya.',
    },
  ],
  postRecord: [
    'Potong jeda diam terlalu panjang (>3 detik) atau bagian loading lama agar tempo video enak diikuti.',
    'Export MP4 1080p 30fps (audio dinormalisasi sekitar -14 LUFS agar suara konsisten antar episode).',
    'Upload video ke hosting (YouTube Unlisted / Google Drive / Bunny) lalu tempel link embed ke portal.',
    'Lampirkan file pendamping (Prompt / Source Code / PDF) tepat di bawah video episode.',
  ],
};

export const CURRICULUM_LEVELS: CurriculumLevel[] = [
  {
    id: 'level-1',
    badge: 'LEVEL 1 · BASIC',
    tierName: 'GAS Murni All-in-One',
    shortTitle: 'Level 1: GAS All-in-One',
    subtitle: 'Pondasi 1 Data Google Sheets → Web App Rp 0 Server (0% Koding)',
    targetAudience: 'Pemula total, guru, admin kantor, UMKM, & pengurus organisasi pengguna Excel/Sheets.',
    pricePromo: 'Rp 59.000',
    priceNormal: 'Rp 99.000',
    priceNumber: 59000,
    totalDuration: '±75 menit (7 Video)',
    outputApp: 'Aplikasi Web Input Data, Upload Foto Drive & Cetak Laporan PDF A4',
    accent: 'emerald',
    whatsappText:
      'Halo Kang Apri, saya mau ambil Kelas Video Level 1 (Basic: GAS Murni All-in-One - Rp 59.000).',
    highlights: [
      'Akses penuh Portal Interaktif 7 Pos + Kuis + Starter Kit "Si Paling Lapor"',
      'Arsitektur 1 Data Murni Google Sheets anti-lemot (tanpa merge cell)',
      'CRUD Web App (HTMLService) + Upload file otomatis ke Google Drive',
      'Cetak laporan PDF A4 rapi bergaya INKARSA Pastel langsung dari browser',
    ],
    episodes: [
      {
        code: 'L1-E01',
        num: 1,
        title: 'Pola Pikir "1 Data Murni" & Peta 4 Level Belajar',
        duration: '8 mnt',
        goal: 'Peserta paham kenapa 1 Google Sheets bisa melahirkan Web App, Dashboard, PDF, sampai APK Android dengan biaya server Rp 0.',
        screenDemo: [
          'Tunjukkan contoh nyata aplikasi jadi (G-7KAIH / KOMANDO / Si Paling Lapor) di layar HP.',
          'Bandingkan spreadsheet ruwet vs 3 tab bersih (Master, Transaksi, Config).',
          'Jelaskan peta perjalanan Level 1 sampai Level 4 agar peserta tahu posisinya.',
        ],
        assets: 'Diagram Peta 1 Data Murni (PDF/PNG)',
      },
      {
        code: 'L1-E02',
        num: 2,
        title: 'Setup Tools & Memasang Skill AI Agent (Antigravity / Claude)',
        duration: '10 mnt',
        goal: 'Peserta siap bekerja dengan metode "Mandor AI" tanpa harus menghafal sintaks koding.',
        screenDemo: [
          'Buka Google Drive, Google Sheets, dan Apps Script editor.',
          'Tunjukkan cara memakai Prompt / Skill AI untuk menyuruh AI menulis kode yang rapi.',
          'Contohkan beda prompt asal-asalan vs prompt terstruktur standar INKARSA.',
        ],
        assets: 'Paket Prompt Dasar & Template Skill AI (.md)',
      },
      {
        code: 'L1-E03',
        num: 3,
        title: 'Merancang PRD 1 Halaman & Struktur 3 Tab Database Sheets',
        duration: '12 mnt',
        goal: 'Peserta mampu menerjemahkan ide di kepala menjadi blueprint 1 lembar + database Sheets siap pakai.',
        screenDemo: [
          'Isi Template PRD 1 Halaman (Masalah, Siapa Pengguna, 3 Fitur Inti, Output).',
          'Buat Spreadsheet baru dengan 3 tab: MASTER_DATA, TRANSAKSI, CONFIG_USERS.',
          'Praktik freeze row 1, header snake_case, dan larangan merge cell.',
        ],
        assets: 'Template PRD 1 Lembar + Contoh Google Sheet',
      },
      {
        code: 'L1-E04',
        num: 4,
        title: 'Bikin Desain UI Mobile-First Anti-Slop Bersama AI',
        duration: '10 mnt',
        goal: 'Menghasilkan tampilan form HP yang bersih, nyaman di jempol, dan tidak terkesan generik.',
        screenDemo: [
          'Generate tampilan antarmuka (Tailwind CDN / HTML bersih) pakai AI.',
          'Rapikan jarak, ukuran font, dan tombol aksi agar pas di layar HP 360px.',
          'Preview langsung di browser mode Inspect Mobile.',
        ],
        assets: 'Prompt UI Mobile-First INKARSA',
      },
      {
        code: 'L1-E05',
        num: 5,
        title: 'Menyambungkan Form ke Google Sheets (CRUD + LockService)',
        duration: '15 mnt',
        goal: 'Data dari HP masuk ke Google Sheets dengan aman tanpa bentrok saat dipakai ramai-ramai.',
        screenDemo: [
          'Salin kode Code.gs (doGet, simpanData, ambilData) dan Index.html ke Apps Script.',
          'Jelaskan fungsi LockService agar data tidak saling timpa saat 50 orang klik bersamaan.',
          'Uji simpan data dari form → lihat baris baru langsung muncul di Google Sheets.',
        ],
        assets: 'Starter Kit Code.gs + Index.html',
      },
      {
        code: 'L1-E06',
        num: 6,
        title: 'Upload Foto/Bukti ke Google Drive & Cetak Laporan PDF A4',
        duration: '12 mnt',
        goal: 'Menambah fitur upload gambar otomatis ke folder Drive dan cetak rekap A4 rapi.',
        screenDemo: [
          'Tambahkan input file foto (base64 → DriveApp.createFile) dan simpan link-nya ke Sheets.',
          'Buat halaman rekap siap cetak (@media print A4 Potret INKARSA Pastel).',
          'Uji tombol Cetak / Simpan PDF dari browser.',
        ],
        assets: 'Snippet Upload Drive + Template Print A4 CSS',
      },
      {
        code: 'L1-E07',
        num: 7,
        title: 'Deploy Web App, Uji di HP & Cara Update Versi Tanpa Ganti Link',
        duration: '8 mnt',
        goal: 'Aplikasi resmi online, bisa dibuka dari HP siapa saja, dan peserta tahu cara revisi yang benar.',
        screenDemo: [
          'Klik Deploy → New Deployment → Web App (Execute as Me, Access: Anyone).',
          'Buka link di HP dan simpan ke Layar Utama (Add to Home Screen).',
          'Tunjukkan Manage Deployments → Edit → New Version agar URL tetap sama saat update.',
        ],
        assets: 'Checklist Go-Live Level 1',
      },
    ],
  },
  {
    id: 'level-2',
    badge: 'LEVEL 2 · MEDIUM',
    tierName: 'GAS × GitHub Pages (Decoupled)',
    shortTitle: 'Level 2: GAS × GitHub Pages',
    subtitle: 'Arsitektur Terpisah Bebas Banner Biru GAS + Keamanan SHA-256 & RBAC',
    targetAudience: 'Yang ingin tampilan 100% profesional bebas iframe Google, lebih cepat, dan aman untuk banyak peran.',
    pricePromo: 'Rp 99.000',
    priceNormal: 'Rp 179.000',
    priceNumber: 99000,
    totalDuration: '±85 menit (7 Video)',
    outputApp: 'Web App Decoupled di GitHub Pages (Bebas Banner GAS) dengan Login Multi-Role',
    accent: 'cyan',
    whatsappText:
      'Halo Kang Apri, saya mau ambil Kelas Video Level 2 (Medium: GAS x GitHub Pages Decoupled - Rp 99.000).',
    highlights: [
      'Bebas banner peringatan Google & bebas batas iframe Google Apps Script',
      'Membangun REST API murni di GAS (doGet/doPost) tanpa drama error CORS',
      'Optimistic UI 0ms + Caching browser agar aplikasi terasa super ngebut',
      'Keamanan produksi: ScriptProperties, Hash SHA-256, & RBAC (Admin vs User)',
    ],
    episodes: [
      {
        code: 'L2-E01',
        num: 1,
        title: 'Kenapa Harus Decoupled? Mengenal Arsitektur Frontend + API GAS',
        duration: '9 mnt',
        goal: 'Peserta paham perbedaan GAS All-in-One vs Decoupled dan kapan wajib naik ke Level 2.',
        screenDemo: [
          'Bandingkan tampilan URL script.google.com (ada banner biru) vs GitHub Pages yang bersih.',
          'Gambar diagram alur: Browser (GitHub Pages) ↔ fetch() JSON ↔ Backend GAS ↔ Sheets.',
        ],
        assets: 'Diagram Arsitektur Decoupled',
      },
      {
        code: 'L2-E02',
        num: 2,
        title: 'Mengubah GAS Menjadi REST API Murni Bebas Error CORS',
        duration: '14 mnt',
        goal: 'Backend GAS siap menerima request GET & POST JSON dari domain luar tanpa error CORS.',
        screenDemo: [
          'Tulis router action di doGet(e) dan doPost(e) dengan ContentService JSON.',
          'Tunjukkan trik text/plain pada fetch() POST agar lolos preflight CORS di GAS.',
          'Test endpoint langsung di browser dan Console DevTools.',
        ],
        assets: 'Template Backend API Router (api.gs)',
      },
      {
        code: 'L2-E03',
        num: 3,
        title: 'Setup GitHub & Deploy Frontend Gratis Selamanya di GitHub Pages',
        duration: '12 mnt',
        goal: 'Peserta bisa membuat repositori GitHub, push kode dengan rapi, dan mengaktifkan GitHub Pages.',
        screenDemo: [
          'Buat repo baru di GitHub, upload / push file index.html + app.js.',
          'Aktifkan Settings → Pages → Branch main → dapatkan URL publik bersih.',
          'Uji buka Web App yang kini bebas banner biru GAS.',
        ],
        assets: 'Starter Kit Frontend Decoupled (HTML + JS)',
      },
      {
        code: 'L2-E04',
        num: 4,
        title: 'Menyembunyikan Rahasia dengan ScriptProperties & Validasi Token',
        duration: '12 mnt',
        goal: 'Kunci API dan konfigurasi sensitif tidak pernah bocor di kode frontend publik.',
        screenDemo: [
          'Simpan API_SECRET & SPREADSHEET_ID di Project Settings → Script Properties.',
          'Tambahkan validasi token sesi di sisi server GAS sebelum mengubah data.',
        ],
        assets: 'Snippet Keamanan ScriptProperties',
      },
      {
        code: 'L2-E05',
        num: 5,
        title: 'Login Aman dengan SHA-256 & Hak Akses Multi-Role (RBAC)',
        duration: '15 mnt',
        goal: 'Memisahkan menu Admin, Guru/Staff, dan User biasa dengan password ter-hash SHA-256.',
        screenDemo: [
          'Tunjukkan kenapa menyimpan password teks polos di Sheets sangat berbahaya.',
          'Implementasi hash SHA-256 + pengecekan role saat login.',
          'Demo login sebagai Admin (semua menu muncul) vs User biasa (menu terbatas).',
        ],
        assets: 'Modul Auth SHA-256 & RBAC',
      },
      {
        code: 'L2-E06',
        num: 6,
        title: 'Teknik Optimistic UI & Caching Lokal Supaya Loading < 1 Detik',
        duration: '13 mnt',
        goal: 'Aplikasi terasa instan di HP meski koneksi sinyal sedang kurang stabil.',
        screenDemo: [
          'Implementasi stale-while-revalidate sederhana pakai localStorage.',
          'Tunjukkan UI langsung merespons 0ms saat klik simpan sambil sinkron di belakang layar.',
        ],
        assets: 'Snippet Cache & Optimistic UI Helper',
      },
      {
        code: 'L2-E07',
        num: 7,
        title: 'Migrasi Cerdas dari Aplikasi Level 1 ke Level 2 Tanpa Kehilangan Data',
        duration: '10 mnt',
        goal: 'Peserta bisa meng-upgrade aplikasi lama tanpa memindahkan atau merusak data Google Sheets.',
        screenDemo: [
          'Ambil Spreadsheet dari Level 1, sambungkan ke frontend GitHub Pages baru.',
          'Uji baca data lama + tambah data baru secara mulus.',
        ],
        assets: 'Checklist Migrasi Level 1 → Level 2',
      },
    ],
  },
  {
    id: 'level-3',
    badge: 'LEVEL 3 · ADVANCE',
    tierName: 'GAS × Vercel Edge + Supabase + AI/WA',
    shortTitle: 'Level 3: Vercel, Supabase & AI',
    subtitle: 'Performa Kelas Produksi, Custom Domain, Database SQL & Custom Skill AI',
    targetAudience: 'Freelancer, praktisi sistem, & pemilik usaha yang membangun sistem skala ribuan pengguna atau jasa klien.',
    pricePromo: 'Rp 129.000',
    priceNormal: 'Rp 249.000',
    priceNumber: 129000,
    totalDuration: '±95 menit (7 Video)',
    outputApp: 'Web App Custom Domain di Vercel Edge + Hybrid Supabase + Notifikasi WA & AI Gemini',
    accent: 'indigo',
    whatsappText:
      'Halo Kang Apri, saya mau ambil Kelas Video Level 3 (Advance: Vercel Edge + Supabase + AI/WA - Rp 129.000).',
    highlights: [
      'Deploy otomatis (CI/CD) ke Vercel Global Edge CDN + pasang Custom Domain',
      'Migrasi & Hybrid Database: Google Sheets + Supabase PostgreSQL (RLS aman)',
      'Integrasi API Eksternal: AI Gemini otomatis & Notifikasi WhatsApp Gateway',
      'Membuat Custom Skill AI Agent sendiri agar produksi aplikasi makin cepat',
    ],
    episodes: [
      {
        code: 'L3-E01',
        num: 1,
        title: 'Deploy ke Vercel Global Edge CDN & CI/CD Otomatis dari GitHub',
        duration: '12 mnt',
        goal: 'Setiap kali kode di-push ke GitHub, website/aplikasi otomatis ter-update dalam hitungan detik.',
        screenDemo: [
          'Hubungkan repo GitHub ke dashboard Vercel dan atur Environment Variables.',
          'Ubah 1 baris kode → push → lihat Vercel auto-deploy berjalan otomatis.',
        ],
        assets: 'Template vercel.json & Konfigurasi Env',
      },
      {
        code: 'L3-E02',
        num: 2,
        title: 'Pasang Custom Domain (.com / .id) & Optimasi Kecepatan + SEO Dasar',
        duration: '11 mnt',
        goal: 'Aplikasi tampil dengan alamat domain brand sendiri lengkap dengan SSL HTTPS otomatis.',
        screenDemo: [
          'Tambahkan domain di Vercel Domains dan atur DNS A Record / CNAME.',
          'Pasang OpenGraph (og:image PNG) agar link tampil cantik saat dibagikan di WhatsApp.',
        ],
        assets: 'Checklist DNS & Meta OG Tag',
      },
      {
        code: 'L3-E03',
        num: 3,
        title: 'Migrasi Database dari Google Sheets ke Supabase (PostgreSQL)',
        duration: '16 mnt',
        goal: 'Peserta mampu berpindah ke database SQL modern saat transaksi sudah menembus ribuan baris per hari.',
        screenDemo: [
          'Buat proyek Supabase gratis, buat tabel lewat SQL Editor, dan aktifkan Row Level Security (RLS).',
          'Import data CSV dari Google Sheets ke tabel Supabase.',
          'Sambungkan frontend ke Supabase Client untuk baca & tulis data instan.',
        ],
        assets: 'SQL Schema Starter + Panduan RLS',
      },
      {
        code: 'L3-E04',
        num: 4,
        title: 'Integrasi API WhatsApp Gateway untuk Notifikasi & Slip Otomatis',
        duration: '14 mnt',
        goal: 'Sistem otomatis mengirim pesan WhatsApp saat ada transaksi, iuran masuk, atau laporan baru.',
        screenDemo: [
          'Siapkan API key WA Gateway (Fonnte / sejenis) di server/Env.',
          'Tulis fungsi kirimNotifWA() saat form disubmit.',
          'Demo submit form → pesan WA langsung masuk ke HP dalam 2 detik.',
        ],
        assets: 'Snippet Integrasi WA Gateway',
      },
      {
        code: 'L3-E05',
        num: 5,
        title: 'Memasang Otak AI Gemini API di Dalam Aplikasi Web Anda',
        duration: '15 mnt',
        goal: 'Aplikasi bisa merangkum laporan, menganalisis data, atau membuat draf teks otomatis memakai Gemini API.',
        screenDemo: [
          'Buat Gemini API Key (Google AI Studio) dan simpan aman di server/ScriptProperties.',
          'Buat tombol "Ringkas Laporan dengan AI" dan tampilkan hasilnya rapi di UI.',
        ],
        assets: 'Snippet Proxy Gemini API Aman',
      },
      {
        code: 'L3-E06',
        num: 6,
        title: 'Handling Error, Telemetry Ringan & SOP Revisi Tanpa Merusak Produksi',
        duration: '12 mnt',
        goal: 'Peserta bisa melacak bug di lapangan secara cepat tanpa menebak-nebak.',
        screenDemo: [
          'Pasang pencatat error sederhana (kode modul [MOD-XX.YY] + tombol salin info error).',
          'Tunjukkan alur testing di Preview URL sebelum merge ke branch utama.',
        ],
        assets: 'Template Error Handler & SOP Revisi',
      },
      {
        code: 'L3-E07',
        num: 7,
        title: 'Membuat Custom Skill AI Agent Sendiri (Antigravity & Claude)',
        duration: '15 mnt',
        goal: 'Peserta punya "SOP otak AI" pribadi sehingga proyek berikutnya selesai 3x lebih cepat dan konsisten.',
        screenDemo: [
          'Bedah struktur file SKILL.md (identitas, standar UI, standar database, larangan).',
          'Uji panggil Skill custom di Antigravity/Claude untuk men-generate fitur baru yang langsung rapi.',
        ],
        assets: 'Template SKILL.md Siap Pakai',
      },
    ],
  },
  {
    id: 'level-4',
    badge: 'LEVEL 4 · SIGNATURE INKARSA',
    tierName: 'Web App → APK Android Hybrid (Capacitor + OTA)',
    shortTitle: 'Level 4: APK Android + OTA',
    subtitle: 'Pembeda Telak Khas INKARSA: Bungkus Jadi APK Android, Reminder Native & Update OTA',
    targetAudience: 'Yang ingin aplikasinya terpasang resmi di HP Android siswa/tim lengkap dengan ikon, pengingat harian, dan update otomatis.',
    pricePromo: 'Rp 149.000',
    priceNormal: 'Rp 299.000',
    priceNumber: 149000,
    totalDuration: '±90 menit (7 Video)',
    outputApp: 'File APK Android (.apk) Berlogo Sendiri + Notifikasi Harian Native + Update OTA',
    accent: 'amber',
    whatsappText:
      'Halo Kang Apri, saya mau ambil Kelas Video Level 4 (Signature INKARSA: Web App ke APK Android + OTA - Rp 149.000).',
    highlights: [
      'Membungkus Web App jadi APK Android murni memakai Capacitor (tanpa rewrite koding)',
      'Gerbang Pilih Instansi/Sekolah + Kode Akses (Multi-Tenant siap jual ke banyak klien)',
      'Notifikasi pengingat harian native (AlarmManager) yang berbunyi meski aplikasi ditutup',
      'Sistem Update OTA (Over-The-Air) agar pengguna selalu dapat versi terbaru otomatis',
    ],
    episodes: [
      {
        code: 'L4-E01',
        num: 1,
        title: 'Arsitektur Hybrid Capacitor: 1 Codebase untuk Web & Android APK',
        duration: '10 mnt',
        goal: 'Peserta paham bagaimana aplikasi G-7KAIH & KOMANDO bisa berjalan di Web dan APK Android dari 1 sumber kode.',
        screenDemo: [
          'Tunjukkan demo nyata APK Android G-7KAIH / Iuran Paskibra di HP.',
          'Jelaskan beda WebView asal-asalan vs Hybrid Capacitor dengan fitur native.',
        ],
        assets: 'Diagram Arsitektur Hybrid Capacitor',
      },
      {
        code: 'L4-E02',
        num: 2,
        title: 'Setup Lingkungan Build Android (Anti Error OneDrive & Gradle)',
        duration: '14 mnt',
        goal: 'Laptop siap mem-build APK tanpa terkena error klasik folder OneDrive atau versi Java.',
        screenDemo: [
          'Instalasi Node.js, JDK, Android Studio / SDK, dan Capacitor CLI.',
          'Tunjukkan trik folder staging bersih (C:\\BuildAPK) agar Gradle build selalu mulus.',
        ],
        assets: 'Checklist Setup Build Android Windows',
      },
      {
        code: 'L4-E03',
        num: 3,
        title: 'Pasang Ikon Branded, Splash Screen & Bebas Banner Web',
        duration: '12 mnt',
        goal: 'APK tampil profesional seperti aplikasi Play Store saat pertama kali dibuka.',
        screenDemo: [
          'Siapkan ikon warna 512px & ikon monokrom notifikasi.',
          'Generate mipmap icons + splash screen + atur nama aplikasi & package ID.',
        ],
        assets: 'Template Aset Ikon & capacitor.config.ts',
      },
      {
        code: 'L4-E04',
        num: 4,
        title: 'Membangun Gerbang Pilih Sekolah/Instansi (Multi-Tenant Picker)',
        duration: '14 mnt',
        goal: '1 file APK yang sama bisa dipakai oleh puluhan sekolah atau cabang usaha berbeda.',
        screenDemo: [
          'Tunjukkan layar School Picker berlogo + input kode akses instansi.',
          'Demo fitur "Ganti Sekolah / Keluar" di menu Pengaturan tanpa hapus data aplikasi.',
        ],
        assets: 'Starter Kit Multi-Tenant Picker',
      },
      {
        code: 'L4-E05',
        num: 5,
        title: 'Notifikasi Pengingat Harian Native (AlarmManager Pasca-Login)',
        duration: '16 mnt',
        goal: 'HP pengguna berbunyi otomatis di jam tertentu setiap hari untuk mengingatkan isi laporan/jurnal.',
        screenDemo: [
          'Pasang plugin Local Notifications dengan jadwal harian berulang.',
          'Minta izin notifikasi secara sopan setelah login (bukan langsung popup saat baru buka).',
          'Uji notifikasi muncul lengkap dengan ikon & warna aksen brand.',
        ],
        assets: 'Snippet Native Reminder Scheduler',
      },
      {
        code: 'L4-E06',
        num: 6,
        title: 'Membuat Sistem Cek Update OTA (Over-The-Air) Otomatis',
        duration: '12 mnt',
        goal: 'Saat ada perbaikan/fitur baru, pengguna APK langsung diberi notifikasi update 1-klik.',
        screenDemo: [
          'Buat file version.json / endpoint versi di GAS.',
          'Tunjukkan banner "Versi Baru Tersedia" muncul otomatis di dalam APK saat versi dinaikkan.',
        ],
        assets: 'Snippet OTA Version Checker',
      },
      {
        code: 'L4-E07',
        num: 7,
        title: 'Build Signed APK Release, Distribusi Link Drive & Cek Kualitas Akhir',
        duration: '12 mnt',
        goal: 'Menghasilkan file .apk final siap install di HP Android seluruh pengguna.',
        screenDemo: [
          'Jalankan build release APK dan tanda tangani dengan keystore pribadi.',
          'Upload ke Google Drive dengan format direct-download dan uji install langsung di HP.',
        ],
        assets: 'Checklist QA Rilis APK INKARSA',
      },
    ],
  },
];

export const BONUS_MONETIZATION_MODULE = {
  id: 'bonus-b2b',
  badge: 'BONUS EKSKLUSIF BUNDLING',
  title: 'Modul Monetisasi Praktisi: Jual Jasa Sistem B2B Tanpa Perang Harga',
  subtitle: 'Cara mengubah skill membangun aplikasi menjadi pemasukan nyata dari sekolah, organisasi, & UMKM.',
  totalDuration: '±35 menit (3 Video)',
  episodes: [
    {
      code: 'BN-E01',
      num: 1,
      title: 'Teknik Lead Magnet "Audit Alur Kerja Gratis" (Peta Solusi 1 Lembar)',
      duration: '12 mnt',
      goal: 'Peserta bisa membuka percakapan dengan calon klien tanpa terkesan jualan memaksa.',
      screenDemo: [
        'Bedah 3 pertanyaan kualifikasi WhatsApp saat prospek pertama kali menghubungi.',
        'Cara menyusun Peta Solusi 1 Lembar berstandar INKARSA Pastel PDF dalam 15 menit.',
      ],
      assets: 'Template Peta Solusi 1 Lembar + Skrip WA',
    },
    {
      code: 'BN-E02',
      num: 2,
      title: 'Menentukan Harga Jasa (Rp 1,5 Jt – 5 Jt+) & Skema DP Aman',
      duration: '11 mnt',
      goal: 'Peserta berani memasang harga wajar berbasis nilai penghematan waktu klien, bukan hitung jam.',
      screenDemo: [
        'Simulasi 3 paket penawaran (Starter / Custom / Enterprise) agar klien mudah memilih.',
        'Contoh pesan penawaran halus + aturan DP 50% sebelum mulai bangun sistem.',
      ],
      assets: 'Kalkulator Harga Jasa & Template Penawaran',
    },
    {
      code: 'BN-E03',
      num: 3,
      title: 'SOP Serah Terima Klien, Buku Panduan A4 & Pendampingan Tanpa Boncos',
      duration: '12 mnt',
      goal: 'Klien puas, minim revisi liar, dan merekomendasikan jasa Anda ke instansi lain.',
      screenDemo: [
        'Tunjukkan contoh Buku Panduan A4 G-7KAIH (5 halaman) sebagai standar serah terima.',
        'Aturan batas revisi dan cara menawarkan paket maintenance / fitur tambahan.',
      ],
      assets: 'Template Buku Panduan Klien A4 (INKARSA Pastel)',
    },
  ] as VideoEpisode[],
};

export const ALL_PRODUCTION_EPISODES = [
  ...CURRICULUM_LEVELS.flatMap((lvl) =>
    lvl.episodes.map((ep) => ({
      ...ep,
      levelId: lvl.id,
      levelBadge: lvl.badge,
      levelName: lvl.tierName,
    }))
  ),
  ...BONUS_MONETIZATION_MODULE.episodes.map((ep) => ({
    ...ep,
    levelId: BONUS_MONETIZATION_MODULE.id,
    levelBadge: BONUS_MONETIZATION_MODULE.badge,
    levelName: BONUS_MONETIZATION_MODULE.title,
  })),
];
