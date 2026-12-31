# Riung — Service Hub & Link-in-Bio Prototype

A zero-dependency, mobile-first link-in-bio and service hub web prototype built with semantic HTML, modern CSS custom properties, and vanilla JavaScript.

## Pages

- **`index.html`** — Original full-featured service hub prototype for *Verve Digital* (brand header, trust stats strip, live click telemetry drawer, Bento grid, stacked service links, Service Catalog PDF lead capture, share/QR sheet, and light/dark themes).
- **`options.html`** — Interactive layout, theme, and branding studio allowing side-by-side exploration of presets, granular section toggles, visual styles, color palettes, and hero background images.

## Key Features (`options.html`)

### 1. Layout Presets
- **No Statistics** (`?preset=no-stats`) — Hides click telemetry and trust metrics for a clean public-facing page.
- **Social Media Only** (`?preset=social-only`) — Brand identity paired with rich full-width social channel cards.
- **Minimal Link List** (`?preset=minimal-links`) — Distraction-free stacked links with compact social icons.
- **Hero & Quick Actions** (`?preset=conversion-hero`) — High-intent spotlight offer + 2-column Bento tiles.
- **Digital Contact Card** (`?preset=contact-card`) — Social directory, Service Catalog PDF form, and operating hours for QR/event sharing.
- **Full Service Hub** (`?preset=full-hub`) — All modules enabled for comparison with `index.html`.

### 2. Modular Visibility Controls
Toggle individual sections live from the desktop sidebar or mobile **Customize** drawer:
- Live Click Counter pill & Trust Statistics Strip
- Verified & Live availability badges
- Brand description
- Social Media Links display mode (**Icons**, **Full Cards**, or **Hidden**)
- Featured Hero Card, 2-Column Bento Tiles, Service Link Stack, Catalog PDF Capture, Operating Hours, and Riung Footer badge

### 3. Visual Styles & Customer Color Palettes
- **Bold Color Style** (`style=bold`, default) — Linktree-inspired full-bleed saturated color immersion, high-contrast uppercase display typography, floating translucent top controls, bare white social icons, centered Verified row, and tonal pill link cards.
  - Built-in palettes: `emerald-lime`, `cobalt-volt`, `crimson-butter`, `violet-acid`, `tangerine-cream`, `obsidian-coral`
- **Clean Editorial Style** (`style=editorial`) — Airy alabaster/dark card surfaces with soft ambient glows and light/dark mode toggle.
  - Built-in palettes: `coral`, `ocean`, `forest`, `violet`, `amber`, `noir`
- **Custom Brand Color Picker** — Pick or enter any 6-digit hex color to automatically derive contrast-safe accents, gradients, ambient orbs, and tile tints.
- **Link Icon Colors** — Switch between **Multi-tone** and **Brand Match** (monochrome brand-tinted icons).

### 4. Header Visual Options
- **Hero Image** (`header=image`, default) — Full-bleed background photo fading seamlessly into the page color behind the headline, with built-in **Portrait** (`cover=portrait`), **Studio** (`cover=studio`), and live local image **Upload**.
- **Brand Logo** (`header=logo`) — Centered geometric logo emblem over an atmospheric backdrop.

## URL Query Parameters

Any configuration on `options.html` can be opened or shared directly via URL parameters:

| Parameter | Values / Examples | Description |
| --- | --- | --- |
| `preset` | `no-stats`, `social-only`, `minimal-links`, `conversion-hero`, `contact-card`, `full-hub` | Active layout preset |
| `style` | `bold` (default), `editorial` | Visual theme style |
| `palette` | e.g. `emerald-lime`, `cobalt-volt`, `crimson-butter`, `ocean`, `forest` | Named color palette |
| `color` | 6-char hex without `#` (e.g. `e11d8b`) | Custom generated brand color palette |
| `header` | `image` (default), `logo` | Header visual mode |
| `cover` | `portrait` (default), `studio` | Built-in hero background image |
| `icons` | `multi` (default), `brand` | Multi-tone vs. brand-matched link icons |
| `clean` | `1` | Hides the studio controls for standalone full-screen preview |

**Example URLs:**
- `options.html?preset=no-stats&palette=cobalt-volt`
- `options.html?preset=social-only&palette=crimson-butter&clean=1`
- `options.html?preset=no-stats&cover=studio&icons=brand`
- `options.html?preset=minimal-links&style=editorial&palette=ocean`

## Running Locally

No build step or package installation is required. Serve the workspace with any static HTTP server:

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

Then open:
- `http://127.0.0.1:8765/options.html` — Multi-option showcase & customizer
- `http://127.0.0.1:8765/index.html` — Original single-mode service hub

## Project Structure

```text
.
├── index.html          # Original Riung service hub page
├── styles.css          # Core design tokens, layout, and component styles
├── app.js              # Data-driven renderer, QR generator, and click tracker for index.html
├── options.html        # Multi-option studio, presets, palettes, and hero image preview
├── options.css         # Studio controls, Bold Color & Editorial palette themes, hero cover styles
├── options.js          # Preset engine, live color math generator, and upload/URL state sync
├── assets/
│   ├── hero-portrait.jpg
│   └── hero-studio.jpg
└── README.md
```
