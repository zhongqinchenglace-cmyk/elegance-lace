/**
 * Elegance Lace — main.js
 * Mobile menu, lightbox, scroll animations, back-to-top, language dropdown, text marquee.
 */
(function () {
  'use strict';

  /* ===== MOBILE MENU ===== */
  window.toggleMenu = function () {
    document.getElementById('navLinks').classList.toggle('open');
  };
  window.closeMenu = function () {
    document.getElementById('navLinks').classList.remove('open');
  };

  /* ===== LIGHTBOX ===== */
  var lightboxImages = [];
  var lightboxIndex = 0;

  function showLightboxImage() {
    var img = document.getElementById('lightboxImg');
    img.src = lightboxImages[lightboxIndex].src;
    img.alt = lightboxImages[lightboxIndex].alt;
  }

  window.openLightbox = function (img) {
    var grid = img.closest('.gallery-grid');
    lightboxImages = Array.from(grid.querySelectorAll('img'));
    lightboxIndex = lightboxImages.indexOf(img);
    showLightboxImage();
    document.getElementById('lightbox').classList.add('active');
  };

  window.navigateLightbox = function (dir) {
    lightboxIndex = (lightboxIndex + dir + lightboxImages.length) % lightboxImages.length;
    showLightboxImage();
  };

  window.closeLightbox = function () {
    document.getElementById('lightbox').classList.remove('active');
  };

  document.addEventListener('keydown', function (e) {
    if (!document.getElementById('lightbox').classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
    if (e.key === 'ArrowRight') navigateLightbox(1);
  });

  /* ===== SCROLL ANIMATIONS ===== */
  var observer;

  window.observeFadeIns = function () {
    if (observer) observer.disconnect();
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in').forEach(function (el) {
      observer.observe(el);
    });
  };

  observeFadeIns();

  /* ===== BACK TO TOP ===== */
  var backTop = document.getElementById('backTop');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 500) {
      backTop.classList.add('visible');
    } else {
      backTop.classList.remove('visible');
    }
  });

  /* ===== LANGUAGE DROPDOWN ===== */
  function buildLangDropdown() {
    var container = document.getElementById('langDropdown');
    if (!container || typeof I18N === 'undefined') return;

    var currentLabel = I18N.LABELS[I18N.getLang()] || 'English';

    var trigger = document.createElement('button');
    trigger.className = 'lang-trigger';
    trigger.innerHTML = currentLabel + ' <span class="arrow">▼</span>';
    trigger.onclick = function (e) {
      e.stopPropagation();
      container.classList.toggle('open');
    };

    var options = document.createElement('div');
    options.className = 'lang-options';

    I18N.LANGUAGES.forEach(function (lang) {
      var opt = document.createElement('button');
      opt.className = 'lang-option';
      if (lang === I18N.getLang()) opt.classList.add('active');
      opt.textContent = I18N.LABELS[lang];
      opt.onclick = function () {
        I18N.setLang(lang);
        updateDropdownLabel();
        container.classList.remove('open');
      };
      options.appendChild(opt);
    });

    container.appendChild(trigger);
    container.appendChild(options);
  }

  function updateDropdownLabel() {
    var trigger = document.querySelector('.lang-trigger');
    if (trigger) {
      trigger.innerHTML = (I18N.LABELS[I18N.getLang()] || 'English') + ' <span class="arrow">▼</span>';
    }
    var opts = document.querySelectorAll('.lang-option');
    opts.forEach(function (o) { o.classList.remove('active'); });
  }

  buildLangDropdown();

  document.addEventListener('click', function () {
    var dd = document.getElementById('langDropdown');
    if (dd) dd.classList.remove('open');
  });

  window.updateLangDropdown = updateDropdownLabel;

  /* ===== CATEGORY MARQUEE BOXES ===== */
  function buildMarquee() {
    var track = document.getElementById('catMarquee');
    if (!track) return;

    var items = [
      { href: '#water-soluble', label: 'HZX · JX · SM · WS · SD', titleKey: 'cat1.title', title: 'Water‑Soluble Lace Edging' },
      { href: '#g-lace',       label: 'CM Series',                    titleKey: 'cat2.title', title: 'G‑Lace Fabric' },
      { href: '#non-stretch',  label: 'WT Series',                    titleKey: 'cat3.title', title: 'Non‑Stretch Lace' },
      { href: '#elastic',      label: 'TL · 4xxx Series',             titleKey: 'cat4.title', title: 'Elastic Lace' }
    ];

    function makeBox(item) {
      return '<a href="' + item.href + '" class="cat-marquee-box">' +
        '<span class="box-label">' + item.label + '</span>' +
        '<span class="box-title" data-i18n="' + item.titleKey + '">' + item.title + '</span>' +
        '</a>';
    }

    /* 3x for seamless loop */
    var html = '';
    for (var i = 0; i < 3; i++) {
      items.forEach(function (it) { html += makeBox(it); });
    }
    track.innerHTML = html;
  }

  buildMarquee();
})();
