/**
 * Riung — Multi-Option Service Hub Showcase
 * Supports curated layout presets (No Statistics, Social Media Only, Minimal Links,
 * Conversion Hero, Digital Contact Card, Full Hub) plus real-time section toggles
 * and shareable query parameters (?preset=no-stats, ?preset=social-only, ?clean=1).
 */

const SERVICE_CONFIG = {
  slug: "vervedigital",
  publicUrl: "https://riung.id/vervedigital",
  service: {
    name: "Verve Digital",
    category: "Web Design & App Engineering Service",
    valueProp:
      "We design, build, and launch high-converting websites and apps for growing businesses — from strategy to live launch.",
    hours: "Mon–Sat · 09:00–18:00 WIB · Global Remote",
    verified: true,
    trustMetrics: [
      { icon: "star", value: "4.9/5", label: "Rating" },
      { icon: null, value: "120+", label: "Launches" },
      { icon: null, value: "< 15m", label: "Avg. Reply" },
    ],
  },
  socialChannels: [
    {
      id: "channel-wa",
      label: "WhatsApp",
      handle: "+62 812-3456-7890",
      desc: "Fast project inquiries & direct team chat",
      href: "https://wa.me/6281234567890",
      icon: "whatsapp",
      compact: true,
    },
    {
      id: "channel-ig",
      label: "Instagram",
      handle: "@vervedigital.co",
      desc: "UI reels, brand drops & behind-the-scenes",
      href: "https://instagram.com",
      icon: "instagram",
      compact: true,
    },
    {
      id: "channel-li",
      label: "LinkedIn",
      handle: "Verve Digital Studio",
      desc: "Client case studies & company updates",
      href: "https://linkedin.com",
      icon: "linkedin",
      compact: true,
    },
    {
      id: "channel-tt",
      label: "TikTok",
      handle: "@vervedigital",
      desc: "Short design teardowns & launch stories",
      href: "https://tiktok.com",
      icon: "tiktok",
      compact: false,
    },
    {
      id: "channel-yt",
      label: "YouTube",
      handle: "Verve Digital",
      desc: "Product walkthroughs & website makeovers",
      href: "https://youtube.com",
      icon: "youtube",
      compact: false,
    },
    {
      id: "channel-x",
      label: "X (Twitter)",
      handle: "@vervedigital",
      desc: "Daily notes on product design & shipping",
      href: "https://x.com",
      icon: "x",
      compact: false,
    },
    {
      id: "channel-web",
      label: "Official Website",
      handle: "vervedigital.co",
      desc: "Full portfolio, services & client reviews",
      href: "https://example.com",
      icon: "globe",
      compact: true,
    },
    {
      id: "channel-mail",
      label: "Email",
      handle: "hello@vervedigital.co",
      desc: "Partnerships, RFPs & enterprise inquiries",
      href: "mailto:hello@vervedigital.co",
      icon: "mail",
      compact: true,
    },
  ],
  featured: {
    id: "featured-consultation",
    eyebrow: "Free Consultation",
    title: "Launch Your Website in 14 Days",
    description: "Custom UI/UX, full-stack build & SEO setup tailored to your business goals.",
    cta: "Book Discovery Call",
    meta: "30 min · Free",
    href: "https://cal.com/example/discovery",
  },
  bentoTiles: [
    {
      id: "bento-pricing",
      variant: "warm",
      icon: "tag",
      tag: "From $499",
      title: "Packages & Pricing",
      subtitle: "Compare service tiers",
      href: "https://example.com/pricing",
    },
    {
      id: "bento-whatsapp",
      variant: "cool",
      icon: "message",
      tag: "Online",
      title: "Chat With Our Team",
      subtitle: "Instant WhatsApp reply",
      href: "https://wa.me/6281234567890",
    },
  ],
  links: [
    {
      id: "link-services",
      title: "Our Core Services",
      subtitle: "Landing pages, web apps, mobile UI & rebrands",
      badge: "Popular",
      icon: "briefcase",
      tone: "amber",
      href: "https://example.com/services",
    },
    {
      id: "link-cases",
      title: "Client Case Studies & Results",
      subtitle: "See 40+ shipped projects and measurable ROI",
      badge: null,
      icon: "chart",
      tone: "emerald",
      href: "https://example.com/case-studies",
    },
    {
      id: "link-quote",
      title: "Request a Custom Quote",
      subtitle: "Share your scope and get an estimate within 24h",
      badge: "Fast",
      icon: "clipboard",
      tone: "violet",
      href: "https://example.com/quote",
    },
    {
      id: "link-faq",
      title: "Process, Timelines & FAQ",
      subtitle: "How we work, revision policy & post-launch support",
      badge: null,
      icon: "help",
      tone: "sky",
      href: "https://example.com/faq",
    },
    {
      id: "link-website",
      title: "Visit Official Website",
      subtitle: "vervedigital.co — Full company overview & reviews",
      badge: null,
      icon: "globe",
      tone: "rose",
      href: "https://example.com",
    },
  ],
};

/* ==========================================================================
   Curated Page Option Presets
   ========================================================================== */

const PRESETS = [
  {
    id: "no-stats",
    name: "No Statistics",
    shortName: "No Stats",
    tag: "Clean Public",
    description: "Hides click telemetry and rating/launch metrics while keeping the full service hub.",
    options: {
      showTelemetry: false,
      showTrustStats: false,
      showVerifiedAndLive: true,
      showBio: true,
      socialMode: "icons",
      showHero: true,
      showBento: true,
      showLinks: true,
      showBrochure: true,
      showHours: true,
      showFooterBrand: true,
    },
  },
  {
    id: "social-only",
    name: "Social Media Only",
    shortName: "Social Only",
    tag: "Social Hub",
    description: "Focuses exclusively on brand identity and rich social media channel cards.",
    options: {
      showTelemetry: false,
      showTrustStats: false,
      showVerifiedAndLive: true,
      showBio: true,
      socialMode: "cards",
      showHero: false,
      showBento: false,
      showLinks: false,
      showBrochure: false,
      showHours: false,
      showFooterBrand: true,
    },
  },
  {
    id: "minimal-links",
    name: "Minimal Link List",
    shortName: "Minimal Links",
    tag: "Minimalist",
    description: "Classic distraction-free link stack with compact social icons and no hero cards.",
    options: {
      showTelemetry: false,
      showTrustStats: false,
      showVerifiedAndLive: false,
      showBio: true,
      socialMode: "icons",
      showHero: false,
      showBento: false,
      showLinks: true,
      showBrochure: false,
      showHours: false,
      showFooterBrand: true,
    },
  },
  {
    id: "conversion-hero",
    name: "Hero & Quick Actions",
    shortName: "Conversion",
    tag: "High Intent",
    description: "Spotlight offer card + 2 Bento action tiles for ad campaigns and direct bookings.",
    options: {
      showTelemetry: false,
      showTrustStats: true,
      showVerifiedAndLive: true,
      showBio: true,
      socialMode: "icons",
      showHero: true,
      showBento: true,
      showLinks: false,
      showBrochure: false,
      showHours: true,
      showFooterBrand: true,
    },
  },
  {
    id: "contact-card",
    name: "Digital Contact Card",
    shortName: "Contact Card",
    tag: "QR & Events",
    description: "Social directory paired with the Service Catalog PDF capture and business hours.",
    options: {
      showTelemetry: false,
      showTrustStats: false,
      showVerifiedAndLive: true,
      showBio: true,
      socialMode: "cards",
      showHero: false,
      showBento: false,
      showLinks: false,
      showBrochure: true,
      showHours: true,
      showFooterBrand: true,
    },
  },
  {
    id: "full-hub",
    name: "Full Service Hub",
    shortName: "Full Hub",
    tag: "All Modules",
    description: "Original full layout including click telemetry pill, trust stats, and all sections.",
    options: {
      showTelemetry: true,
      showTrustStats: true,
      showVerifiedAndLive: true,
      showBio: true,
      socialMode: "icons",
      showHero: true,
      showBento: true,
      showLinks: true,
      showBrochure: true,
      showHours: true,
      showFooterBrand: true,
    },
  },
];

