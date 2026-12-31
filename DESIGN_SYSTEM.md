# Riung Design System

A cohesive, mobile-first design system powering **Riung** — a modular link-in-bio and service hub supporting both **Bold Color Immersive** (Linktree-style full-bleed palettes & hero covers) and **Clean Editorial** (warm alabaster & dark mode cards) visual themes.

> **Companion files:**
> - Machine-readable tokens: [`design-tokens.json`](./design-tokens.json)
> - Live interactive specimen: [`design-system.html`](./design-system.html)
> - Reference stylesheets: [`styles.css`](./styles.css) · [`options.css`](./options.css)

---

## 1. Design Principles

1. **Mobile-First Thumb Ergonomics** — All primary interactive surfaces live inside a focused single-column shell (`468px` editorial / `492px` bold) with generous tap targets (`38px–70px` height) and safe-area inset awareness.
2. **Dual-Style Token Architecture** — Every component is structurally identical across **Bold Color** and **Clean Editorial** modes; visual transformation happens purely through CSS custom properties (`data-style`, `data-theme`, `data-palette`, `data-bold-palette`).
3. **Contrast-Safe Customer Theming** — Customers can select curated palettes or any arbitrary 6-digit hex color. Accent foregrounds, gradients, and soft tints are derived dynamically with luminance guardrails so typography and CTAs remain legible.
4. **Progressive Scannability** — Strict visual hierarchy guides visitors from identity (hero photo or logo + headline) → direct social/contact channels → featured offer → quick Bento actions → stacked links → lead capture.

---

## 2. Typography

### Font Families
| Role | Token | Stack | Usage |
| --- | --- | --- | --- |
| **UI & Body Sans** | `--font-sans` | `"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` | All headings, body copy, labels, pills, forms |
| **Bold Poster Display** | `--font-display` | `"Archivo Black", var(--font-sans)` | Uppercase brand display headline in **Bold Color** mode |
| **Monospace** | `--font-mono` | `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace` | Hex inputs, code/token readouts |

### Type Scale
| Role | Size | Weight | Line Height | Tracking | Notes |
| --- | --- | --- | --- | --- | --- |
| **Display (Bold Hero Image)** | `33px` | `400` (`Archivo Black`) | `1.05` | `+0.015em` | Uppercase, `var(--bold-display-color)` |
| **Display (Bold Logo)** | `30px` | `400` (`Archivo Black`) | `1.05` | `+0.015em` | Uppercase, `var(--bold-display-color)` |
| **Profile Title (Editorial)** | `24px` | `800` | `1.20` | `-0.03em` | `var(--text-primary)` |
| **Hero Card Title** | `20px` | `800` | `1.20` | `-0.025em` | Always high-contrast light text on dark hero |
| **Modal / Section Title** | `17px` | `800` | `1.25` | `-0.02em` | Sheet headers & brochure heading (`16.5px`) |
| **Bento Tile Title** | `15px` | `700` | `1.25` | `-0.02em` | Compact 2-column action cards |
| **Card Title / Bio Body** | `14.5px` | `700` / `400` | `1.28` / `1.55` | `-0.015em` / `0` | Link titles & profile description |
| **Meta / CTA / Description** | `13px–13.5px` | `600–700` | `1.45` | `0` | Category line, hero description, buttons |
| **Subtitle / Pill Label** | `12px–12.5px` | `500–600` | `1.38` | `0` | Link subtitles, trust pills, operating hours |
| **Section Eyebrow / Badge** | `10.5px–11.5px` | `700` | `1.20` | `+0.06–0.08em` | Uppercase in Editorial; centered `14.5px` sentence-case in Bold |

> **Numeric alignment:** Counters and telemetry metrics use `font-variant-numeric: tabular-nums`.

---

## 3. Color System

