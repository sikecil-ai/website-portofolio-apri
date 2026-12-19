export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ModuleAssessment {
  moduleId: number;
  learningGoal: string;
  competencies: string[];
  practiceTask: string;
  quiz: QuizQuestion[];
}

export const MODULE_ASSESSMENTS: Record<number, ModuleAssessment> = {
  1: {
    moduleId: 1,
    learningGoal:
      'Di pos ini kamu akan belajar cara berpikir arsitek sistem: memisahkan antarmuka HP (Web App) dari gudang database privat (Google Sheets) agar 1 data murni bisa melahirkan banyak produk tanpa sewa server.',
    competencies: [
      'Mampu menjelaskan perbedaan "Wajah" (Web App) dan "Gudang" (Google Sheets Privat).',
      'Mampu memetakan 1 sumber data murni menjadi minimal 3 output otomatis (Dashboard, PDF, Presentasi).',
      'Mampu menilai kapan Google Sheets + Apps Script ideal dipakai dan kapan harus migrasi ke SQL.',
    ],
    practiceTask:
      'Saya sudah memahami peta 1 Data Murni → Multi-Output dan menyiapkan ide 1 kasus nyata (sekolah/organisasi/usaha) yang ingin saya bangun.',
    quiz: [
      {
        id: 'm1q1',
        question: 'Kenapa kita tidak boleh menyuruh 50–800 pengguna mengetik langsung di dalam file Google Sheets?',
        options: [
          'Karena Google Sheets berbayar per pengguna',
          'Karena rawan merusak rumus, menghapus baris orang lain, dan tidak nyaman di layar HP',
          'Karena Google Sheets tidak bisa dibuka di HP',
        ],
        correctIndex: 1,
        explanation:
          'Tepat! Google Sheets seharusnya menjadi gudang database privat, sedangkan pengguna cukup berinteraksi lewat Web App mobile-first.',
      },
      {
        id: 'm1q2',
        question: 'Kapan arsitektur Google Sheets + Apps Script berada di "sweet-spot" terbaiknya?',
        options: [
          'Untuk ratusan hingga beberapa ribu pengguna aktif harian (sekolah, organisasi, UMKM)',
          'Untuk aplikasi bank dengan 50.000 transaksi per detik',
          'Hanya untuk catatan pribadi 1 orang saja',
        ],
        correctIndex: 0,
        explanation:
          'Benar! Untuk skala ratusan–ribuan user aktif, biayanya Rp 0/bulan dan sangat cepat. Di atas puluhan ribu transaksi/jam baru tepat pindah ke Postgres/Supabase.',
      },
    ],
  },
  2: {
    moduleId: 2,
    learningGoal:
      'Di pos ini kamu akan belajar merancang struktur 3 tab Google Sheets standar produksi yang anti-lemot, bebas merge cell, dan siap dipakai Web App skala 871+ pengguna.',
    competencies: [
      'Mampu membuat 3 tab standar (Master_Data, Transaksi, Users_Admin) tanpa merge cell.',
      'Mampu menjaga tab Transaksi tetap berupa plain values tanpa rumus berat berlapis.',
      'Mampu menerapkan strategi arsip tahunan agar performa sheet tetap di bawah 1 detik.',
    ],
    practiceTask:
      'Saya sudah membuat 1 Google Spreadsheet baru (atau menyalin script setupDatabaseAwal) dengan 3 tab standar tanpa merge cell.',
    quiz: [
      {
        id: 'm2q1',
        question: 'Format tanggal apa yang paling aman disimpan di kolom Tanggal tab Transaksi?',
        options: [
          '19 Desember 2026 (teks panjang)',
          'YYYY-MM-DD (misal 2026-12-19)',
          '19/12/26 atau 12/19/26 bebas tergantung HP',
        ],
        correctIndex: 1,
        explanation:
          'Mantap! Format ISO YYYY-MM-DD mencegah tertukarnya hari & bulan serta sangat mudah disortir/difilter di JavaScript.',
      },
      {
        id: 'm2q2',
        question: 'Apa yang harus dilakukan pada tab Transaksi saat berganti tahun ajaran atau tutup buku?',
        options: [
          'Biarkan menumpuk sampai jutaan baris di 1 tab',
          'Hapus semua data lama tanpa backup',
          'Duplikat menjadi tab Arsip (misal Transaksi_2025), lalu kosongkan tab Transaksi aktif (sisakan header)',
        ],
        correctIndex: 2,
        explanation:
          'Betul! Arsip tahunan membuat data lama tetap aman terdokumentasi sementara tab aktif selalu ringan.',
      },
    ],
  },
  3: {
    moduleId: 3,
    learningGoal:
      'Di pos ini kamu akan belajar membuka Google Apps Script, menulis entry point doGet(e), dan melakukan Deploy Web App dengan setelan izin yang aman agar Sheets tetap privat.',
    competencies: [
      'Mampu membuat file server (.gs) dan file tampilan (.html) di editor Google Apps Script.',
      'Mampu mengatur Deploy Web App dengan Execute as: Me dan Who has access: Anyone.',
      'Mampu memperbarui versi deployment lewat Manage deployments tanpa mengubah URL Web App.',
    ],
    practiceTask:
      'Saya sudah memahami dialog New Deployment (Execute as: Me + Who has access: Anyone) dan cara update versi tanpa mengganti link /exec.',
    quiz: [
      {
        id: 'm3q1',
        question: 'Agar pengguna bisa mengisi Web App di HP TANPA diberi akses edit ke file Google Sheets Anda, setelan Deploy mana yang wajib dipilih?',
        options: [
          'Execute as: User accessing the web app + Who has access: Only myself',
          'Execute as: Me (email Anda) + Who has access: Anyone',
          'Share Google Sheets menjadi Anyone with link = Editor',
        ],
        correctIndex: 1,
        explanation:
          'Tepat sekali! Dengan Execute as: Me dan Access: Anyone, server berjalan memakai izin Anda sementara file Sheets tetap 100% privat.',
      },
      {
        id: 'm3q2',
        question: 'Jika Anda memperbaiki kode dan ingin update aplikasi TANPA membuat link /exec berubah, menu mana yang harus diklik?',
        options: [
          'Deploy → Manage deployments → Edit (ikon pensil) → New version → Deploy',
          'Deploy → New deployment setiap kali edit kode',
          'File → Make a copy',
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
      'Di pos ini kamu akan belajar menghubungkan form HP ke server Google Apps Script memakai google.script.run dan membaca data ribuan baris secara instan dengan Batch I/O.',
    competencies: [
      'Mampu mengirim data form dari browser HP ke fungsi .gs menggunakan google.script.run.',
      'Mampu menggunakan 1x batch getValues() sebagai pengganti loop getRange() yang lambat.',
      'Mampu mengembalikan JSON ringkas dengan tanggal berformat string agar tidak error/null.',
    ],
    practiceTask:
      'Saya sudah memahami alur google.script.run dan aturan wajib 1x batch getValues() di memori.',
    quiz: [
      {
        id: 'm4q1',
        question: 'Mengapa membaca 871 baris menggunakan 1x getValues() jauh lebih cepat dibanding loop getRange(i, 1).getValue()?',
        options: [
          'Karena 1x getValues() hanya melakukan 1 kali panggilan ke server Google lalu diproses di memori',
          'Karena getValues() menghapus baris kosong otomatis',
          'Karena loop tidak didukung di Google Apps Script',
        ],
        correctIndex: 0,
        explanation:
          'Tepat! Mengurangi bolak-balik I/O dari 871x menjadi 1x memangkas waktu muat dari ~35 detik menjadi ~0,3 detik.',
      },
      {
        id: 'm4q2',
        question: 'Apa penyebab umum data tanggal dari fungsi .gs berubah menjadi null saat diterima frontend google.script.run?',
        options: [
          'Browser HP tidak mendukung tanggal',
          'Objek Date() asli dikembalikan langsung tanpa diubah menjadi string (formatDate)',
          'Spreadsheet terlalu sedikit barisnya',
        ],
        correctIndex: 1,
        explanation:
          'Benar! Selalu format tanggal menjadi string YYYY-MM-DD menggunakan Utilities.formatDate() sebelum return ke frontend.',
      },
    ],
  },
  5: {
    moduleId: 5,
    learningGoal:
      'Di pos ini kamu akan belajar 4 tameng standar produksi: LockService untuk mencegah data bentrok, Idempotent Upsert anti-duplikat, CacheService untuk kecepatan, dan hash SHA-256 untuk password.',
    competencies: [
      'Mampu membungkus operasi tulis dengan LockService.getScriptLock() + finally { releaseLock() }.',
      'Mampu membangun logika Idempotent Upsert agar klik ganda tidak membuat baris duplikat.',
      'Mampu menerapkan hash password SHA-256 bawaan GAS (Utilities.computeDigest) tanpa library luar.',
    ],
    practiceTask:
      'Saya sudah memahami fungsi ScriptLock, Upsert anti-duplikat, CacheService, dan SHA-256 pada kode 02_Security.gs.',
    quiz: [
      {
        id: 'm5q1',
        question: 'Di mana perintah lock.releaseLock() WAJIB diletakkan saat menggunakan LockService?',
        options: [
          'Di awal fungsi sebelum waitLock()',
          'Di dalam blok finally agar kunci tetap dilepas meski terjadi error di tengah proses',
          'Tidak perlu dipanggil sama sekali',
        ],
        correctIndex: 1,
        explanation:
          'Sempurna! Blok finally menjamin kunci selalu terbuka kembali sehingga antrean pengguna lain tidak pernah macet.',
      },
      {
        id: 'm5q2',
        question: 'Bagaimana pola Idempotent Upsert mencegah data duplikat saat user klik tombol Kirim 2 kali?',
        options: [
          'Menolak semua input baru di hari itu',
          'Mengecek kunci komposit (misal Tanggal + Kategori + Nama) di dalam lock; jika sudah ada cukup update baris lama',
          'Menghapus seluruh sheet lalu menulis ulang',
        ],
        correctIndex: 1,
        explanation:
          'Tepat! Dengan upsert di dalam ScriptLock, klik 2–3 kali karena sinyal lemot tetap menghasilkan tepat 1 baris bersih.',
      },
    ],
  },
  6: {
    moduleId: 6,
    learningGoal:
      'Di pos ini kamu akan belajar "The AI Multiplier": mengubah 1 database Google Sheets murni menjadi Rapor PDF, Sertifikat, SPJ 5 menit, Slide Presentasi, hingga naskah Video dengan GAS + AI.',
    competencies: [
      'Mampu membuat generator PDF otomatis dari template Google Docs menggunakan replaceText().',
      'Mampu memanfaatkan AI (Gemini/Antigravity) untuk menyusun ringkasan eksekutif, slide, dan naskah dari 1 data murni.',
      'Mengetahui langkah wajib sebelum mengekspor Google Docs menjadi file PDF.',
    ],
    practiceTask:
      'Saya sudah menyalin script generator PDF & prompt AI Multiplier untuk diterapkan pada data instansi/usaha saya.',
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
          'Betul! Tanpa doc.saveAndClose(), perubahan teks belum tersimpan ke file sehingga PDF yang keluar masih berisi placeholder {{NAMA}}.',
      },
      {
        id: 'm6q2',
        question: 'Mengapa konsep "1 Data Murni" mempercepat pembuatan Rapor, SPJ, dan Presentasi secara drastis?',
        options: [
          'Karena semua dokumen ditarik otomatis dari 1 sumber data bersih tanpa rekap ulang manual',
          'Karena tidak perlu mengumpulkan data sama sekali',
          'Karena AI menebak angka secara acak',
        ],
        correctIndex: 0,
        explanation:
          'Tepat sekali! Input sekali di sumber yang rapi, lalu mesin GAS + AI melahirkan seluruh output turunannya secara konsisten.',
      },
    ],
  },
  7: {
    moduleId: 7,
    learningGoal:
      'Di pos terakhir ini kamu akan langsung mempraktikkan seluruh ilmu dengan menyalin Starter Kit 2 file ("Si Paling Lapor"), menjalankannya di Google Drive sendiri, dan menayangkan Web App pertamamu di HP!',
    competencies: [
      'Berhasil menempelkan Code.gs dan Index.html ke Google Apps Script milik sendiri.',
      'Berhasil menjalankan setupDatabaseAwal() dan melakukan Deploy Web App yang bisa dibuka di HP.',
      'Mampu memodifikasi Starter Kit untuk kasus bisnis/sekolah sendiri menggunakan Prompt AI.',
    ],
    practiceTask:
      'Saya sudah menyalin Starter Kit (Code.gs + Index.html), memahami 3 langkah Go-Live, dan siap menayangkan Web App pertama saya!',
    quiz: [
      {
        id: 'm7q1',
        question: 'Urutan 3 langkah yang benar untuk menayangkan Starter Kit "Si Paling Lapor" di Google Drive Anda adalah:',
        options: [
          'Deploy dulu → baru buat Spreadsheet → baru salin kode',
          'Salin Code.gs & Index.html → jalankan setupDatabaseAwal() 1x → Deploy Web App (Execute as: Me, Access: Anyone)',
          'Bagikan file Google Sheets jadi Editor publik → selesai',
        ],
        correctIndex: 1,
        explanation:
          'Selamat! Anda sudah menguasai alur lengkap membangun dan menayangkan Web App Rp 0 server dari nol sampai live di HP.',
      },
    ],
  },
};