const HERO_IMAGES = {
  portrait: { id: "portrait", label: "Portrait", src: "./assets/hero-portrait.jpg", position: "center 28%" },
  studio: { id: "studio", label: "Studio", src: "./assets/hero-studio.jpg", position: "center 52%" },
};

const BOLD_PALETTES = [
  { id: "emerald-lime", name: "Emerald & Lime", accent: "#DCFB38", surface: "#014318", hero: "#0E6C2D" },
  { id: "cobalt-volt", name: "Cobalt & Volt", accent: "#63F5FF", surface: "#071952", hero: "#163794" },
  { id: "crimson-butter", name: "Crimson & Gold", accent: "#FFE45E", surface: "#630A22", hero: "#8F1636" },
  { id: "violet-acid", name: "Violet & Acid", accent: "#E4FF4D", surface: "#2E0F66", hero: "#4B1F99" },
  { id: "tangerine-cream", name: "Sunset Punch", accent: "#FFF0A8", surface: "#942904", hero: "#BD3B0B" },
  { id: "obsidian-coral", name: "Obsidian Coral", accent: "#FF6B4A", surface: "#0C0C10", hero: "#1E1F27" },
];

const EDITORIAL_PALETTES = [
  { id: "coral", name: "Editorial Coral", accent: "#E45735", surface: "#F4F3EF", hero: "#202334" },
  { id: "ocean", name: "Ocean Cobalt", accent: "#2563EB", surface: "#F1F5FB", hero: "#16284D" },
  { id: "forest", name: "Forest Sage", accent: "#15803D", surface: "#F2F5F1", hero: "#193225" },
  { id: "violet", name: "Royal Violet", accent: "#7C3AED", surface: "#F5F3FA", hero: "#2A1E4A" },
  { id: "amber", name: "Sunset Amber", accent: "#C2590A", surface: "#F8F4ED", hero: "#332418" },
  { id: "noir", name: "Minimal Noir", accent: "#18181B", surface: "#F4F4F5", hero: "#1C1C20" },
];

const BOLD_CUSTOM_CSS_VAR_KEYS = [
  "--bold-outer-bg",
  "--bold-sheet-bg",
  "--bold-cover-top",
  "--bold-cover-mid",
  "--bold-cover-glow",
  "--bold-cover-warm",
  "--bold-display-color",
  "--bold-display-fg",
  "--bold-pill-bg",
  "--bold-pill-hover",
  "--bold-tile-a",
  "--bold-tile-b",
  "--bold-hero-bg",
  "--accent-brand",
  "--accent-brand-soft",
  "--hero-accent",
  "--hero-cta-bg",
  "--hero-cta-fg",
  "--hero-cta-hover",
  "--hero-tile-secondary",
];

const CUSTOM_CSS_VAR_KEYS = [
  "--bg-page",
  "--bg-orb-warm",
  "--bg-orb-cool",
  "--surface-subtle",
  "--surface-muted",
  "--accent-brand",
  "--accent-brand-soft",
  "--hero-bg",
  "--hero-accent",
  "--hero-cta-hover",
  "--hero-tile-secondary",
  "--tile-warm-bg",
  "--tile-warm-border",
  "--tile-warm-icon-bg",
  "--tile-warm-accent",
  "--tile-cool-bg",
  "--tile-cool-border",
  "--tile-cool-icon-bg",
  "--tile-cool-accent",
];

const TOGGLE_DEFINITIONS = [
  { key: "showTelemetry", title: "Live Click Counter", sub: "Top-left Riung telemetry pill" },
  { key: "showTrustStats", title: "Trust Statistics Strip", sub: "Rating, launches & reply time pills" },
  { key: "showVerifiedAndLive", title: "Verified & Live Status", sub: "Checkmark badge and online dot" },
  { key: "showBio", title: "Brand Description", sub: "Short value proposition text" },
  { key: "showHero", title: "Featured Hero Card", sub: "Primary dark consultation banner" },
  { key: "showBento", title: "2-Column Bento Tiles", sub: "Pricing and instant chat cards" },
  { key: "showLinks", title: "Service Link Stack", sub: "5 vertical service information links" },
  { key: "showBrochure", title: "Catalog PDF Capture", sub: "Email lead form for service deck" },
  { key: "showHours", title: "Operating Hours", sub: "Business hours line in footer" },
  { key: "showFooterBrand", title: "Riung Footer Badge", sub: "Powered by Riung pill button" },
];

/* ==========================================================================
   Inline SVG Icons
   ========================================================================== */

const ICONS = {
  whatsapp: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>`,
  instagram: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>`,
  linkedin: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>`,
  tiktok: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path></svg>`,
  youtube: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"></path><path d="m10 15 5-3-5-3z"></path></svg>`,
  x: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4l11.733 16h4.267l-11.733 -16z"></path><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"></path></svg>`,
  globe: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg>`,
  mail: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>`,
  tag: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"></path><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"></circle></svg>`,
  message: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"></path></svg>`,
  briefcase: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>`,
  chart: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v18h18"></path><path d="m19 9-5 5-4-4-3 3"></path></svg>`,
  clipboard: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"></rect><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><path d="M12 11h4"></path><path d="M12 16h4"></path><path d="M8 11h.01"></path><path d="M8 16h.01"></path></svg>`,
  help: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><path d="M12 17h.01"></path></svg>`,
  arrowRight: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>`,
  arrowUpRight: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"></path><path d="M7 7h10v10"></path></svg>`,
};

/* ==========================================================================
   State & Persistence
   ========================================================================== */

const STORAGE_KEYS = {
  clicks: "riung_service_clicks_v1",
  theme: "riung_theme_v1",
};

const params = new URLSearchParams(window.location.search);
const initialPresetId = PRESETS.some((p) => p.id === params.get("preset"))
  ? params.get("preset")
  : "no-stats";

function normalizeHex(raw) {
  if (!raw) return null;
  const cleaned = raw.trim().replace(/^#/, "");
  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return `#${cleaned.toUpperCase()}`;
  }
  return null;
}

const initialCustomHex = normalizeHex(params.get("color"));
const initialStyleMode = params.get("style") === "editorial" ? "editorial" : "bold";
const initialPalettePool = initialStyleMode === "bold" ? BOLD_PALETTES : EDITORIAL_PALETTES;
const initialDefaultPalette = initialStyleMode === "bold" ? "emerald-lime" : "coral";
const initialPaletteId = initialCustomHex
  ? "custom"
  : initialPalettePool.some((p) => p.id === params.get("palette"))
    ? params.get("palette")
    : initialDefaultPalette;

const initialHeaderMedia = params.get("header") === "logo" ? "logo" : "image";
const initialHeroImageId = HERO_IMAGES[params.get("cover")] ? params.get("cover") : "portrait";

const state = {
  activePresetId: initialPresetId,
  options: { ...getPresetById(initialPresetId).options },
  styleMode: initialStyleMode,
  headerMedia: initialHeaderMedia,
  heroImageId: initialHeroImageId,
  customHeroDataUrl: null,
  paletteId: initialPaletteId,
  customColor: initialCustomHex || (initialStyleMode === "bold" ? "#0E6C2D" : "#E45735"),
  iconTone: params.get("icons") === "brand" ? "brand" : "multi",
  purePreview: params.get("clean") === "1",
  frameMode: "canvas",
  clicks: loadClicks(),
  demoMode: true,
  utmSource: params.get("utm_source") || "ig_bio",
};

function getActivePaletteList() {
  return state.styleMode === "bold" ? BOLD_PALETTES : EDITORIAL_PALETTES;
}

function getPresetById(id) {
  return PRESETS.find((p) => p.id === id) || PRESETS[0];
}