### 3.1 Clean Editorial Neutrals (Light & Dark)
| Token | Light Mode (Warm Alabaster) | Dark Mode (Obsidian Slate) | Usage |
| --- | --- | --- | --- |
| `--bg-page` | `#F4F3EF` | `#0C0D11` | Base page canvas |
| `--surface-card` | `#FFFFFF` | `#15171E` | Primary cards, pills, sheets |
| `--surface-muted` | `#F7F6F2` | `#1B1D26` | Inputs, icon boxes, metric wells |
| `--surface-subtle` | `#EBE8E0` | `#1F222D` | Pill badges, switch tracks |
| `--surface-glass` | `rgba(255, 255, 255, 0.78)` | `rgba(22, 24, 32, 0.80)` | Frosted floating controls & sidebars |
| `--border-subtle` | `rgba(18, 20, 28, 0.08)` | `rgba(255, 255, 255, 0.08)` | Default card hairline |
| `--border-strong` | `rgba(18, 20, 28, 0.15)` | `rgba(255, 255, 255, 0.16)` | Hover & active border emphasis |
| `--text-primary` | `#14151A` | `#F4F5F8` | Primary headings & titles |
| `--text-secondary` | `#555866` | `#A1A5B5` | Body descriptions & subtitles |
| `--text-muted` | `#828594` | `#6F7385` | Eyebrows, counts, captions |
| `--accent-ink` | `#14151A` | `#F4F5F8` | Primary solid buttons & brand mark |
| `--accent-ink-fg` | `#FFFFFF` | `#111217` | Foreground on `--accent-ink` |

### 3.2 Semantic & Status Colors
| Token | Light | Dark | Usage |
| --- | --- | --- | --- |
| `--verified-blue` | `#2563EB` | `#60A5FA` | Verified checkmark (Editorial) |
| `--bold-verified-gold` | `#F5D061` | `#F5D061` | Verified checkmark (Bold Color) |
| `--status-green` | `#16A34A` | `#22C55E` | Live availability dot, success feedback |
| Star Rating Gold | `#F59E0B` | `#F59E0B` | Trust strip rating star |

### 3.3 Bold Color Palettes (`data-style="bold"`)
Full-bleed Linktree-inspired saturated color themes pairing a deep outer backdrop, a rich saturated sheet, brighter tonal pill cards, and an electric contrast display accent:

| Palette ID | Name | Outer Backdrop | Sheet Surface | Tonal Pill (`hover`) | Display / CTA Accent | Accent Foreground |
| --- | --- | --- | --- | --- | --- | --- |
| `emerald-lime` *(default)* | **Emerald & Lime** | `#153B24` | `#014318` | `#0E6C2D` (`#147F37`) | `#DCFB38` | `#082410` |
| `cobalt-volt` | **Cobalt & Volt** | `#0E204D` | `#071952` | `#163794` (`#1D44B3`) | `#63F5FF` | `#05163D` |
| `crimson-butter` | **Crimson & Gold** | `#4D0D1D` | `#630A22` | `#8F1636` (`#A81C41`) | `#FFE45E` | `#3B0514` |
| `violet-acid` | **Violet & Acid** | `#26124D` | `#2E0F66` | `#4B1F99` (`#5B28B5`) | `#E4FF4D` | `#1C0840` |
| `tangerine-cream` | **Sunset Punch** | `#6B240B` | `#942904` | `#BD3B0B` (`#D44611`) | `#FFF0A8` | `#4A1202` |
| `obsidian-coral` | **Obsidian Coral** | `#17171C` | `#0C0C10` | `#1E1F27` (`#292A35`) | `#FF6B4A` | `#120806` / `#FFFFFF` |

### 3.4 Editorial Color Palettes (`data-style="editorial"`)
| Palette ID | Name | Canvas (Light) | Brand Accent (Light / Dark) | Hero Card Tone |
| --- | --- | --- | --- | --- |
| `coral` *(default)* | **Editorial Coral** | `#F4F3EF` | `#E45735` / `#F26C4B` | Deep Slate-Plum (`#161821 → #292231`) |
| `ocean` | **Ocean Cobalt** | `#F1F5FB` | `#2563EB` / `#60A5FA` | Deep Navy (`#0F1B33 → #143252`) |
| `forest` | **Forest Sage** | `#F2F5F1` | `#15803D` / `#4ADE80` | Deep Pine (`#112119 → #1D352E`) |
| `violet` | **Royal Violet** | `#F5F3FA` | `#7C3AED` / `#A78BFA` | Deep Indigo (`#1A142D → #341D42`) |
| `amber` | **Sunset Amber** | `#F8F4ED` | `#C2590A` / `#FBBF24` | Espresso Bronze (`#211811 → #3A2319`) |
| `noir` | **Minimal Noir** | `#F4F4F5` | `#18181B` / `#E4E4E7` | Matte Obsidian (`#111113 → #242429`) |

