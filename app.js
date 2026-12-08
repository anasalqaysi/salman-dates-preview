/**
 * Salman Dates — Multi-Section Storefront Experience
 * Architecture mirrors Salla Twilight pages:
 * - Home (pages/index.twig): Hero, Categories, Taste Finder CTA, 4 Featured Items
 * - Catalog (pages/product/index.twig): All 8 varieties with Category Tabs & Sort
 * - About (pages/page-single.twig): Story & Cold-Chain Quality
 * - Taste Finder Modal (<salla-modal>): Interactive 3-step guided recommendation
 * - Product Detail & Slide-Over Cart Drawer
 */

const FREE_SHIPPING_THRESHOLD = 250;
const SHIPPING_FEE = 25;

const PRODUCTS = [
  {
    id: "sukkari-qassim",
    name: "سكري القصيم المفتّل — فاخر",
    subtitle: "القصيم • محصول الموسم الجديد",
    categories: ["qassim", "coffee"],
    featured: true,
    images: [
      "./images/studio/sukkari-luxury.jpg",
      "./images/selected/sukkari-box.webp",
      "./images/selected/date-closeup-studio.webp",
    ],
    sweetnessLabel: "●●●●○ (غنية)",
    textureLabel: "ليّن ورطب",
    pairing: "القهوة السعودية الشقراء",
    storage: "يُحفظ مبرداً (٢ – ٥ م°)",
    tasteProfile: {
      texture: "soft",
      sweetness: "rich",
      occasion: ["coffee", "hospitality"],
      reason: "يذوب بسهولة مع القهوة الشقراء بحلاوة كراميلية طبيعية وقوام رطب.",
    },
    weights: [
      { id: "500g", label: "500 جم", price: 65, hint: "تجربة أولى • يكفي ٤ جلسات قهوة" },
      { id: "1kg", label: "1 كجم", price: 115, hint: "الأكثر طلباً • يكفي ٨ – ١٠ جلسات قهوة", default: true },
      { id: "3kg", label: "3 كجم", price: 310, hint: "للمجلس والضيافة • توفير ١٠٪" },
    ],
  },
  {
    id: "khalas-ahsa",
    name: "خلاص الأحساء الملكي — مكنوز",
    subtitle: "الأحساء • مكنوز طري وفاخر",
    categories: ["coffee"],
    featured: true,
    images: [
      "./images/studio/khalas-luxury.jpg",
      "./images/selected/date-closeup-studio.webp",
    ],
    sweetnessLabel: "●●●○○ (متوازنة)",
    textureLabel: "متماسك ومكنوز",
    pairing: "القهوة السعودية المتوسطة والهيل",
    storage: "يُحفظ في مكان بارد أو مبرداً",
    tasteProfile: {
      texture: "packed",
      sweetness: "balanced",
      occasion: ["coffee", "hospitality"],
      reason: "حلاوة متوازنة غير لاذعة مع قوام مكنوز متماسك يناسب القهوة اليومية والمجالس.",
    },
    weights: [
      { id: "500g", label: "500 جم", price: 70, hint: "تجربة أولى • يكفي ٤ جلسات قهوة" },
      { id: "1kg", label: "1 كجم", price: 125, hint: "الأكثر طلباً • يكفي ٨ – ١٠ جلسات قهوة", default: true },
      { id: "3kg", label: "3 كجم", price: 340, hint: "للمجلس والعائلة • توفير ١٠٪" },
    ],
  },
  {
    id: "medjool-alula",
    name: "مجدول العُلا الملكي — جامبو",
    subtitle: "العُلا • حبة كبيرة فاخرة",
    categories: ["gifts"],
    featured: true,
    images: [
      "./images/studio/medjool-luxury.jpg",
      "./images/selected/date-closeup-studio.webp",
    ],
    sweetnessLabel: "●●●○○ (متوازنة)",
    textureLabel: "لحمي وناعم",
    pairing: "الإهداء الفاخر والضيافة الرسمية",
    storage: "يُحفظ مبرداً للحفاظ على طراوته",
    tasteProfile: {
      texture: "fleshy",
      sweetness: "balanced",
      occasion: ["gift", "hospitality"],
      reason: "حبة ملكية كبيرة وقوام لحمي غني وحلاوة لطيفة تجعله الخيار الأول للإهداء والضيافة.",
    },
    weights: [
      { id: "500g", label: "500 جم", price: 90, hint: "عبوة أنيقة • مثالية للتجربة أو الإهداء" },
      { id: "1kg", label: "1 كجم", price: 160, hint: "الأكثر طلباً • عبوة ضيافة فاخرة", default: true },
      { id: "3kg", label: "3 كجم", price: 430, hint: "للمناسبات والضيافة الكبرى • توفير ١٠٪" },
    ],
  },
  {
    id: "ajwa-madinah",
    name: "عجوة المدينة المنوّرة — عالية",
    subtitle: "المدينة المنوّرة • مزارع العالية",
    categories: ["madinah", "gifts"],
    featured: true,
    images: [
      "./images/studio/ajwa-luxury.png",
      "./images/selected/date-closeup-studio.webp",
    ],
    sweetnessLabel: "●●○○○ (خفيفة)",
    textureLabel: "متماسك وناعم",
    pairing: "الفطور الصباحي والإهداء المبارك",
    storage: "يُحفظ في مكان بارد وجاف",
    tasteProfile: {
      texture: "packed",
      sweetness: "mild",
      occasion: ["gift", "coffee"],
      reason: "عجوة العالية الأصلية بحلاوة خفيفة ناعمة وقيمة غذائية عالية، مثالية للإهداء والصباح.",
    },
    weights: [
      { id: "500g", label: "500 جم", price: 85, hint: "عبوة فاخرة • مناسبة للاستخدام اليومي" },
      { id: "1kg", label: "1 كجم", price: 155, hint: "الأكثر طلباً • عبوة إهداء أنيقة", default: true },
      { id: "3kg", label: "3 كجم", price: 420, hint: "للعائلة والمناسبات • توفير ١٠٪" },
    ],
  },
  {
    id: "sagai-qassim",
    name: "صقعي القصيم الفاخر",
    subtitle: "القصيم • ثنائي اللون والطعم",
    categories: ["qassim", "gifts"],
    featured: false,
    images: [
      "./images/studio/sagai-luxury.png",
      "./images/selected/date-closeup-studio.webp",
    ],
    sweetnessLabel: "●●●○○ (متوازنة)",
    textureLabel: "متماسك ومقرمش قليلاً",
    pairing: "القهوة السعودية والمجالس",
    storage: "يُحفظ في مكان بارد أو مبرداً",
    tasteProfile: {
      texture: "packed",
      sweetness: "balanced",
      occasion: ["hospitality", "gift"],
      reason: "يجمع بين قرمشة التاج الذهبي وطراوة الجسم البني — صنف ضيافة مميز يرضي الجميع.",
    },
    weights: [
      { id: "500g", label: "500 جم", price: 65, hint: "تجربة أولى • يكفي ٤ جلسات قهوة" },
      { id: "1kg", label: "1 كجم", price: 120, hint: "الأكثر طلباً • يكفي ٨ – ١٠ جلسات قهوة", default: true },
      { id: "3kg", label: "3 كجم", price: 325, hint: "للمجلس والضيافة • توفير ١٠٪" },
    ],
  },
  {
    id: "mabroom-madinah",
    name: "مبروم المدينة الفاخر",
    subtitle: "المدينة المنوّرة • حبة طويلة ممشوقة",
    categories: ["madinah", "gifts"],
    featured: false,
    images: [
      "./images/studio/mabroom-luxury.png",
      "./images/selected/date-closeup-studio.webp",
    ],
    sweetnessLabel: "●●○○○ (خفيفة)",
    textureLabel: "لحمي ومتماسك",
    pairing: "القهوة العربية الخفيفة والهدايا",
    storage: "يُحفظ في مكان بارد وجاف",
    tasteProfile: {
      texture: "fleshy",
      sweetness: "mild",
      occasion: ["gift", "coffee"],
      reason: "قوام مطاطي لطيف وحلاوة هادئة لا تثقل على الذوق مع شكل أنيق للضيافة.",
    },
    weights: [
      { id: "500g", label: "500 جم", price: 75, hint: "تجربة أولى • عبوة أنيقة" },
      { id: "1kg", label: "1 كجم", price: 135, hint: "الأكثر طلباً • للضيافة والإهداء", default: true },
      { id: "3kg", label: "3 كجم", price: 365, hint: "للعائلة والمجالس • توفير ١٠٪" },
    ],
  },
  {
    id: "safawi-madinah",
    name: "صفاوي المدينة المنوّرة",
    subtitle: "المدينة المنوّرة • داكن وطري",
    categories: ["madinah", "coffee"],
    featured: false,
    images: [
      "./images/studio/safawi-luxury.png",
      "./images/selected/date-closeup-studio.webp",
    ],
    sweetnessLabel: "●●●●○ (غنية)",
    textureLabel: "لحمي وناعم",
    pairing: "القهوة الداكنة والضيافة اليومية",
    storage: "يُحفظ مبرداً للحفاظ على ليونته",
    tasteProfile: {
      texture: "fleshy",
      sweetness: "rich",
      occasion: ["coffee", "hospitality"],
      reason: "نكهة غنية وقوام طري يشبه العجوة بحلاوة أعلى قليلاً وحبة ممتلئة.",
    },
    weights: [
      { id: "500g", label: "500 جم", price: 60, hint: "تجربة أولى • يكفي ٤ جلسات قهوة" },
      { id: "1kg", label: "1 كجم", price: 110, hint: "الأكثر طلباً • مثالي للاستخدام اليومي", default: true },
      { id: "3kg", label: "3 كجم", price: 295, hint: "للعائلة والمجلس • توفير ١٠٪" },
    ],
  },
  {
    id: "nabtat-ali",
    name: "نبتة علي — فاخر",
    subtitle: "القصيم • حبة مستديرة ونكهة أصيلة",
    categories: ["qassim", "coffee"],
    featured: false,
    images: [
      "./images/studio/nabtat-ali-luxury.png",
      "./images/selected/date-closeup-studio.webp",
    ],
    sweetnessLabel: "●●●○○ (متوازنة)",
    textureLabel: "ليّن ورطب",
    pairing: "القهوة السعودية اليومية",
    storage: "يُحفظ مبرداً (٢ – ٥ م°)",
    tasteProfile: {
      texture: "soft",
      sweetness: "balanced",
      occasion: ["coffee", "hospitality"],
      reason: "طعم نجد الأصيل بحلاوة موزونة وقوام طري ممتع لا يُملّ منه مع القهوة اليومية.",
    },
    weights: [
      { id: "500g", label: "500 جم", price: 65, hint: "تجربة أولى • يكفي ٤ جلسات قهوة" },
      { id: "1kg", label: "1 كجم", price: 120, hint: "الأكثر طلباً • يكفي ٨ – ١٠ جلسات قهوة", default: true },
      { id: "3kg", label: "3 كجم", price: 325, hint: "للمجلس والعائلة • توفير ١٠٪" },
    ],
  },
  {
    id: "box-majlis-hospitality",
    name: "بوكس ضيافة المجلس الفاخر (٢ كجم)",
    subtitle: "بوكس ضيافة • سكري القصيم + خلاص الأحساء",
    categories: ["boxes", "gifts"],
    featured: false,
    images: [
      "./images/studio/box-majlis.jpg",
      "./images/studio/sukkari-luxury.jpg",
      "./images/studio/khalas-luxury.jpg",
    ],
    sweetnessLabel: "●●●○○ (متوازنة)",
    textureLabel: "تشكيلة رطب ومكنوز",
    pairing: "المجالس والقهوة السعودية",
    storage: "يُحفظ مبرداً (٢ – ٥ م°)",
    tasteProfile: {
      texture: "soft",
      sweetness: "balanced",
      occasion: ["hospitality", "gift"],
      reason: "تشكيلة مجلس متكاملة تجمع سكري القصيم المفتّل وخلاص الأحساء الملكي في عبوة ضيافة فاخرة ومبرّدة.",
    },
    weights: [
      { id: "2kg", label: "بوكس ٢ كجم", price: 245, hint: "يكفي ٨ – ١٠ ضيوف • عبوة ضيافة فاخرة", default: true },
    ],
  },
  {
    id: "box-salman-royal-gift",
    name: "بوكس إهداء سلمان الملكي (١.٥ كجم)",
    subtitle: "إهداء ملكي • مجدول العُلا + عجوة + مبروم",
    categories: ["boxes", "gifts"],
    featured: false,
    images: [
      "./images/studio/box-royal-gift.jpg",
      "./images/studio/medjool-luxury.jpg",
      "./images/studio/ajwa-luxury.png",
    ],
    sweetnessLabel: "●●●○○ (راقية وهادئة)",
    textureLabel: "تشكيلة ملكية منتقاة",
    pairing: "الإهداء الرسمي والمناسبات",
    storage: "يُحفظ في مكان بارد أو مبرداً",
    tasteProfile: {
      texture: "fleshy",
      sweetness: "balanced",
      occasion: ["gift", "hospitality"],
      reason: "أفخر أصناف الإهداء مع تغليف هدايا فاخر وبطاقة إهداء مطبوعة بدون إظهار السعر.",
    },
    weights: [
      { id: "1.5kg", label: "بوكس ١.٥ كجم", price: 265, hint: "شامل تغليف الهدايا وبطاقة الإهداء", default: true },
    ],
  },
  {
    id: "box-kingdom-tasting",
    name: "بوكس تذوق محاصيل المملكة (٤ أصناف — ١ كجم)",
    subtitle: "٤ أصناف × ٢٥٠ جم • سكري، خلاص، عجوة، صقعي",
    categories: ["boxes", "coffee"],
    featured: false,
    images: [
      "./images/studio/box-tasting-four.jpg",
      "./images/studio/sagai-luxury.png",
      "./images/studio/sukkari-luxury.jpg",
    ],
    sweetnessLabel: "●●●○○ (متنوعة)",
    textureLabel: "٤ قوامات مختلفة للتذوق",
    pairing: "اكتشاف الذوق مع القهوة",
    storage: "يُحفظ مبرداً (٢ – ٥ م°)",
    tasteProfile: {
      texture: "packed",
      sweetness: "balanced",
      occasion: ["coffee", "gift"],
      reason: "تجربة تذوق متوازنة تضم ٤ أصناف مختارة لاكتشاف ذوقك المفضل مع القهوة السعودية.",
    },
    weights: [
      { id: "1kg", label: "بوكس ١ كجم (٤ أصناف)", price: 155, hint: "مثالي للتجربة الأولى أو الإهداء اللطيف", default: true },
    ],
  },
  {
    id: "box-daily-coffee",
    name: "بوكس القهوة السعودية اليومي (١.٥ كجم)",
    subtitle: "رفيق القهوة • سكري + نبتة علي + خلاص",
    categories: ["boxes", "coffee"],
    featured: false,
    images: [
      "./images/studio/box-daily-coffee.jpg",
      "./images/studio/khalas-luxury.jpg",
      "./images/studio/nabtat-ali-luxury.png",
    ],
    sweetnessLabel: "●●●○○ (موزونة مع القهوة)",
    textureLabel: "رطب ومكنوز عملي",
    pairing: "القهوة السعودية الصباحية والمسائية",
    storage: "يُحفظ مبرداً (٢ – ٥ م°)",
    tasteProfile: {
      texture: "soft",
      sweetness: "balanced",
      occasion: ["coffee", "hospitality"],
      reason: "يجمع سكري القصيم الرطب ونبتة علي وخلاص الأحساء المكنوز بتغليف عملي يحفظ الطراوة.",
    },
    weights: [
      { id: "1.5kg", label: "بوكس ١.٥ كجم", price: 185, hint: "توفير عملي للقهوة اليومية", default: true },
    ],
  },
];

