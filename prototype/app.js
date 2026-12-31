/**
 * Riung — Service Hub Link-in-Bio Prototype
 * Data-driven renderer focused on introducing a service, driving leads, and tracking link clicks.
 * Replace SERVICE_CONFIG with an API response (e.g. GET /api/pages/:slug) when wiring a backend.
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
  channels: [
    { id: "channel-wa", label: "WhatsApp", href: "https://wa.me/6281234567890", icon: "whatsapp" },
    { id: "channel-ig", label: "Instagram", href: "https://instagram.com", icon: "instagram" },
    { id: "channel-li", label: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" },
    { id: "channel-web", label: "Website", href: "https://example.com", icon: "globe" },
    { id: "channel-mail", label: "Email", href: "mailto:hello@vervedigital.co", icon: "mail" },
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
   Crisp Inline SVG Icon Library
   ========================================================================== */

const ICONS = {
  whatsapp: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>`,
  instagram: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>`,
  linkedin: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>`,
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
   State & Persistence (Click Telemetry + Theme)
   ========================================================================== */

const STORAGE_KEYS = {
  clicks: "riung_service_clicks_v1",
  theme: "riung_theme_v1",
};

const state = {
  clicks: loadClicks(),
  demoMode: true,
  utmSource: new URLSearchParams(window.location.search).get("utm_source") || "ig_bio",
};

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
    // Ignore storage errors in private browsing
  }
}

function getAllTrackableItems() {
  return [
    { id: SERVICE_CONFIG.featured.id, label: SERVICE_CONFIG.featured.title },
    ...SERVICE_CONFIG.bentoTiles.map((t) => ({ id: t.id, label: t.title })),
    ...SERVICE_CONFIG.links.map((l) => ({ id: l.id, label: l.title })),
    ...SERVICE_CONFIG.channels.map((c) => ({ id: c.id, label: c.label })),
    { id: "brochure-request", label: "Service Catalog Request" },
  ];
}

/* ==========================================================================
   Render Functions
   ========================================================================== */

function renderServiceHeader() {
  const s = SERVICE_CONFIG.service;
  document.getElementById("serviceName").textContent = s.name;
  document.getElementById("serviceCategory").textContent = s.category;
  document.getElementById("serviceValueProp").textContent = s.valueProp;
  document.getElementById("serviceHours").textContent = s.hours;

  const trustStrip = document.getElementById("trustStrip");
  trustStrip.innerHTML = s.trustMetrics
    .map(
      (m) => `
      <span class="trust-pill">
        ${m.icon === "star" ? `<span class="trust-pill-star" aria-hidden="true">★</span>` : ""}
        <strong>${m.value}</strong>
        <span>${m.label}</span>
      </span>`
    )
    .join("");

  const socialRow = document.getElementById("socialRow");
  socialRow.innerHTML = SERVICE_CONFIG.channels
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
}

function renderFeaturedCard() {
  const f = SERVICE_CONFIG.featured;
  const slot = document.getElementById("featuredCardSlot");

  slot.innerHTML = `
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
            <stop offset="0%" stop-color="#FF7C5C" stop-opacity="0.52" />
            <stop offset="100%" stop-color="#FF7C5C" stop-opacity="0" />
          </radialGradient>
        </defs>
        <circle cx="122" cy="72" r="76" fill="url(#heroGlow)" />
        <!-- Abstract service browser/analytics card illustration -->
        <rect x="64" y="34" width="108" height="74" rx="14" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.18)" />
        <circle cx="79" cy="48" r="3" fill="#FF8C6E" />
        <circle cx="89" cy="48" r="3" fill="rgba(255,255,255,0.35)" />
        <circle cx="99" cy="48" r="3" fill="rgba(255,255,255,0.2)" />
        <path d="M78 86 L98 72 L116 79 L142 58 L156 64" stroke="#FF8C6E" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
        <rect x="92" y="98" width="90" height="54" rx="14" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.14)" />
        <rect x="106" y="114" width="28" height="22" rx="6" fill="rgba(125,152,255,0.38)" />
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
}

function renderBentoTiles() {
  const slot = document.getElementById("bentoTilesSlot");
  slot.innerHTML = SERVICE_CONFIG.bentoTiles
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
}

function renderStackedLinks() {
  const slot = document.getElementById("linkStackSlot");
  const countEl = document.getElementById("linksCount");
  countEl.textContent = `${SERVICE_CONFIG.links.length} links`;

  slot.innerHTML = SERVICE_CONFIG.links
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
   Deterministic Stylized QR Code SVG (Self-Contained, Zero Dependencies)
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
   Click Tracking & Analytics Preview
   ========================================================================== */

function recordClick(id, label) {
  state.clicks[id] = (state.clicks[id] || 0) + 1;
  saveClicks();
  updateTrackerUI();
  showToast(`Tracked click · ${label}`);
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
   Toast Feedback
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

/* ==========================================================================
   Theme Management
   ========================================================================== */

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
    // Ignore storage error
  }
}

/* ==========================================================================
   Modal Helpers
   ========================================================================== */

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
  // Delegated click tracking across all outbound links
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

  // Copy service hub URL
  const copyBtn = document.getElementById("copyLinkBtn");
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(SERVICE_CONFIG.publicUrl);
    } catch {
      const input = document.createElement("input");
      input.value = SERVICE_CONFIG.publicUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      input.remove();
    }
    copyBtn.textContent = "Copied!";
    showToast("Service link copied");
    setTimeout(() => {
      copyBtn.textContent = "Copy";
    }, 1800);
  });

  // Share channel buttons
  document.querySelectorAll("[data-share]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const channel = btn.getAttribute("data-share");
      const text = encodeURIComponent(`Explore ${SERVICE_CONFIG.service.name} services & pricing:`);
      const url = encodeURIComponent(SERVICE_CONFIG.publicUrl);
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

  // Click Tracker drawer
  const trackerDrawer = document.getElementById("trackerDrawer");
  document.getElementById("trackerToggleBtn").addEventListener("click", () => {
    updateTrackerUI();
    openModal(trackerDrawer);
  });
  document.getElementById("footerBrandBtn").addEventListener("click", () => {
    updateTrackerUI();
    openModal(trackerDrawer);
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

  // Service Catalog / Rate Card PDF lead form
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

  // Escape key closes open modals
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!shareModal.hidden) closeModal(shareModal);
    if (!trackerDrawer.hidden) closeModal(trackerDrawer);
  });
}

/* ==========================================================================
   Initialize
   ========================================================================== */

function init() {
  initTheme();
  renderServiceHeader();
  renderFeaturedCard();
  renderBentoTiles();
  renderStackedLinks();
  document.getElementById("qrCodeContainer").innerHTML = renderQrSvg(SERVICE_CONFIG.publicUrl);
  document.getElementById("shareUrlText").textContent = SERVICE_CONFIG.publicUrl;
  document.getElementById("shareModalSlug").textContent = `riung.id/${SERVICE_CONFIG.slug}`;
  updateTrackerUI();
  bindEvents();
}

document.addEventListener("DOMContentLoaded", init);
