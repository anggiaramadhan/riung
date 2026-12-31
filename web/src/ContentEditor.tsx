import React, { useState } from "react";
import type { BentoTile, Page, ServiceLink, SocialChannel, TrustMetric } from "./types";

interface ContentEditorProps {
  page: Page;
  updatePage: (updater: (prev: Page) => Page) => void;
}

const SOCIAL_TEMPLATES: Array<{
  icon: string;
  label: string;
  handle: string;
  desc: string;
  href: string;
}> = [
  { icon: "whatsapp", label: "WhatsApp", handle: "+62 812-3456-7890", desc: "Fast chat & direct inquiries", href: "https://wa.me/6281234567890" },
  { icon: "instagram", label: "Instagram", handle: "@yourhandle", desc: "Reels, drops & updates", href: "https://instagram.com" },
  { icon: "linkedin", label: "LinkedIn", handle: "Your Company", desc: "Case studies & news", href: "https://linkedin.com" },
  { icon: "tiktok", label: "TikTok", handle: "@yourhandle", desc: "Short videos & stories", href: "https://tiktok.com" },
  { icon: "youtube", label: "YouTube", handle: "Your Channel", desc: "Walkthroughs & tutorials", href: "https://youtube.com" },
  { icon: "x", label: "X (Twitter)", handle: "@yourhandle", desc: "Daily updates & threads", href: "https://x.com" },
  { icon: "globe", label: "Website", handle: "yourdomain.com", desc: "Official portfolio & site", href: "https://example.com" },
  { icon: "mail", label: "Email", handle: "hello@yourdomain.com", desc: "Direct business inquiries", href: "mailto:hello@yourdomain.com" },
];

const ICON_OPTIONS = [
  "briefcase",
  "chart",
  "clipboard",
  "help",
  "globe",
  "tag",
  "message",
  "whatsapp",
  "instagram",
  "linkedin",
  "tiktok",
  "youtube",
  "x",
  "mail",
];

const LINK_TONES: ServiceLink["tone"][] = ["amber", "emerald", "violet", "sky", "rose"];

type AccordionKey = "social" | "identity" | "stats" | "hero" | "bento" | "links" | "brochure";

function moveItem<T>(arr: T[], idx: number, dir: -1 | 1): T[] {
  const next = [...arr];
  const target = idx + dir;
  if (target < 0 || target >= next.length) return arr;
  [next[idx], next[target]] = [next[target], next[idx]];
  return next;
}

