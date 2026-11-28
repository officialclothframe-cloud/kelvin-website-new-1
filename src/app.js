// ============================================================================
// Kelvin Industries — Vanilla JS Catalogue, WhatsApp Booking & Support System
// ============================================================================

const COMPANY_CONFIG = {
  name: 'Kelvin Industries',
  whatsappNumber: '919826919997',
  phoneDisplay: '+91 98269 19997',
  email: 'kelvin.industries@kelvinindustries.co.in',
  address: '182/3/2, Village Sulpakheda, Distt. Dewas, Madhya Pradesh',
};

const PACK_PREFERENCES = [
  'Standard Pack',
  '250 ml / 250 g',
  '500 ml / 500 g',
  '1 Ltr / 1 Kg',
  '5 Ltr / 5 Kg',
  'Bulk / Dealer Lot',
];

const PRODUCTS = [
  {
    id: 'super-guard',
    name: 'SUPER GUARD',
    labelCategory: 'Insecticide',
    portfolioGroup: 'Agro Chemicals',
    composition: 'Profenofos 40% + Cypermethrin 4% E.C.',
    packNote: 'Net wt. 1 Ltr. (as shown on product label)',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.11_PM__1__2487f0ef.jpeg',
    featured: true,
  },
  {
    id: 'emadon',
    name: 'EMADON',
    labelCategory: 'Insecticide',
    portfolioGroup: 'Agro Chemicals',
    composition: 'Emamectin Benzoate 1.9% E.C.',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.14_PM__1__c5ec7359.jpeg',
    featured: true,
  },
  {
    id: 'bullet-007',
    name: 'BULLET-007',
    labelCategory: 'Insecticide',
    portfolioGroup: 'Agro Chemicals',
    composition: 'Emamectin Benzoate 1.9% E.C.',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.14_PM__2__bb27e978.jpeg',
    featured: true,
  },
  {
    id: 'astra-505',
    name: 'ASTRA 505',
    labelCategory: 'Broad Spectrum Insecticide',
    portfolioGroup: 'Agro Chemicals',
    composition: 'Chlorpyriphos 50% + Cypermethrin 5% EC',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.14_PM_d9c4c34b.jpeg',
    featured: true,
  },
  {
    id: 'total',
    name: 'TOTAL',
    labelCategory: 'Insecticide',
    portfolioGroup: 'Agro Chemicals',
    composition: 'Thiamethoxam 12.6% + Lambdacyhalothrin 9.5% ZC',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.22_PM__1__0a22f380.jpeg',
  },
  {
    id: 'black-belt',
    name: 'BLACK BELT',
    labelCategory: 'Systemic and Contact Insecticide',
    portfolioGroup: 'Agro Chemicals',
    composition: 'Chlorantraniliprole 8.8% + Thiamethoxam 17.5% SC',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.25_PM_095ef464.jpeg',
  },
  {
    id: 'reward-plus',
    name: 'REWARD PLUS',
    labelCategory: 'Insecticide',
    portfolioGroup: 'Agro Chemicals',
    composition: 'Chlorantraniliprole 18.5% SC',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.23_PM__1__52d53ad1.jpeg',
  },
  {
    id: 'vulture-plus',
    name: 'VULTURE PLUS',
    labelCategory: 'Insecticide',
    portfolioGroup: 'Agro Chemicals',
    composition: 'Chlorantraniliprole 9.3% + Lambdacyhalothrin 4.6% ZC',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.23_PM_65247f4a.jpeg',
  },
  {
    id: 'super-cover',
    name: 'SUPER COVER',
    labelCategory: 'Insect Control',
    portfolioGroup: 'Agro Chemicals',
    composition: 'Chlorantraniliprole 0.4% GR',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.15_PM__1__d4c694ca.jpeg',
  },
  {
    id: 'emador',
    name: 'EMADOR',
    labelCategory: 'Insecticide',
    portfolioGroup: 'Agro Chemicals',
    composition: 'Emamectin Benzoate 5% SG',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.24_PM_ef46f28f.jpeg',
  },
  {
    id: 'deemax-50',
    name: 'DEEMAX-50',
    labelCategory: 'Insecticide',
    portfolioGroup: 'Agro Chemicals',
    composition: 'Chlorpyrifos 50% EC',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.24_PM__1__ffb48dbc.jpeg',
  },
  {
    id: 'nashak-ec',
    name: 'NASHAK (Profenophos 50% EC)',
    labelCategory: 'Insecticide',
    portfolioGroup: 'Agro Chemicals',
    composition: 'Profenophos 50% EC',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.26_PM_d0d9d5b0.jpeg',
  },
  {
    id: 'neem-care',
    name: 'NEEM CARE',
    labelCategory: 'Biological Pesticide',
    portfolioGroup: 'Agro Chemicals',
    composition: 'Azadirachtin 0.3% w/w (3000 PPM) Min · Neem Kernel Based EC',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.25_PM__1__1bcda4c0.jpeg',
  },
  {
    id: 'defence',
    name: 'DEFENCE',
    labelCategory: 'Broad-Spectrum Fungicide',
    portfolioGroup: 'Agro Chemicals',
    composition: 'Azoxystrobin 18.2% + Difenoconazole 11.4% SC',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.15_PM_88b6f24e.jpeg',
  },
  {
    id: 'conidia',
    name: 'CONIDIA',
    labelCategory: 'Broad Spectrum Systemic Fungicide',
    portfolioGroup: 'Agro Chemicals',
    composition: 'Azoxystrobin 11% + Tebuconazole 18.30% SC',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.35_PM_0f9b4e70.jpeg',
  },
  {
    id: 'control',
    name: 'CONTROL',
    labelCategory: 'Systemic Fungicide',
    portfolioGroup: 'Agro Chemicals',
    composition: 'Hexaconazole 5% + Validamycine 2.5% SC',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.27_PM_85a8c0c1.jpeg',
  },
  {
    id: 'tebusol',
    name: 'TEBUSOL',
    labelCategory: 'Systemic & Contact Fungicide',
    portfolioGroup: 'Agro Chemicals',
    composition: 'Tebuconazole 10% + Sulphur 65% WG',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.29_PM_5e44e305.jpeg',
  },
  {
    id: 'nashak-soil-power',
    name: 'NASHAK (Soil Power)',
    labelCategory: 'Contact Fungicide',
    portfolioGroup: 'Agro Chemicals',
    composition: 'Sulphur 80% WDG',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.26_PM__1__a4be7746.jpeg',
  },
  {
    id: 'kgf',
    name: 'KGF',
    labelCategory: 'Broad-Spectrum Insecticide',
    portfolioGroup: 'Agro Chemicals',
    composition: 'Limonoid Formulation (as shown on product label)',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.17_PM__1__e6c22e41.jpeg',
  },
  {
    id: 'limonoid',
    name: 'LIMONOID',
    labelCategory: 'Broad-Spectrum Insecticide',
    portfolioGroup: 'Agro Chemicals',
    composition: 'Limonoid Formulation (as shown on product label)',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.17_PM__2__ada5a4c5.jpeg',
  },
  {
    id: 'vulture',
    name: 'VULTURE',
    labelCategory: 'Insecticide',
    portfolioGroup: 'Agro Chemicals',
    composition: 'Label details available on product packaging',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.15_PM__2__58986674.jpeg',
  },
  {
    id: 'remand',
    name: 'REMAND',
    labelCategory: 'Insecticide',
    portfolioGroup: 'Agro Chemicals',
    composition: 'Label details available on product packaging',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.16_PM_a41f9313.jpeg',
  },
  {
    id: 'jailer-plus',
    name: 'JAILER PLUS',
    labelCategory: 'Insecticide',
    portfolioGroup: 'Agro Chemicals',
    composition: 'Label details available on product packaging',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.18_PM__1__5030191e.jpeg',
  },
  {
    id: 'marc-007',
    name: 'MARC 007',
    labelCategory: 'Insecticide',
    portfolioGroup: 'Agro Chemicals',
    composition: 'Label details available on product packaging',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.16_PM__1__50f1428b.jpeg',
  },
  {
    id: 'kalki',
    name: 'KALKI',
    labelCategory: 'Insecticide',
    portfolioGroup: 'Agro Chemicals',
    composition: 'Label details available on product packaging',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.31_PM_e35a563f.jpeg',
  },
  {
    id: 'brahmos',
    name: 'BRAHMOS',
    labelCategory: 'Insecticide',
    portfolioGroup: 'Agro Chemicals',
    composition: 'Label details available on product packaging',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.17_PM_3a246475.jpeg',
  },
  {
    id: 'tetrano',
    name: 'TETRANO',
    labelCategory: 'Broad Spectrum Insecticide',
    portfolioGroup: 'Agro Chemicals',
    composition: 'Net content 1 Ltr. (as shown on product label)',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.18_PM_8d46519e.jpeg',
  },
  {
    id: 'kwet-power',
    name: 'KWET POWER',
    labelCategory: 'Spreading & Activation Agent',
    portfolioGroup: 'Agro Chemicals',
    composition: 'Silicon Based Spreading & Activation Agent',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.37_PM__1__ac7c7c5d.jpeg',
  },
  {
    id: 'entrasil',
    name: 'ENTRASIL',
    labelCategory: 'Spreading & Activation Agent',
    portfolioGroup: 'Agro Chemicals',
    composition: 'Silicon Based Spreading & Activation Agent',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.38_PM_1335a29a.jpeg',
  },
  {
    id: 'nutri-gold-plus-gr-drum',
    name: 'NUTRI GOLD PLUS GR',
    labelCategory: 'Bio Stimulant',
    portfolioGroup: 'Bio Stimulants',
    composition: 'Mixture of Seaweed Extract and Humic Acid (Granule)',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.21_PM_fe1a6e96.jpeg',
  },
  {
    id: 'nutri-gold-plus-gr-pouch',
    name: 'NUTRI GOLD PLUS GR (Pouch)',
    labelCategory: 'Bio Stimulant',
    portfolioGroup: 'Bio Stimulants',
    composition: 'Humic, Fulvic Acid & Their Derivatives',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.21_PM__1__3e85737d.jpeg',
  },
  {
    id: 'seven-star',
    name: 'SEVEN STAR',
    labelCategory: 'Bio Stimulant',
    portfolioGroup: 'Bio Stimulants',
    composition: 'Mixture of Seaweed Extract, Protein Hydrolysate and Humic Acid (Granule)',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.20_PM__2__4278e1d1.jpeg',
  },
  {
    id: 'nutri-gold-plus',
    name: 'NUTRI GOLD PLUS',
    labelCategory: 'Bio Stimulant',
    portfolioGroup: 'Bio Stimulants',
    composition: 'Protein Hydrolysate 25% Plant Source (Liquid)',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.19_PM_52ae2252.jpeg',
  },
  {
    id: 'black-lava',
    name: 'BLACK LAVA',
    labelCategory: 'Bio Stimulant',
    portfolioGroup: 'Bio Stimulants',
    composition: 'Humic Substances (Liquid)',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.19_PM__1__c2fad557.jpeg',
  },
  {
    id: 'censor',
    name: 'CENSOR',
    labelCategory: 'Bio Stimulant',
    portfolioGroup: 'Bio Stimulants',
    composition: 'Humalite 82% (Powder)',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.19_PM__2__30c63245.jpeg',
  },
  {
    id: 'censor-wdg',
    name: 'CENSOR WDG',
    labelCategory: 'Bio Stimulant',
    portfolioGroup: 'Bio Stimulants',
    composition: 'Humic Acid (Powder)',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.20_PM_5cc06eee.jpeg',
  },
  {
    id: 'glory-l',
    name: 'GLORY-L',
    labelCategory: 'Bio Stimulant',
    portfolioGroup: 'Bio Stimulants',
    composition: 'Vinasse Residue (Glutamic Acid 18%) (Liquid)',
    packNote: 'For Agriculture Use Only',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.29_PM__1__56e3185b.jpeg',
  },
  {
    id: 'root-mantra',
    name: 'ROOT MANTRA',
    labelCategory: 'Bio Stimulant',
    portfolioGroup: 'Bio Stimulants',
    composition: 'Bio Stimulant Formulation (as shown on product label)',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.20_PM__1__6c280828.jpeg',
  },
  {
    id: 'viagro',
    name: 'VIAGRO',
    labelCategory: 'Bio Product · Crop Vigour Stimuli',
    portfolioGroup: 'Bio Stimulants',
    composition: 'C:B::1:40 · Bio Product (as shown on product label)',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.35_PM__1__879cefc0.jpeg',
  },
  {
    id: 'viagro-gold-gr',
    name: 'VIAGRO GOLD GR',
    labelCategory: 'Bio Granules · Crop Vigour Stimuli',
    portfolioGroup: 'Bio Stimulants',
    composition: '70% Bio Granules C:B::1:40',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.36_PM_cf879e71.jpeg',
  },
  {
    id: 'flourish',
    name: 'FLOURISH',
    labelCategory: 'Flowering Stimulant & Yield Booster',
    portfolioGroup: 'Bio Stimulants',
    composition: 'Peptides, Amino Acid Complex & Carbohydrates (as shown on packaging)',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.37_PM_3920cb50.jpeg',
  },
  {
    id: 'tejus',
    name: 'TEJUS',
    labelCategory: 'Bio Stimulant / Crop Nutrition',
    portfolioGroup: 'Bio Stimulants',
    composition: '1 Ltr. Pack (as shown on product label)',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.33_PM_1bb52576.jpeg',
  },
  {
    id: '7-star-nutrikit',
    name: '7 STAR NUTRIKIT',
    labelCategory: 'Crop Nutrition & Soil Support',
    portfolioGroup: 'Fertilizers',
    composition: 'Zn · Fe · K · B · S · Mg Multi-Nutrient Formulation',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.22_PM_721532ea.jpeg',
  },
  {
    id: 'nutrigold-complex',
    name: 'NUTRIGOLD COMPLEX',
    labelCategory: 'Crop Nutrition & Soil Support',
    portfolioGroup: 'Fertilizers',
    composition: 'Zn · Fe · K · B · S · Mg Multi-Nutrient Formulation',
    image: './src/assets/aistudio/WhatsApp_Image_2026-11-26_at_2.22.21_PM__2__2c54060e.jpeg',
  },
];

