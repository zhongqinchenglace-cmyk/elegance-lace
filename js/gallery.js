/**
 * Elegance Lace — gallery.js
 * Dynamically generates product image galleries (skips page_01 = title page).
 */
(function () {
  'use strict';

  var categories = [
    {
      id: 'water-soluble',
      folder: 'water-soluble',
      pages: 12,  /* page_01 is title page, start from page_02 */
      labels: [
        'HZX Series — 6 Styles',
        'JX Series 0001–0006',
        'JX Series 0007–0012',
        'Milk Silk Collection',
        'Milk Silk Collection',
        'SM027–SM031 · 0.9–1.2 cm',
        'SM032–SM038 · 1.2–2.6 cm',
        'WS120–WS124 & SM039–SM040',
        'SD001–SD002 & WS123–WS126',
        'SD003–SD008 · 1.5–4.6 cm',
        'WS095–WS100 (White) · 3.3–3.9 cm',
        'SD + WS Collection'
      ]
    },
    {
      id: 'g-lace',
      folder: 'g-lace',
      pages: 9,  /* page_01 = title page */
      labels: [
        'CM902–CM905 · 145–147 cm',
        'CM915–CM917 · 147–150 cm',
        'CM903–CM537 · 150–155 cm',
        'CM538–CM570 · 150 cm',
        'CM588–CM608 · 150 cm',
        'CM622–CM625 · 150 cm',
        'CM647–CM642 · 150 cm',
        'CM659–CM648 · 150 cm',
        'CM703–CM663 · 150 cm'
      ]
    },
    {
      id: 'non-stretch',
      folder: 'non-stretch',
      pages: 11,  /* page_01 = title page */
      labels: [
        'WT01003–WT01501 · 1.0–1.4 cm',
        'WT02001-1–WT02017 · 1.5–1.7 cm',
        'WT02014–WT02033 · 2.0 cm',
        'WT02009–WT02007 · 2.0 cm',
        'WT02025–WT02026GOOD · 2.1–2.2 cm',
        'WT02003–WT02023 · 2.3–2.5 cm',
        'WT03030–WT03026 · 2.5 cm',
        '544–WT03036 · 2.5–2.8 cm',
        'WT03033–WT03031 · 2.5–3.0 cm',
        'WT03048–WT03041 · 3.0 cm',
        'WT03009–WT03050 · 3.0–3.3 cm'
      ]
    },
    {
      id: 'elastic',
      folder: 'elastic',
      pages: 53,  /* page_01 = title page */
      labels: null
    }
  ];

  /* Elastic labels */
  categories[3].labels = [];
  for (var i = 1; i <= 53; i++) {
    categories[3].labels.push('Elastic Lace · Page ' + i);
  }

  window.renderGallery = function () {
    categories.forEach(function (cat) {
      var section = document.getElementById(cat.id);
      if (!section) return;
      var grid = section.querySelector('.gallery-grid');
      if (!grid) return;

      grid.innerHTML = '';

      for (var p = 0; p < cat.pages; p++) {
        /* Start from page_02 (skip page_01 = title) */
        var realPage = p + 2;
        var pageNum = String(realPage).padStart(2, '0');
        var src = 'images/' + cat.folder + '/page_' + pageNum + '.jpg';

        var label;
        if (cat.id === 'elastic') {
          label = 'Elastic Lace · Page ' + (p + 1);
        } else {
          label = cat.labels[p] || 'Page ' + (p + 1);
        }

        var item = document.createElement('div');
        item.className = 'gallery-item fade-in';

        var img = document.createElement('img');
        img.src = src;
        img.alt = label;
        img.loading = 'lazy';
        img.onclick = function () { openLightbox(this); };

        var cap = document.createElement('div');
        cap.className = 'item-label';
        cap.textContent = label;

        item.appendChild(img);
        item.appendChild(cap);
        grid.appendChild(item);
      }
    });
  };

  renderGallery();
})();