const CATEGORY_META = {
  all: { title: "جميع المحاصيل والبوكسات", sub: "٨ أصناف منتقاة + ٤ بوكسات ضيافة وإهداء مع ملف تذوق واضح لكل صنف" },
  boxes: { title: "بوكسات وهدايا سلمان", sub: "بوكسات ضيافة وإهداء وتذوق جاهزة بتغليف أنيق وبطاقة إهداء بدون إظهار السعر" },
  qassim: { title: "تمور القصيم", sub: "أصناف القصيم الأصيلة — سكري مفتّل، صقعي فاخر، ونبتة علي" },
  madinah: { title: "تمور المدينة المنوّرة", sub: "عجوة العالية المباركة، مبروم المدينة، وصفاوي طري" },
  coffee: { title: "مع القهوة اليومية", sub: "أصناف وبوكسات موزونة الحلاوة تليق بقهوتك الصباحية والمسائية" },
  gifts: { title: "للإهداء والضيافة", sub: "أفخر الأصناف الملكية وبوكسات الهدايا المناسبة للمجالس والمناسبات الخاصة" },
};

const WIZARD_STEPS = [
  {
    key: "texture",
    title: "ما درجة الطراوة التي تفضّلها في التمر؟",
    desc: "اختر القوام والطراوة الأقرب لذوقك عند التذوق",
    options: [
      { value: "soft", label: "ليّن ورطب", hint: "يذوب بسهولة مع القهوة (مثل السكري ونبتة علي)" },
      { value: "packed", label: "متماسك ومكنوز", hint: "قوام ثابت وموزون بدون طراوة زائدة (مثل الخلاص والعجوة)" },
      { value: "fleshy", label: "لحمي وناعم", hint: "حبة ممتلئة بقوام غني وناعم (مثل المجدول والمبروم)" },
    ],
  },
  {
    key: "sweetness",
    title: "ما مستوى الحلاوة المناسب لك؟",
    desc: "آخر خطوة لنرشّح لك الصنف المثالي لذوقك",
    options: [
      { value: "mild", label: "حلاوة خفيفة وهادئة", hint: "مناسبة لمن يفضل طعماً لطيفاً غير سكري" },
      { value: "balanced", label: "حلاوة متوازنة", hint: "الاختيار الأوسط المحبوب لدى أغلب عشاق التمر" },
      { value: "rich", label: "حلاوة غنية وكراميلية", hint: "تبرز بقوة بجانب القهوة السعودية الشقراء" },
    ],
  },
];