// ============================================================================
// Application State
// ============================================================================
const STORAGE_KEY = 'kelvin_whatsapp_booking_items_v1';

const state = {
  selectedCategory: 'All',
  showAllProducts: false,
  searchQuery: '',
  productType: 'All',
  formulation: 'All',
  ingredient: 'All',
  sortBy: 'featured',
  bookedOnly: false,
  activeModalProduct: null,
  bookingItems: loadBookingItems(),
};

function loadBookingItems() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [{ productId: 'super-guard', qty: 1, pack: '1 Ltr / 1 Kg' }];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveBookingItems() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.bookingItems));
  } catch {
    // Ignore storage quota issues
  }
}

function getWhatsAppHref(message) {
  return `https://wa.me/${COMPANY_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

// ============================================================================
// Header Scroll & Mobile Navigation
// ============================================================================
const siteHeader = document.getElementById('site-header');
const mobileToggleBtn = document.getElementById('mobile-menu-toggle');
const mobileDrawer = document.getElementById('mobile-drawer');

function handleScroll() {
  if (!siteHeader) return;
  siteHeader.classList.toggle('is-scrolled', window.scrollY > 36);
}

window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

if (mobileToggleBtn && mobileDrawer) {
  mobileToggleBtn.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.toggle('is-open');
    mobileToggleBtn.setAttribute('aria-expanded', String(isOpen));
    mobileToggleBtn.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation menu' : 'Open navigation menu'
    );
  });

  mobileDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileDrawer.classList.remove('is-open');
      mobileToggleBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

// ============================================================================
// Safety Guidelines Toggle
// ============================================================================
const safetyToggleBtn = document.getElementById('safety-toggle-btn');
const safetyPanel = document.getElementById('safety-panel');

if (safetyToggleBtn && safetyPanel) {
  safetyToggleBtn.addEventListener('click', () => {
    const isHidden = safetyPanel.hasAttribute('hidden');
    if (isHidden) {
      safetyPanel.removeAttribute('hidden');
      safetyToggleBtn.textContent = 'Hide Farmer Safety Chart';
    } else {
      safetyPanel.setAttribute('hidden', '');
      safetyToggleBtn.textContent = 'Farmer Safety Guidelines';
    }
  });
}

// ============================================================================
// Product Catalogue Rendering & Filtering
// ============================================================================
const productGridEl = document.getElementById('product-grid');
const productEmptyEl = document.getElementById('product-empty');
const toggleAllBtn = document.getElementById('toggle-all-products-btn');
const catalogueCountEl = document.getElementById('catalogue-count');
const searchInput = document.getElementById('product-search');
const searchClearBtn = document.getElementById('search-clear-btn');
const searchSuggestionsEl = document.getElementById('search-suggestions');
const advancedToggleBtn = document.getElementById('advanced-search-toggle');
const advancedFilterBadge = document.getElementById('advanced-filter-badge');
const advancedPanelEl = document.getElementById('advanced-search-panel');
const activeFiltersBarEl = document.getElementById('active-filters-bar');
const filterTypeSelect = document.getElementById('filter-type');
const filterFormSelect = document.getElementById('filter-form');
const filterIngredientSelect = document.getElementById('filter-ingredient');
const filterSortSelect = document.getElementById('filter-sort');
const filterBookedOnlyCheckbox = document.getElementById('filter-booked-only');
const advancedResetBtn = document.getElementById('advanced-reset-btn');
const filterTabs = document.querySelectorAll('.filter-tab');

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function tokenizeQuery(query) {
  return Array.from(
    new Set(
      query
        .trim()
        .toLowerCase()
        .split(/[\s,+]+/)
        .filter(Boolean)
    )
  );
}

function highlightText(text, tokens) {
  const safeText = escapeHtml(text);
  if (!tokens || tokens.length === 0) return safeText;
  const pattern = tokens
    .slice()
    .sort((a, b) => b.length - a.length)
    .map(escapeRegex)
    .join('|');
  if (!pattern) return safeText;
  const regex = new RegExp(`(${pattern})`, 'gi');
  return safeText.replace(regex, '<mark class="search-highlight">$1</mark>');
}

function matchesProductType(product, typeFilter) {
  if (typeFilter === 'All') return true;
  const label = product.labelCategory.toLowerCase();
  if (typeFilter === 'Insecticide') {
    return label.includes('insecticide') || label.includes('insect control');
  }
  if (typeFilter === 'Fungicide') {
    return label.includes('fungicide');
  }
  if (typeFilter === 'Bio Stimulant') {
    return product.portfolioGroup === 'Bio Stimulants';
  }
  if (typeFilter === 'Crop Nutrition') {
    return product.portfolioGroup === 'Fertilizers' || label.includes('crop nutrition');
  }
  if (typeFilter === 'Spreading Agent') {
    return label.includes('spreading');
  }
  if (typeFilter === 'Biological Pesticide') {
    return label.includes('biological');
  }
  return true;
}

function matchesFormulation(product, formFilter) {
  if (formFilter === 'All') return true;
  const text = `${product.name} ${product.composition} ${product.labelCategory}`;
  if (formFilter === 'EC') return /\be\.?c\.?\b/i.test(text);
  if (formFilter === 'SC') return /\bsc\b/i.test(text);
  if (formFilter === 'ZC') return /\bzc\b/i.test(text);
  if (formFilter === 'Granules & Powder') {
    return /\b(gr|sg|wdg|wg)\b|granule|powder/i.test(text);
  }
  if (formFilter === 'Liquid') {
    return /liquid|\bltr\b/i.test(text);
  }
  return true;
}

function matchesIngredient(product, ingFilter) {
  if (ingFilter === 'All') return true;
  const text = `${product.name} ${product.composition}`;
  if (ingFilter === 'Chlorantraniliprole') return /chlorantraniliprole/i.test(text);
  if (ingFilter === 'Emamectin Benzoate') return /emamectin/i.test(text);
  if (ingFilter === 'Thiamethoxam') return /thiamethoxam/i.test(text);
  if (ingFilter === 'Profenofos') return /profeno(f|ph)os/i.test(text);
  if (ingFilter === 'Cypermethrin') return /cypermethrin/i.test(text);
  if (ingFilter === 'Azoxystrobin') return /azoxystrobin/i.test(text);
  if (ingFilter === 'Tebuconazole') return /tebuconazole/i.test(text);
  if (ingFilter === 'Sulphur') return /sulphur/i.test(text);
  if (ingFilter === 'Humic / Seaweed') {
    return /humic|humalite|fulvic|seaweed|amino|glutamic|vinasse|protein/i.test(text);
  }
  if (ingFilter === 'Multi-Nutrient') {
    return /multi-nutrient|\bzn\b|\bfe\b/i.test(text);
  }
  return true;
}

const RECENT_SEARCHES_KEY = 'kelvin_recent_searches_v1';
const POPULAR_SEARCH_TERMS = [
  'Emamectin',
  'Chlorantraniliprole',
  'Fungicide',
  'Bio Stimulant',
  'Azoxystrobin',
  'Humic Acid',
  'Nutrigold',
];

function loadRecentSearches() {
  try {
    const raw = localStorage.getItem(RECENT_SEARCHES_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.slice(0, 5) : [];
  } catch {
    return [];
  }
}

function saveRecentSearch(term) {
  const cleaned = term.trim();
  if (cleaned.length < 2) return;
  try {
    const current = loadRecentSearches().filter(
      (item) => item.toLowerCase() !== cleaned.toLowerCase()
    );
    const next = [cleaned, ...current].slice(0, 5);
    localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota issues
  }
}

function clearRecentSearches() {
  try {
    localStorage.removeItem(RECENT_SEARCHES_KEY);
  } catch {
    // Ignore storage errors
  }
}

function normalizeSearchText(text) {
  return String(text)
    .toLowerCase()
    .replace(/ph/g, 'f')
    .replace(/[-_./]+/g, ' ');
}

function editDistanceOne(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  let j = 0;
  let edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i += 1;
      j += 1;
    } else {
      edits += 1;
      if (edits > 1) return false;
      if (a.length > b.length) i += 1;
      else if (b.length > a.length) j += 1;
      else {
        i += 1;
        j += 1;
      }
    }
  }
  if (i < a.length || j < b.length) edits += 1;
  return edits <= 1;
}

function isFuzzyTokenMatch(haystackWords, haystackJoined, token) {
  const normToken = normalizeSearchText(token).replace(/\s+/g, '');
  if (!normToken) return true;
  if (haystackJoined.includes(normToken)) return true;
  if (normToken.length >= 5) {
    return haystackWords.some(
      (word) => word.length >= 4 && editDistanceOne(word, normToken)
    );
  }
  return false;
}

function getSearchScore(product, tokens, rawQuery) {
  if (tokens.length === 0) return product.featured ? 10 : 0;
  const nameLower = product.name.toLowerCase();
  const compLower = product.composition.toLowerCase();
  const catLower = `${product.labelCategory} ${product.portfolioGroup}`.toLowerCase();
  const haystack = `${nameLower} ${compLower} ${catLower} ${(product.packNote || '').toLowerCase()}`;

  const normHaystack = normalizeSearchText(haystack);
  const haystackJoined = normHaystack.replace(/\s+/g, '');
  const haystackWords = normHaystack.split(/\s+/).filter(Boolean);

  const matchesAllTokens = tokens.every(
    (token) =>
      haystack.includes(token) ||
      normHaystack.includes(normalizeSearchText(token)) ||
      isFuzzyTokenMatch(haystackWords, haystackJoined, token)
  );
  if (!matchesAllTokens) return -1;

  let score = 0;
  const normRaw = normalizeSearchText(rawQuery);
  const normName = normalizeSearchText(nameLower);
  if (nameLower === rawQuery || normName === normRaw) score += 100;
  else if (nameLower.startsWith(rawQuery) || normName.startsWith(normRaw)) score += 60;
  else if (nameLower.includes(rawQuery) || normName.includes(normRaw)) score += 40;

  tokens.forEach((token) => {
    const normToken = normalizeSearchText(token);
    if (nameLower.includes(token) || normName.includes(normToken)) score += 20;
    else if (compLower.includes(token) || normalizeSearchText(compLower).includes(normToken)) score += 12;
    else if (catLower.includes(token) || normalizeSearchText(catLower).includes(normToken)) score += 6;
    else score += 3;
  });

  if (product.featured) score += 2;
  return score;
}

function getActiveAdvancedFilterCount() {
  let count = 0;
  if (state.productType !== 'All') count += 1;
  if (state.formulation !== 'All') count += 1;
  if (state.ingredient !== 'All') count += 1;
  if (state.sortBy !== 'featured') count += 1;
  if (state.bookedOnly) count += 1;
  return count;
}

function hasAnyFilterActive() {
  return (
    state.selectedCategory !== 'All' ||
    state.searchQuery.trim().length > 0 ||
    getActiveAdvancedFilterCount() > 0
  );
}

function syncFilterControlsUI() {
  if (searchInput && searchInput.value !== state.searchQuery) {
    searchInput.value = state.searchQuery;
  }
  if (searchClearBtn) {
    if (state.searchQuery.trim().length > 0) {
      searchClearBtn.removeAttribute('hidden');
    } else {
      searchClearBtn.setAttribute('hidden', '');
    }
  }
  if (filterTypeSelect) filterTypeSelect.value = state.productType;
  if (filterFormSelect) filterFormSelect.value = state.formulation;
  if (filterIngredientSelect) filterIngredientSelect.value = state.ingredient;
  if (filterSortSelect) filterSortSelect.value = state.sortBy;
  if (filterBookedOnlyCheckbox) filterBookedOnlyCheckbox.checked = state.bookedOnly;

  const advCount = getActiveAdvancedFilterCount();
  if (advancedFilterBadge) {
    if (advCount > 0) {
      advancedFilterBadge.textContent = String(advCount);
      advancedFilterBadge.removeAttribute('hidden');
    } else {
      advancedFilterBadge.setAttribute('hidden', '');
    }
  }
  if (advancedToggleBtn && advancedPanelEl) {
    const isPanelOpen = !advancedPanelEl.hasAttribute('hidden');
    advancedToggleBtn.classList.toggle('is-active', isPanelOpen || advCount > 0);
  }
}

function resetAllSearchAndFilters() {
  state.selectedCategory = 'All';
  state.showAllProducts = false;
  state.searchQuery = '';
  state.productType = 'All';
  state.formulation = 'All';
  state.ingredient = 'All';
  state.sortBy = 'featured';
  state.bookedOnly = false;
  hideSearchSuggestions();
  syncFilterControlsUI();
  renderProducts();
}

function getBookingItem(productId) {
  return state.bookingItems.find((item) => item.productId === productId);
}

function addProductToBooking(productId, openBookingSection = false) {
  const existing = getBookingItem(productId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.bookingItems.push({
      productId,
      qty: 1,
      pack: 'Standard Pack',
    });
  }
  saveBookingItems();
  renderProducts();
  renderBookingBasket();

  if (openBookingSection) {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function updateBookingQty(productId, delta) {
  const index = state.bookingItems.findIndex((item) => item.productId === productId);
  if (index === -1) return;
  state.bookingItems[index].qty += delta;
  if (state.bookingItems[index].qty <= 0) {
    state.bookingItems.splice(index, 1);
  }
  saveBookingItems();
  renderProducts();
  renderBookingBasket();
}

function getFilteredProducts() {
  const rawQuery = state.searchQuery.trim().toLowerCase();
  const tokens = tokenizeQuery(state.searchQuery);
  const advCount = getActiveAdvancedFilterCount();

  if (!state.showAllProducts && state.selectedCategory === 'All' && tokens.length === 0 && advCount === 0) {
    return PRODUCTS.filter((p) => p.featured);
  }

  const matched = [];
  PRODUCTS.forEach((product) => {
    const matchesCategory =
      state.selectedCategory === 'All' || product.portfolioGroup === state.selectedCategory;
    if (!matchesCategory) return;
    if (!matchesProductType(product, state.productType)) return;
    if (!matchesFormulation(product, state.formulation)) return;
    if (!matchesIngredient(product, state.ingredient)) return;
    if (state.bookedOnly && !getBookingItem(product.id)) return;

    const score = getSearchScore(product, tokens, rawQuery);
    if (score < 0) return;
    matched.push({ product, score });
  });

  matched.sort((a, b) => {
    if (tokens.length > 0 && state.sortBy === 'featured' && b.score !== a.score) {
      return b.score - a.score;
    }
    if (state.sortBy === 'name-asc') {
      return a.product.name.localeCompare(b.product.name);
    }
    if (state.sortBy === 'name-desc') {
      return b.product.name.localeCompare(a.product.name);
    }
    if (state.sortBy === 'category') {
      const catCmp = a.product.labelCategory.localeCompare(b.product.labelCategory);
      return catCmp !== 0 ? catCmp : a.product.name.localeCompare(b.product.name);
    }
    const featDiff = (b.product.featured ? 1 : 0) - (a.product.featured ? 1 : 0);
    return featDiff;
  });

  return matched.map((entry) => entry.product);
}

let inlineSuggestionIndex = -1;

function hideSearchSuggestions() {
  inlineSuggestionIndex = -1;
  searchSuggestionsEl?.setAttribute('hidden', '');
}

function updateSuggestionHighlight(container, selector, activeIdx) {
  const items = container?.querySelectorAll(selector);
  if (!items) return;
  items.forEach((el, idx) => {
    const active = idx === activeIdx;
    el.classList.toggle('is-highlighted', active);
    if (active) el.scrollIntoView({ block: 'nearest' });
  });
}

function renderSearchSuggestions() {
  if (!searchSuggestionsEl || !searchInput) return;
  const rawQuery = state.searchQuery.trim().toLowerCase();
  const tokens = tokenizeQuery(state.searchQuery);
  inlineSuggestionIndex = -1;

  if (document.activeElement !== searchInput) {
    hideSearchSuggestions();
    return;
  }

  if (tokens.length === 0) {
    const recent = loadRecentSearches();
    const recentHtml =
      recent.length > 0
        ? `
          <div class="suggestion-section">
            <div class="suggestion-section-head">
              <span>Recent Searches</span>
              <button type="button" id="clear-recent-inline" class="text-action-btn" style="min-height: 20px; font-size: 0.7rem">Clear</button>
            </div>
            <div class="suggestion-chips-wrap">
              ${recent
                .map(
                  (term) =>
                    `<button type="button" class="suggestion-chip" data-quick-term="${escapeHtml(term)}">${escapeHtml(term)}</button>`
                )
                .join('')}
            </div>
          </div>
        `
        : '';

    const popularHtml = `
      <div class="suggestion-section">
        <div class="suggestion-section-head">
          <span>Popular Searches</span>
        </div>
        <div class="suggestion-chips-wrap">
          ${POPULAR_SEARCH_TERMS.map(
            (term) =>
              `<button type="button" class="suggestion-chip" data-quick-term="${escapeHtml(term)}">${escapeHtml(term)}</button>`
          ).join('')}
        </div>
      </div>
    `;

    searchSuggestionsEl.innerHTML = `${recentHtml}${popularHtml}`;
    searchSuggestionsEl.removeAttribute('hidden');

    document.getElementById('clear-recent-inline')?.addEventListener('click', (e) => {
      e.stopPropagation();
      clearRecentSearches();
      renderSearchSuggestions();
      searchInput.focus();
    });

    searchSuggestionsEl.querySelectorAll('[data-quick-term]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const term = chip.getAttribute('data-quick-term') || '';
        state.searchQuery = term;
        saveRecentSearch(term);
        renderProducts();
        hideSearchSuggestions();
      });
    });
    return;
  }

  const suggestions = PRODUCTS.map((product) => ({
    product,
    score: getSearchScore(product, tokens, rawQuery),
  }))
    .filter((entry) => entry.score >= 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6);

  if (suggestions.length === 0) {
    searchSuggestionsEl.innerHTML = `
      <div style="padding: 12px 14px; font-size: 0.82rem; color: var(--muted)">
        No formulations matched &ldquo;${escapeHtml(state.searchQuery.trim())}&rdquo;.
      </div>
    `;
    searchSuggestionsEl.removeAttribute('hidden');
    return;
  }

  searchSuggestionsEl.innerHTML = suggestions
    .map(
      ({ product }) => `
        <button
          type="button"
          class="suggestion-item"
          role="option"
          data-suggestion-id="${product.id}"
        >
          <img
            src="${product.image}"
            alt=""
            class="suggestion-thumb"
            referrerpolicy="no-referrer"
          />
          <div class="suggestion-info">
            <div class="suggestion-title">${highlightText(product.name, tokens)}</div>
            <div class="suggestion-sub">${highlightText(product.composition, tokens)}</div>
          </div>
          <span class="suggestion-badge">${escapeHtml(product.labelCategory)}</span>
        </button>
      `
    )
    .join('');

  searchSuggestionsEl.removeAttribute('hidden');

  searchSuggestionsEl.querySelectorAll('[data-suggestion-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-suggestion-id');
      const product = PRODUCTS.find((p) => p.id === id);
      saveRecentSearch(state.searchQuery);
      hideSearchSuggestions();
      if (product) openProductModal(product);
    });
  });
}

function renderActiveFilters() {
  if (!activeFiltersBarEl) return;

  const chips = [];
  if (state.selectedCategory !== 'All') {
    chips.push({ key: 'category', label: `Category: ${state.selectedCategory}` });
  }
  if (state.searchQuery.trim()) {
    chips.push({ key: 'search', label: `Search: "${state.searchQuery.trim()}"` });
  }
  if (state.productType !== 'All') {
    chips.push({ key: 'type', label: `Type: ${state.productType}` });
  }
  if (state.formulation !== 'All') {
    chips.push({ key: 'form', label: `Form: ${state.formulation}` });
  }
  if (state.ingredient !== 'All') {
    chips.push({ key: 'ingredient', label: `Ingredient: ${state.ingredient}` });
  }
  if (state.sortBy !== 'featured') {
    const sortLabel = filterSortSelect?.selectedOptions[0]?.textContent || state.sortBy;
    chips.push({ key: 'sort', label: `Sort: ${sortLabel}` });
  }
  if (state.bookedOnly) {
    chips.push({ key: 'bookedOnly', label: 'In Booking List Only' });
  }

  if (chips.length === 0) {
    activeFiltersBarEl.innerHTML = '';
    activeFiltersBarEl.setAttribute('hidden', '');
    return;
  }

  activeFiltersBarEl.removeAttribute('hidden');
  activeFiltersBarEl.innerHTML = `
    <span class="active-filter-label">Active:</span>
    ${chips
      .map(
        (chip) => `
          <button
            type="button"
            class="active-filter-chip"
            data-clear-chip="${chip.key}"
            aria-label="Remove ${escapeHtml(chip.label)} filter"
          >
            <span>${escapeHtml(chip.label)}</span>
            <span aria-hidden="true">&times;</span>
          </button>
        `
      )
      .join('')}
    <button
      type="button"
      id="inline-clear-all-chips"
      class="text-action-btn"
      style="margin-left: auto; font-size: 0.78rem"
    >
      Clear all
    </button>
  `;

  activeFiltersBarEl.querySelectorAll('[data-clear-chip]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-clear-chip');
      if (key === 'category') state.selectedCategory = 'All';
      if (key === 'search') state.searchQuery = '';
      if (key === 'type') state.productType = 'All';
      if (key === 'form') state.formulation = 'All';
      if (key === 'ingredient') state.ingredient = 'All';
      if (key === 'sort') state.sortBy = 'featured';
      if (key === 'bookedOnly') state.bookedOnly = false;
      syncFilterControlsUI();
      renderProducts();
    });
  });

  document.getElementById('inline-clear-all-chips')?.addEventListener('click', resetAllSearchAndFilters);
}

function renderProducts() {
  if (!productGridEl || !productEmptyEl) return;

  syncFilterControlsUI();
  renderActiveFilters();

  const visible = getFilteredProducts();
  const tokens = tokenizeQuery(state.searchQuery);
  const isExpanded = state.showAllProducts || hasAnyFilterActive();

  filterTabs.forEach((tab) => {
    const active = tab.getAttribute('data-filter') === state.selectedCategory;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
  });

  if (toggleAllBtn) {
    toggleAllBtn.textContent = isExpanded
      ? 'Show Featured Products Only'
      : `View All Products (${PRODUCTS.length})`;
  }

  if (catalogueCountEl) {
    catalogueCountEl.textContent = `Showing ${visible.length} of ${PRODUCTS.length} catalogued formulations`;
  }

  if (state.selectedCategory === 'Seeds') {
    productGridEl.innerHTML = '';
    productEmptyEl.removeAttribute('hidden');
    productEmptyEl.innerHTML = `
      <h3 style="font-size: 1.25rem; color: var(--forest)">Seed Solutions for Productive Agricultural Growth</h3>
      <p style="margin: 10px auto 0; max-width: 56ch; font-size: 0.92rem; color: var(--muted)">
        Kelvin Industries supplies seed solutions tailored to seasonal agricultural requirements.
        Book a seed inquiry or chat with our support team on WhatsApp for availability.
      </p>
      <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin-top: 22px">
        <a
          href="${getWhatsAppHref('Hello Kelvin Industries, I would like to enquire about Seeds availability and booking.')}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-whatsapp"
        >Enquire Seeds on WhatsApp</a>
        <button type="button" id="reset-seeds-btn" class="btn btn-outline-forest">View Product Catalogue</button>
      </div>
    `;
    document.getElementById('reset-seeds-btn')?.addEventListener('click', () => {
      state.selectedCategory = 'All';
      renderProducts();
    });
    return;
  }

  if (visible.length === 0) {
    productGridEl.innerHTML = '';
    productEmptyEl.removeAttribute('hidden');
    productEmptyEl.innerHTML = `
      <h3 style="font-size: 1.15rem; color: var(--forest)">No matching products found</h3>
      <p style="margin-top: 8px; font-size: 0.9rem; color: var(--muted)">
        Try adjusting your search keywords or clearing one of the active filters.
      </p>
      <button type="button" id="reset-search-btn" class="btn btn-sm btn-forest" style="margin-top: 16px">
        Reset All Filters
      </button>
    `;
    document.getElementById('reset-search-btn')?.addEventListener('click', resetAllSearchAndFilters);
    return;
  }

  productEmptyEl.setAttribute('hidden', '');
  productGridEl.innerHTML = visible
    .map((product) => {
      const inBooking = getBookingItem(product.id);
      const qtyBlock = inBooking
        ? `
          <div class="product-qty-row">
            <span>In Booking List</span>
            <div class="qty-stepper">
              <button type="button" class="qty-btn" data-qty-dec="${product.id}" aria-label="Decrease quantity of ${escapeHtml(product.name)}">-</button>
              <span class="tabular-nums">${inBooking.qty}</span>
              <button type="button" class="qty-btn" data-qty-inc="${product.id}" aria-label="Increase quantity of ${escapeHtml(product.name)}">+</button>
            </div>
          </div>
        `
        : '';

      return `
        <article class="product-card">
          <button
            type="button"
            class="product-thumb-btn"
            data-view-product="${product.id}"
            aria-label="View details for ${escapeHtml(product.name)}"
          >
            <img
              src="${product.image}"
              alt="${escapeHtml(product.name)} — ${escapeHtml(product.labelCategory)} (${escapeHtml(product.composition)})"
              loading="lazy"
              referrerpolicy="no-referrer"
            />
          </button>
          <div class="product-card-body">
            <div>
              <p class="product-meta">
                <span>${highlightText(product.labelCategory, tokens)}</span>
                <span class="product-meta-sep" aria-hidden="true">·</span>
                <span class="product-meta-group">${escapeHtml(product.portfolioGroup)}</span>
              </p>
              <h3 class="product-name">${highlightText(product.name, tokens)}</h3>
              <p class="product-comp">${highlightText(product.composition, tokens)}</p>
            </div>

            <div>
              ${qtyBlock}
              <div class="product-actions">
                <button type="button" class="btn btn-sm btn-outline-forest" data-view-product="${product.id}">
                  View Product
                </button>
                <button type="button" class="btn btn-sm btn-forest" data-add-booking="${product.id}">
                  ${inBooking ? 'Book Now' : '+ Add to Book'}
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  productGridEl.querySelectorAll('[data-view-product]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-view-product');
      const product = PRODUCTS.find((p) => p.id === id);
      if (product) openProductModal(product);
    });
  });

  productGridEl.querySelectorAll('[data-add-booking]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-add-booking');
      if (!id) return;
      const existing = getBookingItem(id);
      if (existing) {
        document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        addProductToBooking(id, false);
      }
    });
  });

  productGridEl.querySelectorAll('[data-qty-dec]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-qty-dec');
      if (id) updateBookingQty(id, -1);
    });
  });

  productGridEl.querySelectorAll('[data-qty-inc]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-qty-inc');
      if (id) updateBookingQty(id, 1);
    });
  });
}

filterTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const filter = tab.getAttribute('data-filter') || 'All';
    state.selectedCategory = filter;
    if (filter !== 'All') {
      state.showAllProducts = true;
    }
    renderProducts();
  });
});

if (searchInput) {
  searchInput.addEventListener('input', (event) => {
    state.searchQuery = event.target.value;
    renderProducts();
    renderSearchSuggestions();
  });
  searchInput.addEventListener('focus', () => {
    renderSearchSuggestions();
  });
  searchInput.addEventListener('keydown', (event) => {
    const optionEls = searchSuggestionsEl?.querySelectorAll('[data-suggestion-id]');
    if (event.key === 'ArrowDown' && optionEls && optionEls.length > 0) {
      event.preventDefault();
      inlineSuggestionIndex = (inlineSuggestionIndex + 1) % optionEls.length;
      updateSuggestionHighlight(searchSuggestionsEl, '[data-suggestion-id]', inlineSuggestionIndex);
    } else if (event.key === 'ArrowUp' && optionEls && optionEls.length > 0) {
      event.preventDefault();
      inlineSuggestionIndex =
        inlineSuggestionIndex <= 0 ? optionEls.length - 1 : inlineSuggestionIndex - 1;
      updateSuggestionHighlight(searchSuggestionsEl, '[data-suggestion-id]', inlineSuggestionIndex);
    } else if (event.key === 'Enter') {
      if (
        inlineSuggestionIndex >= 0 &&
        optionEls &&
        optionEls[inlineSuggestionIndex] instanceof HTMLElement
      ) {
        event.preventDefault();
        optionEls[inlineSuggestionIndex].click();
      } else {
        saveRecentSearch(state.searchQuery);
        hideSearchSuggestions();
      }
    }
  });
}

