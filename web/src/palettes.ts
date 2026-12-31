import type { SectionOptions } from "./types";

export interface PalettePreset {
  id: string;
  name: string;
  accent: string;
  surface: string;
  hero: string;
}

export interface LayoutPreset {
  id: string;
  name: string;
  tag: string;
  description: string;
  options: SectionOptions;
}

export const BOLD_PALETTES: PalettePreset[] = [
  { id: "emerald-lime", name: "Emerald & Lime", accent: "#DCFB38", surface: "#014318", hero: "#0E6C2D" },
  { id: "cobalt-volt", name: "Cobalt & Volt", accent: "#63F5FF", surface: "#071952", hero: "#163794" },
  { id: "crimson-butter", name: "Crimson & Gold", accent: "#FFE45E", surface: "#630A22", hero: "#8F1636" },
  { id: "violet-acid", name: "Violet & Acid", accent: "#E4FF4D", surface: "#2E0F66", hero: "#4B1F99" },
  { id: "tangerine-cream", name: "Sunset Punch", accent: "#FFF0A8", surface: "#942904", hero: "#BD3B0B" },
  { id: "obsidian-coral", name: "Obsidian Coral", accent: "#FF6B4A", surface: "#0C0C10", hero: "#1E1F27" },
];

export const EDITORIAL_PALETTES: PalettePreset[] = [
  { id: "coral", name: "Editorial Coral", accent: "#E45735", surface: "#F4F3EF", hero: "#202334" },
  { id: "ocean", name: "Ocean Cobalt", accent: "#2563EB", surface: "#F1F5FB", hero: "#16284D" },
  { id: "forest", name: "Forest Sage", accent: "#15803D", surface: "#F2F5F1", hero: "#193225" },
  { id: "violet", name: "Royal Violet", accent: "#7C3AED", surface: "#F5F3FA", hero: "#2A1E4A" },
  { id: "amber", name: "Sunset Amber", accent: "#C2590A", surface: "#F8F4ED", hero: "#332418" },
  { id: "noir", name: "Minimal Noir", accent: "#18181B", surface: "#F4F4F5", hero: "#1C1C20" },
];