function findMatchingPresetId(opts) {
  for (const preset of PRESETS) {
    const keys = Object.keys(preset.options);
    if (keys.every((k) => preset.options[k] === opts[k])) {
      return preset.id;
    }
  }
  return "custom";
}

function loadClicks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.clicks);
    return saved ? JSON.parse(saved) : {};
  } catch {
    return {};
  }
}

function saveClicks() {
  try {
    localStorage.setItem(STORAGE_KEYS.clicks, JSON.stringify(state.clicks));
  } catch {
    // Ignore storage errors
  }
}

function getAllTrackableItems() {
  return [
    { id: SERVICE_CONFIG.featured.id, label: SERVICE_CONFIG.featured.title },
    ...SERVICE_CONFIG.bentoTiles.map((t) => ({ id: t.id, label: t.title })),
    ...SERVICE_CONFIG.links.map((l) => ({ id: l.id, label: l.title })),
    ...SERVICE_CONFIG.socialChannels.map((c) => ({ id: c.id, label: c.label })),
    { id: "brochure-request", label: "Service Catalog Request" },
  ];
}

function buildShareablePageUrl() {
  try {
    const url = new URL(window.location.href);
    if (state.activePresetId !== "custom") {
      url.searchParams.set("preset", state.activePresetId);
    } else {
      url.searchParams.delete("preset");
    }

    if (state.styleMode !== "bold") {
      url.searchParams.set("style", state.styleMode);
    } else {
      url.searchParams.delete("style");
    }

    if (state.headerMedia !== "image") {
      url.searchParams.set("header", state.headerMedia);
      url.searchParams.delete("cover");
    } else {
      url.searchParams.delete("header");
      if (state.heroImageId !== "portrait" && state.heroImageId !== "custom") {
        url.searchParams.set("cover", state.heroImageId);
      } else {
        url.searchParams.delete("cover");
      }
    }

    const defaultPid = state.styleMode === "bold" ? "emerald-lime" : "coral";
    if (state.paletteId === "custom") {
      url.searchParams.delete("palette");
      url.searchParams.set("color", state.customColor.slice(1).toLowerCase());
    } else if (state.paletteId !== defaultPid) {
      url.searchParams.delete("color");
      url.searchParams.set("palette", state.paletteId);
    } else {
      url.searchParams.delete("palette");
      url.searchParams.delete("color");
    }

    if (state.iconTone === "brand") {
      url.searchParams.set("icons", "brand");
    } else {
      url.searchParams.delete("icons");
    }

    if (state.purePreview) {
      url.searchParams.set("clean", "1");
    } else {
      url.searchParams.delete("clean");
    }
    return url.toString();
  } catch {
    return SERVICE_CONFIG.publicUrl;
  }
}

function syncBrowserUrl() {
  try {
    const nextUrl = buildShareablePageUrl();
    window.history.replaceState({}, "", nextUrl);
  } catch {
    // Ignore history errors on file:// origins
  }
}

/* ==========================================================================
   Static Content Renderers (Service Hub)
   ========================================================================== */

function renderStaticHubContent() {
  const s = SERVICE_CONFIG.service;
  document.getElementById("serviceName").textContent = s.name;
  document.getElementById("serviceCategory").textContent = s.category;
  document.getElementById("serviceValueProp").textContent = s.valueProp;
  document.getElementById("serviceHours").textContent = s.hours;

  // Trust stats strip
  document.getElementById("trustStrip").innerHTML = s.trustMetrics
    .map(
      (m) => `
      <span class="trust-pill">
        ${m.icon === "star" ? `<span class="trust-pill-star" aria-hidden="true">★</span>` : ""}
        <strong>${m.value}</strong>
        <span>${m.label}</span>
      </span>`
    )
    .join("");

  // Compact Social Row (icons mode)
  const compactChannels = SERVICE_CONFIG.socialChannels.filter((c) => c.compact);
  document.getElementById("socialRow").innerHTML = compactChannels
    .map(
      (item) => `
      <a
        href="${item.href}"
        class="social-link"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="${item.label}"
        title="${item.label}"
        data-track-id="${item.id}"
        data-track-label="${item.label}"
      >
        ${ICONS[item.icon] || ""}
      </a>`
    )
    .join("");

  // Full Social Media Cards (cards mode)
  document.getElementById("socialCardsCount").textContent = `${SERVICE_CONFIG.socialChannels.length} channels`;
  document.getElementById("socialCardsSlot").innerHTML = SERVICE_CONFIG.socialChannels
    .map(
      (item) => `
      <a
        href="${item.href}"
        class="social-card"
        target="_blank"
        rel="noopener noreferrer"
        data-track-id="${item.id}"
        data-track-label="${item.label}"
      >
        <span class="social-card-icon social-card-icon--${item.icon}">
          ${ICONS[item.icon] || ""}
        </span>
        <span class="social-card-body">
          <span class="social-card-title-row">
            <span class="social-card-name">${item.label}</span>
            <span class="social-card-handle">${item.handle}</span>
          </span>
          <p class="social-card-desc">${item.desc}</p>
        </span>
        <span class="link-arrow" aria-hidden="true">
          ${ICONS.arrowUpRight}
        </span>
      </a>`
    )
    .join("");

  // Featured Hero Card
  const f = SERVICE_CONFIG.featured;
  document.getElementById("featuredCardSlot").innerHTML = `
    <a
      href="${f.href}"
      class="hero-card"
      target="_blank"
      rel="noopener noreferrer"
      data-track-id="${f.id}"
      data-track-label="${f.title}"
    >
      <svg class="hero-artwork" viewBox="0 0 200 200" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="heroGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" style="stop-color: var(--hero-accent)" stop-opacity="0.52" />
            <stop offset="100%" style="stop-color: var(--hero-accent)" stop-opacity="0" />
          </radialGradient>
        </defs>
        <circle cx="122" cy="72" r="76" fill="url(#heroGlow)" />
        <rect x="64" y="34" width="108" height="74" rx="14" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.18)" />
        <circle cx="79" cy="48" r="3" style="fill: var(--hero-accent)" />
        <circle cx="89" cy="48" r="3" fill="rgba(255,255,255,0.35)" />
        <circle cx="99" cy="48" r="3" fill="rgba(255,255,255,0.2)" />
        <path d="M78 86 L98 72 L116 79 L142 58 L156 64" style="stroke: var(--hero-accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
        <rect x="92" y="98" width="90" height="54" rx="14" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.14)" />
        <rect x="106" y="114" width="28" height="22" rx="6" style="fill: var(--hero-tile-secondary)" />
        <rect x="142" y="116" width="28" height="6" rx="3" fill="rgba(255,255,255,0.32)" />
        <rect x="142" y="128" width="20" height="5" rx="2.5" fill="rgba(255,255,255,0.18)" />
      </svg>
      <div class="hero-top">
        <span class="hero-eyebrow">
          <span class="hero-eyebrow-dot" aria-hidden="true"></span>
          ${f.eyebrow}
        </span>
      </div>
      <div class="hero-body">
        <h2 class="hero-title">${f.title}</h2>
        <p class="hero-desc">${f.description}</p>
      </div>
      <div class="hero-footer">
        <span class="hero-cta">
          ${f.cta}
          ${ICONS.arrowRight}
        </span>
        <span class="hero-meta">${f.meta}</span>
      </div>
    </a>
  `;

  // Bento Tiles
  document.getElementById("bentoTilesSlot").innerHTML = SERVICE_CONFIG.bentoTiles
    .map(
      (tile) => `
      <a
        href="${tile.href}"
        class="bento-tile bento-tile--${tile.variant}"
        target="_blank"
        rel="noopener noreferrer"
        data-track-id="${tile.id}"
        data-track-label="${tile.title}"
      >
        <div class="bento-tile-top">
          <span class="bento-icon">${ICONS[tile.icon] || ""}</span>
          <span class="bento-tag">${tile.tag}</span>
        </div>
        <div class="bento-tile-body">
          <h3 class="bento-tile-title">${tile.title}</h3>
          <p class="bento-tile-sub">${tile.subtitle}</p>
        </div>
      </a>`
    )
    .join("");

  // Stacked Links
  document.getElementById("linksCount").textContent = `${SERVICE_CONFIG.links.length} links`;
  document.getElementById("linkStackSlot").innerHTML = SERVICE_CONFIG.links
    .map(
      (link) => `
      <a
        href="${link.href}"
        class="link-card"
        target="_blank"
        rel="noopener noreferrer"
        data-track-id="${link.id}"
        data-track-label="${link.title}"
      >
        <span class="link-icon link-icon--${link.tone}">
          ${ICONS[link.icon] || ""}
        </span>
        <span class="link-content">
          <span class="link-title-row">
            <span class="link-title">${link.title}</span>
            ${link.badge ? `<span class="link-badge">${link.badge}</span>` : ""}
          </span>
          <p class="link-sub">${link.subtitle}</p>
        </span>
        <span class="link-arrow" aria-hidden="true">
          ${ICONS.arrowUpRight}
        </span>
      </a>`
    )
    .join("");
}