searchClearBtn?.addEventListener('click', () => {
  state.searchQuery = '';
  renderProducts();
  searchInput?.focus();
  renderSearchSuggestions();
});

document.addEventListener('click', (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;
  if (!target.closest('.search-wrap')) {
    hideSearchSuggestions();
  }
});

advancedToggleBtn?.addEventListener('click', () => {
  if (!advancedPanelEl) return;
  const isHidden = advancedPanelEl.hasAttribute('hidden');
  if (isHidden) {
    advancedPanelEl.removeAttribute('hidden');
    advancedToggleBtn.setAttribute('aria-expanded', 'true');
  } else {
    advancedPanelEl.setAttribute('hidden', '');
    advancedToggleBtn.setAttribute('aria-expanded', 'false');
  }
  syncFilterControlsUI();
});

filterTypeSelect?.addEventListener('change', (event) => {
  state.productType = event.target.value;
  renderProducts();
});

filterFormSelect?.addEventListener('change', (event) => {
  state.formulation = event.target.value;
  renderProducts();
});

filterIngredientSelect?.addEventListener('change', (event) => {
  state.ingredient = event.target.value;
  renderProducts();
});

filterSortSelect?.addEventListener('change', (event) => {
  state.sortBy = event.target.value;
  renderProducts();
});

