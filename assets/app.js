/* ============================================================
   Atelier Pascal — app.js (offline-first)
   Délégation document : survit à menu.js qui réécrit header.innerHTML.
   ============================================================ */
(function () {
  'use strict';

  // ---------- Constantes ----------
  var LS_THEME = 'bb_theme';
  var LS_FONT  = 'bb_font';
  var FONTS = [
    '"Pinyon Script", "Brush Script MT", "Lucida Handwriting", cursive',
    'Georgia, "Times New Roman", serif',
    '"Courier New", Courier, monospace',
    '"Trebuchet MS", "Lucida Sans", sans-serif',
    '"Comic Sans MS", "Chalkboard SE", cursive'
  ];
  var FONT_NAMES = ['Calligraphique', 'Georgia', 'Courier', 'Trebuchet', 'Comic'];

  // ---------- Helpers ----------
  function getDepth() {
    var meta = document.querySelector('meta[name="bb-depth"]');
    var d = meta ? parseInt(meta.getAttribute('content'), 10) : 0;
    if (isNaN(d) || d < 0) d = 0;
    return d;
  }
  function computeHome() {
    var d = getDepth();
    if (d === 0) return 'index.html';
    return new Array(d + 1).join('../') + 'index.html';
  }
  function computeMusicPlayer() {
    var d = getDepth();
    var prefix = d === 0 ? '' : new Array(d + 1).join('../');
    return prefix + 'musique/player.html';
  }

  // ---------- Thème ----------
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem(LS_THEME, t); } catch (e) {}
  }
  function toggleTheme() {
    var cur = document.documentElement.getAttribute('data-theme') || 'light';
    applyTheme(cur === 'dark' ? 'light' : 'dark');
  }
  // Restauration immédiate (fallback si script head pas exécuté)
  try {
    var savedT = localStorage.getItem(LS_THEME);
    if (savedT && !document.documentElement.getAttribute('data-theme')) {
      document.documentElement.setAttribute('data-theme', savedT);
    }
  } catch (e) {}

  // ---------- Police ----------
  function applyFont(idx) {
    if (idx < 0 || idx >= FONTS.length) idx = 0;
    document.documentElement.style.setProperty('--font-app', FONTS[idx]);
    document.body.style.fontFamily = FONTS[idx];
    try { localStorage.setItem(LS_FONT, String(idx)); } catch (e) {}
    // Feedback visuel discret
    var btn = document.getElementById('btn-font');
    if (btn) btn.title = 'Police : ' + FONT_NAMES[idx];
  }
  function cycleFont() {
    var cur = 0;
    try { cur = parseInt(localStorage.getItem(LS_FONT), 10) || 0; } catch (e) {}
    var next = (cur + 1) % FONTS.length;
    applyFont(next);
  }
  // Restauration au boot
  try {
    var savedF = parseInt(localStorage.getItem(LS_FONT), 10);
    if (!isNaN(savedF)) applyFont(savedF);
  } catch (e) {}

  // ---------- Musique popup persistante ----------
  var musicHandle = null;
  function openMusicWindow() {
    var url = computeMusicPlayer();
    var features = 'width=460,height=620,resizable=yes,scrollbars=yes,status=no,menubar=no,toolbar=no,location=no';
    try {
      if (musicHandle && !musicHandle.closed) {
        musicHandle.focus();
        return;
      }
    } catch (e) {}
    musicHandle = window.open(url, 'bb_music_player', features);
    if (musicHandle) {
      try { musicHandle.focus(); } catch (e) {}
    }
  }

  // ---------- Délégation globale : SURVIT à menu.js innerHTML rewrite ----------
  document.addEventListener('click', function (e) {
    var target = e.target;
    if (!target || !target.closest) return;
    var btn = target.closest('#btn-music, #btn-font, #btn-home, #btn-theme, .music-cta');
    if (!btn) return;
    e.preventDefault();
    switch (btn.id) {
      case 'btn-music': openMusicWindow(); break;
      case 'btn-font':  cycleFont();        break;
      case 'btn-home':  window.location.href = computeHome(); break;
      case 'btn-theme': toggleTheme();      break;
      default:
        if (btn.classList && btn.classList.contains('music-cta')) {
          openMusicWindow();
        }
    }
  }, false);

  // ---------- LIGHTBOX ----------
  var lb, lbImg, lbInfo, lbList = [], lbIdx = 0;
  function buildLightbox() {
    if (lb) return;
    lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.innerHTML =
      '<button class="lb-close" aria-label="Fermer">&times;</button>' +
      '<button class="lb-prev"  aria-label="Précédent">&#9664;</button>' +
      '<button class="lb-next"  aria-label="Suivant">&#9654;</button>' +
      '<img alt="">' +
      '<div class="lb-info"></div>';
    document.body.appendChild(lb);
    lbImg = lb.querySelector('img');
    lbInfo = lb.querySelector('.lb-info');

    lb.addEventListener('click', function (ev) {
      if (ev.target === lb) closeLB();
      else if (ev.target.classList.contains('lb-close')) closeLB();
      else if (ev.target.classList.contains('lb-prev')) navLB(-1);
      else if (ev.target.classList.contains('lb-next')) navLB(1);
    });
  }
  function collectLB() {
    lbList = Array.prototype.slice.call(document.querySelectorAll('[data-lb-full]'));
  }
  function openLB(idx) {
    buildLightbox();
    collectLB();
    if (!lbList.length) return;
    lbIdx = Math.max(0, Math.min(idx, lbList.length - 1));
    showLB();
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeLB() {
    if (!lb) return;
    lb.classList.remove('open');
    document.body.style.overflow = '';
    lbImg.src = '';
  }
  function navLB(d) {
    if (!lbList.length) return;
    lbIdx = (lbIdx + d + lbList.length) % lbList.length;
    showLB();
  }
  function showLB() {
    var el = lbList[lbIdx];
    var full = el.getAttribute('data-lb-full');
    var name = el.getAttribute('data-lb-name') || '';
    var info = el.getAttribute('data-lb-info') || '';
    lbImg.src = full;
    lbImg.alt = name;
    lbImg.onload = function () {
      lbInfo.textContent = name + '  —  ' + lbImg.naturalWidth + ' × ' + lbImg.naturalHeight + ' px  ' + (info ? ('— ' + info) : '');
    };
    lbInfo.textContent = name + '  ' + (info ? ('— ' + info) : '');
  }
  // Binding global : clic sur tout élément data-lb-full
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var trig = t.closest('[data-lb-full]');
    if (!trig) return;
    collectLB();
    var idx = lbList.indexOf(trig);
    if (idx < 0) idx = 0;
    e.preventDefault();
    openLB(idx);
  });
  // Touches
  document.addEventListener('keydown', function (e) {
    if (!lb || !lb.classList.contains('open')) return;
    if (e.key === 'Escape')      closeLB();
    else if (e.key === 'ArrowLeft')  navLB(-1);
    else if (e.key === 'ArrowRight') navLB(1);
  });

  // Expose pour debug live test
  window.__bb = {
    openMusicWindow: openMusicWindow,
    cycleFont: cycleFont,
    toggleTheme: toggleTheme,
    computeHome: computeHome,
    computeMusicPlayer: computeMusicPlayer
  };
})();