### 3.5 Link Icon Tones
Supports two modes via `data-icon-tone`:
- **`multi` (Multi-tone)**: Semantic tints (`amber`, `emerald`, `violet`, `sky`, `rose`) at `14%` alpha background.
- **`brand` (Brand Match)**: Inherits `--accent-brand-soft` + `--accent-brand` (Editorial) or `--bold-display-color` + `--bold-display-fg` (Bold).

### 3.6 Custom Color Derivation Algorithm
When a customer supplies any custom hex `#RRGGBB`:
- **Editorial Mode**: Computes relative luminance (`L`). Colors with `L > 0.52` are darkened `44%` toward `#10121A` on light surfaces; colors with `L < 0.22` are lightened `42%` toward `#FFFFFF` on dark surfaces. Ambient orbs, subtle canvas tint (`4.5%`), Bento tile gradients, and dark hero tint are derived automatically.
- **Bold Mode**: Converts hex to HSL (`S` clamped `32%–88%`), generates deep outer backdrop (`L=16%`), saturated sheet (`L=14%`), tonal pill (`L=25%`, hover `L=31%`), and shifts hue `+46°` at high lightness (`L=68%`) for an electric poster display highlight.

---

## 4. Spacing, Layout & Breakpoints

### Container Geometry
- **Editorial Shell**: `max-width: 468px`, `padding: 18px 18px 40px` (`32px` top / `56px` bottom on `>= 600px`), vertical stack gap `24px`.
- **Bold Sheet Card (Desktop `>= 960px`)**: Centered `max-width: 492px`, `border-radius: 28px`, `padding: 18px 22px 34px`, gap `22px`, surrounded by full-bleed `--bold-outer-bg`.
- **Bold Sheet (Mobile `< 960px`)**: Full-bleed edge-to-edge (`max-width: 100%`, `border-radius: 0`).
- **Studio Split Layout**: `360px` sticky sidebar + `1fr` preview stage at `>= 960px`; collapses to sticky top pill bar + bottom-sheet customize drawer below `960px`.

### Spacing Scale
| Step | Value | Common Application |
| --- | --- | --- |
| `xs` | `4px–6px` | Badge internal padding, micro icon gaps |
| `sm` | `8px–10px` | Trust pill gaps, stacked card gaps, button groups |
| `md` | `12px–14px` | Bento grid gap, card internal padding, link icon gap |
| `lg` | `16px–20px` | Bento tile padding, hero card padding, modal padding |
| `xl` | `22px–24px` | Major section rhythm inside `.bio-shell` |

### Breakpoints
| Breakpoint | Behavior |
| --- | --- |
| `>= 960px` | Split studio sidebar + optional desktop phone bezel (`416px × 830px`) |
| `>= 600px` | Modals transition from bottom sheets to centered dialogs; generous shell top/bottom padding |
| `<= 480px` | Hero Image cover adjusts from `472px` → `440px`, header top offset `320px` → `294px` |
| `<= 360px` | 2-column Bento grid collapses to single column (`1fr`) |

---

## 5. Radii, Elevation & Glass

### Border Radius Tokens
| Token | Value | Applied To |
| --- | --- | --- |
| `--radius-sm` | `12px` | Inputs, submit buttons, Bento icons, tracker rows, preset swatches |
| `--radius-md` | `18px` | Editorial link cards, social cards, QR stage |
| `--radius-lg` | `24px` | Hero card, Bento tiles, brochure card, brand logo frame |
| Sheet Card | `28px` / `26px` | Bold desktop stage card (`28px`), bottom-sheet modals (`26px`) |
| `--radius-pill` | `999px` | Bold link/social pills, CTA buttons, status pills, badges, segmented controls |