// State
const state = {
  view: "home",
  category: "all",
  sort: "featured",
  wizardStep: 0, // 0, 1 = questions (الطراوة والحلاوة); 2 = result
  finder: { texture: null, sweetness: null },
  selectedWeights: Object.fromEntries(
    PRODUCTS.map((p) => [p.id, (p.weights.find((w) => w.default) || p.weights[0]).id])
  ),
  cart: [{ productId: "sukkari-qassim", weightId: "1kg", qty: 1 }],
  giftNote: "",
};

// DOM Elements
const featuredProductsGrid = document.getElementById("featuredProductsGrid");
const homeBoxesGrid = document.getElementById("homeBoxesGrid");
const catalogProductsGrid = document.getElementById("catalogProductsGrid");
const catalogHeading = document.getElementById("catalogHeading");
const catalogSub = document.getElementById("catalogSub");
const catalogSort = document.getElementById("catalogSort");
const headerCartCount = document.getElementById("headerCartCount");
const finderBackdrop = document.getElementById("finderBackdrop");
const wizardStepLabel = document.getElementById("wizardStepLabel");
const wizardProgressFill = document.getElementById("wizardProgressFill");
const wizardBody = document.getElementById("wizardBody");
const pdpBackdrop = document.getElementById("pdpBackdrop");
const pdpContent = document.getElementById("pdpContent");
const pdpBreadcrumb = document.getElementById("pdpBreadcrumb");
const cartBackdrop = document.getElementById("cartBackdrop");
const cartItemsContainer = document.getElementById("cartItemsContainer");
const cartFooter = document.getElementById("cartFooter");
const drawerCountLabel = document.getElementById("drawerCountLabel");
const shippingMsg = document.getElementById("shippingMsg");
const shippingFill = document.getElementById("shippingFill");
const shippingTrack = document.getElementById("shippingTrack");
const checkoutBackdrop = document.getElementById("checkoutBackdrop");
const checkoutSummary = document.getElementById("checkoutSummary");
const toastEl = document.getElementById("toast");