/* ==========================================================================
   Controls Renderer (Presets + Live Toggles)
   ========================================================================== */

function renderControls() {
  // Desktop Preset Cards
  document.getElementById("presetList").innerHTML = PRESETS.map(
    (p) => `
      <button
        type="button"
        class="preset-card"
        role="tab"
        data-preset-id="${p.id}"
        aria-selected="${state.activePresetId === p.id}"
      >
        <span class="preset-card-top">
          <span class="preset-card-title">${p.name}</span>
          <span class="preset-card-tag">${p.tag}</span>
        </span>
        <p class="preset-card-desc">${p.description}</p>
      </button>
    `
  ).join("");

  // Mobile Preset Pills
  document.getElementById("mobilePresetPills").innerHTML = PRESETS.map(
    (p) => `
      <button
        type="button"
        class="mobile-preset-pill"
        role="tab"
        data-preset-id="${p.id}"
        aria-selected="${state.activePresetId === p.id}"
      >
        ${p.shortName}
      </button>
    `
  ).join("");

  // Toggle Switches (shared markup for desktop sidebar and mobile drawer)
  const buildTogglesHtml = (prefix) =>
    TOGGLE_DEFINITIONS.map(
      (item) => `
      <label class="toggle-item" for="${prefix}-${item.key}">
        <span class="toggle-item-text">
          <span class="toggle-item-title">${item.title}</span>
          <span class="toggle-item-sub">${item.sub}</span>
        </span>
        <span class="toggle-switch">
          <input type="checkbox" id="${prefix}-${item.key}" data-option-key="${item.key}" />
          <span class="toggle-slider" aria-hidden="true"></span>
        </span>
      </label>
    `
    ).join("");

  document.getElementById("toggleList").innerHTML = buildTogglesHtml("desk");
  document.getElementById("mobileToggleList").innerHTML = buildTogglesHtml("mob");

  renderPaletteSwatches();
}

function renderPaletteSwatches() {
  const list = getActivePaletteList();
  const buildPalettesHtml = () =>
    list
      .map(
        (p) => `
      <button
        type="button"
        class="palette-swatch-btn"
        role="radio"
        data-palette-id="${p.id}"
        aria-checked="${state.paletteId === p.id}"
      >
        <span
          class="palette-chip"
          style="background: linear-gradient(135deg, ${p.surface} 52%, ${p.accent} 52%);"
          aria-hidden="true"
        ></span>
        <span class="palette-swatch-name">${p.name}</span>
      </button>
    `
      )
      .join("");

  document.getElementById("desktopPaletteGrid").innerHTML = buildPalettesHtml();
  document.getElementById("mobilePaletteGrid").innerHTML = buildPalettesHtml();
}

/* ==========================================================================
   Color Math & Dynamic Customer Palette Engine
   ========================================================================== */

function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

function rgbToHex(r, g, b) {
  const clamp = (n) => Math.max(0, Math.min(255, Math.round(n)));
  return (
    "#" +
    [clamp(r), clamp(g), clamp(b)]
      .map((v) => v.toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase()
  );
}

function mixRgb(a, b, weightA) {
  const w = Math.max(0, Math.min(1, weightA));
  return {
    r: a.r * w + b.r * (1 - w),
    g: a.g * w + b.g * (1 - w),
    b: a.b * w + b.b * (1 - w),
  };
}

function rgbString(c, alpha = 1) {
  const r = Math.round(c.r);
  const g = Math.round(c.g);
  const b = Math.round(c.b);
  return alpha < 1 ? `rgba(${r}, ${g}, ${b}, ${alpha})` : `rgb(${r}, ${g}, ${b})`;
}

function relativeLuminance({ r, g, b }) {
  const toLinear = (v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function clearCustomPaletteVars() {
  const rootStyle = document.documentElement.style;
  for (const key of CUSTOM_CSS_VAR_KEYS) {
    rootStyle.removeProperty(key);
  }
  const stageStyle = document.getElementById("previewStage").style;
  for (const key of BOLD_CUSTOM_CSS_VAR_KEYS) {
    stageStyle.removeProperty(key);
  }
}

function rgbToHsl({ r, g, b }) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0);
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h *= 60;
  }
  return { h, s, l };
}

