/* =========================================================================
   [MOD-00] GLOBAL ERROR TELEMETRY & INSPECT DIAGNOSTICS
   ========================================================================= */
(function () {
  window.__APP_ERRORS__ = window.__APP_ERRORS__ || [];
  function pushErr(modCode, loc, msg, stack) {
    var entry = {
      time: new Date().toLocaleTimeString('id-ID'),
      modCode: modCode,
      location: loc || 'DeckApp',
      message: String(msg || 'Unknown Error'),
      stack: String(stack || '').slice(0, 600),
    };
    window.__APP_ERRORS__.unshift(entry);
    if (window.__APP_ERRORS__.length > 30) window.__APP_ERRORS__.length = 30;
    console.error('🚨 [PASRIGA-DECK-ERR] [' + modCode + '] ' + entry.location + ' -> ' + entry.message, stack || '');
  }
  window.addEventListener('error', function (ev) {
    var file = ev.filename ? ev.filename.split('/').pop().split('\\').pop() : 'deck.js';
    pushErr('MOD-00.01', file + ':' + (ev.lineno || 0) + ':' + (ev.colno || 0), ev.message, ev.error && ev.error.stack);
  });
  window.addEventListener('unhandledrejection', function (ev) {
    var r = ev.reason;
    pushErr('MOD-00.02', 'AsyncPromise', r ? (r.message || String(r)) : 'Unhandled Promise', r && r.stack);
  });
})();

/* =========================================================================
   [MOD-01] DECK STATE, SLIDE METADATA & 30-MINUTE SPEAKER SCRIPTS
   ========================================================================= */
var D = window.PASRIGA_REPORT_DATA || {};
var STATE = {
  currentIdx: 0,
  presenterOpen: false,
  darkMode: false,
  timerSec: 1800, // 30 menit pas
  timerRunning: false,
  timerInterval: null,
  popoutWin: null,
  channel: typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('pasriga_deck_sync') : null,
};