let toastTimer = null;

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2400);
}

function getProduct(id) {
  return PRODUCTS.find((p) => p.id === id);
}

function getWeight(product, weightId) {
  return product.weights.find((w) => w.id === weightId) || product.weights.find((w) => w.default) || product.weights[0];
}

// ==========================================
// 1. Multi-Page View Navigation (Home / Catalog / About)
// ==========================================
function navigateTo(view, category = null) {
  state.view = view;
  if (category) state.category = category;

  document.querySelectorAll(".page-view").forEach((el) => {
    const active = el.id === `view-${view}`;
    el.hidden = !active;
    el.classList.toggle("is-active", active);
  });

  document.querySelectorAll("[data-nav-view]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.navView === view);
  });

  if (view === "catalog") {
    renderCatalog();
  } else if (view === "home") {
    renderFeatured();
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ==========================================
// 2. Product Card Renderer (Clean Editorial Card — Swipeable on Home, 2-Col Grid on Catalog)
// ==========================================
function productCardMarkup(p, variant = "compact") {
  const activeWId = state.selectedWeights[p.id];
  const activeW = getWeight(p, activeWId);

  if (variant === "compact") {
    return `
      <article class="product-card is-compact">
        <div class="card-media-wrap">
          <button type="button" class="card-media-btn" data-open-pdp="${p.id}" aria-label="عرض تفاصيل ${p.name}">
            <img src="${p.images[0]}" alt="${p.name}" loading="lazy" />
          </button>
          <button type="button" class="card-quick-fab" data-quick-add="${p.id}" aria-label="إضافة سريعة ${p.name}">+</button>
        </div>

        <div class="compact-meta">
          <span class="compact-tag">${p.textureLabel}</span>
          <button type="button" class="card-title-btn" data-open-pdp="${p.id}">${p.name}</button>
          <div class="compact-bottom">
            <span class="card-price">${activeW.price} ر.س</span>
            <span class="compact-weight">${activeW.label}</span>
          </div>
        </div>
      </article>
    `;
  }

  return `
    <article class="product-card">
      <button type="button" class="card-media-btn" data-open-pdp="${p.id}" aria-label="عرض تفاصيل ${p.name}">
        <img src="${p.images[0]}" alt="${p.name}" loading="lazy" />
      </button>

      <div class="card-head">
        <div>
          <button type="button" class="card-title-btn" data-open-pdp="${p.id}">${p.name}</button>
          <div class="card-origin">${p.subtitle}</div>
        </div>
        <span class="card-price">${activeW.price} ر.س</span>
      </div>

      <div class="taste-strip">
        <span class="taste-sweet">الحلاوة: ${p.sweetnessLabel}</span>
        <span class="taste-texture">القوام: ${p.textureLabel}</span>
      </div>

      <div class="card-controls">
        <div class="weight-pills" role="group" aria-label="اختيار الوزن">
          ${p.weights
      .map(
        (w) => `
            <button
              type="button"
              class="weight-pill ${w.id === activeWId ? "is-active" : ""}"
              data-select-weight="${p.id}:${w.id}"
            >${w.label}</button>`
      )
      .join("")}
        </div>
        <button type="button" class="quick-add-btn" data-quick-add="${p.id}">+ إضافة سريعة</button>
      </div>
    </article>
  `;
}

function renderFeatured() {
  const featured = PRODUCTS.filter((p) => p.featured);
  featuredProductsGrid.innerHTML = featured.map((p) => productCardMarkup(p, "compact")).join("");

  if (homeBoxesGrid) {
    const boxes = PRODUCTS.filter((p) => p.categories.includes("boxes"));
    homeBoxesGrid.innerHTML = boxes.map((p) => productCardMarkup(p, "compact")).join("");
  }
}

function renderCatalog() {
  const meta = CATEGORY_META[state.category] || CATEGORY_META.all;
  catalogHeading.textContent = meta.title;
  catalogSub.textContent = meta.sub;

  document.querySelectorAll("[data-cat-tab]").forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.catTab === state.category);
  });

  let list =
    state.category === "all"
      ? [...PRODUCTS]
      : PRODUCTS.filter((p) => p.categories.includes(state.category));

  if (state.sort === "price-asc") {
    list.sort((a, b) => getWeight(a, state.selectedWeights[a.id]).price - getWeight(b, state.selectedWeights[b.id]).price);
  } else if (state.sort === "price-desc") {
    list.sort((a, b) => getWeight(b, state.selectedWeights[b.id]).price - getWeight(a, state.selectedWeights[a.id]).price);
  }

  catalogProductsGrid.innerHTML = list.map((p) => productCardMarkup(p, "compact")).join("");
}