filterBookedOnlyCheckbox?.addEventListener('change', (event) => {
  state.bookedOnly = event.target.checked;
  renderProducts();
});

advancedResetBtn?.addEventListener('click', resetAllSearchAndFilters);

if (toggleAllBtn) {
  toggleAllBtn.addEventListener('click', () => {
    const isExpanded = state.showAllProducts || hasAnyFilterActive();
    if (isExpanded) {
      resetAllSearchAndFilters();
    } else {
      state.selectedCategory = 'All';
      state.showAllProducts = true;
      renderProducts();
    }
  });
}

// Category card & footer category links
document.querySelectorAll('[data-select-category]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const cat = btn.getAttribute('data-select-category') || 'All';
    state.selectedCategory = cat;
    state.showAllProducts = cat !== 'All';
    renderProducts();
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// ============================================================================
// Product Detail Modal
// ============================================================================
const productModal = document.getElementById('product-modal');
const pmCloseBtn = document.getElementById('pm-close-btn');
const pmImage = document.getElementById('pm-image');
const pmMeta = document.getElementById('pm-meta');
const pmTitle = document.getElementById('pm-title');
const pmCategory = document.getElementById('pm-category');
const pmComposition = document.getElementById('pm-composition');
const pmPackWrap = document.getElementById('pm-pack-wrap');
const pmPackNote = document.getElementById('pm-pack-note');
const pmAddBookingBtn = document.getElementById('pm-add-booking-btn');
const pmWaDirectBtn = document.getElementById('pm-wa-direct-btn');
const pmFaqList = document.getElementById('pm-faq-list');

function detectFormulationProfile(product) {
  const combined = `${product.name} ${product.composition} ${product.labelCategory} ${product.packNote || ''}`;
  const isGranule = /\bgr\b|granule/i.test(combined);
  const isDrySoluble = /\b(sg|wdg|wg)\b|powder/i.test(combined);
  const isLiquidEmulsion = /\b(e\.?c\.?|sc|zc)\b|liquid|\bltr\b/i.test(combined);
  const isSpreading = /spreading|activation/i.test(product.labelCategory);
  const isFungicide = /fungicide/i.test(product.labelCategory);
  const isBiological = /biological|neem/i.test(`${product.labelCategory} ${product.composition}`);
  const isBioStimulant = product.portfolioGroup === 'Bio Stimulants';
  const isFertilizer = product.portfolioGroup === 'Fertilizers';

  return {
    isGranule,
    isDrySoluble,
    isLiquidEmulsion,
    isSpreading,
    isFungicide,
    isBiological,
    isBioStimulant,
    isFertilizer,
  };
}

function buildProductFaqs(product) {
  const p = detectFormulationProfile(product);

  let purposeAnswer = `${product.name} is a ${product.labelCategory} in Kelvin Industries' ${product.portfolioGroup} range, formulated with ${product.composition}. `;
  if (p.isSpreading) {
    purposeAnswer +=
      'It functions as a silicon-based spray adjuvant to improve droplet spreading, wetting, and foliar coverage alongside compatible crop protection or nutrition sprays.';
  } else if (p.isFungicide) {
    purposeAnswer +=
      'It is designed to support crop protection against target fungal diseases on recommended crops listed on the original packaging leaflet.';
  } else if (p.isBiological) {
    purposeAnswer +=
      'It provides botanical neem-based crop protection (Azadirachtin) suitable for integrated pest management programs as directed on the label.';
  } else if (p.isBioStimulant) {
    purposeAnswer +=
      'It supports root vitality, nutrient assimilation, and healthy plant growth across active vegetative and reproductive crop stages.';
  } else if (p.isFertilizer) {
    purposeAnswer +=
      'It supplies essential multi-nutrient crop nutrition and soil support to help address micronutrient and secondary nutrient needs.';
  } else {
    purposeAnswer +=
      'It is formulated for agricultural pest management on target crops and pests specified on the official product label.';
  }

  let prepAnswer = '';
  if (p.isSpreading) {
    prepAnswer =
      `Fill the spray tank to roughly half with clean water, mix your primary agrochemical or foliar nutrient first, then add ${product.name} as the final step with gentle agitation. Follow the dilution instructions printed on the bottle label.`;
  } else if (p.isGranule) {
    prepAnswer =
      `${product.name} is a granular formulation. Broadcast or apply evenly around the crop root zone onto moist soil as directed on the pack leaflet. Avoid applying during heavy runoff or strong winds.`;
  } else if (p.isDrySoluble) {
    prepAnswer =
      `Pre-mix the label-recommended quantity of ${product.name} in a small bucket of clean water to form a smooth suspension or solution, pour it into a half-filled spray tank, and top up with water while stirring continuously.`;
  } else if (p.isLiquidEmulsion) {
    prepAnswer =
      `Shake the sealed ${product.name} container well before measuring. Add the label-specified quantity into clean water inside the spray tank under steady agitation, and spray during cooler morning or late-afternoon hours with low wind.`;
  } else {
    prepAnswer =
      `Check the dosage table and crop schedule printed directly on the ${product.name} packaging label and leaflet before measuring. Use clean water and calibrated spraying or application equipment.`;
  }

  const safetyAnswer =
    p.isBioStimulant || p.isFertilizer
      ? `Wear protective gloves and avoid breathing spray mist or dry powder when handling ${product.name}. Keep away from eyes and open skin, do not eat or drink while mixing, and wash hands and face thoroughly with soap and water after application.`
      : `Always wear protective gloves, long-sleeved clothing, mask/eye protection, and closed footwear when measuring or spraying ${product.name}. Spray in the direction of the wind (never against it), never eat, drink, or smoke during handling, and wash thoroughly with soap and clean water afterward.`;

  const mixingAnswer = p.isSpreading
    ? `${product.name} is designed to accompany foliar sprays, but always check compatibility with the companion product label first and run a quick jar test in clean water before filling the main tank.`
    : `Always verify tank-mix compatibility on the ${product.name} leaflet before combining with other agrochemicals or foliar nutrients. Perform a small glass-jar test first to check for clumping or settling, and avoid strong alkaline mixes unless permitted on the label.`;

  const storagePrefix = product.packNote ? `Pack note: ${product.packNote}. ` : '';
  const storageAnswer =
    `${storagePrefix}Keep ${product.name} tightly closed in its original labeled container in a cool, dry, well-ventilated room away from direct sunlight, heat, moisture, food items, animal feed, and children. Triple-rinse and safely dispose of empty packs away from water bodies.`;

  return [
    {
      question: `What is ${product.name} used for?`,
      answer: purposeAnswer,
      showSafetyLink: false,
    },
    {
      question: `How should ${product.name} be prepared and applied?`,
      answer: prepAnswer,
      showSafetyLink: false,
    },
    {
      question: 'What safety gear and precautions are required?',
      answer: safetyAnswer,
      showSafetyLink: !p.isBioStimulant && !p.isFertilizer,
    },
    {
      question: `Can ${product.name} be tank-mixed with other inputs?`,
      answer: mixingAnswer,
      showSafetyLink: false,
    },
    {
      question: 'How should this product be stored and disposed of?',
      answer: storageAnswer,
      showSafetyLink: false,
    },
  ];
}

function renderProductFaqs(product) {
  if (!pmFaqList) return;
  const faqs = buildProductFaqs(product);

  pmFaqList.innerHTML = faqs
    .map((faq, idx) => {
      const isOpen = idx === 0;
      const panelId = `pm-faq-panel-${idx}`;
      const safetyLinkHtml = faq.showSafetyLink
        ? `<div><button type="button" class="pm-faq-safety-link" data-open-safety-chart>View Farmer Safety Chart &rarr;</button></div>`
        : '';

      return `
        <div class="pm-faq-item ${isOpen ? 'is-open' : ''}">
          <button
            type="button"
            class="pm-faq-trigger"
            aria-expanded="${isOpen ? 'true' : 'false'}"
            aria-controls="${panelId}"
          >
            <span>${escapeHtml(faq.question)}</span>
            <span class="pm-faq-icon" aria-hidden="true">${isOpen ? '−' : '+'}</span>
          </button>
          <div id="${panelId}" class="pm-faq-panel" ${isOpen ? '' : 'hidden'}>
            <p>${escapeHtml(faq.answer)}</p>
            ${safetyLinkHtml}
          </div>
        </div>
      `;
    })
    .join('');

  pmFaqList.querySelectorAll('.pm-faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const parent = trigger.closest('.pm-faq-item');
      const panelId = trigger.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!parent || !panel) return;

      const willOpen = trigger.getAttribute('aria-expanded') !== 'true';

      pmFaqList.querySelectorAll('.pm-faq-item').forEach((item) => {
        const btn = item.querySelector('.pm-faq-trigger');
        const icon = item.querySelector('.pm-faq-icon');
        const pId = btn?.getAttribute('aria-controls');
        const pEl = pId ? document.getElementById(pId) : null;
        item.classList.remove('is-open');
        btn?.setAttribute('aria-expanded', 'false');
        if (icon) icon.textContent = '+';
        pEl?.setAttribute('hidden', '');
      });

      if (willOpen) {
        parent.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
        const icon = parent.querySelector('.pm-faq-icon');
        if (icon) icon.textContent = '−';
        panel.removeAttribute('hidden');
      }
    });
  });

  pmFaqList.querySelectorAll('[data-open-safety-chart]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeProductModal();
      if (safetyPanel && safetyToggleBtn) {
        safetyPanel.removeAttribute('hidden');
        safetyToggleBtn.textContent = 'Hide Farmer Safety Chart';
        safetyPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });
}