function esc(s) {
  return String(s === undefined || s === null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function cleanCaption(txt) {
  var s = String(txt || '').replace(/\s+/g, ' ').trim();
  if (!s) return 'Dokumentasi Pembinaan Paskibra SMPN 3 Cimahi';
  return s;
}

function renderSocialLinksHtml(isDark) {
  var sm = D.sosmed || {};
  var ig = sm.instagram || 'https://www.instagram.com/satriacakrawala3/';
  var tt = sm.tiktok || 'https://www.tiktok.com/@satriacakrawala3';
  var wa = sm.wa || 'https://whatsapp.com/channel/0029VagdjiKKmCPPNQOngt14';
  var sty = isDark
    ? 'background:rgba(15,23,42,0.45); border:1px solid rgba(255,255,255,0.28); color:#fff; text-decoration:none;'
    : 'background:var(--surface-soft); border:1.5px solid var(--border-dark); color:var(--ink); text-decoration:none;';
  return (
    '<div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center;">' +
      '<a href="' + esc(ig) + '" target="_blank" rel="noopener noreferrer" class="pill mono" style="font-size:11px; padding:4px 10px; ' + sty + '">📸 IG @satriacakrawala3</a>' +
      '<a href="' + esc(tt) + '" target="_blank" rel="noopener noreferrer" class="pill mono" style="font-size:11px; padding:4px 10px; ' + sty + '">🎵 TikTok @satriacakrawala3</a>' +
      '<a href="' + esc(wa) + '" target="_blank" rel="noopener noreferrer" class="pill mono" style="font-size:11px; padding:4px 10px; ' + sty + '">💬 Saluran WA</a>' +
    '</div>'
  );
}

function pickPhotos(ym, count) {
  var all = D.gallery || [];
  var list = all.filter(function (g) { return g.ym === ym; });
  return list.slice(0, count);
}

// 18 Slide = ±30.5 menit (sinkron Program Kerja Awal 2026-2027 -> Realisasi 6 Bulan -> Target FORBASI 2027, ZERO Keuangan)
var SLIDE_META = [
  {
    id: 'cover',
    chapter: 'Pembuka',
    title: 'Laporan 6 Bulan Pembinaan & Pelantikan Angkatan 43',
    minutes: 1.5,
    script:
      'Assalamualaikum warahmatullahi wabarakatuh, selamat pagi dan salam sejahtera untuk Bapak/Ibu Pihak Sekolah, Orang Tua/Wali Murid Angkatan 43, serta seluruh keluarga besar Paskibra SMPN 3 Cimahi.\n\n' +
      'Dalam 30 menit ke depan, saya M. Apriyanto Wijaya bersama jajaran Tim Pelatih izin memaparkan laporan pertanggungjawaban 6 bulan pembinaan dari Juli hingga Desember 2026 — mengulas kembali rencana Program Kerja yang pernah kami paparkan di awal tahun ajaran, membuktikan realisasinya lewat data KOMANDO, dan mengantar Angkatan 43 menuju hari Pelantikan.'
  },
  {
    id: 'kilas-balik-proker',
    chapter: 'Kilas Balik • Program Kerja Awal',
    title: 'Rencana Awal Pertemuan Orang Tua & Tim Pelatih 2026–2027',
    minutes: 2.0,
    script:
      'Sebelum masuk ke angka capaian, izinkan kami menyegarkan ingatan Bapak/Ibu tentang rencana Program Kerja 2026–2027 yang pernah kami presentasikan di hadapan orang tua di awal tahun ajaran.\n\n' +
      'Program ini dikawal langsung oleh jajaran Tim Pelatih: saya sendiri M. Apriyanto Wijaya, S.Tr. sebagai Head Coach, Kang Marvirwan (Kang Iwan) sebagai Mastermind Protap, serta Assisten Coach M. Raditya Al R dan Thamer Avsanu F — bersinergi dengan Kepala Sekolah dan Kesiswaan SMPN 3 Cimahi.\n\n' +
      'Tahun 2026 ini adalah tahun ke-2 penerapan sistem kepelatihan berbasis Prosedur Tetap (Protap/SOP), pengawasan melekat Komisi Disiplin, evaluasi mingguan, dan aplikasi digital KOMANDO — dengan siklus regenerasi yang jelas: Kelas 9 menjadi pengurus, Kelas 8 fokus kejuaraan & mentor, dan Kelas 7 menjalani Diklatsar.'
  },
  {
    id: 'kpi-hero',
    chapter: 'Ringkasan 6 Bulan',
    title: 'Paskibra Dalam Angka (Juli – Desember 2026)',
    minutes: 1.5,
    script:
      'Bapak/Ibu, seluruh pembinaan selama 6 bulan ini tercatat real-time di sistem digital KOMANDO.\n\n' +
      'Ada 43 agenda kegiatan terjadwal, 36 sesi absensi latihan resmi dengan total 2.015 catatan hadir (rata-rata 80,2%), 67 catatan tes kebugaran jasmani, 21 materi kurikulum yang diajarkan, dan 62 rapor akhir semester yang terkunci. Tingkat kelulusan Angkatan 43 mencapai 100% dari seluruh peserta yang menyelesaikan program.'
  },
  {
    id: 'prolog-jul-agu',
    chapter: 'Juli – Agustus 2026',
    title: 'Prolog: Dari Panggung MPLS Hingga Adaptasi Lapangan',
    minutes: 1.5,
    script:
      'Semua berawal di bulan Juli 2026 saat Demo Ekskul MPLS. Dari rasa penasaran melihat barisan kakak-kakaknya, terkumpul 49 anak Angkatan 43 yang mendaftar.\n\n' +
      'Masuk Agustus, mereka langsung berhadapan dengan 5 sesi absensi latihan resmi: sikap sempurna, jalan di tempat, hingga penghormatan. Tingkat kehadiran di bulan Agustus langsung menyentuh 80,2% — tanda antusiasme awal yang luar biasa.'
  },
  {
    id: 'funnel-43',
    chapter: 'Perjuangan Angkatan 43',
    title: '49 Masuk, 36 Bertahan Aktif: Proses Seleksi Alam Yang Sehat',
    minutes: 2.5,
    script:
      'Ini salah satu slide terpenting untuk Bapak/Ibu Orang Tua pahami.\n\n' +
      'Di awal masuk Juli, ada 49 anak Angkatan 43. Dalam perjalanan 6 bulan, 6 anak mengundurkan diri secara baik-baik karena bentrok jadwal pribadi/kesehatan, dan 7 anak terpaksa kami berhentikan tidak hormat karena pelanggaran disiplin berulang.\n\n' +
      'Artinya, 36 siswa kelas 7 yang hari ini dilantik (ditambah siswa aktif kelas 8 dan 9) adalah anak-anak yang benar-benar teruji konsistensi, adab, dan daya juangnya — tidak lulus cuma karena setor nama.'
  },
  {
    id: 'senior-41-42',
    chapter: 'Pengorbanan Senior',
    title: 'Di Balik Hebatnya 43, Ada Pengorbanan Angkatan 41 & 42',
    minutes: 2.5,
    script:
      'Bapak/Ibu, anak-anak kelas 7 tidak mungkin siap dilantik tanpa tangan dingin kakak kelasnya.\n\n' +
      'Lihat Angkatan 41 (Kelas 9): 14 orang bertahan 100% tanpa satu pun gugur, menjalankan 16 divisi dari Presiden, Sekjen, Binlat, Komdis, sampai Pubdok meski mereka juga menghadapi ujian akhir kelas 9!\n\n' +
      'Lalu Angkatan 42 (Kelas 8): 10 anak terbaik yang mengorbankan waktu istirahat dan akhir pekannya untuk menjadi mentor lapangan. Rata-rata nilai rapor Angkatan 42 bahkan tertinggi di angka 95,4 — bukti berorganisasi tidak menjatuhkan akademik.'
  },
  {
    id: 'timeline-6bulan',
    chapter: 'Peta Giat 6 Bulan',
    title: 'Grafik Ritme Pembinaan & Kehadiran Juli – Desember 2026',
    minutes: 1.5,
    script:
      'Jika dilihat grafiknya per bulan: Agustus mulai di 80,2%, September sempat turun ke 68,8% karena fase penyesuaian tugas sekolah dan ujian tengah semester — di titik ini mental anak-anak paling diuji.\n\n' +
      'Namun mulai Oktober naik ke 79,3%, November melonjak 84,6%, dan di Desember mencapai puncaknya 91,3% menjelang Pelantikan! Ini bukti pembinaan kita bertumbuh secara disiplin.'
  },
  {
    id: 'babak-sep',
    chapter: 'Babak I • September 2026',
    title: 'Mengenal Jati Diri Paskibra & Pembiasaan Ibadah',
    minutes: 2.0,
    script:
      'Di bulan September ada 7 jadwal latihan resmi. Fokusnya bukan langsung fisik berat, melainkan pondasi karakter.\n\n' +
      'Bersama Kang Iwan, anak-anak belajar sejarah Paskibra dalam perspektif teladan Islam, mengenal aplikasi KOMANDO, shalat berjamaah sebelum latihan, dan membentuk barisan dasar kelas 7.'
  },
  {
    id: 'babak-okt',
    chapter: 'Babak II • Oktober 2026',
    title: 'Peluh, Tes Fisik Arhanud & Etika Table Manner',
    minutes: 2.0,
    script:
      'Oktober adalah bulan terpadat dengan 10 jadwal latihan dan 20 slot dokumentasi foto.\n\n' +
      'Anak-anak tidak hanya digembleng PBB dinamis dan pendalaman Buku Merah Putih, tetapi juga menjalani Tes Kebugaran Jasmani di Arhanud (17 Oktober) serta pelatihan etika Table Manner — agar tangguh di lapangan namun tetap santun di meja makan. Bahkan saat hujan turun di akhir Oktober, latihan tetap berjalan di kelas.'
  },
  {
    id: 'babak-nov',
    chapter: 'Babak III • November 2026',
    title: 'Pengibaran Bendera, Hari Pahlawan & Kekeluargaan',
    minutes: 2.0,
    script:
      'Masuk November dengan 11 jadwal giat — terbanyak dalam 6 bulan.\n\n' +
      'Di sini kelas 7 mulai berlatih tata upacara pengibaran Merah Putih dan teknik 3-langkah lipat bentang bendera, sementara kelas 8 dan 9 menyiapkan penampilan Hari Pahlawan dan Hari Guru. Ada juga momen evaluasi PerPit, shalat Ashar berjamaah, dan makan bersama di lapangan yang mempererat rasa kekeluargaan.'
  },
  {
    id: 'babak-des',
    chapter: 'Babak IV • Desember 2026',
    title: 'Pemantapan Mental, TC & Hari Pelantikan Angkatan 43',
    minutes: 2.0,
    script:
      'Di Desember (9 giat, kehadiran tembus 91,3%), seluruh materi dikunci menuju Pelantikan.\n\n' +
      'Anak-anak belajar kemandirian dari hal detail seperti melipat seragam pelantikan, persiapan TC, tes mental dan bakat, hingga evaluasi fisik akhir. Mereka yang dulu masih malu-malu saat apel Juli, kini berdiri dengan sorot mata penuh percaya diri.'
  },
  {
    id: 'absensi-audit',
    chapter: 'Audit Kedisiplinan',
    title: 'Rekapitulasi Kehadiran 36 Sesi Resmi & Tren Disiplin Anggota',
    minutes: 2.0,
    script:
      'Mari kita bedah angka absensi secara jujur dari 2.511 catatan kehadiran resmi.\n\n' +
      '2.015 tercatat Hadir (80,2%), 194 Izin (7,7% — mayoritas kegiatan keluarga/ekskul lain seperti silat/lomba), 118 Sakit (4,7%), dan 184 Alfa (7,3%) yang sebagian besar berasal dari anggota yang akhirnya gugur di seleksi alam. Untuk anak-anak yang bertahan hingga hari ini, tingkat kehadirannya di atas rata-rata.'
  },
  {
    id: 'jasmani-rapor',
    chapter: 'Jasmani & Akademik',
    title: 'Transformasi Fisik (67 Tes) & Rapor 21 Kurikulum (62 Rapor)',
    minutes: 2.0,
    script:
      'Pembinaan kita terukur lewat dua parameter objektif.\n\n' +
      'Pertama, Tes Jasmani (67 catatan tes): rata-rata lari 12 menit mencapai 1.526 meter (rekor terbaik 2.200 meter!), rata-rata push-up 26x (rekor 45x), dan sit-up 27x (rekor 47x).\n\n' +
      'Kedua, Rapor Final 21 materi kurikulum (PBB, Tata Upacara, Kepemimpinan, Fisik, Sejarah, P3K): 38 rapor Angkatan 43 lulus 100% (29 predikat A+, 6 A, 3 B+) dengan rata-rata nilai 93,6.'
  },
  {
    id: 'hall-of-fame',
    chapter: 'Apresiasi Positif',
    title: 'Hall of Fame: Teladan Kehadiran, Jasmani & Rapor Terbaik',
    minutes: 2.0,
    script:
      'Sebagai bentuk apresiasi positif bagi anak-anak dan dukungan orang tua di rumah, izinkan kami membacakan para peraih capaian terbaik selama 6 bulan ini.\n\n' +
      'Di Angkatan 43, Khaira Permata Handayani (7K) mencatat rekor luar biasa: hadir 37 dari 37 sesi (100% tanpa absen!) sekaligus nilai rapor 100. Diikuti Faqih, Aqyla, Shevina, Riani, Besar Syurahbil (lari 2.200m), Delisha, serta para senior teladan dari 42 dan 41. Mari beri tepuk tangan meriah untuk mereka semua!'
  },
  {
    id: 'komando-showcase',
    chapter: 'Ekosistem Digital',
    title: 'KOMANDO: Transparansi Pembinaan Modern di SMPN 3 Cimahi',
    minutes: 1.5,
    script:
      'Seluruh grafik, foto, absensi, tes fisik, sampai rapor yang Bapak/Ibu lihat barusan bukan dikarang semalam — semuanya otomatis tersusun dari aplikasi KOMANDO yang dikembangkan khusus untuk Paskibra SMPN 3 Cimahi.\n\n' +
      'Dengan sistem ini, sekolah dan pelatih memiliki rekam jejak teraudit: jadwal selalu jelas, catatan latihan terekam per tanggal, dan perkembangan tiap siswa terpantau objektif tanpa pilih kasih.'
  },
  {
    id: 'evaluasi-roadmap-awal',
    chapter: 'Evaluasi Rencana Awal vs Realisasi',
    title: 'Roadmap Kurikulum 7 Bulan & Target Prestasi FORBASI 2027',
    minutes: 2.0,
    script:
      'Di awal tahun ajaran, kami memaparkan Roadmap Kurikulum Kelas 7: "Dari 0 hingga Siap Lomba dalam 7 Bulan". Mari kita audit bersama hari ini.\n\n' +
      'Bulan 1–2 Materi Dasar & Sikap: Tuntas. Bulan 3–4 PBB & Tes Jasmani: Tuntas. Bulan 5 Pengibaran Bendera: Tuntas. Bulan 6 Persiapan Pelantikan: Tuntas dan hari ini Angkatan 43 resmi dilantik!\n\n' +
      'Berarti mulai Bulan 7 di Semester 2 nanti, kita langsung masuk fase lomba berbasis evaluasi SOP — menuju target besar yang sudah kita sepakati sejak awal: Juara Kejurcab Cimahi, Kejurda Jawa Barat, dan melaju ke Kejuaraan Nasional FORBASI 2027/2028 sekaligus menjadi poin besar jalur prestasi SPMB anak-anak.'
  },
  {
    id: 'roadmap-2027',
    chapter: 'Langkah Berikutnya',
    title: 'Roadmap 6 Bulan Ke Depan (Januari – Juni 2027)',
    minutes: 1.5,
    script:
      'Pelantikan bukan garis finis, melainkan titik nol pengabdian resmi Angkatan 43.\n\n' +
      'Mulai Januari–Juni 2027, fokus kita adalah: (1) Angkatan 43 mulai dipercaya menjadi petugas upacara rutin sekolah & tim lomba LKBB pemula (Bulan 7 Roadmap), (2) Pengkaderan estafet kepemimpinan dari Angkatan 41 ke Angkatan 42, serta (3) Persiapan regenerasi untuk MPLS 2027 menuju target FORBASI.'
  },
  {
    id: 'penutup',
    chapter: 'Penutup',
    title: 'Terima Kasih Orang Tua, Sekolah, Tim Pelatih & Keluarga Paskibra',
    minutes: 2.0,
    script:
      'Akhir kata, terima kasih setinggi-tingginya kepada Kepala Sekolah & Kesiswaan/Pembina SMPN 3 Cimahi atas kepercayaan dan fasilitasnya, kepada Ayah Bunda yang ikhlas mengizinkan, mengantar, dan mendoakan putra-putrinya, kepada rekan-rekan Tim Pelatih — Kang Marvirwan, M. Raditya Al R, dan Thamer Avsanu F — serta seluruh pengurus Angkatan 41 dan 42 atas pengorbanannya.\n\n' +
      'Apa yang kita rencanakan di awal bersama orang tua, Alhamdulillah hari ini terbukti nyata di hadapan kita semua. Selamat bergabung secara resmi di korps Paskibra SMPN 3 Cimahi untuk Angkatan 43. Wassalamualaikum warahmatullahi wabarakatuh.'
  }
];

/* =========================================================================
   [MOD-02] SVG CHARTS & DYNAMIC SLIDE RENDERERS (ZERO FINANCE / POSITIVE NAMES)
   ========================================================================= */
function renderRetentionBarChartSvg(fn) {
  var items = [
    { label: 'Akt 41', sub: 'Kls 9', pct: (fn['41'] && fn['41'].bertahanPct) || 100, aktif: (fn['41'] && fn['41'].aktif) || 14, total: (fn['41'] && fn['41'].total) || 14, color: '#0056B3' },
    { label: 'Akt 42', sub: 'Kls 8', pct: (fn['42'] && fn['42'].bertahanPct) || 83, aktif: (fn['42'] && fn['42'].aktif) || 10, total: (fn['42'] && fn['42'].total) || 12, color: '#0EA5E9' },
    { label: 'Akt 43', sub: 'Kls 7', pct: (fn['43'] && fn['43'].bertahanPct) || 73, aktif: (fn['43'] && fn['43'].aktif) || 36, total: (fn['43'] && fn['43'].total) || 49, color: '#10B981' },
  ];
  var rows = items.map(function (it, idx) {
    var y = 12 + idx * 38;
    var w = Math.max(20, Math.round((it.pct / 100) * 210));
    return (
      '<text x="0" y="' + (y + 15) + '" fill="#E2E8F0" font-size="12" font-weight="800">' + it.label + '</text>' +
      '<rect x="58" y="' + (y + 2) + '" width="210" height="18" rx="9" fill="#1E293B"/>' +
      '<rect x="58" y="' + (y + 2) + '" width="' + w + '" height="18" rx="9" fill="' + it.color + '"/>' +
      '<text x="276" y="' + (y + 15) + '" fill="#CCFF00" font-size="12" font-weight="800" font-family="monospace">' + it.pct + '% (' + it.aktif + '/' + it.total + ')</text>'
    );
  }).join('');
  return '<svg class="svg-chart" viewBox="0 0 365 126" role="img" aria-label="Grafik Retensi Angkatan">' + rows + '</svg>';
}

function renderComboMonthlyChartSvg(timeline) {
  var W = 760, H = 228, padL = 42, padR = 42, padT = 26, padB = 42;
  var plotW = W - padL - padR;
  var plotH = H - padT - padB;
  var list = (timeline || []).slice(0, 6);
  var maxGiat = Math.max(12, Math.max.apply(null, list.map(function (m) { return m.sessionsJadwal || 1; })));
  var n = list.length || 6;
  var slotW = plotW / n;

  var gridLines = [0, 25, 50, 75, 100].map(function (pct) {
    var y = padT + plotH - (pct / 100) * plotH;
    return (
      '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y.toFixed(1) + '" stroke="rgba(148,163,184,0.28)" stroke-dasharray="4 4"/>' +
      '<text x="' + (padL - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" fill="#64748B" font-size="10.5" font-weight="700">' + pct + '%</text>'
    );
  }).join('');

  var bars = '';
  var pts = [];
  var dotsAndLabels = '';

  list.forEach(function (m, i) {
    var cx = padL + slotW * i + slotW / 2;
    var giatVal = m.sessionsJadwal || 1;
    var barH = Math.max(10, (giatVal / maxGiat) * (plotH * 0.86));
    var barW = Math.min(44, slotW * 0.44);
    var barX = cx - barW / 2;
    var barY = padT + plotH - barH;
    var isPeakGiat = giatVal >= 10;

    bars +=
      '<rect x="' + barX.toFixed(1) + '" y="' + barY.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + barH.toFixed(1) + '" rx="8" fill="' + (isPeakGiat ? 'rgba(0,86,179,0.24)' : 'rgba(14,165,233,0.18)') + '" stroke="#0056B3" stroke-width="1.5"/>' +
      '<text x="' + cx.toFixed(1) + '" y="' + (padT + plotH - 6) + '" text-anchor="middle" fill="#0056B3" font-size="10.5" font-weight="800">' + giatVal + ' giat</text>';

    var pct = Number(m.hadirPct) || 0;
    var hasAbsen = (m.absenSessions || 0) > 0;
    var py = padT + plotH - (pct / 100) * plotH;
    if (hasAbsen) {
      pts.push(cx.toFixed(1) + ',' + py.toFixed(1));
    }

    var isPeakPct = m.ym === '2026-12';
    dotsAndLabels +=
      (hasAbsen
        ? '<circle cx="' + cx.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="' + (isPeakPct ? 7 : 5.5) + '" fill="' + (isPeakPct ? '#CCFF00' : '#059669') + '" stroke="#0F172A" stroke-width="2"/>' +
          '<rect x="' + (cx - 24).toFixed(1) + '" y="' + (py - 25).toFixed(1) + '" width="48" height="18" rx="6" fill="' + (isPeakPct ? '#0F172A' : '#FFFFFF') + '" stroke="#0F172A" stroke-width="1.2"/>' +
          '<text x="' + cx.toFixed(1) + '" y="' + (py - 12.5).toFixed(1) + '" text-anchor="middle" fill="' + (isPeakPct ? '#CCFF00' : '#0F172A') + '" font-size="10.5" font-weight="800" font-family="monospace">' + pct + '%</text>'
        : '<rect x="' + (cx - 24).toFixed(1) + '" y="' + (padT + plotH - 42).toFixed(1) + '" width="48" height="18" rx="6" fill="#E2E8F0" stroke="#64748B" stroke-width="1"/>' +
          '<text x="' + cx.toFixed(1) + '" y="' + (padT + plotH - 29.5).toFixed(1) + '" text-anchor="middle" fill="#475569" font-size="9.5" font-weight="800">MPLS</text>') +
      '<text x="' + cx.toFixed(1) + '" y="' + (H - 20) + '" text-anchor="middle" fill="currentColor" font-size="12" font-weight="800">' + esc(m.short) + '</text>' +
      '<text x="' + cx.toFixed(1) + '" y="' + (H - 6) + '" text-anchor="middle" fill="#64748B" font-size="10">' + (hasAbsen ? (m.absenSessions + ' sesi') : 'Prolog') + '</text>';
  });

  var firstActiveX = (padL + slotW * 1.5).toFixed(1);
  var areaPts = firstActiveX + ',' + (padT + plotH) + ' ' + pts.join(' ') + ' ' + (padL + slotW * (n - 0.5)).toFixed(1) + ',' + (padT + plotH);

  return (
    '<svg class="svg-chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Grafik Combo Giat dan Kehadiran">' +
      '<defs><linearGradient id="attAreaGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#10B981" stop-opacity="0.28"/><stop offset="100%" stop-color="#10B981" stop-opacity="0.02"/></linearGradient></defs>' +
      gridLines +
      bars +
      '<polygon points="' + areaPts + '" fill="url(#attAreaGrad)"/>' +
      '<polyline points="' + pts.join(' ') + '" fill="none" stroke="#059669" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>' +
      dotsAndLabels +
    '</svg>'
  );
}

function renderAttendanceDonutSvg(kpi) {
  var tot = Math.max(1, kpi.totalRecAll || 2511);
  var segs = [
    { val: kpi.totalHadirAll || 2015, color: '#059669' },
    { val: kpi.totalIzinAll || 194, color: '#0056B3' },
    { val: kpi.totalSakitAll || 118, color: '#F59E0B' },
    { val: kpi.totalAlfaAll || 184, color: '#E11D48' },
  ];
  var r = 58, c = 2 * Math.PI * r;
  var offset = 0;
  var circles = segs.map(function (s) {
    var len = (s.val / tot) * c;
    var el = '<circle cx="80" cy="80" r="' + r + '" fill="none" stroke="' + s.color + '" stroke-width="22" stroke-dasharray="' + len.toFixed(2) + ' ' + (c - len).toFixed(2) + '" stroke-dashoffset="' + (-offset).toFixed(2) + '" transform="rotate(-90 80 80)"/>';
    offset += len;
    return el;
  }).join('');
  return '<svg viewBox="0 0 160 160" style="width:100%; height:100%; display:block;" role="img" aria-label="Donut Absensi"><circle cx="80" cy="80" r="' + r + '" fill="none" stroke="rgba(148,163,184,0.2)" stroke-width="22"/>' + circles + '</svg>';
}

function renderFitnessGroupedSvg(keb) {
  var metrics = [
    { label: 'Lari 12m', avg: keb.avgLariM || 1526, max: keb.maxLariM || 2200, unit: 'm' },
    { label: 'Push-Up', avg: keb.avgPushUp || 26, max: keb.maxPushUp || 45, unit: 'x' },
    { label: 'Sit-Up', avg: keb.avgSitUp || 27, max: keb.maxSitUp || 47, unit: 'x' },
  ];
  var rows = metrics.map(function (m, i) {
    var y = 8 + i * 38;
    var maxBar = 185;
    var avgW = Math.max(16, Math.round((m.avg / m.max) * maxBar));
    return (
      '<text x="0" y="' + (y + 18) + '" fill="currentColor" font-size="11.5" font-weight="800">' + m.label + '</text>' +
      '<rect x="70" y="' + (y + 2) + '" width="' + maxBar + '" height="11" rx="5.5" fill="#0056B3"/>' +
      '<text x="' + (70 + maxBar + 7) + '" y="' + (y + 11) + '" fill="#0056B3" font-size="10.5" font-weight="800" font-family="monospace">Rekor ' + m.max + m.unit + '</text>' +
      '<rect x="70" y="' + (y + 16) + '" width="' + avgW + '" height="11" rx="5.5" fill="#10B981"/>' +
      '<text x="' + (70 + avgW + 7) + '" y="' + (y + 25) + '" fill="#059669" font-size="10.5" font-weight="800" font-family="monospace">Avg ' + m.avg + m.unit + '</text>'
    );
  }).join('');
  return '<svg class="svg-chart" viewBox="0 0 360 124" role="img" aria-label="Grafik Kebugaran Rata-rata vs Rekor">' + rows + '</svg>';
}

function renderRaporPredicateSvg(byAngk) {
  var list = ['43', '42', '41'].map(function (a) {
    var r = byAngk[a] || { count: 1, predikat: {} };
    var p = r.predikat || {};
    var aPlus = p['A+'] || 0;
    var aReg = p['A'] || 0;
    var other = Math.max(0, (r.count || 0) - aPlus - aReg);
    return { label: 'Akt ' + a, count: r.count || 1, aPlus: aPlus, aReg: aReg, other: other };
  });
  var rows = list.map(function (it, i) {
    var y = 6 + i * 32;
    var totW = 195;
    var w1 = Math.round((it.aPlus / it.count) * totW);
    var w2 = Math.round((it.aReg / it.count) * totW);
    var w3 = Math.max(0, totW - w1 - w2);
    return (
      '<text x="0" y="' + (y + 16) + '" fill="currentColor" font-size="11.5" font-weight="800">' + it.label + '</text>' +
      '<rect x="52" y="' + (y + 4) + '" width="' + w1 + '" height="16" rx="4" fill="#059669"/>' +
      (w2 > 0 ? '<rect x="' + (52 + w1) + '" y="' + (y + 4) + '" width="' + w2 + '" height="16" fill="#0056B3"/>' : '') +
      (w3 > 0 ? '<rect x="' + (52 + w1 + w2) + '" y="' + (y + 4) + '" width="' + w3 + '" height="16" rx="4" fill="#F59E0B"/>' : '') +
      '<text x="' + (52 + totW + 8) + '" y="' + (y + 16) + '" fill="currentColor" font-size="10.5" font-weight="800" font-family="monospace">' + it.aPlus + ' A+ / ' + it.count + '</text>'
    );
  }).join('');
  return '<svg class="svg-chart" viewBox="0 0 335 102" role="img" aria-label="Distribusi Predikat Rapor">' + rows + '</svg>';
}
function renderHeader(meta, idx) {
  var logoHtml = D.meta && D.meta.logoSrc
    ? '<img src="' + esc(D.meta.logoSrc) + '" alt="Logo Paskibra SMPN 3 Cimahi">'
    : '';
  var pillClass = idx % 3 === 1 ? 'blue' : (idx % 3 === 2 ? 'gold' : '');
  return (
    '<div class="slide-head">' +
      '<div>' +
        '<span class="chapter-pill ' + pillClass + '">' + esc(meta.chapter) + '</span>' +
        '<h1 class="slide-title">' + esc(meta.title) + '</h1>' +
      '</div>' +
      '<div class="slide-badge-right">' +
        logoHtml +
        '<div style="text-align:right; line-height:1.25;">' +
          '<div style="font-size:12px; font-weight:800; color:var(--ink);">Paskibra SMPN 3 Cimahi</div>' +
          '<div class="mono" style="font-size:11px; color:var(--muted);">Slide ' + String(idx + 1).padStart(2, '0') + ' / ' + SLIDE_META.length + '</div>' +
        '</div>' +
      '</div>' +
    '</div>'
  );
}

function renderPhotoTiles(photos) {
  if (!photos || !photos.length) {
    return '<div class="card" style="align-items:center; justify-content:center; color:var(--muted);">Dokumentasi foto sedang disiapkan.</div>';
  }
  return (
    '<div class="photo-grid-4">' +
      photos.map(function (p) {
        return (
          '<div class="photo-tile" onclick="openLightbox(\'' + esc(p.src) + '\', \'' + esc(p.dateLabel) + '\', \'' + esc(cleanCaption(p.caption)).replace(/'/g, "\\'") + '\')">' +
            '<span class="photo-date-tag">' + esc(p.dateLabel) + '</span>' +
            '<img src="' + esc(p.src) + '" alt="' + esc(p.kegiatan) + '" loading="lazy">' +
            '<div class="photo-cap">' + esc(cleanCaption(p.caption)) + '</div>' +
          '</div>'
        );
      }).join('') +
    '</div>'
  );
}

function buildSlideContent(idx) {
  var kpi = D.kpi || {};
  var fn = D.funnel || {};
  var f43 = fn['43'] || { total: 49, aktif: 36, keluarHormat: 6, keluarTidakHormat: 7, bertahanPct: 73 };
  var f42 = fn['42'] || { total: 12, aktif: 10, bertahanPct: 83 };
  var f41 = fn['41'] || { total: 14, aktif: 14, bertahanPct: 100 };
  var timeline = D.monthlyTimeline || [];
  var seniors = D.seniors || {};
  var topAtt = D.topAttendance || {};
  var keb = D.kebugaran || {};
  var rap = D.rapor || {};
  var byAngk = rap.byAngkatan || {};

  var slideId = (SLIDE_META[idx] && SLIDE_META[idx].id) || 'penutup';
  switch (slideId) {
    // SLIDE 1: COVER
    case 'cover': {
      var coverPics = (D.korsol && D.korsol.length >= 4) ? D.korsol.slice(0, 4) : (D.gallery || []).slice(0, 4);
      var logoCover = D.meta && D.meta.logoSrc
        ? '<img src="' + esc(D.meta.logoSrc) + '" alt="Logo" style="width:54px; height:54px; object-fit:contain; border-radius:12px; border:2px solid var(--border-dark); background:#fff; padding:4px;">'
        : '';
      return (
        '<div class="cover-grid">' +
          '<div class="card brutal" style="justify-content:space-between; gap:14px; padding:24px 26px;">' +
            '<div>' +
              '<div style="display:flex; align-items:center; gap:12px;">' +
                logoCover +
                '<div>' +
                  '<span class="chapter-pill">LAPORAN 6 BULAN &amp; PELANTIKAN</span>' +
                  '<div style="font-size:12.5px; font-weight:700; color:var(--muted); margin-top:5px;">Paskibra SMPN 3 Cimahi • ' + esc((D.meta && D.meta.periodLabel) || 'Juli – Desember 2026') + '</div>' +
                '</div>' +
              '</div>' +
              '<h1 class="cover-hero-title">6 Bulan Tempaan,<br/>Lahirnya <span class="cover-highlight">Angkatan 43</span></h1>' +
              '<p style="font-size:14.5px; color:var(--muted); margin-top:10px; line-height:1.5; max-width:580px;">' +
                'Rekapitulasi perjalanan kaderisasi, kedisiplinan, ketangguhan fisik, pencapaian kurikulum, dan dokumentasi lapangan — tentang perjuangan <strong>Angkatan 43</strong> dan pengorbanan kakak-kakaknya (<strong>41 &amp; 42</strong>).' +
              '</p>' +
            '</div>' +
            '<div style="display:flex; flex-direction:column; gap:10px;">' +
              '<div class="mini-kpi-grid">' +
                '<div class="mini-kpi-box"><div class="mini-kpi-val" style="color:var(--blue);">' + (f43.total || 49) + '→' + (f43.aktif || 36) + '</div><div class="mini-kpi-lbl">Kader Aktif Akt 43</div></div>' +
                '<div class="mini-kpi-box"><div class="mini-kpi-val" style="color:var(--emerald);">' + (kpi.totalAbsenSessions || 36) + ' Sesi</div><div class="mini-kpi-lbl">' + (kpi.avgHadirPct || 80.2) + '% Rata Hadir</div></div>' +
                '<div class="mini-kpi-box"><div class="mini-kpi-val" style="color:var(--gold);">' + (kpi.totalKebugaranTes || 67) + ' Tes</div><div class="mini-kpi-lbl">Uji Fisik Jasmani</div></div>' +
                '<div class="mini-kpi-box"><div class="mini-kpi-val" style="color:var(--blue);">' + (kpi.avgNilaiRapor || 93.2) + '</div><div class="mini-kpi-lbl">Avg ' + (kpi.totalRaporLocked || 62) + ' Rapor</div></div>' +
              '</div>' +
              '<div class="milestone-ribbon">' +
                '<div class="milestone-step"><strong>Jul • MPLS</strong>' + (f43.total || 49) + ' pendaftar perdana</div>' +
                '<div class="milestone-step"><strong>Agu–Nov • Gembleng</strong>' + (kpi.totalJadwal || 43) + ' giat &amp; 21 materi</div>' +
                '<div class="milestone-step"><strong>Des • Pelantikan</strong>' + ((timeline[5] && timeline[5].hadirPct) || 91.3) + '% puncak hadir</div>' +
              '</div>' +
            '</div>' +
            '<div style="display:flex; flex-direction:column; gap:10px; padding-top:12px; border-top:1.5px dashed var(--border);">' +
              '<div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px;">' +
                '<div>' +
                  '<div class="card-kicker">Disampaikan Oleh</div>' +
                  '<div style="font-size:16px; font-weight:800; margin-top:2px;">' + esc((D.meta && D.meta.presenter) || 'M. Apriyanto Wijaya') + '</div>' +
                  '<div style="font-size:12px; color:var(--muted);">' + esc((D.meta && D.meta.presenterRole) || 'Pelatih & Pengembang Sistem KOMANDO') + '</div>' +
                '</div>' +
                '<div style="display:flex; gap:8px; flex-wrap:wrap;">' +
                  '<span class="pill pill-blue">👥 Ortu • Sekolah • Anggota</span>' +
                  '<span class="pill pill-dark mono">⏱️ 30 Menit</span>' +
                '</div>' +
              '</div>' +
              renderSocialLinksHtml(false) +
            '</div>' +
          '</div>' +
          '<div class="cover-collage">' +
            coverPics.map(function (c, i) {
              return (
                '<div class="cover-photo">' +
                  '<img src="' + esc(c.src) + '" alt="Paskibra SMPN 3 Cimahi">' +
                  '<span class="photo-date-tag">#' + (i + 1) + ' Paskibra</span>' +
                '</div>'
              );
            }).join('') +
          '</div>' +
        '</div>'
      );
    }

    // SLIDE 2 (BARU): KILAS BALIK PROGRAM KERJA AWAL & TIM PELATIH (ZERO KEUANGAN)
    case 'kilas-balik-proker': {
      return (
        '<div class="bento-asymmetric">' +
          '<div class="card blue-hero" style="justify-content:space-between; padding:22px 24px;">' +
            '<div>' +
              '<span class="sticker-tag">TIM PELATIH • PROGRAM KERJA 2026–2027</span>' +
              '<h2 style="font-family:var(--font-display); font-size:25px; font-weight:800; line-height:1.15; margin-top:12px;">' +
                'Tahun Ajaran Baru, Semangat Baru,<br/><span style="color:var(--lime);">SMPN 3 Cimahi Kembali Berjaya</span>' +
              '</h2>' +
              '<p style="font-size:12.5px; opacity:0.9; margin-top:7px; line-height:1.45;">' +
                'Tahun ke-2 penerapan sistem kepelatihan berbasis <strong>Prosedur Tetap (Protap / SOP)</strong> bersinergi bersama Kepala Sekolah &amp; Kesiswaan SMPN 3 Cimahi.' +
              '</p>' +
            '</div>' +
            '<div style="display:flex; flex-direction:column; gap:8px; margin-top:10px;">' +
              '<div style="background:rgba(15,23,42,0.42); border:1.5px solid rgba(204,255,0,0.45); border-radius:14px; padding:10px 14px; display:flex; justify-content:space-between; align-items:center; gap:10px;">' +
                '<div><div style="font-size:10.5px; font-weight:800; color:var(--lime); letter-spacing:0.05em; text-transform:uppercase;">Head Coach</div><div style="font-size:16px; font-weight:800; color:#fff;">M. Apriyanto Wijaya, S.Tr.</div></div>' +
                '<span class="pill" style="background:rgba(255,255,255,0.14); color:#fff; font-size:11px;">Pengarah &amp; KOMANDO</span>' +
              '</div>' +
              '<div style="background:rgba(15,23,42,0.36); border:1px solid rgba(255,255,255,0.22); border-radius:14px; padding:10px 14px; display:flex; justify-content:space-between; align-items:center; gap:10px;">' +
                '<div><div style="font-size:10.5px; font-weight:800; color:#38BDF8; letter-spacing:0.05em; text-transform:uppercase;">Mastermind Protap</div><div style="font-size:16px; font-weight:800; color:#fff;">Marvirwan <span style="font-size:12px; opacity:0.8;">(Kang Iwan)</span></div></div>' +
                '<span class="pill" style="background:rgba(255,255,255,0.14); color:#fff; font-size:11px;">Arsitek SOP &amp; Karakter</span>' +
              '</div>' +
              '<div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">' +
                '<div style="background:rgba(15,23,42,0.32); border:1px solid rgba(255,255,255,0.18); border-radius:14px; padding:9px 12px;">' +
                  '<div style="font-size:10px; font-weight:800; color:#FDE68A; text-transform:uppercase;">Assisten Coach</div>' +
                  '<div style="font-size:14px; font-weight:800; color:#fff; margin-top:2px;">M. Raditya Al R</div>' +
                '</div>' +
                '<div style="background:rgba(15,23,42,0.32); border:1px solid rgba(255,255,255,0.18); border-radius:14px; padding:9px 12px;">' +
                  '<div style="font-size:10px; font-weight:800; color:#FDE68A; text-transform:uppercase;">Assisten Coach</div>' +
                  '<div style="font-size:14px; font-weight:800; color:#fff; margin-top:2px;">Thamer Avsanu F</div>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div style="display:flex; flex-direction:column; gap:12px; height:100%; min-height:0;">' +
            '<div class="card brutal lime-wash" style="flex:1; justify-content:space-between;">' +
              '<div>' +
                '<div class="card-kicker">Fondasi Sistem Latihan (Rencana Awal → Terlaksana)</div>' +
                '<h3 style="font-family:var(--font-display); font-size:19px; font-weight:800; margin-top:4px;">Latihan Terstruktur &amp; Semua Tugas Dilaporkan</h3>' +
              '</div>' +
              '<ul class="bullet-list" style="margin-top:8px;">' +
                '<li><span class="bullet-dot" style="background:var(--emerald); color:#fff;">✓</span><span><strong>Latihan berbasis SOP / Protap:</strong> Mengatur cara bersikap, adab, dan standar disiplin.</span></li>' +
                '<li><span class="bullet-dot" style="background:var(--emerald); color:#fff;">✓</span><span><strong>Pengawasan melekat &amp; evaluasi mingguan:</strong> Dikawal Komisi Disiplin setiap pekan.</span></li>' +
                '<li><span class="bullet-dot" style="background:var(--emerald); color:#fff;">✓</span><span><strong>Aplikasi digital KOMANDO:</strong> 43 giat, 36 absen, 67 tes fisik, &amp; 62 rapor terekam otomatis.</span></li>' +
              '</ul>' +
            '</div>' +
            '<div class="card brutal" style="justify-content:space-between;">' +
              '<div class="card-kicker">Kekuatan Paskibra &amp; Siklus Regenerasi 3 Angkatan</div>' +
              '<div class="mini-kpi-grid" style="margin-top:8px;">' +
                '<div class="mini-kpi-box" style="text-align:left; padding:9px 11px;">' +
                  '<div style="font-size:11px; font-weight:800; color:var(--blue);">KELAS 9 • AKT 41</div>' +
                  '<div style="font-size:12.5px; font-weight:700; margin-top:2px;">Pengurus Organisasi</div>' +
                  '<div style="font-size:11px; color:var(--muted);">14 kader (100% utuh) • 16 divisi</div>' +
                '</div>' +
                '<div class="mini-kpi-box" style="text-align:left; padding:9px 11px;">' +
                  '<div style="font-size:11px; font-weight:800; color:var(--emerald);">KELAS 8 • AKT 42</div>' +
                  '<div style="font-size:12.5px; font-weight:700; margin-top:2px;">Fokus Kejuaraan &amp; Mentor</div>' +
                  '<div style="font-size:11px; color:var(--muted);">10 kader • Avg rapor 95,4</div>' +
                '</div>' +
                '<div class="mini-kpi-box" style="text-align:left; padding:9px 11px;">' +
                  '<div style="font-size:11px; font-weight:800; color:var(--gold);">KELAS 7 • AKT 43</div>' +
                  '<div style="font-size:12.5px; font-weight:700; margin-top:2px;">Diklatsar 6–7 Bulan</div>' +
                  '<div style="font-size:11px; color:var(--muted);">36 kader lulus &amp; dilantik hari ini</div>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    // SLIDE 3: KPI HERO BENTO
    case 'kpi-hero': {
      var totRec = kpi.totalRecAll || 2511;
      var hVal = kpi.totalHadirAll || 2015;
      var pctH = ((hVal / totRec) * 100).toFixed(1);
      var pctI = (((kpi.totalIzinAll || 194) / totRec) * 100).toFixed(1);
      var pctS = (((kpi.totalSakitAll || 118) / totRec) * 100).toFixed(1);
      var pctA = Math.max(0, 100 - parseFloat(pctH) - parseFloat(pctI) - parseFloat(pctS)).toFixed(1);
      var sepPct = (timeline[2] && timeline[2].hadirPct) || 68.8;
      var desPct = (timeline[5] && timeline[5].hadirPct) || 91.3;
      var deltaPct = (Math.round((desPct - sepPct) * 10) / 10).toFixed(1);
      var a43R = byAngk['43'] || {};
      var a42R = byAngk['42'] || {};
      var a41R = byAngk['41'] || {};
      var pAPlus = ((a43R.predikat && a43R.predikat['A+']) || 29) + ((a42R.predikat && a42R.predikat['A+']) || 9) + ((a41R.predikat && a41R.predikat['A+']) || 9);
      var pA = ((a43R.predikat && a43R.predikat['A']) || 6) + ((a42R.predikat && a42R.predikat['A']) || 1) + ((a41R.predikat && a41R.predikat['A']) || 2);
      var pBPlus = ((a43R.predikat && a43R.predikat['B+']) || 3) + ((a42R.predikat && a42R.predikat['B+']) || 0) + ((a41R.predikat && a41R.predikat['B+']) || 1);
      var totRap = kpi.totalRaporLocked || 62;
      var pBC = Math.max(0, totRap - pAPlus - pA - pBPlus);

      var mAktif5 = timeline.slice(1, 6);
      var maxSes = Math.max(12, Math.max.apply(null, mAktif5.map(function (m) { return m.sessionsJadwal || 0; })));
      var miniBarsSvg = '<svg viewBox="0 0 280 96" style="width:100%; height:96px; display:block;" role="img" aria-label="Giat bulanan">' +
        mAktif5.map(function (m, idx) {
          var v = m.sessionsJadwal || 0;
          var bh = Math.max(12, Math.round((v / maxSes) * 52));
          var x = 14 + idx * 54;
          var y = 68 - bh;
          var fill = (m.short === 'Nov') ? '#CCFF00' : 'rgba(255,255,255,0.42)';
          var txtFill = (m.short === 'Nov') ? '#CCFF00' : '#E2E8F0';
          return (
            '<text x="' + (x + 16) + '" y="' + (y - 6) + '" text-anchor="middle" fill="' + txtFill + '" font-size="11" font-weight="800" font-family="JetBrains Mono, monospace">' + v + '</text>' +
            '<rect x="' + x + '" y="' + y + '" width="32" height="' + bh + '" rx="7" fill="' + fill + '" />' +
            '<text x="' + (x + 16) + '" y="86" text-anchor="middle" fill="#CBD5E1" font-size="11" font-weight="700">' + esc(m.short || '') + '</text>'
          );
        }).join('') +
        '</svg>';

      var pts = mAktif5.map(function (m, idx) {
        var px = 22 + idx * 58;
        var py = 72 - Math.round(((Math.max(60, m.hadirPct || 80) - 60) / 40) * 50);
        return { x: px, y: py, lbl: m.short || '', pct: m.hadirPct || 0 };
      });
      var polyStr = pts.map(function (p) { return p.x + ',' + p.y; }).join(' ');
      var areaStr = '22,76 ' + polyStr + ' ' + pts[pts.length - 1].x + ',76';
      var sparkSvg = '<svg viewBox="0 0 280 96" style="width:100%; height:96px; display:block;" role="img" aria-label="Tren kehadiran">' +
        '<polygon points="' + areaStr + '" fill="rgba(5,150,105,0.14)" />' +
        '<polyline points="' + polyStr + '" fill="none" stroke="#059669" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />' +
        pts.map(function (p) {
          return (
            '<circle cx="' + p.x + '" cy="' + p.y + '" r="4.5" fill="#0056B3" stroke="#FFFFFF" stroke-width="1.8" />' +
            '<text x="' + p.x + '" y="' + (p.y - 9) + '" text-anchor="middle" fill="#0F172A" font-size="10.5" font-weight="800" font-family="JetBrains Mono, monospace">' + p.pct + '%</text>' +
            '<text x="' + p.x + '" y="91" text-anchor="middle" fill="#475569" font-size="10.5" font-weight="700">' + esc(p.lbl) + '</text>'
          );
        }).join('') +
        '</svg>';

      return (
        '<div style="display:flex; flex-direction:column; gap:14px; height:100%;">' +
          '<div class="bento-3" style="flex:1;">' +
            '<div class="card blue-hero" style="justify-content:space-between;">' +
              '<div>' +
                '<div class="card-kicker">Agenda Pembinaan Resmi</div>' +
                '<div class="big-num" style="margin-top:6px; color:var(--lime);" data-count="' + (kpi.totalJadwal || 43) + '">' + (kpi.totalJadwal || 43) + '</div>' +
                '<div style="font-size:14px; font-weight:700; margin-top:4px;">Jadwal Giat Terlaksana</div>' +
                '<p style="font-size:12px; opacity:0.86; margin-top:5px;">Latihan rutin Selasa–Kamis–Sabtu, materi kelas, tes fisik, &amp; upacara hari besar.</p>' +
              '</div>' +
              '<div style="background:rgba(15,23,42,0.28); border:1px solid rgba(255,255,255,0.16); border-radius:14px; padding:8px 10px;">' +
                '<div style="font-size:10px; font-weight:800; letter-spacing:0.06em; color:rgba(255,255,255,0.75); text-transform:uppercase; margin-bottom:2px;">Distribusi Giat Agu – Des</div>' +
                miniBarsSvg +
              '</div>' +
              '<div style="display:flex; flex-direction:column; gap:7px;">' +
                '<div class="date-chips">' +
                  mAktif5.map(function (m) {
                    return '<span class="date-chip" style="background:rgba(15,23,42,0.45); border-color:rgba(255,255,255,0.25); color:#fff;">' + esc(m.short || '') + ': ' + (m.sessionsJadwal || 0) + '</span>';
                  }).join('') +
                '</div>' +
                '<div style="background:rgba(15,23,42,0.35); border-radius:10px; padding:8px 10px; font-size:11.5px; display:flex; justify-content:space-between;">' +
                  '<span>Puncak Intensitas</span><strong class="mono" style="color:var(--lime);">Nov • 11 Giat</strong>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="card brutal lime-wash" style="justify-content:space-between;">' +
              '<div>' +
                '<div class="card-kicker">Rekam Kehadiran Digital</div>' +
                '<div class="big-num" style="margin-top:6px; color:var(--blue);">' + pctH + '%</div>' +
                '<div style="font-size:14px; font-weight:700; margin-top:4px;">' + hVal.toLocaleString('id-ID') + ' Hadir dari ' + (kpi.totalAbsenSessions || 36) + ' Sesi</div>' +
                '<p style="font-size:12px; color:var(--muted); margin-top:5px;">Tercatat real-time per siswa &amp; per angkatan di database KOMANDO.</p>' +
              '</div>' +
              '<div class="soft-callout" style="padding:8px 10px;">' +
                '<div style="font-size:10px; font-weight:800; letter-spacing:0.06em; color:var(--muted); text-transform:uppercase; margin-bottom:2px;">Kurva Kenaikan Disiplin Bulanan</div>' +
                sparkSvg +
              '</div>' +
              '<div style="display:flex; flex-direction:column; gap:7px;">' +
                '<div class="stacked-bar">' +
                  '<div class="stacked-bar-seg" style="width:' + pctH + '%; background:var(--emerald);"></div>' +
                  '<div class="stacked-bar-seg" style="width:' + pctI + '%; background:var(--blue);"></div>' +
                  '<div class="stacked-bar-seg" style="width:' + pctS + '%; background:var(--gold);"></div>' +
                  '<div class="stacked-bar-seg" style="width:' + pctA + '%; background:var(--rose);"></div>' +
                '</div>' +
                '<div class="stacked-legend">' +
                  '<span style="color:var(--emerald);">H: ' + hVal.toLocaleString('id-ID') + '</span>' +
                  '<span style="color:var(--blue);">I: ' + (kpi.totalIzinAll || 194) + '</span>' +
                  '<span style="color:var(--gold);">S: ' + (kpi.totalSakitAll || 118) + '</span>' +
                  '<span style="color:var(--rose);">A: ' + (kpi.totalAlfaAll || 184) + '</span>' +
                '</div>' +
                '<div class="soft-callout" style="padding:7px 10px; font-size:11.5px; display:flex; justify-content:space-between;">' +
                  '<span>Sep → Des</span><strong class="mono" style="color:var(--emerald);">' + sepPct + '% → ' + desPct + '% (+' + deltaPct + '%)</strong>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="card brutal" style="justify-content:space-between;">' +
              '<div>' +
                '<div class="card-kicker">Evaluasi Akademik &amp; Kurikulum</div>' +
                '<div class="big-num" style="margin-top:6px; color:var(--emerald);">' + (kpi.avgNilaiRapor || 93.2) + '</div>' +
                '<div style="font-size:14px; font-weight:700; margin-top:4px;">Rata-rata ' + totRap + ' Rapor Final</div>' +
                '<p style="font-size:12px; color:var(--muted); margin-top:5px;">Menguji ' + (kpi.totalKurikulum || 21) + ' materi resmi dengan kelulusan 100% di Angkatan 43.</p>' +
              '</div>' +
              '<div class="soft-callout" style="padding:10px 12px; display:flex; flex-direction:column; gap:7px;">' +
                '<div style="font-size:10px; font-weight:800; letter-spacing:0.06em; color:var(--muted); text-transform:uppercase;">Sebaran Predikat (' + totRap + ' Rapor)</div>' +
                [
                  { lbl: 'A+ (Luar Biasa)', val: pAPlus, col: 'var(--emerald)' },
                  { lbl: 'A (Sangat Baik)', val: pA, col: 'var(--blue)' },
                  { lbl: 'B+ (Baik Sekali)', val: pBPlus, col: 'var(--gold)' },
                  { lbl: 'B / C', val: pBC, col: 'var(--muted)' },
                ].map(function (row) {
                  var w = Math.max(2, Math.round((row.val / totRap) * 100));
                  return (
                    '<div style="display:flex; align-items:center; gap:8px; font-size:11px; font-weight:700;">' +
                      '<span style="width:94px; flex-shrink:0;">' + row.lbl + '</span>' +
                      '<div style="flex:1; height:7px; border-radius:999px; background:rgba(148,163,184,0.22); overflow:hidden;"><div style="width:' + w + '%; height:100%; background:' + row.col + ';"></div></div>' +
                      '<span class="mono" style="width:34px; text-align:right;">' + row.val + '</span>' +
                    '</div>'
                  );
                }).join('') +
              '</div>' +
              '<div style="display:flex; flex-direction:column; gap:7px;">' +
                '<div class="mini-kpi-grid">' +
                  '<div class="mini-kpi-box"><div class="mini-kpi-val" style="font-size:15px; color:var(--blue);">' + (a43R.avgNilai || 93.6) + '</div><div class="mini-kpi-lbl">Akt 43 (' + (a43R.count || 38) + ')</div></div>' +
                  '<div class="mini-kpi-box"><div class="mini-kpi-val" style="font-size:15px; color:var(--emerald);">' + (a42R.avgNilai || 95.4) + '</div><div class="mini-kpi-lbl">Akt 42 (' + (a42R.count || 10) + ')</div></div>' +
                  '<div class="mini-kpi-box"><div class="mini-kpi-val" style="font-size:15px;">' + (a41R.avgNilai || 90.9) + '</div><div class="mini-kpi-lbl">Akt 41 (' + (a41R.count || 14) + ')</div></div>' +
                '</div>' +
                '<div class="soft-callout" style="padding:7px 10px; font-size:11.5px; display:flex; justify-content:space-between;">' +
                  '<span>Predikat A+ Nasional</span><strong class="mono" style="color:var(--emerald);">' + pAPlus + '/' + totRap + ' (' + Math.round((pAPlus / totRap) * 100) + '%)</strong>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="bento-4">' +
            '<div class="card" style="padding:14px 16px;">' +
              '<div class="card-kicker">Pasukan Aktif</div>' +
              '<div class="mid-num" style="margin-top:4px;">' + (f41.aktif + f42.aktif + f43.aktif) + ' Siswa</div>' +
              '<div style="font-size:12px; color:var(--muted);">Akt 41 (' + f41.aktif + ') • 42 (' + f42.aktif + ') • 43 (' + f43.aktif + ')</div>' +
            '</div>' +
            '<div class="card" style="padding:14px 16px;">' +
              '<div class="card-kicker">Tes Jasmani</div>' +
              '<div class="mid-num" style="margin-top:4px; color:var(--blue);">' + (kpi.totalKebugaranTes || 67) + ' Catatan</div>' +
              '<div style="font-size:12px; color:var(--muted);">Lari 12 mnt, Push-Up &amp; Sit-Up</div>' +
            '</div>' +
            '<div class="card" style="padding:14px 16px;">' +
              '<div class="card-kicker">Struktur Kerja</div>' +
              '<div class="mid-num" style="margin-top:4px;">' + (kpi.totalDivisi || 16) + ' Divisi</div>' +
              '<div style="font-size:12px; color:var(--muted);">Digerakkan langsung oleh siswa</div>' +
            '</div>' +
            '<div class="card" style="padding:14px 16px;">' +
              '<div class="card-kicker">Arsip Visual</div>' +
              '<div class="mid-num" style="margin-top:4px; color:var(--emerald);">' + (kpi.totalFotoLokal || 28) + ' Foto</div>' +
              '<div style="font-size:12px; color:var(--muted);">Dokumentasi otentik lapangan</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    // SLIDE 3: PROLOG JULI - AGUSTUS 2026
    case 'prolog-jul-agu': {
      var mJul = timeline[0] || {};
      var mAgu = timeline[1] || {};
      var aguTot = mAgu.totalRec || 381;
      var aguH = Math.round(((mAgu.hadir || 306) / aguTot) * 100);
      var aguI = Math.round(((mAgu.izin || 26) / aguTot) * 100);
      var aguS = Math.round(((mAgu.sakit || 8) / aguTot) * 100);
      var aguA = Math.max(1, 100 - aguH - aguI - aguS);
      return (
        '<div class="bento-2">' +
          '<div class="card brutal lime-wash" style="justify-content:space-between;">' +
            '<div>' +
              '<div style="display:flex; justify-content:space-between; align-items:center;">' +
                '<span class="pill pill-dark">BULAN 1 • JULI 2026</span>' +
                '<span class="sticker-tag">' + (f43.total || 49) + ' Pendaftar Awal!</span>' +
              '</div>' +
              '<h2 style="font-family:var(--font-display); font-size:24px; font-weight:800; margin-top:12px;">Prolog MPLS &amp; Daya Tarik Barisan</h2>' +
              '<p style="font-size:13.5px; color:var(--muted); margin-top:6px;">Titik awal perkenalan siswa baru kelas 7 dengan disiplin Paskibra SMPN 3 Cimahi.</p>' +
              '<ul class="bullet-list" style="flex:1; justify-content:space-evenly; margin:10px 0;">' +
                (mJul.highlights || []).map(function (h, i) {
                  return '<li><span class="bullet-dot">' + (i + 1) + '</span><span>' + esc(h) + '</span></li>';
                }).join('') +
              '</ul>' +
            '</div>' +
            '<div style="display:flex; flex-direction:column; gap:10px;">' +
              '<div class="mini-kpi-grid">' +
                '<div class="mini-kpi-box"><div class="mini-kpi-val" style="color:var(--blue);">' + (f43.total || 49) + '</div><div class="mini-kpi-lbl">Pendaftar Kls 7</div></div>' +
                '<div class="mini-kpi-box"><div class="mini-kpi-val" style="color:var(--emerald);">' + (f41.aktif || 14) + '</div><div class="mini-kpi-lbl">Pengurus Akt 41</div></div>' +
                '<div class="mini-kpi-box"><div class="mini-kpi-val" style="color:var(--ink);">' + (f42.aktif || 10) + '</div><div class="mini-kpi-lbl">Mentor Akt 42</div></div>' +
              '</div>' +
              '<div class="soft-callout">' +
                '<div class="card-kicker">Target Fase Juli</div>' +
                '<div style="font-size:13px; font-weight:700; margin-top:3px;">Menarik minat positif &amp; memetakan komitmen awal orang tua + siswa.</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="card blue-wash" style="justify-content:space-between;">' +
            '<div>' +
              '<div style="display:flex; justify-content:space-between; align-items:center;">' +
                '<span class="pill pill-blue">BULAN 2 • AGUSTUS 2026</span>' +
                '<span class="pill pill-emerald mono">' + (mAgu.hadirPct || 80) + '% Hadir (' + (mAgu.sessionsJadwal || 6) + ' Giat)</span>' +
              '</div>' +
              '<h2 style="font-family:var(--font-display); font-size:24px; font-weight:800; margin-top:12px;">Adaptasi Lapangan &amp; PBB Dasar</h2>' +
              '<p style="font-size:13.5px; color:var(--muted); margin-top:6px;">Minggu-minggu awal membiasakan transisi dari SD ke ritme SMP yang tertib.</p>' +
              '<ul class="bullet-list" style="flex:1; justify-content:space-evenly; margin:10px 0;">' +
                '<li><span class="bullet-dot">✓</span><span><strong>' + (mAgu.sessionsJadwal || 6) + ' Agenda Latihan Resmi</strong> dengan total <strong>' + (mAgu.hadir || 306) + '</strong> catatan hadir dari ' + aguTot + ' rekaman.</span></li>' +
                '<li><span class="bullet-dot">✓</span><span>Pengenalan sikap sempurna, hadap kanan/kiri, lencang depan, &amp; etika apel.</span></li>' +
                '<li><span class="bullet-dot">✓</span><span>Mulai mengintegrasikan presensi digital KOMANDO agar kehadiran transparan.</span></li>' +
              '</ul>' +
            '</div>' +
            '<div style="display:flex; flex-direction:column; gap:10px;">' +
              '<div class="date-chips">' +
                '<span class="date-chip">07 Agu</span><span class="date-chip">08 Agu</span><span class="date-chip">13 Agu</span><span class="date-chip">15 Agu</span><span class="date-chip">20 Agu</span><span class="date-chip">22 Agu</span>' +
              '</div>' +
              '<div class="stacked-bar">' +
                '<div class="stacked-bar-seg" style="width:' + aguH + '%; background:var(--emerald);"></div>' +
                '<div class="stacked-bar-seg" style="width:' + aguI + '%; background:var(--blue);"></div>' +
                '<div class="stacked-bar-seg" style="width:' + aguS + '%; background:var(--gold);"></div>' +
                '<div class="stacked-bar-seg" style="width:' + aguA + '%; background:var(--coral);"></div>' +
              '</div>' +
              '<div class="mini-kpi-grid">' +
                '<div class="mini-kpi-box" style="text-align:center;"><div class="mini-kpi-val" style="color:var(--blue);">' + (mAgu.hadir || 306) + '</div><div class="mini-kpi-lbl">Hadir</div></div>' +
                '<div class="mini-kpi-box" style="text-align:center;"><div class="mini-kpi-val" style="color:var(--gold);">' + ((mAgu.izin || 26) + (mAgu.sakit || 8)) + '</div><div class="mini-kpi-lbl">Izin / Sakit</div></div>' +
                '<div class="mini-kpi-box" style="text-align:center;"><div class="mini-kpi-val" style="color:var(--coral);">' + (mAgu.alfa || 41) + '</div><div class="mini-kpi-lbl">Tanpa Ket.</div></div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    // SLIDE 4: FUNNEL PERJUANGAN ANGKATAN 43
    case 'funnel-43': {
      var lulus43 = (byAngk['43'] && byAngk['43'].lulus) || 38;
      var pctAktif = Math.round((f43.aktif / f43.total) * 100);
      var pctHormat = Math.round((f43.keluarHormat / f43.total) * 100);
      var pctTidak = Math.round((f43.keluarTidakHormat / f43.total) * 100);
      return (
        '<div class="bento-asymmetric">' +
          '<div class="card brutal" style="justify-content:space-between;">' +
            '<div>' +
              '<div class="card-kicker">Funnel Kaderisasi Angkatan 43 (Kelas 7)</div>' +
              '<h2 style="font-family:var(--font-display); font-size:22px; font-weight:800; margin-top:4px;">Dari ' + f43.total + ' Pendaftar Menjadi ' + f43.aktif + ' Anggota Aktif</h2>' +
            '</div>' +
            '<div style="display:flex; flex-direction:column; gap:14px; margin:12px 0;">' +
              '<div>' +
                '<div style="display:flex; justify-content:space-between; font-size:13px; font-weight:800; margin-bottom:5px;">' +
                  '<span>1. Masuk Awal (Juli 2026)</span><span class="mono">' + f43.total + ' Siswa (100%)</span>' +
                '</div>' +
                '<div class="bar-track"><div class="bar-fill" style="width:100%; background:#0F172A;"></div></div>' +
              '</div>' +
              '<div>' +
                '<div style="display:flex; justify-content:space-between; font-size:13px; font-weight:800; margin-bottom:5px; color:var(--emerald);">' +
                  '<span>2. Bertahan Aktif Hingga Pelantikan</span><span class="mono">' + f43.aktif + ' Siswa (' + pctAktif + '%)</span>' +
                '</div>' +
                '<div class="bar-track"><div class="bar-fill" style="width:' + pctAktif + '%; background:var(--emerald);"></div></div>' +
              '</div>' +
              '<div>' +
                '<div style="display:flex; justify-content:space-between; font-size:13px; font-weight:700; margin-bottom:5px; color:var(--gold);">' +
                  '<span>3. Mengundurkan Diri Dengan Hormat</span><span class="mono">' + f43.keluarHormat + ' Siswa (' + pctHormat + '%)</span>' +
                '</div>' +
                '<div class="bar-track"><div class="bar-fill" style="width:' + pctHormat + '%; background:var(--gold);"></div></div>' +
              '</div>' +
              '<div>' +
                '<div style="display:flex; justify-content:space-between; font-size:13px; font-weight:700; margin-bottom:5px; color:var(--rose);">' +
                  '<span>4. Diberhentikan Tidak Hormat (Pelanggaran Disiplin)</span><span class="mono">' + f43.keluarTidakHormat + ' Siswa (' + pctTidak + '%)</span>' +
                '</div>' +
                '<div class="bar-track"><div class="bar-fill" style="width:' + pctTidak + '%; background:var(--rose);"></div></div>' +
              '</div>' +
            '</div>' +
            '<div class="mini-kpi-grid" style="margin-top:8px;">' +
              '<div class="mini-kpi-box" style="text-align:center;"><div class="mini-kpi-val" style="color:var(--emerald);">' + ((byAngk['43'] && byAngk['43'].predikat && byAngk['43'].predikat['A+']) || 29) + '</div><div class="mini-kpi-lbl">Predikat A+</div></div>' +
              '<div class="mini-kpi-box" style="text-align:center;"><div class="mini-kpi-val" style="color:var(--blue);">' + ((byAngk['43'] && byAngk['43'].predikat && byAngk['43'].predikat['A']) || 6) + '</div><div class="mini-kpi-lbl">Predikat A</div></div>' +
              '<div class="mini-kpi-box" style="text-align:center;"><div class="mini-kpi-val" style="color:var(--gold);">' + ((byAngk['43'] && byAngk['43'].predikat && byAngk['43'].predikat['B+']) || 3) + '</div><div class="mini-kpi-lbl">Predikat B+</div></div>' +
            '</div>' +
            '<div style="background:var(--emerald-soft); border:1.5px solid #6EE7B7; border-radius:14px; padding:12px 14px; font-size:13px; color:#065F46;">' +
              '<strong>Evaluasi Rapor Akhir Akt 43:</strong> Tercatat <strong>' + lulus43 + ' siswa</strong> mengikuti sidang rapor &amp; dinyatakan <strong>LULUS 100%</strong> (termasuk 2 siswa yang sempat menyelesaikan semester sebelum pamit dengan hormat).' +
            '</div>' +
          '</div>' +
          '<div class="card dark-ink" style="justify-content:space-between;">' +
            '<div>' +
              '<span class="sticker-tag">KENAPA SELEKSI ALAM INI PENTING?</span>' +
              '<h3 style="font-family:var(--font-display); font-size:24px; font-weight:800; margin-top:14px; color:#fff;">Kualitas Lebih Utama Dari Sekadar Kuantitas</h3>' +
              '<ul class="bullet-list" style="margin-top:14px;">' +
                '<li style="color:#E2E8F0;"><span class="bullet-dot" style="background:var(--lime); color:#0F172A;">1</span><span><strong>Tidak Asal Lulus:</strong> Anak yang hari ini disematkan lencana benar-benar menempuh 6 bulan latihan, tes fisik, &amp; sidang rapor.</span></li>' +
                '<li style="color:#E2E8F0;"><span class="bullet-dot" style="background:var(--lime); color:#0F172A;">2</span><span><strong>Menjaga Martabat &amp; Privasi:</strong> Nama siswa yang tidak melanjutkan tidak kami buka di forum — mereka tetap adik/sahabat di sekolah.</span></li>' +
                '<li style="color:#E2E8F0;"><span class="bullet-dot" style="background:var(--lime); color:#0F172A;">3</span><span><strong>Komitmen Orang Tua:</strong> ' + f43.aktif + ' siswa aktif saat ini mendapat dukungan penuh orang tua hingga hari pelantikan.</span></li>' +
              '</ul>' +
            '</div>' +
            '<div style="border-top:1px solid #334155; padding-top:10px; margin-top:6px;">' +
              '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">' +
                '<span style="font-size:11.5px; font-weight:700; color:#94A3B8; text-transform:uppercase;">Grafik Perbandingan Retensi 3 Angkatan</span>' +
                '<span class="big-num" style="font-size:24px; color:var(--lime);">' + f43.bertahanPct + '%</span>' +
              '</div>' +
              renderRetentionBarChartSvg(fn) +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    // SLIDE 5: PENGORBANAN SENIOR (ANGKATAN 41 & 42)
    case 'senior-41-42': {
      var a41 = seniors.angkatan41 || [];
      var a42 = seniors.angkatan42 || [];
      return (
        '<div class="bento-2">' +
          '<div class="card blue-hero" style="justify-content:space-between;">' +
            '<div>' +
              '<div style="display:flex; justify-content:space-between; align-items:center;">' +
                '<span class="pill" style="background:var(--lime); color:#0F172A; font-weight:800;">ANGKATAN 41 (KELAS 9)</span>' +
                '<span class="mono" style="font-size:13px; font-weight:800; color:var(--lime);">14/14 AKTIF • 100% BERTAHAN</span>' +
              '</div>' +
              '<h2 style="font-family:var(--font-display); font-size:24px; font-weight:800; margin-top:10px;">Garda Pengurus &amp; Penjaga Tradisi</h2>' +
              '<p style="font-size:13px; opacity:0.88; margin-top:4px; line-height:1.45;">Di tengah padatnya kelas 9, seluruh <strong>14 pengurus Angkatan 41</strong> bertahan utuh (0 gugur) menggerakkan <strong>' + (kpi.totalDivisi || 16) + ' divisi</strong> organisasi.</p>' +
              '<div class="name-chips" style="margin-top:12px;">' +
                a41.map(function (s) {
                  return '<span class="name-chip" style="background:rgba(255,255,255,0.14); border-color:rgba(255,255,255,0.28); color:#fff;">' + esc(s.nama) + ' <span style="opacity:0.75; font-weight:500;">(' + esc(s.jabatan) + ')</span></span>';
                }).join('') +
              '</div>' +
            '</div>' +
            '<div style="display:flex; flex-direction:column; gap:8px; margin-top:10px;">' +
              '<div class="mini-kpi-grid">' +
                '<div class="mini-kpi-box" style="background:rgba(15,23,42,0.35); border-color:rgba(255,255,255,0.2);"><div class="mini-kpi-val" style="color:var(--lime);">' + f41.bertahanPct + '%</div><div class="mini-kpi-lbl" style="color:rgba(255,255,255,0.8);">0 Gugur</div></div>' +
                '<div class="mini-kpi-box" style="background:rgba(15,23,42,0.35); border-color:rgba(255,255,255,0.2);"><div class="mini-kpi-val" style="color:#fff;">' + (kpi.totalDivisi || 16) + '</div><div class="mini-kpi-lbl" style="color:rgba(255,255,255,0.8);">Divisi Pengurus</div></div>' +
                '<div class="mini-kpi-box" style="background:rgba(15,23,42,0.35); border-color:rgba(255,255,255,0.2);"><div class="mini-kpi-val" style="color:var(--lime);">' + ((topAtt['41'] && topAtt['41'][0] && topAtt['41'][0].pct) || 97) + '%</div><div class="mini-kpi-lbl" style="color:rgba(255,255,255,0.8);">Top Hadir</div></div>' +
              '</div>' +
              '<div style="background:rgba(15,23,42,0.35); border-radius:14px; padding:10px 14px; font-size:12.5px;">' +
                'Rata-rata nilai rapor Angkatan 41: <strong>' + ((byAngk['41'] && byAngk['41'].avgNilai) || 90.9) + '</strong> • Sebanyak <strong>9 dari 14</strong> meraih predikat <strong>A+</strong>.' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="card brutal lime-wash" style="justify-content:space-between;">' +
            '<div>' +
              '<div style="display:flex; justify-content:space-between; align-items:center;">' +
                '<span class="pill pill-dark">ANGKATAN 42 (KELAS 8)</span>' +
                '<span class="mono" style="font-size:13px; font-weight:800; color:var(--blue);">' + f42.aktif + '/' + f42.total + ' AKTIF (' + f42.bertahanPct + '%)</span>' +
              '</div>' +
              '<h2 style="font-family:var(--font-display); font-size:24px; font-weight:800; margin-top:10px;">Mentor Lapangan &amp; Teladan Prestasi</h2>' +
              '<p style="font-size:13px; color:var(--muted); margin-top:4px; line-height:1.45;">Menjadi jembatan langsung membimbing adik kelas 7 setiap minggu, sekaligus mencetak <strong>rata-rata nilai rapor tertinggi: ' + ((byAngk['42'] && byAngk['42'].avgNilai) || 95.4) + '</strong>!</p>' +
              '<div class="name-chips" style="margin-top:12px;">' +
                a42.map(function (s) {
                  return '<span class="name-chip">' + esc(s.nama) + ' <span style="color:var(--blue); font-weight:600;">(' + esc(s.jabatan) + ')</span></span>';
                }).join('') +
              '</div>' +
            '</div>' +
            '<div style="display:flex; flex-direction:column; gap:8px; margin-top:10px;">' +
              '<div class="mini-kpi-grid">' +
                '<div class="mini-kpi-box"><div class="mini-kpi-val" style="color:var(--emerald);">10/10</div><div class="mini-kpi-lbl">Lulus Rapor</div></div>' +
                '<div class="mini-kpi-box"><div class="mini-kpi-val" style="color:var(--blue);">' + ((byAngk['42'] && byAngk['42'].avgNilai) || 95.4) + '</div><div class="mini-kpi-lbl">Avg Rapor (#1)</div></div>' +
                '<div class="mini-kpi-box"><div class="mini-kpi-val" style="color:var(--emerald);">' + ((topAtt['42'] && topAtt['42'][0] && topAtt['42'][0].pct) || 97) + '%</div><div class="mini-kpi-lbl">Top Hadir</div></div>' +
              '</div>' +
              '<div class="soft-callout">' +
                'Capaian Angkatan 42: <strong>10/10 Lulus Rapor</strong> (9 meraih <strong>A+</strong>, 1 meraih <strong>A</strong>) — siap menerima estafet kepemimpinan 2027.' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    // SLIDE 6: TIMELINE 6 BULAN & GRAFIK COMBO SVG
    case 'timeline-6bulan': {
      return (
        '<div style="display:flex; flex-direction:column; gap:12px; height:100%;">' +
          '<div class="card brutal" style="padding:14px 20px; flex:1.35;">' +
            '<div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">' +
              '<div>' +
                '<div class="card-kicker">Kurva Giat &amp; Kedisiplinan Bulanan (KOMANDO)</div>' +
                '<div style="font-size:16px; font-weight:800;">Grafik Jumlah Giat vs Tren Persentase Kehadiran (Jul – Des 2026)</div>' +
              '</div>' +
              '<div class="chart-legend">' +
                '<span><i class="legend-dot" style="background:rgba(0,86,179,0.35); border:1px solid #0056B3;"></i>Jumlah Giat</span>' +
                '<span><i class="legend-dot" style="background:#059669;"></i>Tren Hadir (%)</span>' +
                '<span class="sticker-tag">Puncak Des: ' + ((timeline[5] && timeline[5].hadirPct) || 91.3) + '%!</span>' +
              '</div>' +
            '</div>' +
            '<div class="svg-chart-wrap" style="margin-top:6px;">' +
              renderComboMonthlyChartSvg(timeline) +
            '</div>' +
          '</div>' +
          '<div class="bento-3" style="flex:0.85;">' +
            timeline.slice(0, 6).map(function (m) {
              return (
                '<div class="card" style="padding:10px 14px; justify-content:center;">' +
                  '<div style="display:flex; justify-content:space-between; align-items:center;">' +
                    '<span style="font-size:12px; font-weight:800; color:var(--blue);">' + esc(m.label) + '</span>' +
                    '<span class="mono" style="font-size:11px; font-weight:800;">' + m.hadir + '/' + m.totalRec + ' (' + m.hadirPct + '%)</span>' +
                  '</div>' +
                  '<div style="font-size:12px; font-weight:700; margin-top:3px;">' + esc(m.babak) + '</div>' +
                '</div>'
              );
            }).join('') +
          '</div>' +
        '</div>'
      );
    }

    // SLIDE 7: BABAK I SEPTEMBER + 4 FOTO
    case 'babak-sep': {
      var photosSep = pickPhotos('2026-09', 4);
      var mSep = timeline[2] || {};
      return (
        '<div class="bento-asymmetric-rev">' +
          '<div class="card brutal" style="justify-content:space-between;">' +
            '<div>' +
              '<span class="pill pill-blue">SEPTEMBER 2026 • ' + (mSep.sessionsJadwal || 7) + ' GIAT</span>' +
              '<h2 style="font-family:var(--font-display); font-size:24px; font-weight:800; margin-top:10px;">Pondasi Karakter &amp; Sejarah Korps</h2>' +
              '<p style="font-size:13px; color:var(--muted); margin-top:4px;">Bulan penanaman nilai dasar: sebelum baris-berbaris menjadi kaku, hati dan adabnya dibangun terlebih dahulu.</p>' +
              '<ul class="bullet-list" style="margin-top:14px;">' +
                '<li><span class="bullet-dot">1</span><span><strong>Materi Sejarah Paskibra &amp; Teladan Islam</strong> bersama Kang Iwan (17 Sep).</span></li>' +
                '<li><span class="bullet-dot">2</span><span><strong>Onboarding Sistem KOMANDO:</strong> pengenalan jadwal, absensi digital, dan pelaporan mandiri.</span></li>' +
                '<li><span class="bullet-dot">3</span><span><strong>Apel Pagi Pertama Kelas 7:</strong> jalan di tempat &amp; gerakan dasar dengan pendampingan Akt 41 &amp; 42.</span></li>' +
                '<li><span class="bullet-dot">4</span><span><strong>Pengenalan Pusdiklatsar:</strong> memahamkan makna pelantikan kepada siswa &amp; orang tua.</span></li>' +
              '</ul>' +
            '</div>' +
            '<div style="background:var(--surface-soft); border-radius:12px; padding:10px 12px; font-size:12px;">' +
              '📊 <strong>Fase Uji Adaptasi:</strong> ' + (mSep.hadir || 415) + ' catatan hadir (' + (mSep.hadirPct || 72) + '%) di tengah jadwal PTS sekolah.' +
            '</div>' +
          '</div>' +
          renderPhotoTiles(photosSep) +
        '</div>'
      );
    }

    // SLIDE 8: BABAK II OKTOBER + 4 FOTO
    case 'babak-okt': {
      var photosOkt = pickPhotos('2026-10', 4);
      var mOkt = timeline[3] || {};
      return (
        '<div class="bento-asymmetric">' +
          renderPhotoTiles(photosOkt) +
          '<div class="card brutal lime-wash" style="justify-content:space-between;">' +
            '<div>' +
              '<span class="pill pill-dark">OKTOBER 2026 • ' + (mOkt.sessionsJadwal || 10) + ' GIAT</span>' +
              '<h2 style="font-family:var(--font-display); font-size:24px; font-weight:800; margin-top:10px;">Peluh, Tes Arhanud &amp; Table Manner</h2>' +
              '<p style="font-size:13px; color:var(--muted); margin-top:4px;">Bulan intensitas tinggi — fisik digembleng, etika diasah, ibadah tetap dijaga.</p>' +
              '<ul class="bullet-list" style="margin-top:14px;">' +
                '<li><span class="bullet-dot">1</span><span><strong>Pembiasaan Shalat Dzuhur Berjamaah</strong> sebelum materi kelas dimulai (1 Okt).</span></li>' +
                '<li><span class="bullet-dot">2</span><span><strong>Pendalaman Buku Merah Putih &amp; PBB Dinamis</strong> menuju standar langkah serentak.</span></li>' +
                '<li><span class="bullet-dot">3</span><span><strong>Tes Kebugaran Jasmani di Arhanud &amp; Table Manner</strong> (17 Okt) — tangguh di lapangan, santun di meja makan.</span></li>' +
                '<li><span class="bullet-dot">4</span><span><strong>Pantang Mundur Saat Hujan</strong> (29 Okt): latihan olah suara &amp; lagu pelantikan di ruang kelas.</span></li>' +
              '</ul>' +
            '</div>' +
            '<div style="background:#fff; border:1.5px solid var(--border-dark); border-radius:12px; padding:10px 12px; font-size:12px;">' +
              '📈 <strong>Kebangkitan Disiplin:</strong> Kehadiran naik ke <strong>' + (mOkt.hadirPct || 79) + '%</strong> (' + (mOkt.hadir || 544) + ' hadir) dengan 20 dokumentasi foto.' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    // SLIDE 9: BABAK III NOVEMBER + 4 FOTO
    case 'babak-nov': {
      var photosNov = pickPhotos('2026-11', 4);
      var mNov = timeline[4] || {};
      return (
        '<div class="bento-asymmetric-rev">' +
          '<div class="card brutal" style="justify-content:space-between;">' +
            '<div>' +
              '<span class="pill pill-gold">NOVEMBER 2026 • ' + (mNov.sessionsJadwal || 11) + ' GIAT (TERBANYAK)</span>' +
              '<h2 style="font-family:var(--font-display); font-size:24px; font-weight:800; margin-top:10px;">Pengibaran Bendera &amp; Kebanggaan Sekolah</h2>' +
              '<p style="font-size:13px; color:var(--muted); margin-top:4px;">Bulan terpadat dengan 11 jadwal giat — membuktikan hasil latihan lewat tugas upacara.</p>' +
              '<ul class="bullet-list" style="margin-top:14px;">' +
                '<li><span class="bullet-dot">1</span><span><strong>Tata Cara Pengibaran &amp; 3 Teknik Lipat Bentang</strong> Sang Merah Putih bersama pelatih.</span></li>' +
                '<li><span class="bullet-dot">2</span><span><strong>Persiapan &amp; Penampilan Hari Pahlawan &amp; Hari Guru</strong> oleh seluruh angkatan.</span></li>' +
                '<li><span class="bullet-dot">3</span><span><strong>Evaluasi PerPit &amp; Shalat Ashar Berjamaah</strong> hingga senja menjelang.</span></li>' +
                '<li><span class="bullet-dot">4</span><span><strong>Makan Bersama di Lapangan &amp; Langkah Tegap Tempo 45:</strong> ikatan saudara lintas angkatan.</span></li>' +
              '</ul>' +
            '</div>' +
            '<div style="background:var(--blue-soft); border-radius:12px; padding:10px 12px; font-size:12px; color:var(--blue-dark);">' +
              '🚀 <strong>Lonjakan Kehadiran:</strong> Tembus <strong>' + (mNov.hadirPct || 85) + '%</strong> (' + (mNov.hadir || 439) + ' catatan hadir).' +
            '</div>' +
          '</div>' +
          renderPhotoTiles(photosNov) +
        '</div>'
      );
    }

    // SLIDE 10: BABAK IV DESEMBER + FOTO PELANTIKAN
    case 'babak-des': {
      var photosDes = pickPhotos('2026-12', 4);
      var mDes = timeline[5] || {};
      return (
        '<div class="bento-asymmetric">' +
          renderPhotoTiles(photosDes) +
          '<div class="card blue-hero" style="justify-content:space-between;">' +
            '<div>' +
              '<span class="pill" style="background:var(--lime); color:#0F172A; font-weight:800;">DESEMBER 2026 • ' + (mDes.sessionsJadwal || 9) + ' GIAT</span>' +
              '<h2 style="font-family:var(--font-display); font-size:25px; font-weight:800; margin-top:10px;">Pemantapan Akhir &amp; Siap Dilantik!</h2>' +
              '<p style="font-size:13px; opacity:0.9; margin-top:4px;">Detik-detik penentuan menuju penyematan resmi Angkatan 43.</p>' +
              '<ul class="bullet-list" style="margin-top:14px;">' +
                '<li style="color:#fff;"><span class="bullet-dot" style="background:var(--lime); color:#0F172A;">1</span><span><strong>Kemandirian Detail:</strong> latihan melipat &amp; merawat seragam pelantikan sebelum TC.</span></li>' +
                '<li style="color:#fff;"><span class="bullet-dot" style="background:var(--lime); color:#0F172A;">2</span><span><strong>Tes Mental, Bakat &amp; Kebugaran Akhir</strong> (12 Des) untuk memastikan kesiapan lahir batin.</span></li>' +
                '<li style="color:#fff;"><span class="bullet-dot" style="background:var(--lime); color:#0F172A;">3</span><span><strong>Sidang &amp; Penguncian 62 Rapor Final</strong> secara objektif di KOMANDO.</span></li>' +
                '<li style="color:#fff;"><span class="bullet-dot" style="background:var(--lime); color:#0F172A;">4</span><span><strong>Pelantikan Angkatan 43:</strong> persembahan terbaik untuk Orang Tua &amp; SMPN 3 Cimahi.</span></li>' +
              '</ul>' +
            '</div>' +
            '<div style="background:rgba(15,23,42,0.35); border-radius:12px; padding:10px 14px; display:flex; justify-content:space-between; align-items:center;">' +
              '<span style="font-size:12.5px;">Disiplin Tertinggi 6 Bulan</span>' +
              '<span class="mid-num" style="color:var(--lime);">' + (mDes.hadirPct || 91.3) + '% Hadir</span>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    // SLIDE 11: AUDIT ABSENSI 6 BULAN (DONUT CHART + STACKED BAR)
    case 'absensi-audit': {
      var tot = kpi.totalRecAll || 2511;
      var hCount = kpi.totalHadirAll || 2015;
      var iCount = kpi.totalIzinAll || 194;
      var sCount = kpi.totalSakitAll || 118;
      var aCount = kpi.totalAlfaAll || 184;
      var pctH = ((hCount / tot) * 100).toFixed(1);
      var pctI = ((iCount / tot) * 100).toFixed(1);
      var pctS = ((sCount / tot) * 100).toFixed(1);
      var pctA = Math.max(0, 100 - parseFloat(pctH) - parseFloat(pctI) - parseFloat(pctS)).toFixed(1);
      var sepP = (timeline[2] && timeline[2].hadirPct) || 68.8;
      var desP = (timeline[5] && timeline[5].hadirPct) || 91.3;
      var diffP = (Math.round((desP - sepP) * 10) / 10).toFixed(1);
      var activeMonths = timeline.filter(function (m) { return (m.absenSessions || 0) > 0; });
      return (
        '<div class="bento-asymmetric">' +
          '<div class="card brutal" style="justify-content:space-between;">' +
            '<div>' +
              '<div class="card-kicker">Audit Presensi ' + (kpi.totalAbsenSessions || 36) + ' Sesi Resmi • ' + tot.toLocaleString('id-ID') + ' Catatan</div>' +
              '<h2 style="font-family:var(--font-display); font-size:22px; font-weight:800; margin-top:4px;">Grafik Komposisi Kehadiran Pasukan</h2>' +
            '</div>' +
            '<div class="donut-layout" style="flex:1; align-items:center;">' +
              '<div class="donut-wrap">' +
                renderAttendanceDonutSvg(kpi) +
                '<div class="donut-center">' +
                  '<div class="big-num" style="font-size:36px; color:var(--emerald);">' + pctH + '%</div>' +
                  '<div style="font-size:12px; font-weight:800; color:var(--muted);">HADIR</div>' +
                '</div>' +
              '</div>' +
              '<div class="bento-2" style="height:auto; gap:10px;">' +
                '<div class="card lime-wash" style="padding:14px 16px; gap:6px;"><div class="card-kicker">Hadir</div><div class="mid-num" style="font-size:30px; color:var(--emerald);">' + hCount.toLocaleString('id-ID') + '</div><div style="height:6px; border-radius:999px; background:rgba(5,150,105,0.2); overflow:hidden;"><div style="width:' + pctH + '%; height:100%; background:var(--emerald);"></div></div><div class="mono" style="font-size:11.5px; font-weight:700;">' + pctH + '% dari ' + tot.toLocaleString('id-ID') + '</div></div>' +
                '<div class="card" style="padding:14px 16px; gap:6px;"><div class="card-kicker">Izin</div><div class="mid-num" style="font-size:30px; color:var(--blue);">' + iCount + '</div><div style="height:6px; border-radius:999px; background:rgba(0,86,179,0.16); overflow:hidden;"><div style="width:' + pctI + '%; height:100%; background:var(--blue);"></div></div><div class="mono" style="font-size:11.5px; color:var(--muted);">' + pctI + '% tercatat Danlap</div></div>' +
                '<div class="card" style="padding:14px 16px; gap:6px;"><div class="card-kicker">Sakit</div><div class="mid-num" style="font-size:30px; color:var(--gold);">' + sCount + '</div><div style="height:6px; border-radius:999px; background:rgba(245,158,11,0.16); overflow:hidden;"><div style="width:' + pctS + '%; height:100%; background:var(--gold);"></div></div><div class="mono" style="font-size:11.5px; color:var(--muted);">' + pctS + '% izin kesehatan</div></div>' +
                '<div class="card" style="padding:14px 16px; gap:6px;"><div class="card-kicker">Alfa</div><div class="mid-num" style="font-size:30px; color:var(--rose);">' + aCount + '</div><div style="height:6px; border-radius:999px; background:rgba(225,29,72,0.16); overflow:hidden;"><div style="width:' + pctA + '%; height:100%; background:var(--rose);"></div></div><div class="mono" style="font-size:11.5px; color:var(--muted);">' + pctA + '% tanpa ket.</div></div>' +
              '</div>' +
            '</div>' +
            '<div style="font-size:12.5px; color:var(--muted); background:var(--surface-soft); padding:11px 14px; border-radius:12px;">' +
              '<strong>Transparansi Sehat:</strong> Hanya menghitung ' + (kpi.totalAbsenSessions || 36) + ' sesi latihan resmi terjadwal; mayoritas Alfa berasal dari anggota yang gugur seleksi.' +
            '</div>' +
          '</div>' +
          '<div class="card" style="justify-content:space-between;">' +
            '<div style="display:flex; justify-content:space-between; align-items:center;">' +
              '<div>' +
                '<div class="card-kicker">Proporsi Bulanan (Stacked Chart)</div>' +
                '<h3 style="font-family:var(--font-display); font-size:20px; font-weight:800; margin-top:2px;">Disiplin Naik Tiap Bulan</h3>' +
              '</div>' +
              '<div class="chart-legend" style="font-size:10px; gap:6px;">' +
                '<span><i class="legend-dot" style="background:#059669;"></i>H</span>' +
                '<span><i class="legend-dot" style="background:#0056B3;"></i>I</span>' +
                '<span><i class="legend-dot" style="background:#F59E0B;"></i>S</span>' +
                '<span><i class="legend-dot" style="background:#E11D48;"></i>A</span>' +
              '</div>' +
            '</div>' +
            '<div style="flex:1; display:flex; flex-direction:column; justify-content:space-between; gap:8px; margin-top:10px;">' +
              '<div class="rank-row" style="padding:7px 12px; opacity:0.85;"><span><strong>Juli 2026</strong> <span style="font-size:11px; color:var(--muted);">(Prolog MPLS &amp; Penjaringan)</span></span><span class="mono" style="font-size:11px;">49 Pendaftar • Tanpa absen rutin</span></div>' +
              activeMonths.map(function (m) {
                var t = Math.max(1, m.totalRec || 1);
                var wH = (m.hadir / t) * 100;
                var wI = (m.izin / t) * 100;
                var wS = (m.sakit / t) * 100;
                var wA = Math.max(0, 100 - wH - wI - wS);
                return (
                  '<div class="rank-row" style="flex:1; flex-direction:column; align-items:stretch; justify-content:center; gap:6px; padding:10px 12px;">' +
                    '<div style="display:flex; justify-content:space-between; align-items:center;">' +
                      '<span><strong>' + esc(m.label) + '</strong> <span style="font-size:11px; color:var(--muted);">(' + m.absenSessions + ' sesi)</span></span>' +
                      '<span class="mono" style="font-size:11.5px; font-weight:800;">' + m.hadir + 'H • ' + m.izin + 'I • ' + m.sakit + 'S • ' + m.alfa + 'A (' + m.hadirPct + '%)</span>' +
                    '</div>' +
                    '<div class="stacked-bar-track">' +
                      '<div style="width:' + wH.toFixed(1) + '%; background:#059669;"></div>' +
                      '<div style="width:' + wI.toFixed(1) + '%; background:#0056B3;"></div>' +
                      '<div style="width:' + wS.toFixed(1) + '%; background:#F59E0B;"></div>' +
                      '<div style="width:' + wA.toFixed(1) + '%; background:#E11D48;"></div>' +
                    '</div>' +
                  '</div>'
                );
              }).join('') +
            '</div>' +
            '<div style="background:var(--emerald-soft); border:1.5px solid #6EE7B7; border-radius:12px; padding:10px 14px; font-size:12.5px; color:#065F46; margin-top:10px;">' +
              '📈 <strong>Lonjakan Disiplin +' + diffP + '%:</strong> dari fase adaptasi <strong>' + sepP + '% (Sep)</strong> naik konsisten menuju puncak <strong>' + desP + '% (Des)</strong> jelang pelantikan.' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    // SLIDE 12: TRANSFORMASI FISIK & RAPOR 21 KURIKULUM (GROUPED & STACKED CHARTS)
    case 'jasmani-rapor': {
      var groups = rap.kurikulumGroups || [];
      return (
        '<div class="bento-2">' +
          '<div class="card brutal" style="justify-content:space-between;">' +
            '<div>' +
              '<div style="display:flex; justify-content:space-between; align-items:center;">' +
                '<span class="pill pill-blue">TES JASMANI • ' + (keb.totalTests || 67) + ' CATATAN</span>' +
                '<div class="chart-legend" style="font-size:10.5px;"><span><i class="legend-dot" style="background:#0056B3;"></i>Rekor</span><span><i class="legend-dot" style="background:#10B981;"></i>Rata-rata</span></div>' +
              '</div>' +
              '<h2 style="font-family:var(--font-display); font-size:21px; font-weight:800; margin-top:6px;">Grafik Rata-Rata vs Rekor Fisik</h2>' +
              '<div class="svg-chart-wrap" style="margin-top:6px;">' + renderFitnessGroupedSvg(keb) + '</div>' +
            '</div>' +
            '<div style="margin-top:6px;">' +
              '<div class="card-kicker" style="margin-bottom:5px;">Capaian Fisik Menonjol (Aktif)</div>' +
              '<div style="display:flex; flex-direction:column; gap:5px;">' +
                (keb.topPutri || []).slice(0, 2).concat((keb.topPutra || []).slice(0, 2)).map(function (p) {
                  return (
                    '<div class="rank-row" style="padding:6px 10px;">' +
                      '<div><strong>' + esc(p.nama) + '</strong> <span class="pill pill-blue" style="padding:2px 7px; font-size:10px;">Akt ' + esc(p.angkatan) + '</span></div>' +
                      '<div class="mono" style="font-size:11px;">Lari ' + p.lari + 'm • Push ' + p.push + ' • Sit ' + p.sit + '</div>' +
                    '</div>'
                  );
                }).join('') +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="card blue-wash" style="justify-content:space-between;">' +
            '<div>' +
              '<div style="display:flex; justify-content:space-between; align-items:center;">' +
                '<span class="pill pill-emerald">RAPOR FINAL • ' + (kpi.totalRaporLocked || 62) + ' SISWA</span>' +
                '<div class="chart-legend" style="font-size:10.5px;"><span><i class="legend-dot" style="background:#059669;"></i>A+</span><span><i class="legend-dot" style="background:#0056B3;"></i>A</span><span><i class="legend-dot" style="background:#F59E0B;"></i>B+/B/C</span></div>' +
              '</div>' +
              '<h2 style="font-family:var(--font-display); font-size:21px; font-weight:800; margin-top:6px;">Distribusi Predikat &amp; 21 Kurikulum</h2>' +
              '<div style="display:grid; grid-template-columns:repeat(3,1fr); gap:8px; margin-top:8px;">' +
                ['43', '42', '41'].map(function (a) {
                  var r = byAngk[a] || { count: 0, lulus: 0, avgNilai: 0 };
                  return (
                    '<div style="background:var(--surface); border:1.5px solid var(--border); border-radius:12px; padding:8px; text-align:center;">' +
                      '<div class="card-kicker">Akt ' + a + '</div>' +
                      '<div class="mid-num" style="font-size:22px; color:var(--blue);">' + r.avgNilai + '</div>' +
                      '<div style="font-size:10.5px; color:var(--emerald); font-weight:700;">' + r.lulus + '/' + r.count + ' Lulus</div>' +
                    '</div>'
                  );
                }).join('') +
              '</div>' +
              '<div class="svg-chart-wrap" style="margin-top:8px;">' + renderRaporPredicateSvg(byAngk) + '</div>' +
              '<div style="display:grid; grid-template-columns:1fr 1fr; gap:5px; margin-top:6px;">' +
                groups.map(function (g) {
                  return '<div style="background:var(--surface); border:1px solid var(--border); border-radius:9px; padding:5px 9px; font-size:11.5px;"><strong>' + esc(g.bidang) + '</strong> <span class="mono" style="color:var(--blue);">(' + g.count + ')</span></div>';
                }).join('') +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    // SLIDE 13: HALL OF FAME / AWARDS POSITIF
    case 'hall-of-fame': {
      var top43 = topAtt['43'] || [];
      var top42 = topAtt['42'] || [];
      var top41 = topAtt['41'] || [];
      var topRap = rap.top43 || [];
      return (
        '<div class="bento-3">' +
          '<div class="card brutal lime-wash" style="justify-content:space-between;">' +
            '<div>' +
              '<span class="sticker-tag">🔥 PALING RAJIN • AKT 43</span>' +
              '<h3 style="font-family:var(--font-display); font-size:19px; font-weight:800; margin-top:10px;">Top Kehadiran Kelas 7</h3>' +
            '</div>' +
            '<div style="flex:1; display:flex; flex-direction:column; justify-content:space-evenly; gap:7px; margin-top:10px;">' +
              top43.map(function (p, i) {
                return (
                  '<div class="rank-row ' + (i === 0 ? 'gold' : '') + '">' +
                    '<div><strong>#' + (i + 1) + ' ' + esc(p.nama) + '</strong> <span style="font-size:11px; color:var(--muted);">(' + esc(p.kelas) + ')</span></div>' +
                    '<span class="pill pill-emerald mono">' + p.hadir + '/' + p.total + ' (' + p.pct + '%)</span>' +
                  '</div>'
                );
              }).join('') +
            '</div>' +
          '</div>' +
          '<div class="card brutal" style="justify-content:space-between;">' +
            '<div>' +
              '<span class="pill pill-blue">🏆 SENIOR TELADAN • AKT 41 &amp; 42</span>' +
              '<h3 style="font-family:var(--font-display); font-size:19px; font-weight:800; margin-top:10px;">Senior Kehadiran Tertinggi</h3>' +
            '</div>' +
            '<div style="flex:1; display:flex; flex-direction:column; justify-content:space-evenly; gap:7px; margin-top:10px;">' +
              top42.slice(0, 3).map(function (p) {
                return '<div class="rank-row"><div><strong>' + esc(p.nama) + '</strong> <span style="font-size:11px; color:var(--muted);">(Akt 42 • ' + esc(p.kelas) + ')</span></div><span class="pill pill-blue mono">' + p.pct + '%</span></div>';
              }).join('') +
              top41.slice(0, 3).map(function (p) {
                return '<div class="rank-row"><div><strong>' + esc(p.nama) + '</strong> <span style="font-size:11px; color:var(--muted);">(Akt 41 • ' + esc(p.kelas) + ')</span></div><span class="pill pill-dark mono">' + p.pct + '%</span></div>';
              }).join('') +
            '</div>' +
          '</div>' +
          '<div class="card blue-hero" style="justify-content:space-between;">' +
            '<div>' +
              '<span class="pill" style="background:var(--lime); color:#0F172A; font-weight:800;">🎓 RAPOR TERTINGGI • AKT 43</span>' +
              '<h3 style="font-family:var(--font-display); font-size:19px; font-weight:800; margin-top:10px;">Nilai Akhir Terbaik (Kurikulum)</h3>' +
            '</div>' +
            '<div style="flex:1; display:flex; flex-direction:column; justify-content:space-evenly; gap:7px; margin-top:10px;">' +
              topRap.slice(0, 7).map(function (r, i) {
                var rk = r.rank || (i + 1);
                return (
                  '<div class="rank-row" style="background:rgba(255,255,255,0.12); border-color:rgba(255,255,255,0.22); color:#fff;">' +
                    '<div><strong>#' + rk + ' ' + esc(r.nama) + '</strong> <span style="opacity:0.8; font-size:11px;">(' + esc(r.kelas) + ')</span></div>' +
                    '<span class="mono" style="font-weight:800; color:var(--lime);">' + r.nilai + ' (' + esc(r.predikat) + ')</span>' +
                  '</div>'
                );
              }).join('') +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    // SLIDE 14: SHOWCASE SISTEM DIGITAL KOMANDO
    case 'komando-showcase':
      return (
        '<div class="bento-asymmetric">' +
          '<div class="card dark-ink" style="justify-content:space-between;">' +
            '<div>' +
              '<span class="sticker-tag">EKOSISTEM DIGITAL PASKIBRA</span>' +
              '<h2 style="font-family:var(--font-display); font-size:28px; font-weight:800; margin-top:12px;">Sistem KOMANDO: Pembinaan Modern &amp; Terukur</h2>' +
              '<p style="font-size:13.5px; color:#CBD5E1; margin-top:6px; line-height:1.5;">Seluruh data yang tampil dalam laporan hari ini dipanen langsung dari sistem KOMANDO — tanpa rekayasa manual.</p>' +
              '<ul class="bullet-list" style="margin-top:16px;">' +
                '<li style="color:#F8FAFC;"><span class="bullet-dot" style="background:var(--lime); color:#0F172A;">✓</span><span><strong>Presensi &amp; Uraian Latihan Real-Time:</strong> Setiap latihan tercatat jam, lokasi, materi, &amp; 2 foto bukti.</span></li>' +
                '<li style="color:#F8FAFC;"><span class="bullet-dot" style="background:var(--lime); color:#0F172A;">✓</span><span><strong>Rapor Digital &amp; Tes Jasmani:</strong> Nilai objektif per pilar, terkunci rapi menjadi arsip PDF satuan.</span></li>' +
                '<li style="color:#F8FAFC;"><span class="bullet-dot" style="background:var(--lime); color:#0F172A;">✓</span><span><strong>Tata Kelola 16 Divisi:</strong> Siswa belajar administrasi, persuratan, logistik, dan publikasi digital sejak SMP.</span></li>' +
              '</ul>' +
            '</div>' +
            '<div style="border-top:1px solid #334155; padding-top:10px; display:flex; flex-direction:column; gap:7px; font-size:12px; color:#94A3B8;">' +
              '<span>Publikasi Resmi SATRIA CAKRAWALA — Paskibra SMPN 3 Cimahi:</span>' +
              renderSocialLinksHtml(true) +
            '</div>' +
          '</div>' +
          '<div class="bento-2" style="grid-template-columns:1fr; gap:10px;">' +
            '<div class="card brutal" style="justify-content:center;">' +
              '<div class="card-kicker">Manfaat Bagi Orang Tua</div>' +
              '<div style="font-size:16px; font-weight:800; margin-top:4px;">Tenang &amp; Terpantau</div>' +
              '<p style="font-size:13px; color:var(--muted); margin-top:4px;">Jadwal latihan jelas jam pulang-perginya, izin/sakit tercatat resmi, dan dokumentasi kegiatan terbuka.</p>' +
            '</div>' +
            '<div class="card blue-wash" style="justify-content:center;">' +
              '<div class="card-kicker">Manfaat Bagi Pihak Sekolah</div>' +
              '<div style="font-size:16px; font-weight:800; margin-top:4px;">Siap Audit Kesiswaan</div>' +
              '<p style="font-size:13px; color:var(--muted); margin-top:4px;">Semua arsip presensi, rapor, surat menyurat, &amp; program kerja tersusun sistematis dalam 1 database.</p>' +
            '</div>' +
            '<div class="card lime-wash" style="justify-content:center;">' +
              '<div class="card-kicker">Manfaat Bagi Siswa</div>' +
              '<div style="font-size:16px; font-weight:800; margin-top:4px;">Portofolio Disiplin</div>' +
              '<p style="font-size:13px; color:var(--muted); margin-top:4px;">Menumbuhkan akuntabilitas diri bahwa setiap kehadiran &amp; prestasi mereka dihargai.</p>' +
            '</div>' +
          '</div>' +
        '</div>'
      );

    // SLIDE 16 (BARU): EVALUASI RENCANA AWAL VS REALISASI (ROADMAP 7 BULAN & TARGET FORBASI 2027)
    case 'evaluasi-roadmap-awal': {
      var stages = [
        { bln: 'Bulan 1–2', fase: 'Jul – Agu 2026', judul: 'Materi Dasar & Sikap', status: 'TUNTAS ✓', done: true, ket: 'MPLS, 49 pendaftar awal, sikap sempurna & adaptasi Protap' },
        { bln: 'Bulan 3–4', fase: 'Sep – Okt 2026', judul: 'PBB Dasar & Dinamis', status: 'TUNTAS ✓', done: true, ket: 'Buku Merah Putih, Tes Jasmani Arhanud & Etika Table Manner' },
        { bln: 'Bulan 5', fase: 'Nov 2026', judul: 'Pengibaran Bendera', status: 'TUNTAS ✓', done: true, ket: 'Tata upacara, 3-langkah lipat bentang, Hari Pahlawan & Guru' },
        { bln: 'Bulan 6', fase: 'Des 2026', judul: 'Persiapan Pelantikan', status: 'TUNTAS ✓', done: true, ket: 'TC, mental & bakat, puncak hadir 91,3% → Dilantik Hari Ini!' },
        { bln: 'Bulan 7', fase: 'Semester 2 • 2027', judul: 'Mulai Ikut Lomba (SOP)', status: 'BERIKUTNYA →', done: false, ket: 'Debut LKBB pemula & evaluasi performa berbasis SOP' },
      ];
      return (
        '<div class="bento-asymmetric">' +
          '<div class="card brutal" style="justify-content:space-between; padding:20px 22px;">' +
            '<div>' +
              '<span class="pill pill-emerald">RENCANA AWAL PERTEMUAN ORTU • KURIKULUM KELAS 7</span>' +
              '<h3 style="font-family:var(--font-display); font-size:21px; font-weight:800; margin-top:8px;">Dari 0 Hingga Siap Lomba dalam 7 Bulan</h3>' +
            '</div>' +
            '<div style="display:flex; flex-direction:column; gap:8px; margin-top:8px; flex:1; justify-content:space-evenly;">' +
              stages.map(function (st) {
                return (
                  '<div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:9px 12px; border-radius:12px; border:1.5px solid ' + (st.done ? 'rgba(5,150,105,0.35)' : 'var(--border-dark)') + '; background:' + (st.done ? 'rgba(16,185,129,0.08)' : 'var(--lime-soft, rgba(204,255,0,0.22))') + ';">' +
                    '<div style="min-width:0;">' +
                      '<div style="font-size:13px; font-weight:800; color:var(--ink);">' + esc(st.bln) + ' • ' + esc(st.judul) + ' <span style="font-size:11px; font-weight:600; color:var(--muted);">(' + esc(st.fase) + ')</span></div>' +
                      '<div style="font-size:11.5px; color:var(--muted); margin-top:2px;">' + esc(st.ket) + '</div>' +
                    '</div>' +
                    '<span class="pill ' + (st.done ? 'pill-emerald' : 'pill-dark') + ' mono" style="flex-shrink:0; font-size:10.5px;">' + esc(st.status) + '</span>' +
                  '</div>'
                );
              }).join('') +
            '</div>' +
          '</div>' +
          '<div style="display:flex; flex-direction:column; gap:12px; height:100%; min-height:0;">' +
            '<div class="card dark-ink" style="flex:1; justify-content:space-between; padding:20px 22px;">' +
              '<div>' +
                '<span class="sticker-tag">TARGET PRESTASI • AGUSTUS 2027</span>' +
                '<h3 style="font-family:var(--font-display); font-size:21px; font-weight:800; margin-top:10px; color:#fff;">Menuju Kejuaraan Nasional <span style="color:var(--lime);">FORBASI</span></h3>' +
                '<p style="font-size:12.5px; color:#CBD5E1; margin-top:6px; line-height:1.45;">Jalur prestasi berjenjang 2027/2028 sebagai komitmen besar sejak awal tahun ajaran:</p>' +
              '</div>' +
              '<div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:8px; margin-top:10px;">' +
                '<div style="background:rgba(255,255,255,0.08); border:1px solid rgba(255,255,255,0.16); border-radius:12px; padding:10px; text-align:center;">' +
                  '<div class="mono" style="font-size:10px; color:#38BDF8; font-weight:800;">TAHAP 1</div>' +
                  '<div style="font-size:13.5px; font-weight:800; color:#fff; margin-top:3px;">Kejurcab Cimahi</div>' +
                  '<div style="font-size:10.5px; color:#94A3B8; margin-top:2px;">Tingkat Kota</div>' +
                '</div>' +
                '<div style="background:rgba(255,255,255,0.08); border:1px solid rgba(255,255,255,0.16); border-radius:12px; padding:10px; text-align:center;">' +
                  '<div class="mono" style="font-size:10px; color:#FDE68A; font-weight:800;">TAHAP 2</div>' +
                  '<div style="font-size:13.5px; font-weight:800; color:#fff; margin-top:3px;">Kejurda Jabar</div>' +
                  '<div style="font-size:10.5px; color:#94A3B8; margin-top:2px;">Tingkat Provinsi</div>' +
                '</div>' +
                '<div style="background:rgba(204,255,0,0.16); border:1.5px solid var(--lime); border-radius:12px; padding:10px; text-align:center;">' +
                  '<div class="mono" style="font-size:10px; color:var(--lime); font-weight:800;">PUNCAK</div>' +
                  '<div style="font-size:13.5px; font-weight:800; color:#fff; margin-top:3px;">Kejurnas FORBASI</div>' +
                  '<div style="font-size:10.5px; color:#E2E8F0; margin-top:2px;">Tingkat Nasional</div>' +
                '</div>' +
              '</div>' +
              '<div style="background:rgba(16,185,129,0.18); border:1px solid rgba(16,185,129,0.45); border-radius:10px; padding:8px 12px; font-size:12px; color:#ECFDF5; margin-top:8px;">' +
                '🎓 <strong>Dampak Nyata Bagi Siswa:</strong> Sertifikat kejuaraan berjenjang menjadi <strong>poin besar jalur prestasi SPMB</strong> jenjang berikutnya.' +
              '</div>' +
            '</div>' +
            '<div class="card blue-wash" style="padding:14px 18px; justify-content:center;">' +
              '<div class="card-kicker">Sinergi &amp; Solusi Lapangan (Non-Keuangan)</div>' +
              '<p style="font-size:12px; color:var(--ink); margin-top:4px; line-height:1.45;">' +
                'Kendala jadwal sekolah sore, koordinasi lapangan/aula antar-ekskul, hingga rotasi bendera &amp; atribut latihan terus diatasi melalui musyawarah lintas pelatih, penyesuaian jadwal akhir pekan, dan dukungan penuh pihak sekolah.' +
              '</p>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    // SLIDE 17: ROADMAP 6 BULAN KE DEPAN
    case 'roadmap-2027':
      return (
        '<div class="bento-3">' +
          '<div class="card brutal lime-wash" style="justify-content:space-between;">' +
            '<div>' +
              '<span class="pill pill-dark">FASE 1 • JANUARI – FEBRUARI 2027</span>' +
              '<h3 style="font-family:var(--font-display); font-size:22px; font-weight:800; margin-top:12px;">Penugasan Perdana Angkatan 43</h3>' +
            '</div>' +
            '<ul class="bullet-list" style="flex:1; justify-content:space-evenly; margin:12px 0;">' +
              '<li><span class="bullet-dot">1</span><span>Bertugas resmi sebagai perangkat Upacara Bendera Senin sekolah secara bergilir.</span></li>' +
              '<li><span class="bullet-dot">2</span><span>Pengenalan materi PBB Variasi &amp; Formasi untuk persiapan lomba pemula.</span></li>' +
              '<li><span class="bullet-dot">3</span><span>Peningkatan target kebugaran semester genap.</span></li>' +
            '</ul>' +
            '<div class="soft-callout" style="font-size:12px;"><strong>Target Fase 1:</strong> Semua Akt 43 tampil percaya diri sebagai petugas upacara sekolah.</div>' +
          '</div>' +
          '<div class="card blue-wash" style="justify-content:space-between;">' +
            '<div>' +
              '<span class="pill pill-blue">FASE 2 • MARET – APRIL 2027</span>' +
              '<h3 style="font-family:var(--font-display); font-size:22px; font-weight:800; margin-top:12px;">Estafet Kepemimpinan 41 → 42</h3>' +
            '</div>' +
            '<ul class="bullet-list" style="flex:1; justify-content:space-evenly; margin:12px 0;">' +
              '<li><span class="bullet-dot">1</span><span>Fokus Angkatan 41 (Kelas 9) ke kelulusan sekolah, sambil mewariskan SOP 16 divisi.</span></li>' +
              '<li><span class="bullet-dot">2</span><span>Pelantikan &amp; serah terima jabatan pengurus baru ke Angkatan 42.</span></li>' +
              '<li><span class="bullet-dot">3</span><span>Uji tanding / keikutsertaan LKBB tingkat SMP se-Bandung Raya.</span></li>' +
            '</ul>' +
            '<div class="soft-callout" style="font-size:12px;"><strong>Target Fase 2:</strong> Transisi kepemimpinan rapi &amp; debut tim lomba Paskibra SMPN 3 Cimahi.</div>' +
          '</div>' +
          '<div class="card brutal" style="justify-content:space-between;">' +
            '<div>' +
              '<span class="pill pill-emerald">FASE 3 • MEI – JUNI 2027</span>' +
              '<h3 style="font-family:var(--font-display); font-size:22px; font-weight:800; margin-top:12px;">Purna 41 &amp; Regenerasi MPLS</h3>' +
            '</div>' +
            '<ul class="bullet-list" style="flex:1; justify-content:space-evenly; margin:12px 0;">' +
              '<li><span class="bullet-dot">1</span><span>Sidang rapor semester genap &amp; pelepasan purna bakti Angkatan 41.</span></li>' +
              '<li><span class="bullet-dot">2</span><span>Angkatan 43 naik menjadi kakak kelas yang siap membimbing calon Angkatan 44.</span></li>' +
              '<li><span class="bullet-dot">3</span><span>Persiapan Demo Ekskul MPLS Juli 2027 bersama tim Satria Cakrawala.</span></li>' +
            '</ul>' +
            '<div class="soft-callout" style="font-size:12px;"><strong>Target Fase 3:</strong> Siklus kaderisasi berlanjut dengan tradisi unggul Paskibra SMPN 3 Cimahi.</div>' +
          '</div>' +
        '</div>'
      );

    // SLIDE 16: PENUTUP & TERIMA KASIH
    default: {
      var closingPhotos = (D.korsol && D.korsol.length >= 2) ? D.korsol.slice(4, 6) : (D.gallery || []).slice(-2);
      var sm = D.sosmed || {};
      return (
        '<div class="bento-asymmetric">' +
          '<div class="card blue-hero" style="justify-content:space-between; padding:24px;">' +
            '<div>' +
              '<span class="sticker-tag">TERIMA KASIH &amp; SELAMAT DILANTIK</span>' +
              '<h2 style="font-family:var(--font-display); font-size:clamp(28px,3.1vw,42px); font-weight:800; line-height:1.1; margin-top:14px;">' +
                'Selamat Datang di Paskibra SMPN 3 Cimahi,<br/><span style="color:var(--lime);">Angkatan 43!</span>' +
              '</h2>' +
              '<p style="font-size:13.5px; opacity:0.92; margin-top:12px; line-height:1.55;">' +
                'Terima kasih tak terhingga kepada Kepala Sekolah &amp; Kesiswaan/Pembina SMPN 3 Cimahi, seluruh Orang Tua/Wali Murid atas doa dan kepercayaannya, jajaran <strong>Tim Pelatih</strong> (<strong>M. Apriyanto Wijaya, S.Tr., Marvirwan, M. Raditya Al R, &amp; Thamer Avsanu F</strong>), serta seluruh pengurus <strong>Angkatan 41 &amp; 42</strong>.' +
              '</p>' +
            '</div>' +
            '<div style="background:rgba(15,23,42,0.38); border:1px solid rgba(255,255,255,0.22); border-radius:16px; padding:12px 14px; display:flex; flex-direction:column; gap:8px;">' +
              '<div style="font-size:11.5px; font-weight:800; color:var(--lime); letter-spacing:0.04em; text-transform:uppercase;">Ikuti Sosial Media Resmi Paskibra SMPN 3 Cimahi (Satria Cakrawala)</div>' +
              renderSocialLinksHtml(true) +
            '</div>' +
            '<div style="background:rgba(15,23,42,0.35); border-radius:14px; padding:12px 16px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">' +
              '<div>' +
                '<div style="font-size:11px; opacity:0.8; text-transform:uppercase;">Laporan Pertanggungjawaban</div>' +
                '<div style="font-size:15px; font-weight:800;">' + esc((D.meta && D.meta.presenter) || 'M. Apriyanto Wijaya') + '</div>' +
              '</div>' +
              '<span class="pill" style="background:var(--lime); color:#0F172A; font-weight:800;">@satriacakrawala3</span>' +
            '</div>' +
          '</div>' +
          '<div style="display:grid; grid-template-rows:1fr 1fr; gap:12px; height:100%; min-height:0;">' +
            closingPhotos.map(function (c, i) {
              return (
                '<div class="photo-tile" style="height:100%;" onclick="openLightbox(\'' + esc(c.src) + '\', \'Paskibra SMPN 3 Cimahi\', \'Kebersamaan Keluarga Besar Paskibra SMPN 3 Cimahi\')">' +
                  '<img src="' + esc(c.src) + '" alt="Paskibra SMPN 3 Cimahi">' +
                  '<div class="photo-cap">' + (i === 0 ? 'Kebersamaan Lintas Angkatan Paskibra SMPN 3 Cimahi' : 'Siap Mengabdi &amp; Berprestasi • SATRIA CAKRAWALA') + '</div>' +
                '</div>'
              );
            }).join('') +
          '</div>' +
        '</div>'
      );
    }
  }
}

function renderAllSlides() {
  var vp = document.getElementById('slidesViewport');
  if (!vp) return;
  vp.innerHTML = SLIDE_META.map(function (meta, idx) {
    return (
      '<section class="slide ' + (idx === STATE.currentIdx ? 'active' : '') + '" data-idx="' + idx + '">' +
        renderHeader(meta, idx) +
        '<div class="slide-body">' + buildSlideContent(idx) + '</div>' +
      '</section>'
    );
  }).join('');
  updateHudAndPresenter();
}

/* =========================================================================
   [MOD-03] NAVIGATION, KEYBOARD, TOUCH SWIPE & OVERVIEW GRID
   ========================================================================= */
function goToSlide(idx, skipBroadcast) {
  if (idx < 0) idx = 0;
  if (idx >= SLIDE_META.length) idx = SLIDE_META.length - 1;
  STATE.currentIdx = idx;

  document.querySelectorAll('.slide').forEach(function (el, i) {
    el.classList.toggle('active', i === idx);
  });
  updateHudAndPresenter();
  if (!skipBroadcast && STATE.channel) {
    try { STATE.channel.postMessage({ type: 'SLIDE_CHANGE', idx: idx }); } catch (e) {}
  }
  try { localStorage.setItem('pasriga_deck_idx', String(idx)); } catch (e2) {}
}

function nextSlide() { goToSlide(STATE.currentIdx + 1); }
function prevSlide() { goToSlide(STATE.currentIdx - 1); }

function updateHudAndPresenter() {
  var idx = STATE.currentIdx;
  var total = SLIDE_META.length;
  var meta = SLIDE_META[idx];
  var nextMeta = SLIDE_META[idx + 1] || null;

  var fill = document.getElementById('topProgressFill');
  if (fill) fill.style.width = (((idx + 1) / total) * 100) + '%';

  var counter = document.getElementById('hudCounter');
  if (counter) counter.textContent = String(idx + 1).padStart(2, '0') + ' / ' + String(total).padStart(2, '0');

  var sLbl = document.getElementById('presenterSlideLabel');
  if (sLbl) sLbl.textContent = 'Slide ' + String(idx + 1).padStart(2, '0') + '/' + total;

  var bdg = document.getElementById('slideTimeBudgetBadge');
  if (bdg) bdg.textContent = 'Alokasi: ' + meta.minutes.toFixed(1) + ' menit';

  var scr = document.getElementById('presenterScriptBox');
  if (scr) scr.innerHTML = esc(meta.script).replace(/\n/g, '<br/>');

  var nxt = document.getElementById('presenterNextTitle');
  if (nxt) nxt.textContent = nextMeta ? (String(idx + 2).padStart(2, '0') + '. ' + nextMeta.title) : '🏁 Akhir Presentasi';
}

function openOverviewModal() {
  var grid = document.getElementById('overviewGrid');
  if (grid) {
    grid.innerHTML = SLIDE_META.map(function (m, i) {
      return (
        '<button type="button" class="ov-card ' + (i === STATE.currentIdx ? 'current' : '') + '" onclick="goToSlide(' + i + '); closeOverviewModal();">' +
          '<div style="display:flex; justify-content:space-between; font-size:11px; font-weight:800; color:var(--blue);">' +
            '<span>SLIDE ' + String(i + 1).padStart(2, '0') + '</span>' +
            '<span class="mono">' + m.minutes.toFixed(1) + 'm</span>' +
          '</div>' +
          '<div style="font-size:13px; font-weight:800; color:var(--ink); margin-top:4px; line-height:1.3;">' + esc(m.title) + '</div>' +
          '<div style="font-size:11px; color:var(--muted); margin-top:3px;">' + esc(m.chapter) + '</div>' +
        '</button>'
      );
    }).join('');
  }
  document.getElementById('overviewModal').classList.add('open');
}

function closeOverviewModal() {
  document.getElementById('overviewModal').classList.remove('open');
}

function toggleThemeMode() {
  STATE.darkMode = !STATE.darkMode;
  document.body.classList.toggle('dark-mode', STATE.darkMode);
  var btn = document.getElementById('btnHudTheme');
  if (btn) btn.classList.toggle('active', STATE.darkMode);
  try { localStorage.setItem('pasriga_deck_theme', STATE.darkMode ? 'dark' : 'light'); } catch (e) {}
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen && document.documentElement.requestFullscreen();
  } else {
    document.exitFullscreen && document.exitFullscreen();
  }
}

/* =========================================================================
   [MOD-04] PRESENTER MODE, 30:00 LIVE TIMER & DUAL-SCREEN POP-OUT
   ========================================================================= */
function togglePresenterMode() {
  STATE.presenterOpen = !STATE.presenterOpen;
  var p = document.getElementById('presenterPanel');
  var b = document.getElementById('btnHudPresenter');
  if (p) p.classList.toggle('open', STATE.presenterOpen);
  if (b) b.classList.toggle('active', STATE.presenterOpen);
}

function renderTimerClock() {
  var el = document.getElementById('presenterTimerClock');
  if (!el) return;
  var sec = Math.max(0, STATE.timerSec);
  var mm = String(Math.floor(sec / 60)).padStart(2, '0');
  var ss = String(sec % 60).padStart(2, '0');
  el.textContent = mm + ':' + ss;
  el.className = 'timer-clock' + (sec <= 60 ? ' danger' : (sec <= 300 ? ' warn' : ''));
}

function toggleTimer() {
  var btn = document.getElementById('btnTimerToggle');
  if (STATE.timerRunning) {
    clearInterval(STATE.timerInterval);
    STATE.timerRunning = false;
    if (btn) btn.textContent = '▶ Lanjut';
  } else {
    STATE.timerRunning = true;
    if (btn) btn.textContent = '⏸ Jeda';
    STATE.timerInterval = setInterval(function () {
      if (STATE.timerSec > 0) STATE.timerSec--;
      renderTimerClock();
    }, 1000);
  }
}

function resetTimer() {
  clearInterval(STATE.timerInterval);
  STATE.timerRunning = false;
  STATE.timerSec = 1800;
  var btn = document.getElementById('btnTimerToggle');
  if (btn) btn.textContent = '▶ Mulai';
  renderTimerClock();
}

function openPopoutPresenter() {
  var w = window.open('', 'PasrigaPresenterWin', 'width=520,height=680');
  if (!w) {
    alert('Izinkan pop-up browser agar jendela Dual-Screen Presenter bisa dibuka.');
    return;
  }
  STATE.popoutWin = w;
  var metaJson = JSON.stringify(SLIDE_META);
  w.document.open();
  w.document.write(
    '<!DOCTYPE html><html lang="id"><head><meta charset="UTF-8"><title>Presenter Paskibra SMPN 3 Cimahi 30 Menit</title>' +
    '<style>body{margin:0;padding:18px;background:#0F172A;color:#F8FAFC;font-family:system-ui,sans-serif;display:flex;flex-direction:column;gap:12px;height:100vh;box-sizing:border-box;}' +
    '.box{background:#1E293B;border:1px solid #334155;border-radius:14px;padding:14px;}' +
    '.btn{border:none;border-radius:999px;padding:8px 14px;font-weight:700;cursor:pointer;background:#CCFF00;color:#0F172A;}' +
    '.btn.dark{background:#334155;color:#fff;}' +
    '.script{flex:1;overflow-y:auto;line-height:1.65;font-size:15px;color:#E2E8F0;}</style></head><body>' +
    '<div class="box" style="display:flex;justify-content:space-between;align-items:center;">' +
      '<div><div style="font-size:11px;color:#94A3B8;">TIMER 30 MENIT</div><div id="clk" style="font-size:32px;font-weight:800;color:#CCFF00;font-family:monospace;">30:00</div></div>' +
      '<div style="display:flex;gap:6px;"><button class="btn dark" onclick="ch.postMessage({type:\'CMD\',cmd:\'PREV\'})">← Prev</button><button class="btn" onclick="ch.postMessage({type:\'CMD\',cmd:\'NEXT\'})">Next →</button></div>' +
    '</div>' +
    '<div class="box"><div id="ttl" style="font-weight:800;font-size:16px;"></div><div id="bdg" style="font-size:12px;color:#38BDF8;margin-top:3px;"></div></div>' +
    '<div class="box script" id="scr"></div>' +
    '<script>var META=' + metaJson + ';var ch=new BroadcastChannel("pasriga_deck_sync");var sec=1800;' +
    'function show(i){var m=META[i]||META[0];document.getElementById("ttl").textContent=(i+1)+". "+m.title;document.getElementById("bdg").textContent=m.chapter+" • Alokasi "+m.minutes+" menit";document.getElementById("scr").innerHTML=m.script.replace(/\\n/g,"<br><br>");}' +
    'setInterval(function(){if(sec>0)sec--;var mm=String(Math.floor(sec/60)).padStart(2,"0"),ss=String(sec%60).padStart(2,"0");document.getElementById("clk").textContent=mm+":"+ss;},1000);' +
    'ch.onmessage=function(e){if(e.data&&e.data.type==="SLIDE_CHANGE")show(e.data.idx);};show(' + STATE.currentIdx + ');</script></body></html>'
  );
  w.document.close();
}

/* =========================================================================
   [MOD-05] LIGHTBOX FOTO
   ========================================================================= */
function openLightbox(src, dateLabel, caption) {
  document.getElementById('lightboxImg').src = src;
  document.getElementById('lightboxDate').textContent = dateLabel || 'Paskibra SMPN 3 Cimahi';
  document.getElementById('lightboxCaption').textContent = caption || '';
  document.getElementById('lightboxModal').classList.add('open');
}

function closeLightbox() {
  document.getElementById('lightboxModal').classList.remove('open');
}

/* =========================================================================
   [MOD-06] EXPORT PDF & BOOTSTRAP
   ========================================================================= */
function exportPdf() {
  window.print();
}

document.addEventListener('keydown', function (ev) {
  if (ev.key === 'Escape') {
    closeLightbox();
    closeOverviewModal();
    return;
  }
  if (document.getElementById('lightboxModal').classList.contains('open')) return;
  if (ev.key === 'ArrowRight' || ev.key === ' ' || ev.key === 'PageDown') {
    ev.preventDefault();
    nextSlide();
  } else if (ev.key === 'ArrowLeft' || ev.key === 'PageUp') {
    ev.preventDefault();
    prevSlide();
  } else if (ev.key === 'Home') {
    goToSlide(0);
  } else if (ev.key === 'End') {
    goToSlide(SLIDE_META.length - 1);
  } else if (ev.key === 'p' || ev.key === 'P') {
    togglePresenterMode();
  } else if (ev.key === 'g' || ev.key === 'G') {
    openOverviewModal();
  } else if (ev.key === 'f' || ev.key === 'F') {
    toggleFullscreen();
  } else if (ev.key === 'w' || ev.key === 'W') {
    openPopoutPresenter();
  } else if (ev.key === 't' || ev.key === 'T') {
    toggleThemeMode();
  }
});

// Touch Swipe Support
var _touchX = 0;
document.addEventListener('touchstart', function (e) {
  if (e.touches && e.touches[0]) _touchX = e.touches[0].clientX;
}, { passive: true });
document.addEventListener('touchend', function (e) {
  if (!e.changedTouches || !e.changedTouches[0]) return;
  var dx = e.changedTouches[0].clientX - _touchX;
  if (Math.abs(dx) > 55) {
    if (dx < 0) nextSlide();
    else prevSlide();
  }
}, { passive: true });

if (STATE.channel) {
  STATE.channel.onmessage = function (ev) {
    if (!ev.data) return;
    if (ev.data.type === 'CMD') {
      if (ev.data.cmd === 'NEXT') nextSlide();
      if (ev.data.cmd === 'PREV') prevSlide();
    } else if (ev.data.type === 'SLIDE_CHANGE') {
      goToSlide(ev.data.idx, true);
    }
  };
}

window.addEventListener('DOMContentLoaded', function () {
  try {
    if (localStorage.getItem('pasriga_deck_theme') === 'dark') {
      STATE.darkMode = true;
      document.body.classList.add('dark-mode');
      var tb = document.getElementById('btnHudTheme');
      if (tb) tb.classList.add('active');
    }
  } catch (e) {}
  renderAllSlides();
  renderTimerClock();
});