// ==========================================
// 3. Step-by-Step Interactive Taste Finder Modal
// ==========================================
function openFinder() {
  state.wizardStep = 0;
  state.finder = { texture: null, sweetness: null };
  renderWizard();
  finderBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeFinder() {
  finderBackdrop.hidden = true;
  document.body.style.overflow = "";
}

function scoreProduct(product) {
  let score = 40;
  if (product.tasteProfile.texture === state.finder.texture) score += 34;
  if (product.tasteProfile.sweetness === state.finder.sweetness) score += 24;
  return Math.min(score, 98);
}

function renderWizard() {
  if (state.wizardStep < WIZARD_STEPS.length) {
    const step = WIZARD_STEPS[state.wizardStep];
    const pct = Math.round(((state.wizardStep + 1) / WIZARD_STEPS.length) * 100);
    wizardStepLabel.textContent = `مكتشف الذوق • الخطوة ${state.wizardStep + 1} من ${WIZARD_STEPS.length}`;
    wizardProgressFill.style.width = `${pct}%`;

    wizardBody.innerHTML = `
      <div class="wizard-question">
        <h2 id="wizardTitle">${step.title}</h2>
        <p>${step.desc}</p>
      </div>
      <div class="wizard-options">
        ${step.options
        .map(
          (opt) => `
          <button
            type="button"
            class="wizard-option-btn ${state.finder[step.key] === opt.value ? "is-selected" : ""}"
            data-wizard-pick="${step.key}:${opt.value}"
          >
            <div>
              <strong>${opt.label}</strong>
              <small>${opt.hint}</small>
            </div>
            <span aria-hidden="true">←</span>
          </button>`
        )
        .join("")}
      </div>
      <div class="wizard-foot">
        ${state.wizardStep > 0
        ? `<button type="button" class="btn btn-secondary btn-sm" id="wizardBackBtn">→ السابق</button>`
        : `<span></span>`
      }
        <span class="card-origin">اضغط اختيارك للانتقال تلقائياً</span>
      </div>
    `;
    return;
  }

  // Final Step: Recommendation Result
  wizardStepLabel.textContent = "مكتشف الذوق • توصيتنا لك";
  wizardProgressFill.style.width = "100%";

  const ranked = [...PRODUCTS]
    .map((p) => ({ product: p, score: scoreProduct(p) }))
    .sort((a, b) => b.score - a.score);
  const best = ranked[0];
  const defW = getWeight(best.product, state.selectedWeights[best.product.id]);

  wizardBody.innerHTML = `
    <div class="wizard-question">
      <span class="eyebrow">تطابق ${best.score}٪ مع ذوقك</span>
      <h2 id="wizardTitle">أنسب تمر لك اليوم</h2>
    </div>
    <div class="wizard-result-card">
      <img src="${best.product.images[0]}" alt="${best.product.name}" class="wizard-result-img" />
      <div class="wizard-result-info">
        <h3>${best.product.name}</h3>
        <p>${best.product.tasteProfile.reason}</p>
        <div class="taste-strip">
          <span class="taste-sweet">الحلاوة: ${best.product.sweetnessLabel}</span>
          <span class="taste-texture">القوام: ${best.product.textureLabel}</span>
        </div>
      </div>
    </div>
    <div class="result-actions">
      <button type="button" class="btn btn-primary full-width" data-wizard-add="${best.product.id}">إضافة للسلة (${defW.price} ر.س)</button>
      <button type="button" class="btn btn-secondary full-width" data-wizard-pdp="${best.product.id}">تفاصيل الصنف</button>
    </div>
    <div class="wizard-foot">
      <button type="button" class="text-link-btn" id="wizardRestartBtn">إعادة الاختبار ↺</button>
      <button type="button" class="text-link-btn" data-wizard-catalog>تصفح كل المحاصيل ←</button>
    </div>
  `;
}

// ==========================================
// 4. Sensory Product Detail Modal
// ==========================================
let currentPdpState = { productId: null, weightId: "1kg", qty: 1, imgIndex: 0 };

function openPdp(productId) {
  const product = getProduct(productId);
  if (!product) return;
  currentPdpState = {
    productId,
    weightId: state.selectedWeights[productId] || "1kg",
    qty: 1,
    imgIndex: 0,
  };
  pdpBreadcrumb.textContent = `المحاصيل  /  ${product.name}`;
  renderPdp();
  pdpBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
}

function renderPdp() {
  const p = getProduct(currentPdpState.productId);
  const activeW = getWeight(p, currentPdpState.weightId);
  const total = activeW.price * currentPdpState.qty;

  pdpContent.innerHTML = `
    <div>
      <img src="${p.images[currentPdpState.imgIndex]}" alt="${p.name}" class="pdp-main-img" />
      <div class="pdp-thumbs">
        ${p.images
      .map(
        (img, idx) => `
          <button type="button" class="pdp-thumb ${idx === currentPdpState.imgIndex ? "is-active" : ""}" data-pdp-img="${idx}">
            <img src="${img}" alt="صورة ${idx + 1}" />
          </button>`
      )
      .join("")}
      </div>
    </div>

    <div class="pdp-details">
      <div>
        <span class="eyebrow">${p.subtitle}</span>
        <h2 id="pdpTitle">${p.name}</h2>
      </div>

      <div class="pdp-price-line">
        <span class="pdp-price">${activeW.price} ر.س</span>
        <span class="card-origin">شامل الضريبة • متوفر للشحن المبرّد</span>
      </div>

      <div class="flavor-box">
        <h4>ملف التذوق</h4>
        <div class="flavor-row"><span>مستوى الحلاوة</span><strong>${p.sweetnessLabel}</strong></div>
        <div class="flavor-row"><span>القوام والملمس</span><strong>${p.textureLabel}</strong></div>
        <div class="flavor-row"><span>التوافق المثالي</span><strong>${p.pairing}</strong></div>
        <div class="flavor-row"><span>الحفظ والتخزين</span><strong>${p.storage}</strong></div>
      </div>

      <div class="pdp-weight-list">
        ${p.weights
      .map(
        (w) => `
          <button type="button" class="pdp-weight-card ${w.id === currentPdpState.weightId ? "is-active" : ""}" data-pdp-weight="${w.id}">
            <div>
              <strong>${w.label}</strong>
              <small>${w.hint}</small>
            </div>
            <strong>${w.price} ر.س</strong>
          </button>`
      )
      .join("")}
      </div>

      <div class="pdp-actions-bar">
        <div class="qty-control">
          <button type="button" data-pdp-qty="-1" aria-label="إنقاص الكمية">−</button>
          <span>${currentPdpState.qty}</span>
          <button type="button" data-pdp-qty="1" aria-label="زيادة الكمية">+</button>
        </div>
        <button type="button" class="btn btn-primary full-width" id="pdpAddBtn">
          إضافة للسلة — ${total} ر.س
        </button>
      </div>
    </div>
  `;
}

function closePdp() {
  pdpBackdrop.hidden = true;
  document.body.style.overflow = "";
}

// ==========================================
// 5. Slide-Over Cart Drawer
// ==========================================
function addToCart(productId, weightId, qty = 1) {
  const existing = state.cart.find((i) => i.productId === productId && i.weightId === weightId);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({ productId, weightId, qty });
  }
  const p = getProduct(productId);
  const w = getWeight(p, weightId);
  renderCart();
  showToast(`تمت إضافة ${p.name} (${w.label}) إلى السلة`);
}

