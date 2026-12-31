import React from "react";
import type { Page } from "./types";
import { buildBoldCustomVars, buildEditorialCustomVars } from "./palettes";
import { Icon } from "./icons";

interface LivePreviewProps {
  page: Page;
  frameMode: "canvas" | "device";
  totalClicks: number;
}

export function LivePreview({ page, frameMode, totalClicks }: LivePreviewProps) {
  const { theme, options } = page;
  const isBold = theme.styleMode === "bold";

  const heroSrc =
    theme.heroImageId === "studio"
      ? "/static/assets/hero-studio.jpg"
      : theme.heroImageId === "custom" && theme.customHeroUrl
        ? theme.customHeroUrl
        : "/static/assets/hero-portrait.jpg";

  const heroPos =
    theme.heroImageId === "studio"
      ? "center 52%"
      : theme.heroImageId === "custom"
        ? "center 25%"
        : "center 28%";

  const stageStyleVars: Record<string, string> = {};
  if (isBold && theme.paletteId === "custom") {
    Object.assign(stageStyleVars, buildBoldCustomVars(theme.customColor));
  } else if (!isBold && theme.paletteId === "custom") {
    Object.assign(stageStyleVars, buildEditorialCustomVars(theme.customColor, theme.colorScheme === "dark"));
  }

  const hasSocial = options.socialMode !== "hidden" && page.channels.length > 0;
  const hasBentoTiles = options.showBento && page.bentoTiles.length > 0;
  const hasAnyBento = options.showHero || hasBentoTiles;
  const hasLinks = options.showLinks && page.links.length > 0;
  const hasAnyContent = hasSocial || hasAnyBento || hasLinks || options.showBrochure;
  const isCompact = !hasAnyBento && !hasLinks && !options.showBrochure;

  return (
    <div
      className="preview-stage"
      data-frame={frameMode}
      data-style={theme.styleMode}
      data-theme={!isBold ? theme.colorScheme : undefined}
      data-palette={!isBold && theme.paletteId !== "coral" ? theme.paletteId : undefined}
      data-bold-palette={isBold && theme.paletteId !== "emerald-lime" ? theme.paletteId : undefined}
      data-header-media={theme.headerMedia}
      style={stageStyleVars as React.CSSProperties}
    >
      <div className="preview-device-bezel">
        <div className="preview-device-notch" aria-hidden="true" />

        <main
          className={`bio-shell${isCompact ? " is-compact-page" : ""}`}
          id="app"
          data-icon-tone={theme.iconTone}
        >
          <div className="bold-cover" aria-hidden="true">
            <img src={heroSrc} alt="" className="hero-cover-img" style={{ objectPosition: heroPos }} />
            <div className="bold-cover-drapes" />
            <div className="bold-cover-spotlight" />
            <div className="bold-cover-tint" />
            <div className="bold-cover-fade" />
          </div>

          <header className={`top-bar${!options.showTelemetry ? " is-no-telemetry" : ""}`}>
            <span className="bold-brand-icon-btn" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v18" /><path d="m5.6 5.6 12.8 12.8" />
                <path d="M3 12h18" /><path d="m18.4 5.6-12.8 12.8" />
              </svg>
            </span>

            {options.showTelemetry && (
              <span className="status-pill">
                <span className="status-dot" aria-hidden="true" />
                <span>Riung Live</span>
                <span className="status-count">{totalClicks}</span>
              </span>
            )}

            <div className="top-actions">
              {page.topCtaLabel && <span className="bold-subscribe-pill">{page.topCtaLabel}</span>}
              <span className="icon-btn" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
                  <polyline points="16 6 12 2 8 6" />
                  <line x1="12" x2="12" y1="2" y2="15" />
                </svg>
              </span>
            </div>
          </header>

          <section className="profile-section">
            <div className="brand-logo-wrap">
              <div className="brand-logo-frame">
                <svg className="brand-logo-svg" viewBox="0 0 80 80" role="img" aria-label={`${page.name} logo`}>
                  <defs>
                    <linearGradient id="studioLogoBg" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#1A1D29" />
                      <stop offset="100%" stopColor="#2D273A" />
                    </linearGradient>
                    <linearGradient id="studioLogoAccent" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{ stopColor: "var(--hero-accent)" }} />
                      <stop offset="100%" style={{ stopColor: "var(--accent-brand)" }} />
                    </linearGradient>
                  </defs>
                  <rect width="80" height="80" rx="20" fill="url(#studioLogoBg)" />
                  <circle cx="62" cy="18" r="14" style={{ fill: "var(--hero-accent)" }} opacity="0.18" />
                  <path d="M21 25 L34.5 56 C36.2 59.8 41.6 59.8 43.3 56 L51.5 37.5" fill="none" stroke="#FFFFFF" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M46 25 L58.5 25 L52 38" fill="none" stroke="url(#studioLogoAccent)" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              {options.showVerifiedAndLive && <span className="service-live-badge" aria-hidden="true" />}
            </div>

            <div className="profile-identity">
              <div className="profile-name-row">
                <h1 className="profile-name">{page.name || "Untitled Brand"}</h1>
                {page.verified && options.showVerifiedAndLive && (
                  <span className="verified-badge" aria-label="Verified">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.71-3.998-3.818-3.998-.47 0-.92.084-1.336.25C14.818 2.415 13.51 1.5 12 1.5s-2.816.917-3.437 2.25c-.415-.165-.866-.25-1.336-.25-2.11 0-3.818 1.79-3.818 4 0 .494.083.964.237 1.4-1.272.65-2.147 2.018-2.147 3.6 0 1.495.782 2.798 1.942 3.486-.02.17-.032.34-.032.514 0 2.21 1.708 4 3.818 4 .47 0 .92-.086 1.335-.25.62 1.334 1.926 2.25 3.437 2.25 1.512 0 2.818-.916 3.437-2.25.415.163.865.248 1.336.248 2.11 0 3.818-1.79 3.818-4 0-.174-.012-.344-.033-.513 1.158-.687 1.943-1.99 1.943-3.484zm-6.616-3.334-4.334 6.5a.749.749 0 0 1-1.041.208l-.115-.094-2.415-2.415a.749.749 0 1 1 1.06-1.06l1.77 1.767 3.825-5.74a.75.75 0 0 1 1.248.834z" />
                    </svg>
                  </span>
                )}
              </div>
              <p className="profile-meta">{page.category}</p>
            </div>

            {options.showBio && <p className="profile-bio">{page.bio}</p>}

            {options.showTrustStats && page.trustMetrics.length > 0 && (
              <div className="trust-strip">
                {page.trustMetrics.map((m, idx) => (
                  <span className="trust-pill" key={idx}>
                    {m.icon === "star" && <span className="trust-pill-star">★</span>}
                    <strong>{m.value}</strong>
                    <span>{m.label}</span>
                  </span>
                ))}
              </div>
            )}

            {options.socialMode === "icons" && page.channels.length > 0 && (
              <nav className="social-row">
                {page.channels.map((c) => (
                  <span key={c.id} className="social-link" title={c.label}>
                    <Icon name={c.icon} />
                  </span>
                ))}
              </nav>
            )}

            {page.verified && options.showVerifiedAndLive && (
              <div className="bold-verified-row">
                <span className="bold-verified-icon" aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.71-3.998-3.818-3.998-.47 0-.92.084-1.336.25C14.818 2.415 13.51 1.5 12 1.5s-2.816.917-3.437 2.25c-.415-.165-.866-.25-1.336-.25-2.11 0-3.818 1.79-3.818 4 0 .494.083.964.237 1.4-1.272.65-2.147 2.018-2.147 3.6 0 1.495.782 2.798 1.942 3.486-.02.17-.032.34-.032.514 0 2.21 1.708 4 3.818 4 .47 0 .92-.086 1.335-.25.62 1.334 1.926 2.25 3.437 2.25 1.512 0 2.818-.916 3.437-2.25.415.163.865.248 1.336.248 2.11 0 3.818-1.79 3.818-4 0-.174-.012-.344-.033-.513 1.158-.687 1.943-1.99 1.943-3.484zm-6.616-3.334-4.334 6.5a.749.749 0 0 1-1.041.208l-.115-.094-2.415-2.415a.749.749 0 1 1 1.06-1.06l1.77 1.767 3.825-5.74a.75.75 0 0 1 1.248.834z" />
                  </svg>
                </span>
                <span>Verified</span>
              </div>
            )}
          </section>

          {options.socialMode === "cards" && page.channels.length > 0 && (
            <section className="social-cards-section">
              <div className="section-header">
                <h2 className="section-label">{page.socialHeading || "Connect With Us"}</h2>
                <span className="section-count">{page.channels.length} channels</span>
              </div>
              <div className="social-card-stack">
                {page.channels.map((c) => (
                  <div key={c.id} className="social-card">
                    <span className={`social-card-icon social-card-icon--${c.icon}`}>
                      <Icon name={c.icon} />
                    </span>
                    <span className="social-card-body">
                      <span className="social-card-title-row">
                        <span className="social-card-name">{c.label}</span>
                        <span className="social-card-handle">{c.handle}</span>
                      </span>
                      <p className="social-card-desc">{c.desc}</p>
                    </span>
                    <span className="link-arrow"><Icon name="arrowUpRight" /></span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {hasAnyBento && (
            <section className="bento-section">
              {options.showHero && (
                <div className="hero-card">
                  <svg className="hero-artwork" viewBox="0 0 200 200" fill="none" aria-hidden="true">
                    <defs>
                      <radialGradient id="studioHeroGlow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" style={{ stopColor: "var(--hero-accent)" }} stopOpacity="0.52" />
                        <stop offset="100%" style={{ stopColor: "var(--hero-accent)" }} stopOpacity="0" />
                      </radialGradient>
                    </defs>
                    <circle cx="122" cy="72" r="76" fill="url(#studioHeroGlow)" />
                    <rect x="64" y="34" width="108" height="74" rx="14" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.18)" />
                    <circle cx="79" cy="48" r="3" style={{ fill: "var(--hero-accent)" }} />
                    <circle cx="89" cy="48" r="3" fill="rgba(255,255,255,0.35)" />
                    <circle cx="99" cy="48" r="3" fill="rgba(255,255,255,0.2)" />
                    <path d="M78 86 L98 72 L116 79 L142 58 L156 64" style={{ stroke: "var(--hero-accent)" }} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    <rect x="92" y="98" width="90" height="54" rx="14" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.14)" />
                    <rect x="106" y="114" width="28" height="22" rx="6" style={{ fill: "var(--hero-tile-secondary)" }} />
                    <rect x="142" y="116" width="28" height="6" rx="3" fill="rgba(255,255,255,0.32)" />
                    <rect x="142" y="128" width="20" height="5" rx="2.5" fill="rgba(255,255,255,0.18)" />
                  </svg>
                  <div className="hero-top">
                    <span className="hero-eyebrow">
                      <span className="hero-eyebrow-dot" />
                      {page.featured.eyebrow}
                    </span>
                  </div>
                  <div className="hero-body">
                    <h2 className="hero-title">{page.featured.title}</h2>
                    <p className="hero-desc">{page.featured.description}</p>
                  </div>
                  <div className="hero-footer">
                    <span className="hero-cta">
                      {page.featured.cta} <Icon name="arrowRight" />
                    </span>
                    <span className="hero-meta">{page.featured.meta}</span>
                  </div>
                </div>
              )}

              {hasBentoTiles && (
                <div className="bento-grid">
                  {page.bentoTiles.map((tile) => (
                    <div key={tile.id} className={`bento-tile bento-tile--${tile.variant}`}>
                      <div className="bento-tile-top">
                        <span className="bento-icon"><Icon name={tile.icon} /></span>
                        <span className="bento-tag">{tile.tag}</span>
                      </div>
                      <div className="bento-tile-body">
                        <h3 className="bento-tile-title">{tile.title}</h3>
                        <p className="bento-tile-sub">{tile.subtitle}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {hasLinks && (
            <section className="links-section">
              <div className="section-header">
                <h2 className="section-label">{page.linksHeading || "Explore Our Service"}</h2>
                <span className="section-count">{page.links.length} links</span>
              </div>
              <div className="link-stack">
                {page.links.map((link) => (
                  <div key={link.id} className="link-card">
                    <span className={`link-icon link-icon--${link.tone}`}><Icon name={link.icon} /></span>
                    <span className="link-content">
                      <span className="link-title-row">
                        <span className="link-title">{link.title}</span>
                        {link.badge && <span className="link-badge">{link.badge}</span>}
                      </span>
                      <p className="link-sub">{link.subtitle}</p>
                    </span>
                    <span className="link-arrow"><Icon name="arrowUpRight" /></span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {options.showBrochure && (
            <section className="newsletter-card">
              <div className="newsletter-copy">
                {page.brochure.eyebrow && (
                  <div className="newsletter-eyebrow"><span>{page.brochure.eyebrow}</span></div>
                )}
                <h2 className="newsletter-title">{page.brochure.title}</h2>
                <p className="newsletter-desc">{page.brochure.description}</p>
              </div>
              <div className="newsletter-form">
                <input type="email" className="newsletter-input" placeholder={page.brochure.placeholder} readOnly />
                <button type="button" className="newsletter-submit">{page.brochure.buttonText}</button>
              </div>
            </section>
          )}

          {!hasAnyContent && (
            <section className="empty-preview-card">
              <p className="empty-preview-title">No content blocks visible</p>
              <p className="empty-preview-desc">Add items or enable a section from the Content / Sections tabs.</p>
            </section>
          )}

          {(options.showHours || options.showFooterBrand) && (
            <footer className="bio-footer">
              {options.showHours && <p className="service-hours">{page.hours}</p>}
              {options.showFooterBrand && (
                <span className="powered-pill">
                  <span className="brand-mark">R</span>
                  <span>Powered by <strong>Riung</strong></span>
                </span>
              )}
            </footer>
          )}
        </main>
      </div>
    </div>
  );
}