### Elevation Ladder
- `--shadow-xs`: `0 1px 2px rgba(16, 18, 28, 0.04)` — Icon buttons, social tiles, trust pills
- `--shadow-card`: `0 1px 2px rgba(16, 18, 28, 0.04), 0 10px 26px -12px rgba(16, 18, 28, 0.09)` — Resting cards
- `--shadow-card-hover`: `0 6px 16px rgba(16, 18, 28, 0.07), 0 18px 36px -14px rgba(16, 18, 28, 0.15)` — Lifted interactive cards
- `--shadow-modal`: `0 24px 64px -12px rgba(10, 12, 20, 0.28)` — Dialogs, phone bezel, toasts
- **Frosted Glass**: `backdrop-filter: blur(12px–18px)` paired with `var(--surface-glass)` or `rgba(8, 12, 10, 0.48)` in Bold mode.

---

## 6. Component Inventory

| Component | Variants / States | Anatomy & Rules |
| --- | --- | --- |
| **Top Utility Bar** | With Telemetry / Clean Public / Bold Floating | Left: telemetry status pill (`Riung Live [N]`) or Bold spark icon. Right: Book Call pill (Bold), Theme toggle (Editorial), Share button. |
| **Header Visual** | `Hero Image` (Portrait / Studio / Upload) · `Brand Logo` | Hero Image hides the logo frame, spans `472px` (`440px` mobile) with `object-fit: cover` and a multi-stop bottom fade starting at `62%` into the sheet background so the subject remains crisp above the display title. |
| **Profile Identity** | Verified On/Off · Bio On/Off · Trust Strip On/Off | Bold mode displays uppercase `Archivo Black` title in electric accent and places gold `✓ Verified` centered beneath social icons. Editorial mode places blue checkmark inline next to `Plus Jakarta Sans` title. |
| **Social Channels** | `Icons` · `Full Cards` · `Hidden` | Editorial `Icons`: `42px` rounded cards (`14px` radius). Bold `Icons`: bare floating `22px` white glyphs. `Full Cards`: 8-channel directory with platform tint/avatar, handle, description, and arrow. |
| **Featured Hero Card** | Editorial Dark · Bold Tonal Spotlight | Contains eyebrow pill + dot, headline, description, high-contrast pill CTA with animated arrow, meta label, and decorative SVG chart artwork bound to `--hero-accent`. |
| **Bento Grid (2-Col)** | Warm / Cool tint (Editorial) · Tonal A/B (Bold) | `min-height: 146px`, top row icon + tag pill, bottom row title + subtitle. Collapses to 1 column at `<= 360px`. |
| **Stacked Links** | Editorial Card (`18px` radius) · Bold Pill (`999px`) | `min-height: 68–70px`, left `44–46px` icon box/circle, title + optional badge (`Popular`, `Fast`), subtitle, right arrow button. Centered text alignment in Bold mode. |
| **Brochure Lead Capture** | Default · Validation Error · Success Sent | Email input + submit button (`Send PDF` → `Sent ✓`), live ARIA status region, pill-shaped inputs/buttons in Bold mode. |
| **Modals & Sheets** | Share & QR · Click Telemetry · Mobile Customize | Drag handle, header + close button, Escape & backdrop dismiss. QR code is strictly `#14151A` on `#FFFFFF` regardless of theme for reliable scanning. |
| **Toast Notification** | Non-blocking bottom pill | Fixed bottom center, green pulse dot + concise status message, auto-dismisses after `2400ms`. |

---

## 7. Motion & Accessibility

- **Primary Easing**: `--ease-spring: cubic-bezier(0.22, 1, 0.36, 1)`
- **Micro-Interactions**: Hover lift `translateY(-2px)` (`0.20s–0.28s`), press feedback `scale(0.95–0.99)`, CTA arrow nudge `translateX(3px)`.
- **Entrance Keyframes**: `fadeUp` (`6px` rise), `sheetUp` (`20px` + `scale(0.98)`), `toastIn` (`10px` + `scale(0.96)`).
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` collapses all animations/transitions to `0.01ms`.
- **Keyboard & ARIA**:
  - Visible focus ring (`2px solid var(--accent-brand)`, `outline-offset: 2px`) on all interactive controls.
  - Proper `role="dialog"`, `aria-modal="true"`, `role="tablist"` / `role="tab"`, `role="radiogroup"` / `role="radio"`, and `aria-live="polite"` feedback regions.
  - Escape key closes any open modal or drawer.