function getCartTotals() {
  const count = state.cart.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = state.cart.reduce((sum, i) => {
    const p = getProduct(i.productId);
    const w = getWeight(p, i.weightId);
    return sum + w.price * i.qty;
  }, 0);
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const hasFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shipping = subtotal === 0 || hasFreeShipping ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;
  const percent = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  return { count, subtotal, remaining, hasFreeShipping, shipping, total, percent };
}

function renderCart() {
  const totals = getCartTotals();
  headerCartCount.textContent = totals.count;
  drawerCountLabel.textContent = `(${totals.count})`;

  if (totals.subtotal === 0) {
    shippingMsg.textContent = `شحن مبرّد مجاني للطلبات فوق ${FREE_SHIPPING_THRESHOLD} ر.س`;
  } else if (totals.hasFreeShipping) {
    shippingMsg.textContent = "تهانينا — حصلت على شحن مبرّد مجاني لطلبك";
  } else {
    shippingMsg.textContent = `أضف ${totals.remaining} ر.س إضافية للحصول على شحن مبرّد مجاني`;
  }
  shippingFill.style.width = `${totals.percent}%`;
  shippingTrack.setAttribute("aria-valuenow", String(totals.percent));

  if (state.cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="empty-cart">
        <p>سلّتك فارغة حالياً — جرّب مكتشف الذوق لاختيار محصولك المثالي.</p>
      </div>
    `;
    cartFooter.innerHTML = "";
    return;
  }

  cartItemsContainer.innerHTML =
    state.cart
      .map((item, idx) => {
        const p = getProduct(item.productId);
        const w = getWeight(p, item.weightId);
        return `
          <div class="cart-item">
            <img src="${p.images[0]}" alt="${p.name}" />
            <div class="cart-item-info">
              <div class="cart-item-title">${p.name}</div>
              <div class="cart-item-meta">الوزن: ${w.label} • ${p.textureLabel}</div>
              <div class="cart-item-bottom">
                <div class="qty-control">
                  <button type="button" data-cart-qty="${idx}:-1" aria-label="إنقاص">−</button>
                  <span>${item.qty}</span>
                  <button type="button" data-cart-qty="${idx}:1" aria-label="زيادة">+</button>
                </div>
                <strong>${w.price * item.qty} ر.س</strong>
              </div>
            </div>
          </div>
        `;
      })
      .join("") +
    `
      <div class="gift-note-box">
        <label for="giftNoteInput">بطاقة إهداء (اختياري)</label>
        <textarea id="giftNoteInput" placeholder="اكتب عبارتك هنا لنطبعها على بطاقة فاخرة بدون إظهار السعر...">${state.giftNote}</textarea>
      </div>
    `;

  cartFooter.innerHTML = `
    <div class="summary-row"><span>المجموع الفرعي</span><span>${totals.subtotal} ر.س</span></div>
    <div class="summary-row"><span>الشحن المبرّد</span><span>${totals.hasFreeShipping ? "مجاني" : `${totals.shipping} ر.س`}</span></div>
    <div class="summary-row is-total"><span>الإجمالي (شامل الضريبة)</span><span>${totals.total} ر.س</span></div>
    <button type="button" class="btn btn-primary full-width" id="proceedCheckoutBtn">إتمام الطلب ←</button>
    <p class="checkout-note">دفع آمن وسريع عبر Apple Pay • مدى • تابي</p>
  `;
}

function openCart() {
  renderCart();
  cartBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeCart() {
  cartBackdrop.hidden = true;
  document.body.style.overflow = "";
}

// ==========================================
// Event Delegation
// ==========================================
document.addEventListener("click", (e) => {
  // Multi-page navigation
  const navBtn = e.target.closest("[data-nav-view]");
  if (navBtn) {
    navigateTo(navBtn.dataset.navView, navBtn.dataset.category || null);
    return;
  }

  // Open Taste Finder Modal
  if (e.target.closest("[data-open-finder]") || e.target.id === "headerFinderBtn") {
    openFinder();
    return;
  }

  // Category tabs on Catalog Page
  const catTab = e.target.closest("[data-cat-tab]");
  if (catTab) {
    state.category = catTab.dataset.catTab;
    renderCatalog();
    return;
  }

  // Wizard step picks
  const wizPick = e.target.closest("[data-wizard-pick]");
  if (wizPick) {
    const [key, val] = wizPick.dataset.wizardPick.split(":");
    state.finder[key] = val;
    state.wizardStep += 1;
    renderWizard();
    return;
  }

  if (e.target.id === "wizardBackBtn") {
    state.wizardStep = Math.max(0, state.wizardStep - 1);
    renderWizard();
    return;
  }

  if (e.target.id === "wizardRestartBtn") {
    openFinder();
    return;
  }

  if (e.target.closest("[data-wizard-catalog]")) {
    closeFinder();
    navigateTo("catalog", "all");
    return;
  }

  const wizAdd = e.target.closest("[data-wizard-add]");
  if (wizAdd) {
    const pid = wizAdd.dataset.wizardAdd;
    closeFinder();
    addToCart(pid, state.selectedWeights[pid], 1);
    openCart();
    return;
  }

  const wizPdp = e.target.closest("[data-wizard-pdp]");
  if (wizPdp) {
    const pid = wizPdp.dataset.wizardPdp;
    closeFinder();
    openPdp(pid);
    return;
  }

  // Select weight on card
  const weightBtn = e.target.closest("[data-select-weight]");
  if (weightBtn) {
    const [pid, wid] = weightBtn.dataset.selectWeight.split(":");
    state.selectedWeights[pid] = wid;
    if (state.view === "home") renderFeatured();
    else if (state.view === "catalog") renderCatalog();
    return;
  }

  // Quick Add
  const addBtn = e.target.closest("[data-quick-add]");
  if (addBtn) {
    const pid = addBtn.dataset.quickAdd;
    addToCart(pid, state.selectedWeights[pid], 1);
    openCart();
    return;
  }

  // Open PDP
  const pdpTrigger = e.target.closest("[data-open-pdp]");
  if (pdpTrigger) {
    openPdp(pdpTrigger.dataset.openPdp);
    return;
  }

  // PDP interactions
  const pdpImgBtn = e.target.closest("[data-pdp-img]");
  if (pdpImgBtn) {
    currentPdpState.imgIndex = Number(pdpImgBtn.dataset.pdpImg);
    renderPdp();
    return;
  }

  const pdpWeightBtn = e.target.closest("[data-pdp-weight]");
  if (pdpWeightBtn) {
    currentPdpState.weightId = pdpWeightBtn.dataset.pdpWeight;
    renderPdp();
    return;
  }

  const pdpQtyBtn = e.target.closest("[data-pdp-qty]");
  if (pdpQtyBtn) {
    currentPdpState.qty = Math.max(1, currentPdpState.qty + Number(pdpQtyBtn.dataset.pdpQty));
    renderPdp();
    return;
  }

  if (e.target.id === "pdpAddBtn") {
    addToCart(currentPdpState.productId, currentPdpState.weightId, currentPdpState.qty);
    closePdp();
    openCart();
    return;
  }

  // Cart qty
  const cartQtyBtn = e.target.closest("[data-cart-qty]");
  if (cartQtyBtn) {
    const [idxStr, deltaStr] = cartQtyBtn.dataset.cartQty.split(":");
    const idx = Number(idxStr);
    state.cart[idx].qty += Number(deltaStr);
    if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
    renderCart();
    return;
  }

  // Checkout Preview
  if (e.target.id === "proceedCheckoutBtn") {
    const totals = getCartTotals();
    const noteLine = state.giftNote.trim()
      ? `<p style="margin:8px 0 0"><strong>بطاقة الإهداء:</strong> ${state.giftNote.trim()}</p>`
      : "";
    checkoutSummary.innerHTML = `
      <div><strong>عدد الأصناف:</strong> ${totals.count}</div>
      <div><strong>الإجمالي المستحق:</strong> ${totals.total} ر.س (${totals.hasFreeShipping ? "شحن مبرّد مجاني" : "شامل الشحن المبرّد"})</div>
      ${noteLine}
    `;
    closeCart();
    checkoutBackdrop.hidden = false;
    return;
  }
});

document.addEventListener("input", (e) => {
  if (e.target.id === "giftNoteInput") {
    state.giftNote = e.target.value;
  }
});

catalogSort.addEventListener("change", (e) => {
  state.sort = e.target.value;
  renderCatalog();
});

document.getElementById("openCartBtn").addEventListener("click", openCart);
document.getElementById("mobileNavCartBtn").addEventListener("click", openCart);
document.getElementById("closeCartBtn").addEventListener("click", closeCart);
document.getElementById("closePdpBtn").addEventListener("click", closePdp);
document.getElementById("closeFinderBtn").addEventListener("click", closeFinder);
document.getElementById("closeCheckoutBtn").addEventListener("click", () => {
  checkoutBackdrop.hidden = true;
});

finderBackdrop.addEventListener("click", (e) => {
  if (e.target === finderBackdrop) closeFinder();
});
pdpBackdrop.addEventListener("click", (e) => {
  if (e.target === pdpBackdrop) closePdp();
});
cartBackdrop.addEventListener("click", (e) => {
  if (e.target === cartBackdrop) closeCart();
});
checkoutBackdrop.addEventListener("click", (e) => {
  if (e.target === checkoutBackdrop) checkoutBackdrop.hidden = true;
});

// Initial Render
renderFeatured();
renderCart();


// ==========================================
// 7. Welcome Taste-Finder Popup (Once per session, Salla-compatible)
// ==========================================
const welcomeBackdrop = document.getElementById("welcomeBackdrop");
const closeWelcomeBtn = document.getElementById("closeWelcomeBtn");
const welcomeStartFinderBtn = document.getElementById("welcomeStartFinderBtn");
const welcomeBrowseBtn = document.getElementById("welcomeBrowseBtn");

function closeWelcome() {
  if (!welcomeBackdrop) return;
  welcomeBackdrop.hidden = true;
  document.body.style.overflow = "";
  try {
    sessionStorage.setItem("salman_welcome_seen", "1");
  } catch (_) {}
}

if (welcomeBackdrop) {
  closeWelcomeBtn?.addEventListener("click", closeWelcome);
  welcomeBrowseBtn?.addEventListener("click", closeWelcome);
  welcomeStartFinderBtn?.addEventListener("click", () => {
    closeWelcome();
    openFinder();
  });
  welcomeBackdrop.addEventListener("click", (e) => {
    if (e.target === welcomeBackdrop) closeWelcome();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !welcomeBackdrop.hidden) closeWelcome();
  });

  let alreadySeen = false;
  try {
    alreadySeen = sessionStorage.getItem("salman_welcome_seen") === "1";
  } catch (_) {}

  if (!alreadySeen) {
    setTimeout(() => {
      if (finderBackdrop.hidden && pdpBackdrop.hidden && cartBackdrop.hidden) {
        welcomeBackdrop.hidden = false;
        document.body.style.overflow = "hidden";
      }
    }, 600);
  }
}