function hslToRgb(h, s, l) {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r = 0;
  let g = 0;
  let b = 0;
  const hh = ((h % 360) + 360) % 360;
  if (hh < 60) [r, g, b] = [c, x, 0];
  else if (hh < 120) [r, g, b] = [x, c, 0];
  else if (hh < 180) [r, g, b] = [0, c, x];
  else if (hh < 240) [r, g, b] = [0, x, c];
  else if (hh < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  return { r: (r + m) * 255, g: (g + m) * 255, b: (b + m) * 255 };
}

function applyBoldCustomPaletteVars(hex) {
  const stage = document.getElementById("previewStage");
  const base = hexToRgb(hex);
  const hsl = rgbToHsl(base);
  const sat = Math.max(0.32, Math.min(0.88, hsl.s || 0.55));

  // Derive deep Linktree-style saturated sheet, outer backdrop, tonal pill & electric contrast highlight
  const outerRgb = hslToRgb(hsl.h, sat * 0.72, 0.16);
  const sheetRgb = hslToRgb(hsl.h, sat * 0.94, 0.14);
  const coverTop = hslToRgb(hsl.h, sat * 0.85, 0.08);
  const coverMid = hslToRgb(hsl.h, sat * 0.82, 0.19);
  const pillRgb = hslToRgb(hsl.h, sat * 0.86, 0.25);
  const pillHover = hslToRgb(hsl.h, sat * 0.88, 0.31);
  const tileA = hslToRgb(hsl.h, sat * 0.84, 0.23);
  const tileB = hslToRgb(hsl.h, sat * 0.82, 0.19);
  const heroStart = hslToRgb(hsl.h, sat * 0.9, 0.09);
  const heroEnd = hslToRgb(hsl.h, sat * 0.85, 0.22);

  // Electric high-contrast poster display accent (warm/luminous hue shift)
  const displayHue = (hsl.h + 46) % 360;
  const displayRgb = hslToRgb(displayHue, Math.max(0.75, sat), 0.68);
  const displayHover = hslToRgb(displayHue, Math.max(0.75, sat), 0.78);
  const displayFg = hslToRgb(hsl.h, sat * 0.9, 0.09);

  const vars = {
    "--bold-outer-bg": rgbString(outerRgb),
    "--bold-sheet-bg": rgbString(sheetRgb),
    "--bold-cover-top": rgbString(coverTop),
    "--bold-cover-mid": rgbString(coverMid),
    "--bold-cover-glow": rgbString(displayRgb, 0.26),
    "--bold-cover-warm": rgbString(hslToRgb((hsl.h + 24) % 360, sat, 0.55), 0.24),
    "--bold-display-color": rgbString(displayRgb),
    "--bold-display-fg": rgbString(displayFg),
    "--bold-pill-bg": rgbString(pillRgb),
    "--bold-pill-hover": rgbString(pillHover),
    "--bold-tile-a": rgbString(tileA),
    "--bold-tile-b": rgbString(tileB),
    "--bold-hero-bg": `linear-gradient(155deg, ${rgbString(heroStart)} 0%, ${rgbString(heroEnd)} 100%)`,
    "--accent-brand": rgbString(displayRgb),
    "--accent-brand-soft": rgbString(displayRgb, 0.18),
    "--hero-accent": rgbString(displayRgb),
    "--hero-cta-bg": rgbString(displayRgb),
    "--hero-cta-fg": rgbString(displayFg),
    "--hero-cta-hover": rgbString(displayHover),
    "--hero-tile-secondary": rgbString(displayRgb, 0.28),
  };

  clearCustomPaletteVars();
  Object.entries(vars).forEach(([k, v]) => stage.style.setProperty(k, v));
}

function applyCustomPaletteVars(hex) {
  const root = document.documentElement;
  const isDark = root.getAttribute("data-theme") === "dark";
  const base = hexToRgb(hex);
  const white = { r: 255, g: 255, b: 255 };
  const darkBase = { r: 16, g: 18, b: 26 };
  const lum = relativeLuminance(base);

  // Ensure accessible brand accent contrast against light or dark surfaces
  const safeLightAccent = lum > 0.52 ? mixRgb(base, darkBase, 0.56) : base;
  const safeDarkAccent = lum < 0.22 ? mixRgb(base, white, 0.58) : mixRgb(base, white, 0.78);
  const heroBright = mixRgb(base, white, 0.58);

  // Deep rich hero card gradient tinted with the customer's brand hue
  const heroStart = mixRgb(base, { r: 18, g: 20, b: 28 }, 0.16);
  const heroMid = mixRgb(base, { r: 26, g: 26, b: 38 }, 0.26);
  const heroEnd = mixRgb(base, { r: 22, g: 18, b: 30 }, 0.34);

  // Complementary soft cool hue shift (subtle channel rotation)
  const coolBase = { r: base.b, g: (base.g + base.b) / 2, b: base.r };

  const vars = isDark
    ? {
        "--bg-page": rgbString(mixRgb(base, { r: 10, g: 11, b: 15 }, 0.05)),
        "--bg-orb-warm": rgbString(base, 0.18),
        "--bg-orb-cool": rgbString(coolBase, 0.13),
        "--accent-brand": rgbString(safeDarkAccent),
        "--accent-brand-soft": rgbString(safeDarkAccent, 0.17),
        "--hero-bg": `linear-gradient(145deg, ${rgbString(mixRgb(base, { r: 22, g: 24, b: 34 }, 0.22))} 0%, ${rgbString(mixRgb(base, { r: 30, g: 28, b: 42 }, 0.32))} 62%, ${rgbString(heroEnd)} 100%)`,
        "--hero-accent": rgbString(heroBright),
        "--hero-cta-hover": rgbString(mixRgb(base, white, 0.1)),
        "--hero-tile-secondary": rgbString(coolBase, 0.38),
        "--tile-warm-bg": `linear-gradient(150deg, ${rgbString(mixRgb(base, { r: 24, g: 24, b: 32 }, 0.18))} 0%, ${rgbString(mixRgb(base, { r: 18, g: 19, b: 26 }, 0.12))} 100%)`,
        "--tile-warm-border": rgbString(safeDarkAccent, 0.26),
        "--tile-warm-icon-bg": rgbString(safeDarkAccent, 0.16),
        "--tile-warm-accent": rgbString(heroBright),
        "--tile-cool-bg": `linear-gradient(150deg, ${rgbString(mixRgb(coolBase, { r: 22, g: 24, b: 34 }, 0.16))} 0%, ${rgbString(mixRgb(coolBase, { r: 17, g: 19, b: 27 }, 0.1))} 100%)`,
        "--tile-cool-border": rgbString(mixRgb(coolBase, white, 0.65), 0.24),
        "--tile-cool-icon-bg": rgbString(mixRgb(coolBase, white, 0.65), 0.16),
        "--tile-cool-accent": rgbString(mixRgb(coolBase, white, 0.55)),
      }
    : {
        "--bg-page": rgbString(mixRgb(base, { r: 245, g: 245, b: 244 }, 0.045)),
        "--bg-orb-warm": rgbString(base, 0.15),
        "--bg-orb-cool": rgbString(coolBase, 0.11),
        "--surface-subtle": rgbString(mixRgb(base, { r: 234, g: 234, b: 236 }, 0.08)),
        "--surface-muted": rgbString(mixRgb(base, { r: 247, g: 247, b: 248 }, 0.04)),
        "--accent-brand": rgbString(safeLightAccent),
        "--accent-brand-soft": rgbString(safeLightAccent, 0.12),
        "--hero-bg": `linear-gradient(145deg, ${rgbString(heroStart)} 0%, ${rgbString(heroMid)} 62%, ${rgbString(heroEnd)} 100%)`,
        "--hero-accent": rgbString(heroBright),
        "--hero-cta-hover": rgbString(mixRgb(base, white, 0.08)),
        "--hero-tile-secondary": rgbString(coolBase, 0.36),
        "--tile-warm-bg": `linear-gradient(150deg, ${rgbString(mixRgb(base, white, 0.07))} 0%, ${rgbString(mixRgb(base, white, 0.15))} 100%)`,
        "--tile-warm-border": rgbString(safeLightAccent, 0.18),
        "--tile-warm-icon-bg": "#ffffff",
        "--tile-warm-accent": rgbString(safeLightAccent),
        "--tile-cool-bg": `linear-gradient(150deg, ${rgbString(mixRgb(coolBase, white, 0.07))} 0%, ${rgbString(mixRgb(coolBase, white, 0.14))} 100%)`,
        "--tile-cool-border": rgbString(mixRgb(coolBase, darkBase, 0.72), 0.17),
        "--tile-cool-icon-bg": "#ffffff",
        "--tile-cool-accent": rgbString(mixRgb(coolBase, darkBase, 0.65)),
      };

  clearCustomPaletteVars();
  Object.entries(vars).forEach(([k, v]) => root.style.setProperty(k, v));
}

function applyPalette() {
  const root = document.documentElement;
  const stage = document.getElementById("previewStage");
  const list = getActivePaletteList();

  stage.setAttribute("data-style", state.styleMode);
  stage.setAttribute("data-header-media", state.headerMedia);
  clearCustomPaletteVars();

  // Update Hero Cover Image source & framing
  const heroImgEl = document.getElementById("heroCoverImg");
  if (state.heroImageId === "custom" && state.customHeroDataUrl) {
    heroImgEl.src = state.customHeroDataUrl;
    heroImgEl.style.objectPosition = "center 25%";
  } else {
    const heroMeta = HERO_IMAGES[state.heroImageId] || HERO_IMAGES.portrait;
    heroImgEl.src = heroMeta.src;
    heroImgEl.style.objectPosition = heroMeta.position;
  }

  // Toggle Hero Image Picker visibility & active state
  const showHeroPicker = state.headerMedia === "image";
  document.getElementById("desktopHeroPicker").hidden = !showHeroPicker;
  document.getElementById("mobileHeroPicker").hidden = !showHeroPicker;

  document.querySelectorAll("[data-header-media]").forEach((btn) => {
    const active = btn.getAttribute("data-header-media") === state.headerMedia;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-checked", String(active));
  });

  document.querySelectorAll("[data-hero-image]").forEach((btn) => {
    const active = btn.getAttribute("data-hero-image") === state.heroImageId;
    btn.classList.toggle("is-active", active);
  });

  document.querySelectorAll(".hero-upload-btn").forEach((el) => {
    el.classList.toggle("is-active", state.heroImageId === "custom");
  });

  if (state.styleMode === "bold") {
    root.removeAttribute("data-palette");
    if (state.paletteId === "custom") {
      stage.setAttribute("data-bold-palette", "custom");
      applyBoldCustomPaletteVars(state.customColor);
    } else if (state.paletteId === "emerald-lime") {
      stage.removeAttribute("data-bold-palette");
    } else {
      stage.setAttribute("data-bold-palette", state.paletteId);
    }
  } else {
    stage.removeAttribute("data-bold-palette");
    if (state.paletteId === "custom") {
      root.setAttribute("data-palette", "custom");
      applyCustomPaletteVars(state.customColor);
    } else if (state.paletteId === "coral") {
      root.removeAttribute("data-palette");
    } else {
      root.setAttribute("data-palette", state.paletteId);
    }
  }

  // Link icon tone (multi-tone vs brand match)
  document.getElementById("app").setAttribute("data-icon-tone", state.iconTone);

  // Sync visual style segmented buttons
  document.querySelectorAll("[data-style-mode]").forEach((btn) => {
    const active = btn.getAttribute("data-style-mode") === state.styleMode;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-checked", String(active));
  });

  // Sync palette buttons
  document.querySelectorAll("[data-palette-id]").forEach((btn) => {
    const active = btn.getAttribute("data-palette-id") === state.paletteId;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-checked", String(active));
  });

  // Sync icon tone segmented buttons
  document.querySelectorAll("[data-icon-tone]").forEach((btn) => {
    const active = btn.getAttribute("data-icon-tone") === state.iconTone;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-checked", String(active));
  });

  // Sync active palette label & color pickers
  const activePalette = list.find((p) => p.id === state.paletteId) || list[0];
  const paletteLabel = state.paletteId === "custom" ? `Custom ${state.customColor}` : activePalette.name;
  const displayHex = state.paletteId === "custom" ? state.customColor : activePalette.hero;

  document.getElementById("activePaletteBadge").textContent = paletteLabel;
  document.getElementById("mobilePaletteBadge").textContent = paletteLabel;
  document.getElementById("mobilePaletteDot").style.backgroundColor =
    state.paletteId === "custom" ? state.customColor : activePalette.accent;

  ["desktopCustomColor", "mobileCustomColor"].forEach((id) => {
    document.getElementById(id).value = displayHex.toLowerCase();
  });
  ["desktopCustomHex", "mobileCustomHex"].forEach((id) => {
    const el = document.getElementById(id);
    if (document.activeElement !== el) {
      el.value = displayHex;
    }
  });
  ["desktopCustomSwatch", "mobileCustomSwatch"].forEach((id) => {
    document.getElementById(id).style.backgroundColor = displayHex;
  });

  syncBrowserUrl();
}

/* ==========================================================================
   Apply Options to Live Preview & Sync Control States
   ========================================================================== */

function applyOptions() {
  const o = state.options;
  state.activePresetId = findMatchingPresetId(o);

  // Top bar telemetry pill
  const topBar = document.getElementById("topBar");
  document.getElementById("trackerToggleBtn").hidden = !o.showTelemetry;
  topBar.classList.toggle("is-no-telemetry", !o.showTelemetry);

  // Profile header elements
  document.getElementById("serviceLiveBadge").hidden = !o.showVerifiedAndLive;
  document.getElementById("verifiedBadge").hidden = !o.showVerifiedAndLive;
  document.getElementById("boldVerifiedRow").hidden = !o.showVerifiedAndLive;
  document.getElementById("serviceValueProp").hidden = !o.showBio;
  document.getElementById("trustStrip").hidden = !o.showTrustStats;

  // Social channels mode
  document.getElementById("socialRow").hidden = o.socialMode !== "icons";
  document.getElementById("socialCardsSection").hidden = o.socialMode !== "cards";

  // Featured hero & bento tiles
  const showAnyBento = o.showHero || o.showBento;
  document.getElementById("bentoSection").hidden = !showAnyBento;
  document.getElementById("featuredCardSlot").hidden = !o.showHero;
  document.getElementById("bentoTilesSlot").hidden = !o.showBento;

  // Service links & brochure form
  document.getElementById("linksSection").hidden = !o.showLinks;
  document.getElementById("brochureSection").hidden = !o.showBrochure;

  // Empty state check
  const hasAnyContent =
    o.socialMode !== "hidden" || o.showHero || o.showBento || o.showLinks || o.showBrochure;
  document.getElementById("emptyPreviewState").hidden = hasAnyContent;

  // Footer elements
  document.getElementById("serviceHours").hidden = !o.showHours;
  document.getElementById("footerBrandBtn").hidden = !o.showFooterBrand;
  document.getElementById("bioFooter").hidden = !o.showHours && !o.showFooterBrand;

  // Compact vertical centering for minimal pages (e.g. Social Only)
  const isCompact = !o.showHero && !o.showBento && !o.showLinks && !o.showBrochure;
  document.getElementById("app").classList.toggle("is-compact-page", isCompact);

  // Sync preset cards & mobile pills
  document.querySelectorAll("[data-preset-id]").forEach((btn) => {
    const active = btn.getAttribute("data-preset-id") === state.activePresetId;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", String(active));
  });

  // Sync active badge label
  const activeLabel =
    state.activePresetId === "custom" ? "Custom" : getPresetById(state.activePresetId).name;
  document.getElementById("activeModeBadge").textContent = activeLabel;
  document.getElementById("mobileActiveLabel").textContent = activeLabel;

  // Sync segmented social mode buttons
  document.querySelectorAll("[data-social-mode]").forEach((btn) => {
    const active = btn.getAttribute("data-social-mode") === o.socialMode;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-checked", String(active));
  });

  // Sync all toggle checkboxes (desktop + mobile)
  document.querySelectorAll("input[data-option-key]").forEach((input) => {
    const key = input.getAttribute("data-option-key");
    input.checked = Boolean(o[key]);
  });

  // Sync Pure Preview state
  document.getElementById("studioLayout").classList.toggle("is-pure-preview", state.purePreview);
  document.getElementById("mobileOptionsBar").classList.toggle("is-hidden-clean", state.purePreview);
  document.getElementById("showControlsBtn").hidden = !state.purePreview;

  // Sync Share modal details & QR code
  const slugSuffix = state.activePresetId === "full-hub" ? "" : `?view=${state.activePresetId}`;
  const displayUrl = `${SERVICE_CONFIG.publicUrl}${slugSuffix}`;
  document.getElementById("shareUrlText").textContent = displayUrl;
  document.getElementById("shareModalSlug").textContent = `riung.id/${SERVICE_CONFIG.slug} · ${activeLabel}`;
  document.getElementById("qrCodeContainer").innerHTML = renderQrSvg(displayUrl);

  syncBrowserUrl();
}

function selectPreset(presetId, notify = true) {
  const preset = getPresetById(presetId);
  state.options = { ...preset.options };
  applyOptions();
  if (notify) {
    showToast(`Switched to ${preset.name}`);
  }
}

/* ==========================================================================
   Deterministic Stylized QR Code SVG
   ========================================================================== */

function renderQrSvg(seedText) {
  const size = 21;
  const cell = 6;
  const pad = 2;
  const dim = (size + pad * 2) * cell;

  let hash = 2166136261;
  for (let i = 0; i < seedText.length; i++) {
    hash ^= seedText.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  function inFinder(r, c, top, left) {
    return r >= top && r < top + 7 && c >= left && c < left + 7;
  }

  function finderFilled(r, c, top, left) {
    const dr = r - top;
    const dc = c - left;
    const border = dr === 0 || dr === 6 || dc === 0 || dc === 6;
    const core = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
    return border || core;
  }

  const rects = [];
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      let filled = false;
      if (inFinder(r, c, 0, 0)) {
        filled = finderFilled(r, c, 0, 0);
      } else if (inFinder(r, c, 0, size - 7)) {
        filled = finderFilled(r, c, 0, size - 7);
      } else if (inFinder(r, c, size - 7, 0)) {
        filled = finderFilled(r, c, size - 7, 0);
      } else if (
        (r === 7 && (c <= 7 || c >= size - 8)) ||
        (c === 7 && (r <= 7 || r >= size - 8)) ||
        (r === size - 8 && c <= 7) ||
        (c === size - 8 && r <= 7)
      ) {
        filled = false;
      } else {
        const bit = ((hash >>> ((r * size + c) % 24)) ^ (r * 31 + c * 17)) & 1;
        filled = bit === 1 || ((r + c) % 5 === 0 && (r * c) % 3 === 1);
      }

      if (filled) {
        const x = (c + pad) * cell;
        const y = (r + pad) * cell;
        rects.push(`<rect x="${x}" y="${y}" width="${cell}" height="${cell}" rx="1.4" fill="#14151A"/>`);
      }
    }
  }

  return `<svg width="144" height="144" viewBox="0 0 ${dim} ${dim}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Service Hub QR Code">${rects.join("")}</svg>`;
}

