/**
 * Elegance Lace — i18n.js
 * Multi-language support: EN / ZH / AR / FR / RU
 */
var I18N = (function () {
  'use strict';

  var LANGUAGES = ['en', 'zh', 'ar', 'fr', 'ru'];

  var LABELS = {
    en: 'English',
    zh: '中文',
    ar: 'العربية',
    fr: 'Français',
    ru: 'Русский'
  };

  var STRINGS = {
    /* Nav */
    'nav.categories':  { en:'Categories', zh:'产品分类', ar:'الفئات', fr:'Catégories', ru:'Категории' },
    'nav.waterSoluble':{ en:'Water‑Soluble', zh:'水溶蕾丝', ar:'دانتيل قابل للذوبان', fr:'Dentelle Hydrosoluble', ru:'Водорастворимое' },
    'nav.glace':       { en:'G‑Lace Fabric', zh:'G‑蕾丝面料', ar:'قماش دانتيل G', fr:'Tissu Dentelle G', ru:'Ткань G‑Lace' },
    'nav.nonStretch':  { en:'Non‑Stretch', zh:'无弹蕾丝', ar:'دانتيل غير مطاطي', fr:'Dentelle Non‑Extensible', ru:'Неэластичное' },
    'nav.elastic':     { en:'Elastic Lace', zh:'弹力蕾丝', ar:'دانتيل مطاطي', fr:'Dentelle Élastique', ru:'Эластичное кружево' },
    'nav.contact':     { en:'Contact', zh:'联系我们', ar:'اتصل بنا', fr:'Contact', ru:'Контакты' },

    /* Hero */
    'hero.subtitle':   { en:'Premium Lace Collection', zh:'精品蕾丝系列', ar:'مجموعة الدانتيل الفاخرة', fr:'Collection Dentelle Premium', ru:'Премиум коллекция кружева' },
    'hero.tagline':    { en:'Exquisite lace edging & fabric for apparel, lingerie, bridal, and haute couture. Wholesale supplier — worldwide shipping.', zh:'精品蕾丝花边与面料，适用于服装、内衣、婚纱及高级定制。批发供应，全球发货。', ar:'أقمشة وحواف دانتيل راقية للملابس والملابس الداخلية وفساتين الزفاف والأزياء الراقية. مورد بالجملة — شحن عالمي.', fr:'Dentelle et tissus raffinés pour prêt‑à‑porter, lingerie, mariage et haute couture. Fournisseur en gros — expédition mondiale.', ru:'Изысканное кружево и ткани для одежды, белья, свадебных и haute couture. Оптовый поставщик — доставка по всему миру.' },
    'hero.cta':        { en:'Explore Collection', zh:'浏览系列', ar:'استكشف المجموعة', fr:'Découvrir la Collection', ru:'Смотреть коллекцию' },

    /* Categories section */
    'cat.title':       { en:'Our Collections', zh:'我们的系列', ar:'مجموعاتنا', fr:'Nos Collections', ru:'Наши коллекции' },
    'cat.desc':        { en:'Four distinct lace categories, each crafted with precision', zh:'四大蕾丝品类，精工细作', ar:'أربع فئات متميزة من الدانتيل، كل منها مصنوع بدقة', fr:'Quatre catégories de dentelle, chacune façonnée avec précision', ru:'Четыре категории кружева, каждая выполнена с точностью' },

    /* Category card 1: Water-Soluble */
    'cat1.title':      { en:'Water‑Soluble Lace Edging', zh:'水溶蕾丝花边', ar:'حواف دانتيل قابل للذوبان', fr:'Bordure Dentelle Hydrosoluble', ru:'Водорастворимая кружевная окантовка' },
    'cat1.meta':       { en:'Milk silk · White & Apricot · 0.9–4.6 cm · 45+ designs', zh:'牛奶丝 · 白色 & 杏色 · 0.9–4.6 cm · 45+ 款', ar:'حرير الحليب · أبيض ومشمشي · 0.9–4.6 سم · 45+ تصميم', fr:'Soie de lait · Blanc & Abricot · 0,9–4,6 cm · 45+ modèles', ru:'Молочный шёлк · Белый и Абрикос · 0,9–4,6 см · 45+ дизайнов' },

    /* Category card 2: G-Lace */
    'cat2.title':      { en:'G‑Lace Fabric', zh:'G‑蕾丝面料', ar:'قماش دانتيل G', fr:'Tissu Dentelle G', ru:'Ткань G‑Lace' },
    'cat2.meta':       { en:'Nylon · Cotton · Polyester blends · 145–155 cm · 50+ designs', zh:'尼龙 · 棉 · 涤纶混纺 · 145–155 cm · 50+ 款', ar:'نايلون · قطن · بوليستر · 145–155 سم · 50+ تصميم', fr:'Nylon · Coton · Polyester · 145–155 cm · 50+ modèles', ru:'Нейлон · Хлопок · Полиэстер · 145–155 см · 50+ дизайнов' },

    /* Category card 3: Non-Stretch */
    'cat3.title':      { en:'Non‑Stretch Lace', zh:'无弹蕾丝', ar:'دانتيل غير مطاطي', fr:'Dentelle Non‑Extensible', ru:'Неэластичное кружево' },
    'cat3.meta':       { en:'100% Nylon · 1.0–3.3 cm · 60+ designs', zh:'100% 尼龙 · 1.0–3.3 cm · 60+ 款', ar:'100% نايلون · 1.0–3.3 سم · 60+ تصميم', fr:'100% Nylon · 1,0–3,3 cm · 60+ modèles', ru:'100% Нейлон · 1,0–3,3 см · 60+ дизайнов' },

    /* Category card 4: Elastic */
    'cat4.title':      { en:'Elastic Lace', zh:'弹力蕾丝', ar:'دانتيل مطاطي', fr:'Dentelle Élastique', ru:'Эластичное кружево' },
    'cat4.meta':       { en:'Nylon + Spandex · 1.0–2.5 cm · 110+ designs', zh:'尼龙 + 氨纶 · 1.0–2.5 cm · 110+ 款', ar:'نايلون + سباندكس · 1.0–2.5 سم · 110+ تصميم', fr:'Nylon + Spandex · 1,0–2,5 cm · 110+ modèles', ru:'Нейлон + Спандекс · 1,0–2,5 см · 110+ дизайнов' },

    /* Section 1: Water-Soluble detail */
    'sec1.title':      { en:'Water‑Soluble Lace Edging', zh:'水溶蕾丝花边', ar:'حواف دانتيل قابل للذوبان', fr:'Bordure Dentelle Hydrosoluble', ru:'Водорастворимая кружевная окантовка' },
    'sec1.desc':       { en:'Positioning water‑soluble lace in milk silk, available in White & Apricot', zh:'定位水溶蕾丝，牛奶丝材质，可选白色与杏色', ar:'دانتيل قابل للذوبان بالماء من حرير الحليب، متوفر بالأبيض والمشمشي', fr:'Dentelle hydrosoluble positionnable en soie de lait, disponible en Blanc & Abricot', ru:'Позиционируемое водорастворимое кружево из молочного шёлка, доступно в белом и абрикосовом цветах' },
    'sec1.hzx':        { en:'Milk silk · White · 6 styles', zh:'牛奶丝 · 白色 · 6 款', ar:'حرير الحليب · أبيض · 6 أنماط', fr:'Soie de lait · Blanc · 6 styles', ru:'Молочный шёлк · Белый · 6 стилей' },
    'sec1.jx':         { en:'Milk silk · White · 12 styles', zh:'牛奶丝 · 白色 · 12 款', ar:'حرير الحليب · أبيض · 12 نمط', fr:'Soie de lait · Blanc · 12 styles', ru:'Молочный шёлк · Белый · 12 стилей' },
    'sec1.sm':         { en:'Milk silk · White · 0.9–3.0 cm · 11 styles', zh:'牛奶丝 · 白色 · 0.9–3.0 cm · 11 款', ar:'حرير الحليب · أبيض · 0.9–3.0 سم · 11 نمط', fr:'Soie de lait · Blanc · 0,9–3,0 cm · 11 styles', ru:'Молочный шёлк · Белый · 0,9–3,0 см · 11 стилей' },
    'sec1.ws':         { en:'Milk silk · White & Apricot · 1.5–4.1 cm · 12 styles', zh:'牛奶丝 · 白色 & 杏色 · 1.5–4.1 cm · 12 款', ar:'حرير الحليب · أبيض ومشمشي · 1.5–4.1 سم · 12 نمط', fr:'Soie de lait · Blanc & Abricot · 1,5–4,1 cm · 12 styles', ru:'Молочный шёлк · Белый и Абрикос · 1,5–4,1 см · 12 стилей' },
    'sec1.sd':         { en:'Milk silk · White · 1.3–4.6 cm · 8 styles', zh:'牛奶丝 · 白色 · 1.3–4.6 cm · 8 款', ar:'حرير الحليب · أبيض · 1.3–4.6 سم · 8 أنماط', fr:'Soie de lait · Blanc · 1,3–4,6 cm · 8 styles', ru:'Молочный шёлк · Белый · 1,3–4,6 см · 8 стилей' },

    /* Section 2: G-Lace detail */
    'sec2.title':      { en:'G‑Lace Fabric', zh:'G‑蕾丝面料', ar:'قماش دانتيل G', fr:'Tissu Dentelle G', ru:'Ткань G‑Lace' },
    'sec2.desc':       { en:'Premium lace fabrics in nylon, cotton & polyester blends, 145–155 cm width', zh:'精品蕾丝面料，尼龙、棉与涤纶混纺，幅宽 145–155 cm', ar:'أقمشة دانتيل فاخرة من مزيج النايلون والقطن والبوليستر، عرض 145–155 سم', fr:'Tissus dentelle premium en mélanges nylon, coton & polyester, largeur 145–155 cm', ru:'Премиум кружевные ткани из смесей нейлона, хлопка и полиэстера, ширина 145–155 см' },
    'sec2.cm':         { en:'Nylon · Cotton · Polyester · Viscose · Acrylic blends · 50+ designs', zh:'尼龙 · 棉 · 涤纶 · 粘胶 · 腈纶混纺 · 50+ 款', ar:'نايلون · قطن · بوليستر · فيسكوز · أكريليك · 50+ تصميم', fr:'Nylon · Coton · Polyester · Viscose · Acrylique · 50+ modèles', ru:'Нейлон · Хлопок · Полиэстер · Вискоза · Акрил · 50+ дизайнов' },
    'sec2.width':      { en:'145–155 cm · Versatile for apparel & garment', zh:'145–155 cm · 适用于服装与成衣', ar:'145–155 سم · متعدد الاستخدامات للملابس', fr:'145–155 cm · Polyvalent pour l\'habillement', ru:'145–155 см · Универсально для одежды' },

    /* Section 3: Non-Stretch detail */
    'sec3.title':      { en:'Non‑Stretch Lace', zh:'无弹蕾丝', ar:'دانتيل غير مطاطي', fr:'Dentelle Non‑Extensible', ru:'Неэластичное кружево' },
    'sec3.desc':       { en:'100% Nylon non‑stretch lace trim, 1.0–3.3 cm widths', zh:'100% 尼龙无弹蕾丝边，宽度 1.0–3.3 cm', ar:'حواف دانتيل غير مطاطي 100% نايلون، عرض 1.0–3.3 سم', fr:'Bordure dentelle non‑extensible 100% nylon, largeur 1,0–3,3 cm', ru:'Неэластичная кружевная отделка 100% нейлон, ширина 1,0–3,3 см' },
    'sec3.wt':         { en:'100% Nylon · 1.0–3.3 cm · 60+ designs', zh:'100% 尼龙 · 1.0–3.3 cm · 60+ 款', ar:'100% نايلون · 1.0–3.3 سم · 60+ تصميم', fr:'100% Nylon · 1,0–3,3 cm · 60+ modèles', ru:'100% Нейлон · 1,0–3,3 см · 60+ дизайнов' },
    'sec3.material':   { en:'All nylon except WT02001-1 (Nylon/Polyester blend)', zh:'全尼龙，除 WT02001-1（尼龙/涤纶混纺）', ar:'جميعها نايلون باستثناء WT02001-1 (مزيج نايلون/بوليستر)', fr:'Tout nylon sauf WT02001-1 (mélange Nylon/Polyester)', ru:'Всё нейлон, кроме WT02001-1 (смесь нейлон/полиэстер)' },

    /* Section 4: Elastic detail */
    'sec4.title':      { en:'Elastic Lace', zh:'弹力蕾丝', ar:'دانتيل مطاطي', fr:'Dentelle Élastique', ru:'Эластичное кружево' },
    'sec4.desc':       { en:'Nylon + Spandex elastic lace, 1.0–2.5 cm widths, 110+ designs', zh:'尼龙 + 氨纶弹力蕾丝，宽度 1.0–2.5 cm，110+ 款', ar:'دانتيل مطاطي من النايلون والسباندكس، عرض 1.0–2.5 سم، 110+ تصميم', fr:'Dentelle élastique Nylon + Spandex, largeur 1,0–2,5 cm, 110+ modèles', ru:'Эластичное кружево нейлон + спандекс, ширина 1,0–2,5 см, 110+ дизайнов' },
    'sec4.tl':         { en:'Nylon + Spandex · 1.0–2.5 cm · 110+ designs', zh:'尼龙 + 氨纶 · 1.0–2.5 cm · 110+ 款', ar:'نايلون + سباندكس · 1.0–2.5 سم · 110+ تصميم', fr:'Nylon + Spandex · 1,0–2,5 cm · 110+ modèles', ru:'Нейлон + Спандекс · 1,0–2,5 см · 110+ дизайнов' },
    'sec4.material':   { en:'Nylon and spandex · Elastic & comfortable', zh:'尼龙与氨纶 · 弹性舒适', ar:'نايلون وسباندكس · مرن ومريح', fr:'Nylon et spandex · Élastique & confortable', ru:'Нейлон и спандекс · Эластичный и удобный' },

    /* Common labels */
    'label.allCodes':  { en:'All Codes', zh:'全部编号', ar:'جميع الرموز', fr:'Tous les Codes', ru:'Все коды' },
    'label.width':     { en:'Width', zh:'幅宽', ar:'العرض', fr:'Largeur', ru:'Ширина' },
    'label.material':  { en:'Material', zh:'材质', ar:'المادة', fr:'Matière', ru:'Материал' },
    'label.widthRange':{ en:'Width Range', zh:'宽度范围', ar:'نطاق العرض', fr:'Gamme de Largeurs', ru:'Диапазон ширин' },
    'label.page':      { en:'Page', zh:'页', ar:'صفحة', fr:'Page', ru:'Стр.' },

    /* Gallery */
    'gallery.waterSoluble.page':  { en:'Water‑Soluble Lace · Page ', zh:'水溶蕾丝 · 第', ar:'دانتيل قابل للذوبان · صفحة ', fr:'Dentelle Hydrosoluble · Page ', ru:'Водорастворимое кружево · Стр. ' },

    /* Contact */
    'contact.title':   { en:'Get in Touch', zh:'联系我们', ar:'تواصل معنا', fr:'Contactez‑nous', ru:'Свяжитесь с нами' },
    'contact.desc':    { en:'Wholesale inquiries welcome — worldwide shipping available', zh:'欢迎批发询价 — 全球发货', ar:'نرحب باستفسارات الجملة — شحن عالمي متاح', fr:'Demandes de gros bienvenues — expédition mondiale disponible', ru:'Приветствуем оптовые запросы — доставка по всему миру' },
    'contact.chat':    { en:'Chat with us', zh:'在线咨询', ar:'تحدث معنا', fr:'Discutez avec nous', ru:'Написать нам' },
    'contact.moq':     { en:'Minimum order quantities apply. Request our full catalog & price list.', zh:'起订量适用。索取完整目录与报价单。', ar:'تنطبق كميات الطلب الدنيا. اطلب كتالوجنا الكامل وقائمة الأسعار.', fr:'Quantités minimums applicables. Demandez notre catalogue complet & liste de prix.', ru:'Действуют минимальные объёмы заказа. Запросите полный каталог и прайс‑лист.' },

    /* Footer */
    'footer.text':     { en:'© 2026 Elegance Lace. All rights reserved.', zh:'© 2026 Elegance Lace. 版权所有。', ar:'© 2026 Elegance Lace. جميع الحقوق محفوظة.', fr:'© 2026 Elegance Lace. Tous droits réservés.', ru:'© 2026 Elegance Lace. Все права защищены.' },

    /* Meta */
    'meta.title':      { en:'Elegance Lace — Premium Lace Collection', zh:'Elegance Lace — 精品蕾丝系列', ar:'Elegance Lace — مجموعة الدانتيل الفاخرة', fr:'Elegance Lace — Collection Dentelle Premium', ru:'Elegance Lace — Премиум коллекция кружева' },
    'meta.desc':       { en:'Premium lace edging & fabric — water-soluble, G-lace, non-stretch, elastic. Wholesale supplier.', zh:'精品蕾丝花边与面料 — 水溶、G‑蕾丝、无弹、弹力。批发供应商。', ar:'حواف وأقمشة دانتيل فاخرة — قابل للذوبان، دانتيل G، غير مطاطي، مطاطي. مورد بالجملة.', fr:'Dentelle & tissus premium — hydrosoluble, dentelle G, non‑extensible, élastique. Fournisseur en gros.', ru:'Премиум кружево и ткани — водорастворимое, G‑lace, неэластичное, эластичное. Оптовый поставщик.' }
  };

  var currentLang = 'en';

  function detectLang() {
    try {
      var saved = localStorage.getItem('lace-lang');
      if (saved && LANGUAGES.indexOf(saved) !== -1) return saved;
    } catch (e) {}
    return 'en';
  }

  function t(key) {
    var entry = STRINGS[key];
    if (!entry) return key;
    return entry[currentLang] || entry.en || key;
  }

  function applyTranslations() {
    /* HTML elements with data-i18n */
    var els = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      var key = el.getAttribute('data-i18n');
      var val = t(key);
      if (val) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.placeholder = val;
        } else if (el.tagName === 'META') {
          el.content = val;
        } else {
          el.textContent = val;
        }
      }
    }

    /* Update lang/dir on html element */
    document.documentElement.lang = currentLang;

    /* Update language switcher */
    var btns = document.querySelectorAll('.lang-btn');
    for (var j = 0; j < btns.length; j++) {
      btns[j].classList.toggle('active', btns[j].getAttribute('data-lang') === currentLang);
    }
  }

  function setLang(lang) {
    if (LANGUAGES.indexOf(lang) === -1) return;
    currentLang = lang;
    try { localStorage.setItem('lace-lang', lang); } catch (e) {}

    applyTranslations();

    /* Re-render gallery with translated labels */
    if (typeof renderGallery === 'function') {
      renderGallery();
    }

    /* Update dropdown label */
    if (typeof updateLangDropdown === 'function') {
      updateLangDropdown();
    }

    /* Re-observe new fade-in elements */
    if (typeof observeFadeIns === 'function') {
      observeFadeIns();
    }
  }

  /* Init on DOM ready */
  function init() {
    currentLang = detectLang();
    applyTranslations();
  }

  return {
    init: init,
    t: t,
    setLang: setLang,
    getLang: function () { return currentLang; },
    LANGUAGES: LANGUAGES,
    LABELS: LABELS
  };
})();

/* Auto-init when DOM loads */
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', I18N.init);
} else {
  I18N.init();
}