function openProductModal(product) {
  if (!productModal) return;
  state.activeModalProduct = product;

  if (pmImage) {
    pmImage.src = product.image;
    pmImage.alt = `${product.name} product packaging and label`;
  }
  if (pmMeta) {
    pmMeta.textContent = `${product.portfolioGroup} · ${product.labelCategory}`;
  }
  if (pmTitle) pmTitle.textContent = product.name;
  if (pmCategory) pmCategory.textContent = product.labelCategory;
  if (pmComposition) pmComposition.textContent = product.composition;

  if (pmPackWrap && pmPackNote) {
    if (product.packNote) {
      pmPackNote.textContent = product.packNote;
      pmPackWrap.removeAttribute('hidden');
    } else {
      pmPackWrap.setAttribute('hidden', '');
    }
  }

  renderProductFaqs(product);

  if (pmWaDirectBtn) {
    pmWaDirectBtn.href = getWhatsAppHref(
      `Hello Kelvin Industries, I want to book ${product.name} (${product.composition}). Please share availability and booking details.`
    );
  }

  productModal.removeAttribute('hidden');
  document.body.style.overflow = 'hidden';
}

function closeProductModal() {
  if (!productModal) return;
  productModal.setAttribute('hidden', '');
  state.activeModalProduct = null;
  document.body.style.overflow = '';
}

pmCloseBtn?.addEventListener('click', closeProductModal);
productModal?.addEventListener('click', (event) => {
  if (event.target === productModal) closeProductModal();
});

pmAddBookingBtn?.addEventListener('click', () => {
  if (!state.activeModalProduct) return;
  const prodId = state.activeModalProduct.id;
  closeProductModal();
  addProductToBooking(prodId, true);
});

// ============================================================================
// Full WhatsApp Booking System
// ============================================================================
const basketCountEl = document.getElementById('basket-count');
const dockBookingCountEl = document.getElementById('dock-booking-count');
const clearBasketBtn = document.getElementById('clear-basket-btn');
const bookingItemsListEl = document.getElementById('booking-items-list');
const bookingEmptyNoteEl = document.getElementById('booking-empty-note');
const quickAddSelect = document.getElementById('quick-add-select');
const quickAddBtn = document.getElementById('quick-add-btn');

const bookingForm = document.getElementById('booking-form');
const bookingFormContainer = document.getElementById('booking-form-container');
const bookingConfirmedBox = document.getElementById('booking-confirmed-box');
const confirmedRefEl = document.getElementById('confirmed-ref');
const confirmedSummaryTextEl = document.getElementById('confirmed-summary-text');
const confirmedWaLink = document.getElementById('confirmed-wa-link');
const copyPreviewBtn = document.getElementById('copy-preview-btn');
const copyConfirmedBtn = document.getElementById('copy-confirmed-btn');
const newBookingBtn = document.getElementById('new-booking-btn');
const waPreviewTextEl = document.getElementById('wa-preview-text');

const bkName = document.getElementById('bk-name');
const bkPhone = document.getElementById('bk-phone');
const bkLocation = document.getElementById('bk-location');
const bkCustomerType = document.getElementById('bk-customer-type');
const bkOrderType = document.getElementById('bk-order-type');
const bkDate = document.getElementById('bk-date');
const bkCompany = document.getElementById('bk-company');
const bkNotes = document.getElementById('bk-notes');

const bookingProductSearchInput = document.getElementById('booking-product-search');

// Populate quick-add dropdown (supports live search filtering)
function populateQuickAddSelect(filterText = '') {
  if (!quickAddSelect) return;
  const raw = filterText.trim().toLowerCase();
  const tokens = tokenizeQuery(filterText);

  const items =
    tokens.length === 0
      ? PRODUCTS
      : PRODUCTS.map((product) => ({
          product,
          score: getSearchScore(product, tokens, raw),
        }))
          .filter((entry) => entry.score >= 0)
          .sort((a, b) => b.score - a.score)
          .map((entry) => entry.product);

  if (items.length === 0) {
    quickAddSelect.innerHTML = `<option value="">No matching products</option>`;
    return;
  }

  quickAddSelect.innerHTML = items
    .map(
      (p) => `<option value="${p.id}">${escapeHtml(p.name)} — ${escapeHtml(p.labelCategory)}</option>`
    )
    .join('');
}

populateQuickAddSelect();

bookingProductSearchInput?.addEventListener('input', (event) => {
  populateQuickAddSelect(event.target.value);
});

quickAddBtn?.addEventListener('click', () => {
  if (!quickAddSelect || !quickAddSelect.value) return;
  addProductToBooking(quickAddSelect.value, false);
});

clearBasketBtn?.addEventListener('click', () => {
  state.bookingItems = [];
  saveBookingItems();
  renderProducts();
  renderBookingBasket();
});

function buildBookingMessage(refId = 'DRAFT') {
  const lines = [
    `*KELVIN INDUSTRIES — PRODUCT BOOKING*`,
    `Ref: ${refId}`,
    `--------------------------------`,
  ];

  if (state.bookingItems.length > 0) {
    lines.push(`*Booked Products:*`);
    state.bookingItems.forEach((item, idx) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      if (product) {
        lines.push(
          `${idx + 1}. ${product.name} (${product.labelCategory}) — Qty: ${item.qty} | Pack: ${item.pack}`
        );
      }
    });
  } else {
    lines.push(`*Booked Products:* (No products selected yet)`);
  }

  lines.push(`--------------------------------`);
  lines.push(`*Customer Details:*`);
  lines.push(`Name: ${bkName?.value.trim() || '[Your Name]'}`);
  lines.push(`Mobile: ${bkPhone?.value.trim() || '[Mobile Number]'}`);
  lines.push(`Location: ${bkLocation?.value.trim() || '[Village/Town, District, State]'}`);
  lines.push(`Customer Type: ${bkCustomerType?.value || 'Farmer'}`);
  lines.push(`Booking Type: ${bkOrderType?.value || 'Product Order Booking'}`);

  if (bkCompany?.value.trim()) {
    lines.push(`Firm / Farm: ${bkCompany.value.trim()}`);
  }
  if (bkDate?.value) {
    lines.push(`Preferred Date: ${bkDate.value}`);
  }
  if (bkNotes?.value.trim()) {
    lines.push(`Notes: ${bkNotes.value.trim()}`);
  }

  lines.push(`--------------------------------`);
  lines.push(`Sent via Kelvin Industries Website`);
  return lines.join('\n');
}

function updateLivePreview() {
  if (waPreviewTextEl) {
    waPreviewTextEl.textContent = buildBookingMessage('DRAFT');
  }
}