/* ==========================================================================
   Click Tracking & Analytics Drawer
   ========================================================================== */

function recordClick(id, label) {
  state.clicks[id] = (state.clicks[id] || 0) + 1;
  saveClicks();
  updateTrackerUI();
  showToast(state.options.showTelemetry ? `Tracked click · ${label}` : `Preview link · ${label}`);
}

function updateTrackerUI() {
  const items = getAllTrackableItems();
  const total = Object.values(state.clicks).reduce((sum, n) => sum + n, 0);

  document.getElementById("totalClicksBadge").textContent = String(total);
  document.getElementById("metricTotalClicks").textContent = String(total);
  document.getElementById("metricSource").textContent = state.utmSource;

  let topItem = null;
  let topCount = 0;
  for (const item of items) {
    const c = state.clicks[item.id] || 0;
    if (c > topCount) {
      topCount = c;
      topItem = item.label;
    }
  }
  document.getElementById("metricTopLink").textContent = topItem || "No clicks yet";

  const breakdownEl = document.getElementById("trackerBreakdown");
  const sorted = [...items].sort((a, b) => (state.clicks[b.id] || 0) - (state.clicks[a.id] || 0));

  breakdownEl.innerHTML = sorted
    .map((item) => {
      const count = state.clicks[item.id] || 0;
      const pct = total > 0 ? Math.round((count / total) * 100) : 0;
      return `
        <div class="tracker-row">
          <div class="tracker-row-top">
            <span class="tracker-row-name">${item.label}</span>
            <span class="tracker-row-clicks">${count} ${count === 1 ? "click" : "clicks"} (${pct}%)</span>
          </div>
          <div class="tracker-bar-track">
            <div class="tracker-bar-fill" style="width: ${pct}%"></div>
          </div>
        </div>
      `;
    })
    .join("");
}

