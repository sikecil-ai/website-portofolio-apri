/* =========================================================================
   [MOD-00] GLOBAL ERROR TELEMETRY & STATE INIT
   ========================================================================= */
window.__APP_ERRORS__ = window.__APP_ERRORS__ || [];
window.onerror = function (msg, src, line, col, err) {
  window.__APP_ERRORS__.push({ msg: String(msg), src: String(src), line: line || 0, col: col || 0, stack: err && err.stack ? String(err.stack) : '' });
};

(function () {
  var D = window.PASRIGA_PANGGILAN_DATA || { meta: {}, predikatMap: {}, students: [] };
  var students = Array.isArray(D.students) ? D.students : [];
  var total = students.length;

  // currentIdx: -1 = Standby, 0..total-1 = Siswa aktif, total = Layar Penutup
  var state = {
    currentIdx: -1,
    hideBelowA: true,
    darkMode: false,
    searchOpen: false,
  };

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* =========================================================================
     [MOD-01] RENDER SPOTLIGHT (3/4 LAYAR UTAMA)
     ========================================================================= */
  function buildSocialStripHtml(isDarkCard) {
    var sm = D.sosmed || {};
    var ig = sm.instagram || 'https://www.instagram.com/satriacakrawala3/';
    var tt = sm.tiktok || 'https://www.tiktok.com/@satriacakrawala3';
    var wa = sm.wa || 'https://whatsapp.com/channel/0029VagdjiKKmCPPNQOngt14';
    return (
      '<div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:4px;">' +
        '<a href="' + esc(ig) + '" target="_blank" rel="noopener noreferrer" class="pill-tag" style="text-decoration:none;">📸 IG @satriacakrawala3</a>' +
        '<a href="' + esc(tt) + '" target="_blank" rel="noopener noreferrer" class="pill-tag" style="text-decoration:none;">🎵 TikTok @satriacakrawala3</a>' +
        '<a href="' + esc(wa) + '" target="_blank" rel="noopener noreferrer" class="pill-tag" style="text-decoration:none;">💬 Saluran WA Satria Cakrawala</a>' +
      '</div>'
    );
  }

  function buildStandbyHtml() {
    var m = D.meta || {};
    var c = m.counts || { '43': 36, '42': 10, '41': 13 };
    var logo = m.logoSrc
      ? '<img src="' + esc(m.logoSrc) + '" alt="Logo Paskibra SMPN 3 Cimahi" style="width:86px; height:86px; border-radius:20px; border:2.5px solid var(--border-dark); background:#fff; padding:4px; object-fit:contain;" />'
      : '';
    return (
      '<div class="hero-state-card">' +
        logo +
        '<span class="pill-tag pill-blue">PROSESI PEMANGGILAN &amp; PENYERAHAN SERTIFIKAT</span>' +
        '<h1 class="hero-state-title">Pelantikan &amp; Pengukuhan Anggota Paskibra <span style="color:var(--blue);">SMPN 3 Cimahi</span></h1>' +
        '<div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px;">' +
          '<span class="pill-tag pill-gold">🎖️ Angkatan 43</span>' +
          '<span class="pill-tag">📅 Minggu, 20 Desember 2026</span>' +
        '</div>' +
        '<p class="hero-state-sub">' +
          'Prosesi pemanggilan <strong>' + total + ' peserta</strong> (Angkatan 43: <strong>' + (c['43'] || 36) + '</strong> • Angkatan 42: <strong>' + (c['42'] || 10) + '</strong> • Angkatan 41: <strong>' + (c['41'] || 13) + '</strong>) untuk penyerahan sertifikat, rapor evaluasi Semester 1, serta apresiasi prestasi.' +
        '</p>' +
        buildSocialStripHtml() +
        '<button type="button" class="cta-start-btn" onclick="window.__PANGGILAN__.next()">Mulai Prosesi Pemanggilan ▶</button>' +
      '</div>'
    );
  }

  function buildClosingHtml() {
    return (
      '<div class="hero-state-card">' +
        '<span class="pill-tag pill-gold">PELANTIKAN &amp; PENGUKUHAN ANGKATAN 43 • MINGGU, 20 DESEMBER 2026</span>' +
        '<h1 class="hero-state-title">Selamat Mengemban Amanah, <span style="color:var(--emerald);">Paskibra SMPN 3 Cimahi!</span></h1>' +
        '<p class="hero-state-sub">' +
          'Seluruh <strong>' + total + ' peserta</strong> telah dipanggil ke panggung kehormatan. Terima kasih kepada orang tua, pembina, dan pelatih atas doa serta dukungannya selama 6 bulan perjalanan ini.' +
        '</p>' +
        buildSocialStripHtml() +
        '<div style="display:flex; gap:12px; flex-wrap:wrap; justify-content:center;">' +
          '<button type="button" class="cta-start-btn" onclick="window.__PANGGILAN__.confetti()">🎉 Rayakan Sekarang</button>' +
          '<button type="button" class="cta-start-btn" style="background:var(--surface-soft); color:var(--ink);" onclick="window.__PANGGILAN__.go(-1)">🏠 Kembali ke Standby</button>' +
        '</div>' +
      '</div>'
    );
  }

  function buildGradeSection(s) {
    var shouldHide = state.hideBelowA && s.hideGradeDefault;
    if (shouldHide || s.nilaiAkhir === null || !s.predikat) {
      return (
        '<div class="grade-hidden-box" data-grade-mode="hidden">' +
          '<div>' +
            '<div class="awards-kicker" style="color:var(--emerald);">STATUS KELULUSAN &amp; PELANTIKAN</div>' +
            '<div style="font-family:var(--font-display); font-size:22px; font-weight:800; margin-top:3px;">Memenuhi Standar Kecakapan Paskibra</div>' +
            '<div style="font-size:13px; color:var(--muted); margin-top:3px;">Resmi dinyatakan lulus evaluasi pembinaan Semester 1 &amp; berhak menerima sertifikat pelantikan.</div>' +
          '</div>' +
          '<div class="lulus-badge">✓ LULUS • TERLANTIK</div>' +
        '</div>'
      );
    }

    var p = s.pilar || {};
    var bars = [
      { label: '📅 Kehadiran', val: p.absen != null ? p.absen : s.hadirPct || 0, color: 'var(--blue)' },
      { label: '⚖️ Kedisiplinan', val: p.komdis != null ? p.komdis : 100, color: 'var(--emerald)' },
      { label: '💪 Jasmani', val: p.fisik != null ? p.fisik : 0, color: 'var(--gold)' },
      { label: '🧠 Akademik', val: p.akademik != null ? p.akademik : 0, color: '#7C3AED' },
    ];

    return (
      '<div class="grade-panel" data-grade-mode="visible">' +
        '<div class="grade-score-box">' +
          '<div>' +
            '<div class="awards-kicker">NILAI RAPOR</div>' +
            '<div class="grade-num">' + esc(s.nilaiAkhir) + '</div>' +
          '</div>' +
          '<div class="grade-letter-badge">' +
            '<span class="grade-letter">' + esc(s.predikat) + '</span>' +
            '<span class="grade-kual">' + esc(s.kualifikasi || 'Luar Biasa') + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="pillars-grid">' +
          bars.map(function (b) {
            var w = Math.max(0, Math.min(100, Number(b.val) || 0));
            return (
              '<div class="pillar-item">' +
                '<div class="pillar-top"><span>' + b.label + '</span><strong class="mono">' + w + '</strong></div>' +
                '<div class="pillar-track"><div class="pillar-bar" style="width:' + w + '%; background:' + b.color + ';"></div></div>' +
              '</div>'
            );
          }).join('') +
        '</div>' +
      '</div>'
    );
  }

  function buildStudentSpotlightHtml(s) {
    var ordStr = '#' + String(s.order).padStart(2, '0');
    var photoHtml = s.photoSrc
      ? '<img src="' + esc(s.photoSrc) + '" alt="' + esc(s.nama) + '" onerror="this.style.display=\'none\'; this.nextElementSibling.style.display=\'flex\';" />' +
        '<div class="portrait-fallback" style="display:none;"><div class="fallback-initials">' + esc(s.initials) + '</div><div style="font-size:12px; font-weight:700; color:var(--muted);">PASKIBRA SMPN 3 CIMAHI</div></div>'
      : '<div class="portrait-fallback"><div class="fallback-initials">' + esc(s.initials) + '</div><div style="font-size:12px; font-weight:700; color:var(--muted);">PASKIBRA SMPN 3 CIMAHI</div></div>';

    var rankRibbon = (s.rankInAngkatan && s.rankInAngkatan <= 3)
      ? '<div class="rank-ribbon">🏆 PERINGKAT #' + s.rankInAngkatan + ' TERBAIK ANGKATAN ' + esc(s.angkatan) + '</div>'
      : '';

    var awardsHtml = (s.awards || []).map(function (aw) {
      var cls = aw.kind === 'rank' ? 'highlight-rank' : (aw.kind === 'cert' ? 'highlight-cert' : '');
      return '<div class="award-chip ' + cls + '"><span class="award-icon">' + esc(aw.icon || '🏅') + '</span><span>' + esc(aw.text) + '</span></div>';
    }).join('');

    var attLabel = s.totalSesi > 0 ? (s.hadir + '/' + s.totalSesi + ' Sesi (' + s.hadirPct + '%)') : 'Terverifikasi';

    return (
      '<div class="spotlight-card" key="' + s.order + '">' +
        '<div class="spotlight-grid">' +
          '<div class="portrait-col">' +
            '<div class="portrait-frame">' +
              photoHtml +
              '<div class="order-badge">' + ordStr + '</div>' +
              rankRibbon +
            '</div>' +
            '<div class="meta-strip">' +
              '<span>📅 Kehadiran</span>' +
              '<strong class="mono" style="color:var(--blue);">' + esc(attLabel) + '</strong>' +
            '</div>' +
          '</div>' +
          '<div class="info-col">' +
            '<div class="identity-block">' +
              '<div class="badge-row">' +
                '<span class="pill-tag pill-blue">ANGKATAN ' + esc(s.angkatan) + '</span>' +
                '<span class="pill-tag">KELAS ' + esc(s.kelas || '-') + '</span>' +
                (s.jabatan ? '<span class="pill-tag pill-gold">🎖️ ' + esc(s.jabatan) + '</span>' : '') +
              '</div>' +
              '<h1 class="student-name">' + esc(s.nama) + '</h1>' +
              '<div class="student-sub">Paskibra SMPN 3 Cimahi • Nomor Pemanggilan ' + ordStr + ' dari ' + total + '</div>' +
            '</div>' +
            buildGradeSection(s) +
            '<div class="awards-panel">' +
              '<div class="awards-kicker">SERTIFIKAT &amp; PENGHARGAAN YANG DITERIMA</div>' +
              '<div class="awards-grid">' + awardsHtml + '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  /* =========================================================================
     [MOD-02] RENDER WATERFALL QUEUE (1/4 KANAN)
     ========================================================================= */
  function renderQueue() {
    var qEl = document.getElementById('queueList');
    var remBadge = document.getElementById('queueRemBadge');
    var progFill = document.getElementById('progressFill');
    var progText = document.getElementById('queueProgressText');
    if (!qEl) return;

    var startNext = state.currentIdx + 1;
    var remaining = Math.max(0, total - Math.max(0, startNext));
    var calledCount = state.currentIdx < 0 ? 0 : Math.min(total, state.currentIdx + 1);
    var pct = total > 0 ? Math.round((calledCount / total) * 100) : 0;

    if (remBadge) remBadge.textContent = remaining + ' Sisa';
    if (progFill) progFill.style.width = pct + '%';
    if (progText) progText.textContent = 'Sudah Dipanggil: ' + calledCount + ' / ' + total;

    if (startNext >= total) {
      qEl.innerHTML =
        '<div style="margin:auto; text-align:center; padding:18px; color:var(--muted); font-size:13px; font-weight:600;">' +
          '🎉 Seluruh anggota dalam antrean telah dipanggil ke panggung.' +
        '</div>';
      return;
    }

    var slice = students.slice(startNext, startNext + 6);
    qEl.innerHTML = slice.map(function (s, i) {
      var isFirst = i === 0;
      var thumb = s.photoSrc
        ? '<img class="q-thumb" src="' + esc(s.photoSrc) + '" alt="' + esc(s.initials) + '" onerror="this.outerHTML=\'<div class=q-thumb>' + esc(s.initials) + '</div>\'" />'
        : '<div class="q-thumb">' + esc(s.initials) + '</div>';
      return (
        '<button type="button" class="queue-item ' + (isFirst ? 'is-next' : '') + '" style="animation-delay:' + (i * 35) + 'ms" onclick="window.__PANGGILAN__.go(' + (s.order - 1) + ')">' +
          thumb +
          '<div class="q-meta">' +
            (isFirst ? '<span class="q-next-tag">BERSIAP NAIK (NEXT)</span>' : '') +
            '<div class="q-name">#' + String(s.order).padStart(2, '0') + ' ' + esc(s.nama) + '</div>' +
            '<div class="q-sub">Akt ' + esc(s.angkatan) + ' • Kelas ' + esc(s.kelas || '-') + '</div>' +
          '</div>' +
        '</button>'
      );
    }).join('');
  }

  /* =========================================================================
     [MOD-03] RENDER UTAMA, HEADER & OPERATOR HUD
     ========================================================================= */
  function render() {
    var spot = document.getElementById('spotlightPane');
    var counterPill = document.getElementById('counterPill');
    var btnNext = document.getElementById('btnNext');
    var btnNextLabel = document.getElementById('btnNextLabel');
    var btnPrev = document.getElementById('btnPrev');
    var btnHide = document.getElementById('btnHideToggle');
    var btnTheme = document.getElementById('btnTheme');

    if (spot) {
      if (state.currentIdx < 0) {
        spot.innerHTML = buildStandbyHtml();
      } else if (state.currentIdx >= total) {
        spot.innerHTML = buildClosingHtml();
      } else {
        spot.innerHTML = buildStudentSpotlightHtml(students[state.currentIdx]);
      }
    }

    if (counterPill) {
      if (state.currentIdx < 0) counterPill.textContent = 'STANDBY • ' + total;
      else if (state.currentIdx >= total) counterPill.textContent = 'SELESAI • ' + total + '/' + total;
      else counterPill.textContent = String(state.currentIdx + 1).padStart(2, '0') + ' / ' + total;
    }

    // Active Angkatan tab highlight
    var activeAngk = (state.currentIdx >= 0 && state.currentIdx < total) ? students[state.currentIdx].angkatan : '';
    ['43', '42', '41'].forEach(function (ak) {
      var el = document.getElementById('tab' + ak);
      var cntEl = document.getElementById('cnt' + ak);
      if (cntEl && D.meta && D.meta.counts) cntEl.textContent = D.meta.counts[ak] || 0;
      if (el) el.classList.toggle('active', ak === activeAngk);
    });

    if (btnNextLabel && btnNext) {
      if (state.currentIdx < 0 && total > 0) {
        btnNextLabel.textContent = 'Mulai Panggil #01';
        btnNext.disabled = false;
      } else if (state.currentIdx >= total - 1) {
        btnNextLabel.textContent = state.currentIdx >= total ? 'Selesai' : 'Penutup';
        btnNext.disabled = state.currentIdx >= total;
      } else {
        var nextStu = students[state.currentIdx + 1];
        btnNextLabel.textContent = 'Panggil #' + String(nextStu.order).padStart(2, '0');
        btnNext.disabled = false;
      }
    }
    if (btnPrev) btnPrev.disabled = state.currentIdx < 0;

    if (btnHide) btnHide.classList.toggle('active', state.hideBelowA);
    if (btnTheme) btnTheme.textContent = state.darkMode ? '☀️' : '🌙';

    renderQueue();
  }

  /* =========================================================================
     [MOD-04] CONFETTI ENGINE & SEARCH MODAL
     ========================================================================= */
  function fireConfetti() {
    var canvas = document.getElementById('confettiCanvas');
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    var colors = ['#2563EB', '#B8F227', '#F59E0B', '#059669', '#FDE047'];
    var pieces = [];
    for (var i = 0; i < 110; i++) {
      pieces.push({
        x: canvas.width * (0.2 + Math.random() * 0.6),
        y: canvas.height * 0.35,
        vx: (Math.random() - 0.5) * 14,
        vy: -Math.random() * 14 - 4,
        size: 6 + Math.random() * 7,
        rot: Math.random() * 360,
        vrot: (Math.random() - 0.5) * 12,
        color: colors[i % colors.length],
        life: 0,
      });
    }
    var frame = 0;
    function tick() {
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach(function (p) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.38;
        p.rot += p.vrot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();
      });
      if (frame < 120) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(tick);
  }

  function renderSearchResults(q) {
    var box = document.getElementById('searchResults');
    if (!box) return;
    var term = String(q || '').trim().toLowerCase();
    var list = students.filter(function (s) {
      if (!term) return true;
      return (
        s.nama.toLowerCase().includes(term) ||
        String(s.kelas).toLowerCase().includes(term) ||
        String(s.angkatan).includes(term) ||
        String(s.order) === term
      );
    }).slice(0, 30);

    box.innerHTML = list.map(function (s) {
      return (
        '<button type="button" class="search-row" onclick="window.__PANGGILAN__.jumpFromSearch(' + (s.order - 1) + ')">' +
          '<div><strong>#' + String(s.order).padStart(2, '0') + ' ' + esc(s.nama) + '</strong> <span style="color:var(--muted); font-size:12px;">• Akt ' + esc(s.angkatan) + ' • Kls ' + esc(s.kelas || '-') + '</span></div>' +
          '<span class="pill-mini mono">' + (s.rankInAngkatan && s.rankInAngkatan <= 3 ? '🏆 #' + s.rankInAngkatan : 'Panggil ▶') + '</span>' +
        '</button>'
      );
    }).join('') || '<div style="padding:14px; color:var(--muted);">Tidak ada siswa yang cocok.</div>';
  }

  function toggleSearch(force) {
    var modal = document.getElementById('searchModal');
    var input = document.getElementById('searchInput');
    state.searchOpen = typeof force === 'boolean' ? force : !state.searchOpen;
    if (modal) modal.classList.toggle('open', state.searchOpen);
    if (state.searchOpen && input) {
      input.value = '';
      renderSearchResults('');
      setTimeout(function () { input.focus(); }, 40);
    }
  }

  /* =========================================================================
     [MOD-05] PUBLIC API & EVENT BINDING
     ========================================================================= */
  var api = {
    go: function (idx) {
      state.currentIdx = Math.max(-1, Math.min(total, idx));
      render();
      var cur = students[state.currentIdx];
      if (cur && cur.rankInAngkatan === 1) fireConfetti();
    },
    next: function () {
      if (state.currentIdx < total) api.go(state.currentIdx + 1);
    },
    prev: function () {
      if (state.currentIdx > -1) api.go(state.currentIdx - 1);
    },
    jumpAngkatan: function (angk) {
      var idx = students.findIndex(function (s) { return s.angkatan === String(angk); });
      if (idx >= 0) api.go(idx);
    },
    jumpFromSearch: function (idx) {
      toggleSearch(false);
      api.go(idx);
    },
    toggleHideBelowA: function () {
      state.hideBelowA = !state.hideBelowA;
      render();
    },
    toggleTheme: function () {
      state.darkMode = !state.darkMode;
      if (document.body && document.body.classList) {
        document.body.classList.toggle('dark-mode', state.darkMode);
      }
      render();
    },
    confetti: fireConfetti,
    getState: function () { return state; },
    buildStudentSpotlightHtml: buildStudentSpotlightHtml,
  };
  window.__PANGGILAN__ = api;

  function bindEvents() {
    var byId = function (id) { return document.getElementById(id); };
    if (byId('btnHome')) byId('btnHome').addEventListener('click', function () { api.go(-1); });
    if (byId('btnPrev')) byId('btnPrev').addEventListener('click', api.prev);
    if (byId('btnNext')) byId('btnNext').addEventListener('click', api.next);
    if (byId('btnHideToggle')) byId('btnHideToggle').addEventListener('click', api.toggleHideBelowA);
    if (byId('btnSearch')) byId('btnSearch').addEventListener('click', function () { toggleSearch(true); });
    if (byId('btnCloseSearch')) byId('btnCloseSearch').addEventListener('click', function () { toggleSearch(false); });
    if (byId('btnConfetti')) byId('btnConfetti').addEventListener('click', fireConfetti);
    if (byId('btnTheme')) byId('btnTheme').addEventListener('click', api.toggleTheme);
    if (byId('btnFullscreen')) {
      byId('btnFullscreen').addEventListener('click', function () {
        if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
          document.documentElement.requestFullscreen();
        } else if (document.exitFullscreen) {
          document.exitFullscreen();
        }
      });
    }
    ['43', '42', '41'].forEach(function (ak) {
      var tab = byId('tab' + ak);
      if (tab) tab.addEventListener('click', function () { api.jumpAngkatan(ak); });
    });
    if (byId('searchInput')) {
      byId('searchInput').addEventListener('input', function (e) { renderSearchResults(e.target.value); });
    }

    document.addEventListener('keydown', function (e) {
      if (state.searchOpen) {
        if (e.key === 'Escape') { e.preventDefault(); toggleSearch(false); }
        return;
      }
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;

      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Enter' || e.key === 'PageDown') {
        e.preventDefault();
        api.next();
      } else if (e.key === 'ArrowLeft' || e.key === 'Backspace' || e.key === 'PageUp') {
        e.preventDefault();
        api.prev();
      } else if (e.key === '1') {
        api.jumpAngkatan('43');
      } else if (e.key === '2') {
        api.jumpAngkatan('42');
      } else if (e.key === '3') {
        api.jumpAngkatan('41');
      } else if (e.key === 'h' || e.key === 'H') {
        api.toggleHideBelowA();
      } else if (e.key === 't' || e.key === 'T') {
        api.toggleTheme();
      } else if (e.key === 'c' || e.key === 'C') {
        fireConfetti();
      } else if (e.key === '/' || e.key === 'k' || e.key === 'K') {
        e.preventDefault();
        toggleSearch(true);
      } else if (e.key === 'Home') {
        e.preventDefault();
        api.go(-1);
      } else if (e.key === 'f' || e.key === 'F') {
        if (byId('btnFullscreen')) byId('btnFullscreen').click();
      }
    });
  }

  /* =========================================================================
     [MOD-06] BOOTSTRAP
     ========================================================================= */
  bindEvents();
  render();
})();