function renderBookingBasket() {
  const totalCount = state.bookingItems.reduce((sum, item) => sum + item.qty, 0);
  if (basketCountEl) basketCountEl.textContent = String(totalCount);
  if (dockBookingCountEl) dockBookingCountEl.textContent = String(totalCount);

  if (clearBasketBtn) {
    if (state.bookingItems.length > 0) {
      clearBasketBtn.removeAttribute('hidden');
    } else {
      clearBasketBtn.setAttribute('hidden', '');
    }
  }

  if (bookingEmptyNoteEl) {
    if (state.bookingItems.length > 0) {
      bookingEmptyNoteEl.setAttribute('hidden', '');
    } else {
      bookingEmptyNoteEl.removeAttribute('hidden');
    }
  }

  if (bookingItemsListEl) {
    bookingItemsListEl.innerHTML = state.bookingItems
      .map((item) => {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        if (!product) return '';

        const packOptions = PACK_PREFERENCES.map(
          (opt) => `<option value="${opt}" ${item.pack === opt ? 'selected' : ''}>${opt}</option>`
        ).join('');

        return `
          <div class="booking-item-row">
            <img src="${product.image}" alt="${product.name}" class="booking-item-thumb" referrerpolicy="no-referrer" />
            <div>
              <p style="font-family: var(--font-display); font-size: 0.9rem; font-weight: 700; color: var(--forest)">
                ${product.name}
              </p>
              <p style="font-size: 0.76rem; color: var(--muted)">${product.composition}</p>
            </div>
            <div class="booking-item-controls">
              <select class="pack-select" data-pack-select="${product.id}" aria-label="Pack preference for ${product.name}">
                ${packOptions}
              </select>
              <div class="qty-stepper">
                <button type="button" class="qty-btn" data-bk-dec="${product.id}" aria-label="Decrease quantity">-</button>
                <span class="tabular-nums" style="min-width: 18px; text-align: center; font-weight: 700">${item.qty}</span>
                <button type="button" class="qty-btn" data-bk-inc="${product.id}" aria-label="Increase quantity">+</button>
              </div>
              <button type="button" class="remove-item-btn" data-bk-remove="${product.id}" aria-label="Remove ${product.name}">
                &times;
              </button>
            </div>
          </div>
        `;
      })
      .join('');

    bookingItemsListEl.querySelectorAll('[data-bk-dec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-bk-dec');
        if (id) updateBookingQty(id, -1);
      });
    });

    bookingItemsListEl.querySelectorAll('[data-bk-inc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-bk-inc');
        if (id) updateBookingQty(id, 1);
      });
    });

    bookingItemsListEl.querySelectorAll('[data-bk-remove]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-bk-remove');
        if (!id) return;
        state.bookingItems = state.bookingItems.filter((item) => item.productId !== id);
        saveBookingItems();
        renderProducts();
        renderBookingBasket();
      });
    });

    bookingItemsListEl.querySelectorAll('[data-pack-select]').forEach((select) => {
      select.addEventListener('change', (e) => {
        const id = select.getAttribute('data-pack-select');
        const target = state.bookingItems.find((item) => item.productId === id);
        if (target) {
          target.pack = e.target.value;
          saveBookingItems();
          updateLivePreview();
        }
      });
    });
  }

  updateLivePreview();
}

[bkName, bkPhone, bkLocation, bkCustomerType, bkOrderType, bkDate, bkCompany, bkNotes].forEach(
  (input) => {
    input?.addEventListener('input', updateLivePreview);
    input?.addEventListener('change', updateLivePreview);
  }
);

function setFieldError(inputEl, errEl, message) {
  if (!errEl) return;
  if (message) {
    errEl.textContent = message;
    errEl.removeAttribute('hidden');
    inputEl?.classList.add('has-error');
  } else {
    errEl.textContent = '';
    errEl.setAttribute('hidden', '');
    inputEl?.classList.remove('has-error');
  }
}