/* ==========================================================================
   Toast, Theme, Clipboard & Modal Helpers
   ========================================================================== */

let toastTimer = null;

function showToast(message) {
  const region = document.getElementById("toastRegion");
  region.innerHTML = `
    <div class="toast">
      <span class="toast-dot" aria-hidden="true"></span>
      <span>${message}</span>
    </div>
  `;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    region.innerHTML = "";
  }, 2400);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const input = document.createElement("input");
    input.value = text;
    document.body.appendChild(input);
    input.select();
    document.execCommand("copy");
    input.remove();
  }
}

function initTheme() {
  let saved = null;
  try {
    saved = localStorage.getItem(STORAGE_KEYS.theme);
  } catch {
    saved = null;
  }
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = saved || (prefersDark ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", initialTheme);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  try {
    localStorage.setItem(STORAGE_KEYS.theme, next);
  } catch {
    // Ignore
  }
  if (state.paletteId === "custom") {
    applyPalette();
  }
}

function openModal(modalEl) {
  modalEl.hidden = false;
  modalEl.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal(modalEl) {
  modalEl.hidden = true;
  modalEl.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

/* ==========================================================================
   Event Wiring
   ========================================================================== */

function bindEvents() {
  // Preset, Palette, Icon Tone, Social Mode & Frame selection
  document.addEventListener("click", (event) => {
    const presetBtn = event.target.closest("[data-preset-id]");
    if (presetBtn) {
      selectPreset(presetBtn.getAttribute("data-preset-id"), true);
      return;
    }

    const styleModeBtn = event.target.closest("[data-style-mode]");
    if (styleModeBtn) {
      const nextStyle = styleModeBtn.getAttribute("data-style-mode");
      if (nextStyle !== state.styleMode) {
        state.styleMode = nextStyle;
        if (state.paletteId !== "custom") {
          state.paletteId = nextStyle === "bold" ? "emerald-lime" : "coral";
        }
        renderPaletteSwatches();
        applyPalette();
        showToast(nextStyle === "bold" ? "Switched to Bold Color style" : "Switched to Clean Editorial style");
      }
      return;
    }

    const headerMediaBtn = event.target.closest("[data-header-media]");
    if (headerMediaBtn) {
      state.headerMedia = headerMediaBtn.getAttribute("data-header-media");
      applyPalette();
      showToast(state.headerMedia === "image" ? "Header · Hero Image" : "Header · Brand Logo");
      return;
    }

    const heroImageBtn = event.target.closest("[data-hero-image]");
    if (heroImageBtn) {
      const imgId = heroImageBtn.getAttribute("data-hero-image");
      state.headerMedia = "image";
      state.heroImageId = imgId;
      applyPalette();
      showToast(`Hero Cover · ${HERO_IMAGES[imgId]?.label || imgId}`);
      return;
    }

    const paletteBtn = event.target.closest("[data-palette-id]");
    if (paletteBtn) {
      const pid = paletteBtn.getAttribute("data-palette-id");
      const found = getActivePaletteList().find((p) => p.id === pid);
      state.paletteId = pid;
      if (found) state.customColor = found.hero;
      applyPalette();
      showToast(`Palette · ${found ? found.name : pid}`);
      return;
    }

    const iconToneBtn = event.target.closest("[data-icon-tone]");
    if (iconToneBtn) {
      state.iconTone = iconToneBtn.getAttribute("data-icon-tone");
      applyPalette();
      showToast(state.iconTone === "brand" ? "Link icons matched to brand" : "Multi-tone link icons");
      return;
    }

    const socialModeBtn = event.target.closest("[data-social-mode]");
    if (socialModeBtn) {
      state.options.socialMode = socialModeBtn.getAttribute("data-social-mode");
      applyOptions();
      return;
    }

    const frameBtn = event.target.closest("[data-frame-mode]");
    if (frameBtn) {
      state.frameMode = frameBtn.getAttribute("data-frame-mode");
      document.getElementById("previewStage").setAttribute("data-frame", state.frameMode);
      document.querySelectorAll("[data-frame-mode]").forEach((btn) => {
        btn.classList.toggle("is-active", btn.getAttribute("data-frame-mode") === state.frameMode);
      });
    }
  });

  // Custom hero image upload (desktop + mobile)
  const handleHeroUpload = (event) => {
    const file = event.target.files && event.target.files[0];
    if (!file || !file.type.startsWith("image/")) {
      showToast("Please select an image file");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      state.customHeroDataUrl = reader.result;
      state.headerMedia = "image";
      state.heroImageId = "custom";
      applyPalette();
      showToast(`Applied hero photo · ${file.name}`);
    };
    reader.readAsDataURL(file);
    event.target.value = "";
  };

  document.getElementById("desktopHeroUpload").addEventListener("change", handleHeroUpload);
  document.getElementById("mobileHeroUpload").addEventListener("change", handleHeroUpload);

  // Custom color pickers & hex inputs (desktop + mobile)
  const applyCustomHex = (rawHex) => {
    const valid = normalizeHex(rawHex);
    if (!valid) return;
    state.paletteId = "custom";
    state.customColor = valid;
    applyPalette();
  };

  ["desktopCustomColor", "mobileCustomColor"].forEach((id) => {
    document.getElementById(id).addEventListener("input", (e) => {
      applyCustomHex(e.target.value);
    });
  });

  ["desktopCustomHex", "mobileCustomHex"].forEach((id) => {
    const input = document.getElementById(id);
    input.addEventListener("input", (e) => {
      const normalized = normalizeHex(e.target.value);
      if (normalized) {
        applyCustomHex(normalized);
      }
    });
    input.addEventListener("blur", () => {
      const normalized = normalizeHex(input.value);
      if (!normalized) {
        applyPalette();
      }
    });
  });

  ["desktopResetColorBtn", "mobileResetColorBtn"].forEach((id) => {
    document.getElementById(id).addEventListener("click", () => {
      state.paletteId = state.styleMode === "bold" ? "emerald-lime" : "coral";
      state.customColor = state.styleMode === "bold" ? "#0E6C2D" : "#E45735";
      state.iconTone = "multi";
      applyPalette();
      showToast(state.styleMode === "bold" ? "Reset to Emerald & Lime" : "Reset to Editorial Coral");
    });
  });

  // Bold mode top-bar quick actions
  document.getElementById("boldSubscribeBtn").addEventListener("click", () => {
    recordClick(SERVICE_CONFIG.featured.id, "Book Discovery Call");
    const brochure = document.getElementById("brochureSection");
    if (!brochure.hidden) {
      brochure.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });

  document.getElementById("boldBrandIconBtn").addEventListener("click", () => {
    showToast("Riung Bold Service Hub");
  });

  // Live section toggle checkboxes
  document.addEventListener("change", (event) => {
    const checkbox = event.target.closest("input[data-option-key]");
    if (!checkbox) return;
    const key = checkbox.getAttribute("data-option-key");
    state.options[key] = checkbox.checked;
    applyOptions();
  });

  // Reset to No Statistics (or current preset defaults)
  document.getElementById("resetPresetBtn").addEventListener("click", () => {
    const target = state.activePresetId === "custom" ? "no-stats" : state.activePresetId;
    selectPreset(target, true);
  });

  // Mobile Customize & Colors Drawer
  const customizeDrawer = document.getElementById("customizeDrawer");
  document.getElementById("openCustomizeDrawerBtn").addEventListener("click", () => openModal(customizeDrawer));
  document.getElementById("mobilePaletteBtn").addEventListener("click", () => {
    openModal(customizeDrawer);
    document.getElementById("mobilePaletteSection").scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
  document.getElementById("closeCustomizeDrawerBtn").addEventListener("click", () => closeModal(customizeDrawer));
  customizeDrawer.addEventListener("click", (e) => {
    if (e.target === customizeDrawer) closeModal(customizeDrawer);
  });

  // Pure Preview / Clean View toggle
  const enterCleanView = () => {
    state.purePreview = true;
    closeModal(customizeDrawer);
    applyOptions();
    showToast("Clean preview active — click Page Options to edit");
  };

  document.getElementById("purePreviewBtn").addEventListener("click", enterCleanView);
  document.getElementById("mobilePurePreviewBtn").addEventListener("click", enterCleanView);

  document.getElementById("showControlsBtn").addEventListener("click", () => {
    state.purePreview = false;
    applyOptions();
  });

  // Copy variant link buttons
  const handleCopyVariant = async () => {
    const url = buildShareablePageUrl();
    await copyText(url);
    showToast("Variant link copied");
  };

  document.getElementById("copyVariantUrlBtn").addEventListener("click", handleCopyVariant);
  document.getElementById("mobileCopyVariantBtn").addEventListener("click", handleCopyVariant);

  // Delegated click tracking on the bio-shell
  document.getElementById("app").addEventListener("click", (event) => {
    const link = event.target.closest("a[data-track-id]");
    if (!link) return;
    const id = link.getAttribute("data-track-id");
    const label = link.getAttribute("data-track-label") || "Link";
    recordClick(id, label);
    if (state.demoMode) {
      event.preventDefault();
    }
  });

  // Theme toggle
  document.getElementById("themeToggleBtn").addEventListener("click", toggleTheme);

  // Share modal
  const shareModal = document.getElementById("shareModal");
  document.getElementById("shareBtn").addEventListener("click", () => openModal(shareModal));
  document.getElementById("closeShareModalBtn").addEventListener("click", () => closeModal(shareModal));
  shareModal.addEventListener("click", (e) => {
    if (e.target === shareModal) closeModal(shareModal);
  });

  const copyBtn = document.getElementById("copyLinkBtn");
  copyBtn.addEventListener("click", async () => {
    const text = document.getElementById("shareUrlText").textContent;
    await copyText(text);
    copyBtn.textContent = "Copied!";
    showToast("Service link copied");
    setTimeout(() => {
      copyBtn.textContent = "Copy";
    }, 1800);
  });

  document.querySelectorAll("[data-share]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const channel = btn.getAttribute("data-share");
      const text = encodeURIComponent(`Explore ${SERVICE_CONFIG.service.name}:`);
      const url = encodeURIComponent(document.getElementById("shareUrlText").textContent);
      const targets = {
        whatsapp: `https://wa.me/?text=${text}%20${url}`,
        linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
        x: `https://x.com/intent/tweet?text=${text}&url=${url}`,
      };
      showToast(`Prepared share for ${btn.textContent.trim()}`);
      if (!state.demoMode && targets[channel]) {
        window.open(targets[channel], "_blank", "noopener,noreferrer");
      }
    });
  });

  // Telemetry drawer (available via top pill when enabled, or Riung footer pill)
  const trackerDrawer = document.getElementById("trackerDrawer");
  document.getElementById("trackerToggleBtn").addEventListener("click", () => {
    updateTrackerUI();
    openModal(trackerDrawer);
  });
  document.getElementById("footerBrandBtn").addEventListener("click", () => {
    if (state.options.showTelemetry) {
      updateTrackerUI();
      openModal(trackerDrawer);
    } else {
      showToast("Powered by Riung");
    }
  });
  document.getElementById("closeTrackerBtn").addEventListener("click", () => closeModal(trackerDrawer));
  trackerDrawer.addEventListener("click", (e) => {
    if (e.target === trackerDrawer) closeModal(trackerDrawer);
  });

  document.getElementById("demoModeToggle").addEventListener("change", (e) => {
    state.demoMode = e.target.checked;
    showToast(state.demoMode ? "Preview mode enabled" : "Live outbound redirects enabled");
  });

  document.getElementById("resetStatsBtn").addEventListener("click", () => {
    state.clicks = {};
    saveClicks();
    updateTrackerUI();
    showToast("Click stats reset");
  });

  // Brochure PDF form
  const form = document.getElementById("brochureForm");
  const emailInput = document.getElementById("brochureEmail");
  const feedback = document.getElementById("brochureFeedback");
  const submitBtn = document.getElementById("brochureSubmitBtn");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    feedback.className = "newsletter-feedback";
    if (!valid) {
      feedback.textContent = "Please enter a valid work email address.";
      feedback.classList.add("newsletter-feedback--error");
      emailInput.focus();
      return;
    }

    feedback.textContent = `Sent! Our 2026 Service Catalog is on its way to ${email}.`;
    feedback.classList.add("newsletter-feedback--success");
    emailInput.value = "";
    submitBtn.textContent = "Sent ✓";
    recordClick("brochure-request", "Service Catalog Request");
    setTimeout(() => {
      submitBtn.textContent = "Send PDF";
    }, 2200);
  });

  // Escape closes any open modal
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!shareModal.hidden) closeModal(shareModal);
    if (!trackerDrawer.hidden) closeModal(trackerDrawer);
    if (!customizeDrawer.hidden) closeModal(customizeDrawer);
  });
}

/* ==========================================================================
   Initialize
   ========================================================================== */

function init() {
  initTheme();
  renderStaticHubContent();
  renderControls();
  updateTrackerUI();
  applyPalette();
  applyOptions();
  bindEvents();
}

document.addEventListener("DOMContentLoaded", init);