export function ContentEditor({ page, updatePage }: ContentEditorProps) {
  const [openSection, setOpenSection] = useState<AccordionKey | null>("social");

  const toggleAccordion = (key: AccordionKey) => {
    setOpenSection((curr) => (curr === key ? null : key));
  };

  const addSocialChannel = (tpl: (typeof SOCIAL_TEMPLATES)[number]) => {
    const item: SocialChannel = {
      id: `channel-${tpl.icon}-${Date.now()}`,
      label: tpl.label,
      handle: tpl.handle,
      desc: tpl.desc,
      href: tpl.href,
      icon: tpl.icon,
      compact: true,
    };
    updatePage((p) => ({
      ...p,
      channels: [...p.channels, item],
      options: {
        ...p.options,
        socialMode: p.options.socialMode === "hidden" ? "icons" : p.options.socialMode,
      },
    }));
  };

  const addTrustMetric = () => {
    const item: TrustMetric = { icon: "", value: "100%", label: "Satisfaction" };
    updatePage((p) => ({
      ...p,
      trustMetrics: [...p.trustMetrics, item],
      options: { ...p.options, showTrustStats: true },
    }));
  };

  const addBentoTile = () => {
    const nextVariant: BentoTile["variant"] = page.bentoTiles.length % 2 === 0 ? "warm" : "cool";
    const item: BentoTile = {
      id: `bento-${Date.now()}`,
      variant: nextVariant,
      icon: nextVariant === "warm" ? "tag" : "message",
      tag: "New",
      title: "Quick Action",
      subtitle: "Short tile description",
      href: "https://example.com",
    };
    updatePage((p) => ({
      ...p,
      bentoTiles: [...p.bentoTiles, item],
      options: { ...p.options, showBento: true },
    }));
  };

  const addServiceLink = () => {
    const tone = LINK_TONES[page.links.length % LINK_TONES.length];
    const item: ServiceLink = {
      id: `link-${Date.now()}`,
      title: "New Service Link",
      subtitle: "Short description for visitors",
      badge: "",
      icon: "globe",
      tone,
      href: "https://example.com",
    };
    updatePage((p) => ({
      ...p,
      links: [...p.links, item],
      options: { ...p.options, showLinks: true },
    }));
  };

  return (
    <div className="accordion-stack">
      {/* 1. Social Media Channels */}
      <div className={`acc-card${openSection === "social" ? " is-open" : ""}`}>
        <div className="acc-head" onClick={() => toggleAccordion("social")}>
          <div className="acc-title-wrap">
            <span className="acc-title">Social Media</span>
            <span className="acc-badge">{page.channels.length}</span>
          </div>
          <div className="acc-head-right" onClick={(e) => e.stopPropagation()}>
            <select
              className="mini-select"
              aria-label="Social media display mode"
              value={page.options.socialMode}
              onChange={(e) =>
                updatePage((p) => ({
                  ...p,
                  options: { ...p.options, socialMode: e.target.value as Page["options"]["socialMode"] },
                }))
              }
            >
              <option value="icons">Icons</option>
              <option value="cards">Cards</option>
              <option value="hidden">Hidden</option>
            </select>
            <button type="button" className="acc-chevron" onClick={() => toggleAccordion("social")}>
              {openSection === "social" ? "−" : "+"}
            </button>
          </div>
        </div>

        {openSection === "social" && (
          <div className="acc-body">
            <div className="field-group">
              <label className="field-label">Section Heading (Cards mode)</label>
              <input
                className="field-input"
                value={page.socialHeading}
                onChange={(e) => updatePage((p) => ({ ...p, socialHeading: e.target.value }))}
              />
            </div>

            <div className="field-group">
              <div className="studio-label-row">
                <span className="field-label">Quick Add Platform</span>
                {page.channels.length > 0 && (
                  <button
                    type="button"
                    className="mini-btn mini-btn--danger"
                    onClick={() => updatePage((p) => ({ ...p, channels: [] }))}
                  >
                    Clear All
                  </button>
                )}
              </div>
              <div className="quick-add-chips">
                {SOCIAL_TEMPLATES.map((tpl) => (
                  <button
                    key={tpl.icon}
                    type="button"
                    className="quick-chip"
                    onClick={() => addSocialChannel(tpl)}
                  >
                    + {tpl.label}
                  </button>
                ))}
              </div>
            </div>

            {page.channels.length === 0 ? (
              <p className="empty-hint">No social links added. Click any platform above (e.g. + WhatsApp, + Instagram) to add.</p>
            ) : (
              page.channels.map((ch, idx) => (
                <div key={ch.id} className="link-editor-card">
                  <div className="field-row-2">
                    <select
                      className="field-input"
                      value={ch.icon}
                      onChange={(e) =>
                        updatePage((p) => ({
                          ...p,
                          channels: p.channels.map((c, i) => (i === idx ? { ...c, icon: e.target.value } : c)),
                        }))
                      }
                    >
                      {SOCIAL_TEMPLATES.map((t) => (
                        <option key={t.icon} value={t.icon}>{t.label}</option>
                      ))}
                    </select>
                    <input
                      className="field-input"
                      placeholder="Label"
                      value={ch.label}
                      onChange={(e) =>
                        updatePage((p) => ({
                          ...p,
                          channels: p.channels.map((c, i) => (i === idx ? { ...c, label: e.target.value } : c)),
                        }))
                      }
                    />
                  </div>
                  <div className="field-row-2">
                    <input
                      className="field-input"
                      placeholder="@handle or phone"
                      value={ch.handle}
                      onChange={(e) =>
                        updatePage((p) => ({
                          ...p,
                          channels: p.channels.map((c, i) => (i === idx ? { ...c, handle: e.target.value } : c)),
                        }))
                      }
                    />
                    <input
                      className="field-input"
                      placeholder="https://..."
                      value={ch.href}
                      onChange={(e) =>
                        updatePage((p) => ({
                          ...p,
                          channels: p.channels.map((c, i) => (i === idx ? { ...c, href: e.target.value } : c)),
                        }))
                      }
                    />
                  </div>
                  <input
                    className="field-input"
                    placeholder="Short description (shown in Full Cards mode)"
                    value={ch.desc}
                    onChange={(e) =>
                      updatePage((p) => ({
                        ...p,
                        channels: p.channels.map((c, i) => (i === idx ? { ...c, desc: e.target.value } : c)),
                      }))
                    }
                  />
                  <div className="link-editor-actions">
                    <div style={{ display: "flex", gap: 4 }}>
                      <button
                        type="button"
                        className="mini-btn"
                        disabled={idx === 0}
                        onClick={() => updatePage((p) => ({ ...p, channels: moveItem(p.channels, idx, -1) }))}
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        className="mini-btn"
                        disabled={idx === page.channels.length - 1}
                        onClick={() => updatePage((p) => ({ ...p, channels: moveItem(p.channels, idx, 1) }))}
                      >
                        ↓
                      </button>
                    </div>
                    <button
                      type="button"
                      className="mini-btn mini-btn--danger"
                      onClick={() =>
                        updatePage((p) => ({ ...p, channels: p.channels.filter((_, i) => i !== idx) }))
                      }
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* 2. Brand Identity */}
      <div className={`acc-card${openSection === "identity" ? " is-open" : ""}`}>
        <div className="acc-head" onClick={() => toggleAccordion("identity")}>
          <div className="acc-title-wrap">
            <span className="acc-title">Brand Identity</span>
          </div>
          <button type="button" className="acc-chevron">
            {openSection === "identity" ? "−" : "+"}
          </button>
        </div>

        {openSection === "identity" && (
          <div className="acc-body">
            <div className="field-group">
              <label className="field-label">Display Name</label>
              <input
                className="field-input"
                value={page.name}
                onChange={(e) => updatePage((p) => ({ ...p, name: e.target.value }))}
              />
            </div>
            <div className="field-group">
              <label className="field-label">Category / Tagline</label>
              <input
                className="field-input"
                value={page.category}
                onChange={(e) => updatePage((p) => ({ ...p, category: e.target.value }))}
              />
            </div>
            <div className="field-group">
              <label className="field-label">Bio / Value Proposition</label>
              <textarea
                className="field-textarea"
                value={page.bio}
                onChange={(e) => updatePage((p) => ({ ...p, bio: e.target.value }))}
              />
            </div>
            <div className="field-row-2">
              <div className="field-group">
                <label className="field-label">Top Button (Bold mode)</label>
                <input
                  className="field-input"
                  placeholder="Leave empty to hide"
                  value={page.topCtaLabel}
                  onChange={(e) => updatePage((p) => ({ ...p, topCtaLabel: e.target.value }))}
                />
              </div>
              <div className="field-group">
                <label className="field-label">Operating Hours</label>
                <input
                  className="field-input"
                  value={page.hours}
                  onChange={(e) => updatePage((p) => ({ ...p, hours: e.target.value }))}
                />
              </div>
            </div>
            <label className="toggle-row">
              <span className="toggle-row-title">Verified Business Badge</span>
              <input
                type="checkbox"
                checked={page.verified}
                onChange={(e) => updatePage((p) => ({ ...p, verified: e.target.checked }))}
              />
            </label>
          </div>
        )}
      </div>

      {/* 3. Trust Statistics Strip */}
      <div className={`acc-card${openSection === "stats" ? " is-open" : ""}`}>
        <div className="acc-head" onClick={() => toggleAccordion("stats")}>
          <div className="acc-title-wrap">
            <span className="acc-title">Statistics Strip</span>
            <span className="acc-badge">{page.trustMetrics.length}</span>
          </div>
          <div className="acc-head-right" onClick={(e) => e.stopPropagation()}>
            <input
              type="checkbox"
              title="Show Statistics Strip"
              checked={page.options.showTrustStats}
              onChange={(e) =>
                updatePage((p) => ({ ...p, options: { ...p.options, showTrustStats: e.target.checked } }))
              }
            />
            <button type="button" className="acc-chevron" onClick={() => toggleAccordion("stats")}>
              {openSection === "stats" ? "−" : "+"}
            </button>
          </div>
        </div>

        {openSection === "stats" && (
          <div className="acc-body">
            <div className="studio-label-row">
              <span className="field-label">Credibility Highlights</span>
              <button type="button" className="mini-btn" onClick={addTrustMetric}>+ Add Stat</button>
            </div>
            {page.trustMetrics.length === 0 ? (
              <p className="empty-hint">No statistics added yet. Click + Add Stat to create one.</p>
            ) : (
              page.trustMetrics.map((m, idx) => (
                <div key={idx} className="link-editor-card">
                  <div className="field-row-2">
                    <input
                      className="field-input"
                      placeholder="Value (e.g. 4.9/5)"
                      value={m.value}
                      onChange={(e) =>
                        updatePage((p) => ({
                          ...p,
                          trustMetrics: p.trustMetrics.map((item, i) =>
                            i === idx ? { ...item, value: e.target.value } : item
                          ),
                        }))
                      }
                    />
                    <input
                      className="field-input"
                      placeholder="Label (e.g. Rating)"
                      value={m.label}
                      onChange={(e) =>
                        updatePage((p) => ({
                          ...p,
                          trustMetrics: p.trustMetrics.map((item, i) =>
                            i === idx ? { ...item, label: e.target.value } : item
                          ),
                        }))
                      }
                    />
                  </div>
                  <div className="link-editor-actions">
                    <label style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 11.5, fontWeight: 600 }}>
                      <input
                        type="checkbox"
                        checked={m.icon === "star"}
                        onChange={(e) =>
                          updatePage((p) => ({
                            ...p,
                            trustMetrics: p.trustMetrics.map((item, i) =>
                              i === idx ? { ...item, icon: e.target.checked ? "star" : "" } : item
                            ),
                          }))
                        }
                      />
                      <span>★ Star icon</span>
                    </label>
                    <div style={{ display: "flex", gap: 4 }}>
                      <button
                        type="button"
                        className="mini-btn"
                        disabled={idx === 0}
                        onClick={() => updatePage((p) => ({ ...p, trustMetrics: moveItem(p.trustMetrics, idx, -1) }))}
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        className="mini-btn"
                        disabled={idx === page.trustMetrics.length - 1}
                        onClick={() => updatePage((p) => ({ ...p, trustMetrics: moveItem(p.trustMetrics, idx, 1) }))}
                      >
                        ↓
                      </button>
                      <button
                        type="button"
                        className="mini-btn mini-btn--danger"
                        onClick={() =>
                          updatePage((p) => ({ ...p, trustMetrics: p.trustMetrics.filter((_, i) => i !== idx) }))
                        }
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* 4. Featured Hero Offer */}
      <div className={`acc-card${openSection === "hero" ? " is-open" : ""}`}>
        <div className="acc-head" onClick={() => toggleAccordion("hero")}>
          <div className="acc-title-wrap">
            <span className="acc-title">Featured Hero Offer</span>
          </div>
          <div className="acc-head-right" onClick={(e) => e.stopPropagation()}>
            <input
              type="checkbox"
              title="Show Featured Hero Offer"
              checked={page.options.showHero}
              onChange={(e) =>
                updatePage((p) => ({ ...p, options: { ...p.options, showHero: e.target.checked } }))
              }
            />
            <button type="button" className="acc-chevron" onClick={() => toggleAccordion("hero")}>
              {openSection === "hero" ? "−" : "+"}
            </button>
          </div>
        </div>

        {openSection === "hero" && (
          <div className="acc-body">
            <div className="field-row-2">
              <div className="field-group">
                <label className="field-label">Eyebrow Tag</label>
                <input
                  className="field-input"
                  value={page.featured.eyebrow}
                  onChange={(e) =>
                    updatePage((p) => ({ ...p, featured: { ...p.featured, eyebrow: e.target.value } }))
                  }
                />
              </div>
              <div className="field-group">
                <label className="field-label">Meta Info</label>
                <input
                  className="field-input"
                  value={page.featured.meta}
                  onChange={(e) =>
                    updatePage((p) => ({ ...p, featured: { ...p.featured, meta: e.target.value } }))
                  }
                />
              </div>
            </div>
            <div className="field-group">
              <label className="field-label">Headline</label>
              <input
                className="field-input"
                value={page.featured.title}
                onChange={(e) =>
                  updatePage((p) => ({ ...p, featured: { ...p.featured, title: e.target.value } }))
                }
              />
            </div>
            <div className="field-group">
              <label className="field-label">Description</label>
              <textarea
                className="field-textarea"
                value={page.featured.description}
                onChange={(e) =>
                  updatePage((p) => ({ ...p, featured: { ...p.featured, description: e.target.value } }))
                }
              />
            </div>
            <div className="field-row-2">
              <div className="field-group">
                <label className="field-label">CTA Button Text</label>
                <input
                  className="field-input"
                  value={page.featured.cta}
                  onChange={(e) =>
                    updatePage((p) => ({ ...p, featured: { ...p.featured, cta: e.target.value } }))
                  }
                />
              </div>
              <div className="field-group">
                <label className="field-label">Destination URL</label>
                <input
                  className="field-input"
                  value={page.featured.href}
                  onChange={(e) =>
                    updatePage((p) => ({ ...p, featured: { ...p.featured, href: e.target.value } }))
                  }
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 5. Bento Action Tiles */}
      <div className={`acc-card${openSection === "bento" ? " is-open" : ""}`}>
        <div className="acc-head" onClick={() => toggleAccordion("bento")}>
          <div className="acc-title-wrap">
            <span className="acc-title">Bento Tiles</span>
            <span className="acc-badge">{page.bentoTiles.length}</span>
          </div>
          <div className="acc-head-right" onClick={(e) => e.stopPropagation()}>
            <input
              type="checkbox"
              title="Show Bento Tiles"
              checked={page.options.showBento}
              onChange={(e) =>
                updatePage((p) => ({ ...p, options: { ...p.options, showBento: e.target.checked } }))
              }
            />
            <button type="button" className="acc-chevron" onClick={() => toggleAccordion("bento")}>
              {openSection === "bento" ? "−" : "+"}
            </button>
          </div>
        </div>

        {openSection === "bento" && (
          <div className="acc-body">
            <div className="studio-label-row">
              <span className="field-label">Quick Action Tiles</span>
              <button type="button" className="mini-btn" onClick={addBentoTile}>+ Add Tile</button>
            </div>
            {page.bentoTiles.length === 0 ? (
              <p className="empty-hint">No Bento tiles yet. Click + Add Tile to add one.</p>
            ) : (
              page.bentoTiles.map((tile, idx) => (
                <div key={tile.id} className="link-editor-card">
                  <div className="field-row-2">
                    <input
                      className="field-input"
                      placeholder="Tile title"
                      value={tile.title}
                      onChange={(e) =>
                        updatePage((p) => ({
                          ...p,
                          bentoTiles: p.bentoTiles.map((t, i) => (i === idx ? { ...t, title: e.target.value } : t)),
                        }))
                      }
                    />
                    <input
                      className="field-input"
                      placeholder="Top tag (e.g. From $499)"
                      value={tile.tag}
                      onChange={(e) =>
                        updatePage((p) => ({
                          ...p,
                          bentoTiles: p.bentoTiles.map((t, i) => (i === idx ? { ...t, tag: e.target.value } : t)),
                        }))
                      }
                    />
                  </div>
                  <div className="field-row-2">
                    <input
                      className="field-input"
                      placeholder="Subtitle"
                      value={tile.subtitle}
                      onChange={(e) =>
                        updatePage((p) => ({
                          ...p,
                          bentoTiles: p.bentoTiles.map((t, i) => (i === idx ? { ...t, subtitle: e.target.value } : t)),
                        }))
                      }
                    />
                    <input
                      className="field-input"
                      placeholder="https://..."
                      value={tile.href}
                      onChange={(e) =>
                        updatePage((p) => ({
                          ...p,
                          bentoTiles: p.bentoTiles.map((t, i) => (i === idx ? { ...t, href: e.target.value } : t)),
                        }))
                      }
                    />
                  </div>
                  <div className="field-row-2">
                    <select
                      className="field-input"
                      value={tile.icon}
                      onChange={(e) =>
                        updatePage((p) => ({
                          ...p,
                          bentoTiles: p.bentoTiles.map((t, i) => (i === idx ? { ...t, icon: e.target.value } : t)),
                        }))
                      }
                    >
                      {ICON_OPTIONS.map((ic) => (
                        <option key={ic} value={ic}>Icon: {ic}</option>
                      ))}
                    </select>
                    <select
                      className="field-input"
                      value={tile.variant}
                      onChange={(e) =>
                        updatePage((p) => ({
                          ...p,
                          bentoTiles: p.bentoTiles.map((t, i) =>
                            i === idx ? { ...t, variant: e.target.value as BentoTile["variant"] } : t
                          ),
                        }))
                      }
                    >
                      <option value="warm">Style: Warm</option>
                      <option value="cool">Style: Cool</option>
                    </select>
                  </div>
                  <div className="link-editor-actions">
                    <div style={{ display: "flex", gap: 4 }}>
                      <button
                        type="button"
                        className="mini-btn"
                        disabled={idx === 0}
                        onClick={() => updatePage((p) => ({ ...p, bentoTiles: moveItem(p.bentoTiles, idx, -1) }))}
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        className="mini-btn"
                        disabled={idx === page.bentoTiles.length - 1}
                        onClick={() => updatePage((p) => ({ ...p, bentoTiles: moveItem(p.bentoTiles, idx, 1) }))}
                      >
                        ↓
                      </button>
                    </div>
                    <button
                      type="button"
                      className="mini-btn mini-btn--danger"
                      onClick={() =>
                        updatePage((p) => ({ ...p, bentoTiles: p.bentoTiles.filter((_, i) => i !== idx) }))
                      }
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* 6. Service Link Stack */}
      <div className={`acc-card${openSection === "links" ? " is-open" : ""}`}>
        <div className="acc-head" onClick={() => toggleAccordion("links")}>
          <div className="acc-title-wrap">
            <span className="acc-title">Links List</span>
            <span className="acc-badge">{page.links.length}</span>
          </div>
          <div className="acc-head-right" onClick={(e) => e.stopPropagation()}>
            <input
              type="checkbox"
              title="Show Links List"
              checked={page.options.showLinks}
              onChange={(e) =>
                updatePage((p) => ({ ...p, options: { ...p.options, showLinks: e.target.checked } }))
              }
            />
            <button type="button" className="acc-chevron" onClick={() => toggleAccordion("links")}>
              {openSection === "links" ? "−" : "+"}
            </button>
          </div>
        </div>

        {openSection === "links" && (
          <div className="acc-body">
            <div className="field-group">
              <label className="field-label">Section Heading</label>
              <input
                className="field-input"
                value={page.linksHeading}
                onChange={(e) => updatePage((p) => ({ ...p, linksHeading: e.target.value }))}
              />
            </div>

            <div className="studio-label-row">
              <span className="field-label">Stacked Links</span>
              <button type="button" className="mini-btn" onClick={addServiceLink}>+ Add Link</button>
            </div>

            {page.links.length === 0 ? (
              <p className="empty-hint">No links added yet. Click + Add Link to create one.</p>
            ) : (
              page.links.map((link, idx) => (
                <div key={link.id} className="link-editor-card">
                  <div className="field-row-2">
                    <input
                      className="field-input"
                      placeholder="Link title"
                      value={link.title}
                      onChange={(e) =>
                        updatePage((p) => ({
                          ...p,
                          links: p.links.map((l, i) => (i === idx ? { ...l, title: e.target.value } : l)),
                        }))
                      }
                    />
                    <input
                      className="field-input"
                      placeholder="Badge (optional)"
                      value={link.badge || ""}
                      onChange={(e) =>
                        updatePage((p) => ({
                          ...p,
                          links: p.links.map((l, i) => (i === idx ? { ...l, badge: e.target.value } : l)),
                        }))
                      }
                    />
                  </div>
                  <input
                    className="field-input"
                    placeholder="Subtitle"
                    value={link.subtitle}
                    onChange={(e) =>
                      updatePage((p) => ({
                        ...p,
                        links: p.links.map((l, i) => (i === idx ? { ...l, subtitle: e.target.value } : l)),
                      }))
                    }
                  />
                  <input
                    className="field-input"
                    placeholder="https://..."
                    value={link.href}
                    onChange={(e) =>
                      updatePage((p) => ({
                        ...p,
                        links: p.links.map((l, i) => (i === idx ? { ...l, href: e.target.value } : l)),
                      }))
                    }
                  />
                  <div className="field-row-2">
                    <select
                      className="field-input"
                      value={link.icon}
                      onChange={(e) =>
                        updatePage((p) => ({
                          ...p,
                          links: p.links.map((l, i) => (i === idx ? { ...l, icon: e.target.value } : l)),
                        }))
                      }
                    >
                      {ICON_OPTIONS.map((ic) => (
                        <option key={ic} value={ic}>Icon: {ic}</option>
                      ))}
                    </select>
                    <select
                      className="field-input"
                      value={link.tone}
                      onChange={(e) =>
                        updatePage((p) => ({
                          ...p,
                          links: p.links.map((l, i) =>
                            i === idx ? { ...l, tone: e.target.value as ServiceLink["tone"] } : l
                          ),
                        }))
                      }
                    >
                      {LINK_TONES.map((t) => (
                        <option key={t} value={t}>Tone: {t}</option>
                      ))}
                    </select>
                  </div>
                  <div className="link-editor-actions">
                    <div style={{ display: "flex", gap: 4 }}>
                      <button
                        type="button"
                        className="mini-btn"
                        disabled={idx === 0}
                        onClick={() => updatePage((p) => ({ ...p, links: moveItem(p.links, idx, -1) }))}
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        className="mini-btn"
                        disabled={idx === page.links.length - 1}
                        onClick={() => updatePage((p) => ({ ...p, links: moveItem(p.links, idx, 1) }))}
                      >
                        ↓
                      </button>
                    </div>
                    <button
                      type="button"
                      className="mini-btn mini-btn--danger"
                      onClick={() =>
                        updatePage((p) => ({ ...p, links: p.links.filter((_, i) => i !== idx) }))
                      }
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* 7. Lead Capture / Brochure Form */}
      <div className={`acc-card${openSection === "brochure" ? " is-open" : ""}`}>
        <div className="acc-head" onClick={() => toggleAccordion("brochure")}>
          <div className="acc-title-wrap">
            <span className="acc-title">Lead Capture Form</span>
          </div>
          <div className="acc-head-right" onClick={(e) => e.stopPropagation()}>
            <input
              type="checkbox"
              title="Show Lead Capture Form"
              checked={page.options.showBrochure}
              onChange={(e) =>
                updatePage((p) => ({ ...p, options: { ...p.options, showBrochure: e.target.checked } }))
              }
            />
            <button type="button" className="acc-chevron" onClick={() => toggleAccordion("brochure")}>
              {openSection === "brochure" ? "−" : "+"}
            </button>
          </div>
        </div>

        {openSection === "brochure" && (
          <div className="acc-body">
            <div className="field-group">
              <label className="field-label">Eyebrow Label</label>
              <input
                className="field-input"
                value={page.brochure.eyebrow}
                onChange={(e) =>
                  updatePage((p) => ({ ...p, brochure: { ...p.brochure, eyebrow: e.target.value } }))
                }
              />
            </div>
            <div className="field-group">
              <label className="field-label">Form Title</label>
              <input
                className="field-input"
                value={page.brochure.title}
                onChange={(e) =>
                  updatePage((p) => ({ ...p, brochure: { ...p.brochure, title: e.target.value } }))
                }
              />
            </div>
            <div className="field-group">
              <label className="field-label">Description</label>
              <textarea
                className="field-textarea"
                value={page.brochure.description}
                onChange={(e) =>
                  updatePage((p) => ({ ...p, brochure: { ...p.brochure, description: e.target.value } }))
                }
              />
            </div>
            <div className="field-row-2">
              <div className="field-group">
                <label className="field-label">Input Placeholder</label>
                <input
                  className="field-input"
                  value={page.brochure.placeholder}
                  onChange={(e) =>
                    updatePage((p) => ({ ...p, brochure: { ...p.brochure, placeholder: e.target.value } }))
                  }
                />
              </div>
              <div className="field-group">
                <label className="field-label">Submit Button</label>
                <input
                  className="field-input"
                  value={page.brochure.buttonText}
                  onChange={(e) =>
                    updatePage((p) => ({ ...p, brochure: { ...p.brochure, buttonText: e.target.value } }))
                  }
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