bookingForm?.addEventListener('submit', (event) => {
  event.preventDefault();

  const errNameEl = document.getElementById('err-bk-name');
  const errPhoneEl = document.getElementById('err-bk-phone');
  const errLocationEl = document.getElementById('err-bk-location');
  const errItemsEl = document.getElementById('err-bk-items');

  let hasError = false;

  if (!bkName || bkName.value.trim().length < 2) {
    setFieldError(bkName, errNameEl, 'Please enter your full name.');
    hasError = true;
  } else {
    setFieldError(bkName, errNameEl, '');
  }

  const digits = (bkPhone?.value || '').replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) {
    setFieldError(bkPhone, errPhoneEl, 'Please enter a valid 10-digit mobile number.');
    hasError = true;
  } else {
    setFieldError(bkPhone, errPhoneEl, '');
  }

  if (!bkLocation || bkLocation.value.trim().length < 3) {
    setFieldError(bkLocation, errLocationEl, 'Please enter your village, town, or district.');
    hasError = true;
  } else {
    setFieldError(bkLocation, errLocationEl, '');
  }

  if (state.bookingItems.length === 0) {
    setFieldError(null, errItemsEl, 'Please add at least one product to your booking list.');
    hasError = true;
  } else {
    setFieldError(null, errItemsEl, '');
  }

  if (hasError) return;

  const refId = `KI-BK-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  const finalMessage = buildBookingMessage(refId);

  if (confirmedRefEl) confirmedRefEl.textContent = refId;
  if (confirmedSummaryTextEl) confirmedSummaryTextEl.textContent = finalMessage;
  if (confirmedWaLink) confirmedWaLink.href = getWhatsAppHref(finalMessage);

  bookingFormContainer?.setAttribute('hidden', '');
  bookingConfirmedBox?.removeAttribute('hidden');
});

newBookingBtn?.addEventListener('click', () => {
  bookingConfirmedBox?.setAttribute('hidden', '');
  bookingFormContainer?.removeAttribute('hidden');
});

async function copyTextWithFeedback(buttonEl, text, originalLabel) {
  if (!buttonEl || !navigator.clipboard) return;
  try {
    await navigator.clipboard.writeText(text);
    buttonEl.textContent = 'Copied';
    setTimeout(() => {
      buttonEl.textContent = originalLabel;
    }, 1800);
  } catch {
    // Clipboard unavailable in restricted context
  }
}

copyPreviewBtn?.addEventListener('click', () => {
  copyTextWithFeedback(copyPreviewBtn, buildBookingMessage('DRAFT'), 'Copy Summary');
});

copyConfirmedBtn?.addEventListener('click', () => {
  copyTextWithFeedback(
    copyConfirmedBtn,
    confirmedSummaryTextEl?.textContent || '',
    'Copy Booking Text'
  );
});

// ============================================================================
// Floating WhatsApp Support Widget
// ============================================================================
const toggleSupportBtn = document.getElementById('toggle-support-widget');
const closeSupportBtn = document.getElementById('close-support-widget');
const supportCard = document.getElementById('floating-support-card');
const supportCustomMsg = document.getElementById('support-custom-msg');
const supportSendWa = document.getElementById('support-send-wa');

function syncSupportWaLink() {
  if (!supportSendWa || !supportCustomMsg) return;
  const text =
    supportCustomMsg.value.trim() ||
    'Hello Kelvin Industries, I need assistance with your agricultural products.';
  supportSendWa.href = getWhatsAppHref(text);
}

toggleSupportBtn?.addEventListener('click', () => {
  if (!supportCard) return;
  const isHidden = supportCard.hasAttribute('hidden');
  if (isHidden) {
    supportCard.removeAttribute('hidden');
    toggleSupportBtn.setAttribute('aria-expanded', 'true');
  } else {
    supportCard.setAttribute('hidden', '');
    toggleSupportBtn.setAttribute('aria-expanded', 'false');
  }
});

closeSupportBtn?.addEventListener('click', () => {
  supportCard?.setAttribute('hidden', '');
  toggleSupportBtn?.setAttribute('aria-expanded', 'false');
});

supportCustomMsg?.addEventListener('input', syncSupportWaLink);

document.querySelectorAll('[data-support-topic]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const topic = btn.getAttribute('data-support-topic');
    if (supportCustomMsg && topic) {
      supportCustomMsg.value = `Hello Kelvin Industries Support, I need help regarding: ${topic}.`;
      syncSupportWaLink();
    }
  });
});

// ============================================================================
// Legal Modal (Privacy Policy & Terms)
// ============================================================================
const legalModal = document.getElementById('legal-modal');
const legalCloseBtn = document.getElementById('legal-close-btn');
const legalTitle = document.getElementById('legal-title');
const legalBody = document.getElementById('legal-body');

function openLegalModal(type) {
  if (!legalModal || !legalTitle || !legalBody) return;
  if (type === 'privacy') {
    legalTitle.textContent = 'Privacy Policy';
    legalBody.innerHTML = `
      <p>
        Kelvin Industries respects your privacy. Details entered in our WhatsApp booking builder
        are formatted directly on your device so you can send your booking request to Kelvin
        Industries via WhatsApp.
      </p>
      <p style="margin-top: 12px">
        We do not sell or share your personal contact information with unrelated third parties. For
        queries, reach us at ${COMPANY_CONFIG.email} or ${COMPANY_CONFIG.phoneDisplay}.
      </p>
    `;
  } else {
    legalTitle.textContent = 'Terms and Conditions';
    legalBody.innerHTML = `
      <p>
        Product names, categories, and compositions shown on this website match the physical
        packaging labels supplied by Kelvin Industries. Always read and follow the complete printed
        label and leaflet on each physical pack prior to agricultural use.
      </p>
      <p style="margin-top: 12px">
        Product bookings submitted via WhatsApp are subject to availability and confirmation by
        Kelvin Industries (${COMPANY_CONFIG.address}).
      </p>
    `;
  }
  legalModal.removeAttribute('hidden');
  document.body.style.overflow = 'hidden';
}

function closeLegalModal() {
  legalModal?.setAttribute('hidden', '');
  document.body.style.overflow = '';
}

document.querySelectorAll('[data-legal]').forEach((btn) => {
  btn.addEventListener('click', () => {
    openLegalModal(btn.getAttribute('data-legal'));
  });
});

legalCloseBtn?.addEventListener('click', closeLegalModal);
legalModal?.addEventListener('click', (event) => {
  if (event.target === legalModal) closeLegalModal();
});

// ============================================================================
// Global Quick Search Modal (Navbar + "/" or Ctrl/Cmd+K Shortcut)
// ============================================================================
const navSearchBtn = document.getElementById('nav-search-btn');
const globalSearchModal = document.getElementById('global-search-modal');
const globalSearchInput = document.getElementById('global-search-input');
const globalSearchClearBtn = document.getElementById('global-search-clear');
const globalSearchCloseBtn = document.getElementById('global-search-close');
const globalSearchBody = document.getElementById('global-search-body');
const globalSearchStatus = document.getElementById('global-search-status');
const globalApplyCatalogueBtn = document.getElementById('global-apply-catalogue-btn');
let globalActiveIndex = -1;

function renderGlobalSearchResults() {
  if (!globalSearchBody || !globalSearchInput) return;
  const query = globalSearchInput.value;
  const raw = query.trim().toLowerCase();
  const tokens = tokenizeQuery(query);
  globalActiveIndex = -1;

  if (globalSearchClearBtn) {
    if (query.trim().length > 0) {
      globalSearchClearBtn.removeAttribute('hidden');
    } else {
      globalSearchClearBtn.setAttribute('hidden', '');
    }
  }

  if (tokens.length === 0) {
    const recent = loadRecentSearches();
    const featured = PRODUCTS.filter((p) => p.featured);

    const recentBlock =
      recent.length > 0
        ? `
          <div class="suggestion-section">
            <div class="suggestion-section-head">
              <span>Recent Searches</span>
              <button type="button" id="clear-recent-global" class="text-action-btn" style="min-height: 20px; font-size: 0.7rem">Clear</button>
            </div>
            <div class="suggestion-chips-wrap">
              ${recent
                .map(
                  (term) =>
                    `<button type="button" class="suggestion-chip" data-global-term="${escapeHtml(term)}">${escapeHtml(term)}</button>`
                )
                .join('')}
            </div>
          </div>
        `
        : '';

    const popularBlock = `
      <div class="suggestion-section">
        <div class="suggestion-section-head">
          <span>Popular Ingredients &amp; Categories</span>
        </div>
        <div class="suggestion-chips-wrap">
          ${POPULAR_SEARCH_TERMS.map(
            (term) =>
              `<button type="button" class="suggestion-chip" data-global-term="${escapeHtml(term)}">${escapeHtml(term)}</button>`
          ).join('')}
        </div>
      </div>
    `;

    const featuredBlock = `
      <div class="suggestion-section">
        <div class="suggestion-section-head">
          <span>Featured Products</span>
        </div>
      </div>
      ${featured
        .map(
          (product) => `
            <div class="global-search-row" data-global-row="${product.id}">
              <button type="button" class="global-search-row-main" data-global-view="${product.id}">
                <img src="${product.image}" alt="" class="suggestion-thumb" referrerpolicy="no-referrer" />
                <div class="suggestion-info">
                  <div class="suggestion-title">${escapeHtml(product.name)}</div>
                  <div class="suggestion-sub">${escapeHtml(product.composition)} · ${escapeHtml(product.labelCategory)}</div>
                </div>
              </button>
              <button type="button" class="btn btn-sm btn-outline-forest" data-global-book="${product.id}">+ Book</button>
            </div>
          `
        )
        .join('')}
    `;

    globalSearchBody.innerHTML = `${recentBlock}${popularBlock}${featuredBlock}`;
    if (globalSearchStatus) {
      globalSearchStatus.textContent = `${PRODUCTS.length} formulations ready to search`;
    }
    bindGlobalSearchActions();
    return;
  }

  const results = PRODUCTS.map((product) => ({
    product,
    score: getSearchScore(product, tokens, raw),
  }))
    .filter((entry) => entry.score >= 0)
    .sort((a, b) => b.score - a.score);

  if (globalSearchStatus) {
    globalSearchStatus.textContent = `${results.length} matching formulation${results.length === 1 ? '' : 's'}`;
  }

  if (results.length === 0) {
    globalSearchBody.innerHTML = `
      <div style="padding: 32px 20px; text-align: center">
        <p style="font-weight: 700; color: var(--forest)">No formulations found for &ldquo;${escapeHtml(query.trim())}&rdquo;</p>
        <p style="margin-top: 6px; font-size: 0.85rem; color: var(--muted)">
          Try searching by ingredient (e.g. Emamectin, Azoxystrobin), formulation (EC, SC, GR), or category.
        </p>
      </div>
    `;
    return;
  }

  globalSearchBody.innerHTML = results
    .slice(0, 20)
    .map(({ product }) => {
      const inBooking = getBookingItem(product.id);
      return `
        <div class="global-search-row" data-global-row="${product.id}">
          <button type="button" class="global-search-row-main" data-global-view="${product.id}">
            <img src="${product.image}" alt="" class="suggestion-thumb" referrerpolicy="no-referrer" />
            <div class="suggestion-info">
              <div class="suggestion-title">${highlightText(product.name, tokens)}</div>
              <div class="suggestion-sub">${highlightText(product.composition, tokens)} · ${highlightText(product.labelCategory, tokens)}</div>
            </div>
          </button>
          <button type="button" class="btn btn-sm ${inBooking ? 'btn-forest' : 'btn-outline-forest'}" data-global-book="${product.id}">
            ${inBooking ? `Booked (${inBooking.qty})` : '+ Book'}
          </button>
        </div>
      `;
    })
    .join('');

  bindGlobalSearchActions();
}

function bindGlobalSearchActions() {
  document.getElementById('clear-recent-global')?.addEventListener('click', () => {
    clearRecentSearches();
    renderGlobalSearchResults();
  });

  globalSearchBody?.querySelectorAll('[data-global-term]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const term = chip.getAttribute('data-global-term') || '';
      if (globalSearchInput) globalSearchInput.value = term;
      saveRecentSearch(term);
      renderGlobalSearchResults();
      globalSearchInput?.focus();
    });
  });

  globalSearchBody?.querySelectorAll('[data-global-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-global-view');
      const product = PRODUCTS.find((p) => p.id === id);
      if (globalSearchInput?.value.trim()) saveRecentSearch(globalSearchInput.value);
      closeGlobalSearchModal();
      if (product) openProductModal(product);
    });
  });

  globalSearchBody?.querySelectorAll('[data-global-book]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-global-book');
      if (!id) return;
      if (globalSearchInput?.value.trim()) saveRecentSearch(globalSearchInput.value);
      addProductToBooking(id, false);
      renderGlobalSearchResults();
    });
  });
}

function openGlobalSearchModal() {
  if (!globalSearchModal) return;
  globalSearchModal.removeAttribute('hidden');
  document.body.style.overflow = 'hidden';
  if (globalSearchInput && state.searchQuery && !globalSearchInput.value) {
    globalSearchInput.value = state.searchQuery;
  }
  renderGlobalSearchResults();
  setTimeout(() => globalSearchInput?.focus(), 20);
}

function closeGlobalSearchModal() {
  if (!globalSearchModal || globalSearchModal.hasAttribute('hidden')) return;
  globalSearchModal.setAttribute('hidden', '');
  document.body.style.overflow = '';
}

navSearchBtn?.addEventListener('click', openGlobalSearchModal);
globalSearchCloseBtn?.addEventListener('click', closeGlobalSearchModal);
globalSearchModal?.addEventListener('click', (event) => {
  if (event.target === globalSearchModal) closeGlobalSearchModal();
});

globalSearchInput?.addEventListener('input', renderGlobalSearchResults);
globalSearchInput?.addEventListener('keydown', (event) => {
  const rows = globalSearchBody?.querySelectorAll('.global-search-row');
  if (event.key === 'ArrowDown' && rows && rows.length > 0) {
    event.preventDefault();
    globalActiveIndex = (globalActiveIndex + 1) % rows.length;
    updateSuggestionHighlight(globalSearchBody, '.global-search-row', globalActiveIndex);
  } else if (event.key === 'ArrowUp' && rows && rows.length > 0) {
    event.preventDefault();
    globalActiveIndex = globalActiveIndex <= 0 ? rows.length - 1 : globalActiveIndex - 1;
    updateSuggestionHighlight(globalSearchBody, '.global-search-row', globalActiveIndex);
  } else if (event.key === 'Enter') {
    if (globalActiveIndex >= 0 && rows && rows[globalActiveIndex]) {
      event.preventDefault();
      const viewBtn = rows[globalActiveIndex].querySelector('[data-global-view]');
      if (viewBtn instanceof HTMLElement) viewBtn.click();
    } else if (globalSearchInput.value.trim()) {
      event.preventDefault();
      globalApplyCatalogueBtn?.click();
    }
  }
});

globalSearchClearBtn?.addEventListener('click', () => {
  if (globalSearchInput) globalSearchInput.value = '';
  renderGlobalSearchResults();
  globalSearchInput?.focus();
});

globalApplyCatalogueBtn?.addEventListener('click', () => {
  const query = globalSearchInput?.value || '';
  if (query.trim()) {
    saveRecentSearch(query);
    state.selectedCategory = 'All';
    state.showAllProducts = true;
  }
  state.searchQuery = query;
  closeGlobalSearchModal();
  renderProducts();
  document.getElementById('products')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

window.addEventListener('keydown', (event) => {
  const target = event.target;
  const isTypingField =
    target instanceof HTMLInputElement ||
    target instanceof HTMLTextAreaElement ||
    target instanceof HTMLSelectElement ||
    (target instanceof HTMLElement && target.isContentEditable);

  if (
    ((event.key === '/' && !isTypingField) ||
      ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k')) &&
    globalSearchModal?.hasAttribute('hidden')
  ) {
    event.preventDefault();
    openGlobalSearchModal();
    return;
  }

  if (event.key === 'Escape') {
    hideSearchSuggestions();
    closeGlobalSearchModal();
    closeProductModal();
    closeLegalModal();
    supportCard?.setAttribute('hidden', '');
    toggleSupportBtn?.setAttribute('aria-expanded', 'false');
    mobileDrawer?.classList.remove('is-open');
    mobileToggleBtn?.setAttribute('aria-expanded', 'false');
  }
});

// ============================================================================
// Scroll Reveal & Initial Render
// ============================================================================
const yearEl = document.getElementById('copyright-year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '-40px 0px', threshold: 0.05 }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}

renderProducts();
renderBookingBasket();
syncSupportWaLink();