export const LAYOUT_PRESETS: LayoutPreset[] = [
  {
    id: "no-stats",
    name: "No Statistics",
    tag: "Clean Public",
    description: "Hides click telemetry and rating metrics while keeping the service hub.",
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
    tag: "Social Hub",
    description: "Focuses exclusively on brand identity and full social media channel cards.",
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
    tag: "Minimalist",
    description: "Distraction-free link stack with compact social icons and no hero cards.",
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
    tag: "High Intent",
    description: "Spotlight offer + 2 Bento action tiles for campaigns and bookings.",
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
    tag: "QR & Events",
    description: "Social directory paired with catalog PDF lead capture and hours.",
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
    tag: "All Modules",
    description: "Every module enabled including click telemetry and trust stats.",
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

export const SECTION_TOGGLES: Array<{ key: keyof Omit<SectionOptions, "socialMode">; title: string; sub: string }> = [
  { key: "showTelemetry", title: "Live Click Counter", sub: "Top-left Riung telemetry pill" },
  { key: "showTrustStats", title: "Trust Statistics Strip", sub: "Rating, launches & reply time pills" },
  { key: "showVerifiedAndLive", title: "Verified & Live Status", sub: "Checkmark badge and online dot" },
  { key: "showBio", title: "Brand Description", sub: "Short value proposition text" },
  { key: "showHero", title: "Featured Hero Card", sub: "Primary dark consultation banner" },
  { key: "showBento", title: "2-Column Bento Tiles", sub: "Pricing and instant chat cards" },
  { key: "showLinks", title: "Service Link Stack", sub: "Vertical service information links" },
  { key: "showBrochure", title: "Catalog PDF Capture", sub: "Email lead form saved to SQLite" },
  { key: "showHours", title: "Operating Hours", sub: "Business hours line in footer" },
  { key: "showFooterBrand", title: "Riung Footer Badge", sub: "Powered by Riung pill button" },
];

export function normalizeHex(raw: string): string | null {
  const cleaned = raw.trim().replace(/^#/, "");
  return /^[0-9a-fA-F]{6}$/.test(cleaned) ? `#${cleaned.toUpperCase()}` : null;
}

interface RGB {
  r: number;
  g: number;
  b: number;
}

function hexToRgb(hex: string): RGB {
  const c = hex.replace("#", "");
  return {
    r: parseInt(c.slice(0, 2), 16) || 14,
    g: parseInt(c.slice(2, 4), 16) || 108,
    b: parseInt(c.slice(4, 6), 16) || 45,
  };
}

function mixRgb(a: RGB, b: RGB, w: number): RGB {
  return { r: a.r * w + b.r * (1 - w), g: a.g * w + b.g * (1 - w), b: a.b * w + b.b * (1 - w) };
}

function rgbStr(c: RGB, alpha = 1): string {
  const r = Math.round(c.r);
  const g = Math.round(c.g);
  const b = Math.round(c.b);
  return alpha < 1 ? `rgba(${r}, ${g}, ${b}, ${alpha})` : `rgb(${r}, ${g}, ${b})`;
}

function rgbToHsl({ r, g, b }: RGB) {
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

function hslToRgb(h: number, s: number, l: number): RGB {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const hh = ((h % 360) + 360) % 360;
  const x = c * (1 - Math.abs(((hh / 60) % 2) - 1));
  const m = l - c / 2;
  let r = 0, g = 0, b = 0;
  if (hh < 60) [r, g, b] = [c, x, 0];
  else if (hh < 120) [r, g, b] = [x, c, 0];
  else if (hh < 180) [r, g, b] = [0, c, x];
  else if (hh < 240) [r, g, b] = [0, x, c];
  else if (hh < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  return { r: (r + m) * 255, g: (g + m) * 255, b: (b + m) * 255 };
}

export function buildBoldCustomVars(hex: string): Record<string, string> {
  const base = hexToRgb(hex);
  const hsl = rgbToHsl(base);
  const sat = Math.max(0.32, Math.min(0.88, hsl.s || 0.55));
  const outer = hslToRgb(hsl.h, sat * 0.72, 0.16);
  const sheet = hslToRgb(hsl.h, sat * 0.94, 0.14);
  const coverTop = hslToRgb(hsl.h, sat * 0.85, 0.08);
  const coverMid = hslToRgb(hsl.h, sat * 0.82, 0.19);
  const pill = hslToRgb(hsl.h, sat * 0.86, 0.25);
  const pillHover = hslToRgb(hsl.h, sat * 0.88, 0.31);
  const tileA = hslToRgb(hsl.h, sat * 0.84, 0.23);
  const tileB = hslToRgb(hsl.h, sat * 0.82, 0.19);
  const heroStart = hslToRgb(hsl.h, sat * 0.9, 0.09);
  const heroEnd = hslToRgb(hsl.h, sat * 0.85, 0.22);
  const displayHue = (hsl.h + 46) % 360;
  const display = hslToRgb(displayHue, Math.max(0.75, sat), 0.68);
  const displayHover = hslToRgb(displayHue, Math.max(0.75, sat), 0.78);
  const displayFg = hslToRgb(hsl.h, sat * 0.9, 0.09);

  return {
    "--bold-outer-bg": rgbStr(outer),
    "--bold-sheet-bg": rgbStr(sheet),
    "--bold-cover-top": rgbStr(coverTop),
    "--bold-cover-mid": rgbStr(coverMid),
    "--bold-cover-glow": rgbStr(display, 0.26),
    "--bold-cover-warm": rgbStr(hslToRgb((hsl.h + 24) % 360, sat, 0.55), 0.24),
    "--bold-display-color": rgbStr(display),
    "--bold-display-fg": rgbStr(displayFg),
    "--bold-pill-bg": rgbStr(pill),
    "--bold-pill-hover": rgbStr(pillHover),
    "--bold-tile-a": rgbStr(tileA),
    "--bold-tile-b": rgbStr(tileB),
    "--bold-hero-bg": `linear-gradient(155deg, ${rgbStr(heroStart)} 0%, ${rgbStr(heroEnd)} 100%)`,
    "--accent-brand": rgbStr(display),
    "--accent-brand-soft": rgbStr(display, 0.18),
    "--hero-accent": rgbStr(display),
    "--hero-cta-bg": rgbStr(display),
    "--hero-cta-fg": rgbStr(displayFg),
    "--hero-cta-hover": rgbStr(displayHover),
    "--hero-tile-secondary": rgbStr(display, 0.28),
  };
}

export function buildEditorialCustomVars(hex: string, isDark: boolean): Record<string, string> {
  const base = hexToRgb(hex);
  const white: RGB = { r: 255, g: 255, b: 255 };
  const darkBase: RGB = { r: 16, g: 18, b: 26 };
  const heroBright = mixRgb(base, white, 0.58);
  const coolBase: RGB = { r: base.b, g: (base.g + base.b) / 2, b: base.r };

  if (isDark) {
    return {
      "--bg-page": rgbStr(mixRgb(base, { r: 10, g: 11, b: 15 }, 0.05)),
      "--bg-orb-warm": rgbStr(base, 0.18),
      "--bg-orb-cool": rgbStr(coolBase, 0.13),
      "--accent-brand": rgbStr(mixRgb(base, white, 0.72)),
      "--accent-brand-soft": rgbStr(mixRgb(base, white, 0.72), 0.17),
      "--hero-accent": rgbStr(heroBright),
    };
  }
  return {
    "--bg-page": rgbStr(mixRgb(base, { r: 245, g: 245, b: 244 }, 0.045)),
    "--bg-orb-warm": rgbStr(base, 0.15),
    "--bg-orb-cool": rgbStr(coolBase, 0.11),
    "--accent-brand": rgbStr(base),
    "--accent-brand-soft": rgbStr(base, 0.12),
    "--hero-accent": rgbStr(heroBright),
    "--tile-warm-bg": `linear-gradient(150deg, ${rgbStr(mixRgb(base, white, 0.07))} 0%, ${rgbStr(mixRgb(base, white, 0.15))} 100%)`,
    "--tile-warm-border": rgbStr(base, 0.18),
    "--tile-warm-accent": rgbStr(mixRgb(base, darkBase, 0.8)),
  };
}
