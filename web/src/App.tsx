import React, { useEffect, useState } from "react";
import type { AnalyticsSummary, Lead, Page, ServiceLink } from "./types";
import { fetchAnalytics, fetchLeads, fetchPage, resetAnalytics, savePage, uploadHeroImage } from "./api";
import {
  BOLD_PALETTES,
  EDITORIAL_PALETTES,
  LAYOUT_PRESETS,
  SECTION_TOGGLES,
  normalizeHex,
} from "./palettes";
import { LivePreview } from "./LivePreview";
import "./studio.css";

type StudioTab = "design" | "sections" | "content" | "insights";

export function App() {
  const slug = new URLSearchParams(window.location.search).get("slug") || "vervedigital";

  const [page, setPage] = useState<Page | null>(null);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [tab, setTab] = useState<StudioTab>("design");
  const [frameMode, setFrameMode] = useState<"canvas" | "device">("canvas");
  const [hexDraft, setHexDraft] = useState("#0E6C2D");
  const [analytics, setAnalytics] = useState<AnalyticsSummary | null>(null);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [toast, setToast] = useState<string>("");

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((curr) => (curr === msg ? "" : curr)), 2400);
  };

  useEffect(() => {
    fetchPage(slug)
      .then((data) => {
        setPage(data);
        setHexDraft(data.theme.customColor || "#0E6C2D");
      })
      .catch((err) => notify(err.message));

    refreshInsights();
  }, [slug]);

  const refreshInsights = () => {
    fetchAnalytics(slug).then(setAnalytics).catch(() => {});
    fetchLeads(slug).then(setLeads).catch(() => {});
  };

  const updatePage = (updater: (prev: Page) => Page) => {
    setPage((prev) => (prev ? updater(prev) : prev));
    setDirty(true);
  };

  const handleSave = async () => {
    if (!page) return;
    setSaving(true);
    try {
      const saved = await savePage(slug, page);
      setPage(saved);
      setDirty(false);
      notify("Published to SQLite · Live SSR updated");
    } catch (err) {
      notify(err instanceof Error ? err.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  };

  const handleHeroFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setUploading(true);
    try {
      const res = await uploadHeroImage(slug, file);
      updatePage((p) => ({
        ...p,
        theme: {
          ...p.theme,
          headerMedia: "image",
          heroImageId: "custom",
          customHeroUrl: res.url,
        },
      }));
      notify(`Uploaded ${res.filename} · Click Save & Publish`);
    } catch (err) {
      notify(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  if (!page) {
    return (
      <div style={{ padding: 32, fontFamily: "Plus Jakarta Sans, sans-serif" }}>
        Loading Riung Studio...
      </div>
    );
  }

  const paletteList = page.theme.styleMode === "bold" ? BOLD_PALETTES : EDITORIAL_PALETTES;

  const activePresetId =
    LAYOUT_PRESETS.find((preset) =>
      (Object.keys(preset.options) as Array<keyof typeof preset.options>).every(
        (k) => preset.options[k] === page.options[k]
      )
    )?.id || "custom";

  const addNewLink = () => {
    const newLink: ServiceLink = {
      id: `link-${Date.now()}`,
      title: "New Service Link",
      subtitle: "Short description for visitors",
      icon: "globe",
      tone: "sky",
      href: "https://example.com",
    };
    updatePage((p) => ({ ...p, links: [...p.links, newLink] }));
  };

  const moveLink = (idx: number, dir: -1 | 1) => {
    updatePage((p) => {
      const next = [...p.links];
      const target = idx + dir;
      if (target < 0 || target >= next.length) return p;
      [next[idx], next[target]] = [next[target], next[idx]];
      return { ...p, links: next };
    });
  };

  return (
    <div className="studio-root">
      <aside className="studio-sidebar">
        <div className="studio-head">
          <div className="studio-brand-row">
            <span className="studio-logo">
              <span className="studio-logo-badge">R</span>
              <span>Riung Studio</span>
            </span>
            <a href={`/${page.slug}`} target="_blank" rel="noreferrer" className="studio-live-link">
              <span>/{page.slug}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="studio-tabs" role="tablist">
            {(["design", "sections", "content", "insights"] as StudioTab[]).map((t) => (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={tab === t}
                className={`studio-tab${tab === t ? " is-active" : ""}`}
                onClick={() => {
                  setTab(t);
                  if (t === "insights") refreshInsights();
                }}
              >
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="studio-scroll">
          {tab === "design" && (
            <>
              <div className="studio-block">
                <span className="studio-label">Theme Style</span>
                <div className="seg-row">
                  <button
                    type="button"
                    className={`seg-pill${page.theme.styleMode === "bold" ? " is-active" : ""}`}
                    onClick={() =>
                      updatePage((p) => ({
                        ...p,
                        theme: {
                          ...p.theme,
                          styleMode: "bold",
                          paletteId: p.theme.paletteId === "custom" ? "custom" : "emerald-lime",
                        },
                      }))
                    }
                  >
                    Bold Color
                  </button>
                  <button
                    type="button"
                    className={`seg-pill${page.theme.styleMode === "editorial" ? " is-active" : ""}`}
                    onClick={() =>
                      updatePage((p) => ({
                        ...p,
                        theme: {
                          ...p.theme,
                          styleMode: "editorial",
                          paletteId: p.theme.paletteId === "custom" ? "custom" : "coral",
                        },
                      }))
                    }
                  >
                    Clean Editorial
                  </button>
                </div>
              </div>

              {page.theme.styleMode === "editorial" && (
                <div className="studio-block">
                  <span className="studio-label">Editorial Mode</span>
                  <div className="seg-row">
                    {(["light", "dark"] as const).map((scheme) => (
                      <button
                        key={scheme}
                        type="button"
                        className={`seg-pill${page.theme.colorScheme === scheme ? " is-active" : ""}`}
                        onClick={() => updatePage((p) => ({ ...p, theme: { ...p.theme, colorScheme: scheme } }))}
                      >
                        {scheme === "light" ? "Light" : "Dark"}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="studio-block">
                <span className="studio-label">Header Visual</span>
                <div className="seg-row">
                  <button
                    type="button"
                    className={`seg-pill${page.theme.headerMedia === "image" ? " is-active" : ""}`}
                    onClick={() => updatePage((p) => ({ ...p, theme: { ...p.theme, headerMedia: "image" } }))}
                  >
                    Hero Image
                  </button>
                  <button
                    type="button"
                    className={`seg-pill${page.theme.headerMedia === "logo" ? " is-active" : ""}`}
                    onClick={() => updatePage((p) => ({ ...p, theme: { ...p.theme, headerMedia: "logo" } }))}
                  >
                    Brand Logo
                  </button>
                </div>

                {page.theme.headerMedia === "image" && (
                  <div className="hero-picker-row">
                    <button
                      type="button"
                      className={`hero-pick-btn${page.theme.heroImageId === "portrait" ? " is-active" : ""}`}
                      onClick={() => updatePage((p) => ({ ...p, theme: { ...p.theme, heroImageId: "portrait" } }))}
                    >
                      <img src="/static/assets/hero-portrait.jpg" alt="" />
                      <span>Portrait</span>
                    </button>
                    <button
                      type="button"
                      className={`hero-pick-btn${page.theme.heroImageId === "studio" ? " is-active" : ""}`}
                      onClick={() => updatePage((p) => ({ ...p, theme: { ...p.theme, heroImageId: "studio" } }))}
                    >
                      <img src="/static/assets/hero-studio.jpg" alt="" />
                      <span>Studio</span>
                    </button>
                    <label className={`hero-pick-btn hero-pick-btn--upload${page.theme.heroImageId === "custom" ? " is-active" : ""}`}>
                      <input type="file" accept="image/*" hidden onChange={handleHeroFile} />
                      <span>{uploading ? "..." : "Upload"}</span>
                    </label>
                  </div>
                )}
              </div>

              <div className="studio-block">
                <span className="studio-label">Color Palette</span>
                <div className="palette-grid-studio">
                  {paletteList.map((pal) => (
                    <button
                      key={pal.id}
                      type="button"
                      className={`pal-btn${page.theme.paletteId === pal.id ? " is-active" : ""}`}
                      onClick={() => {
                        setHexDraft(pal.hero);
                        updatePage((p) => ({
                          ...p,
                          theme: { ...p.theme, paletteId: pal.id, customColor: pal.hero },
                        }));
                      }}
                    >
                      <span
                        className="pal-dot"
                        style={{ background: `linear-gradient(135deg, ${pal.surface} 52%, ${pal.accent} 52%)` }}
                      />
                      <span>{pal.name}</span>
                    </button>
                  ))}
                </div>

                <div className="hex-row">
                  <label className="hex-swatch" style={{ background: page.theme.customColor }}>
                    <input
                      type="color"
                      value={page.theme.customColor.toLowerCase()}
                      onChange={(e) => {
                        const hex = e.target.value.toUpperCase();
                        setHexDraft(hex);
                        updatePage((p) => ({
                          ...p,
                          theme: { ...p.theme, paletteId: "custom", customColor: hex },
                        }));
                      }}
                    />
                  </label>
                  <input
                    type="text"
                    className="hex-input"
                    value={hexDraft}
                    maxLength={7}
                    onChange={(e) => {
                      setHexDraft(e.target.value);
                      const valid = normalizeHex(e.target.value);
                      if (valid) {
                        updatePage((p) => ({
                          ...p,
                          theme: { ...p.theme, paletteId: "custom", customColor: valid },
                        }));
                      }
                    }}
                  />
                </div>
              </div>

              <div className="studio-block">
                <span className="studio-label">Link Icon Colors</span>
                <div className="seg-row">
                  <button
                    type="button"
                    className={`seg-pill${page.theme.iconTone === "multi" ? " is-active" : ""}`}
                    onClick={() => updatePage((p) => ({ ...p, theme: { ...p.theme, iconTone: "multi" } }))}
                  >
                    Multi-tone
                  </button>
                  <button
                    type="button"
                    className={`seg-pill${page.theme.iconTone === "brand" ? " is-active" : ""}`}
                    onClick={() => updatePage((p) => ({ ...p, theme: { ...p.theme, iconTone: "brand" } }))}
                  >
                    Brand Match
                  </button>
                </div>
              </div>

              <div className="studio-block">
                <span className="studio-label">Layout Presets</span>
                <div className="preset-grid">
                  {LAYOUT_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      className={`preset-btn${activePresetId === preset.id ? " is-active" : ""}`}
                      onClick={() => updatePage((p) => ({ ...p, options: { ...preset.options } }))}
                    >
                      <span className="preset-btn-top">
                        <span>{preset.name}</span>
                        <span className="preset-tag">{preset.tag}</span>
                      </span>
                      <p className="preset-desc">{preset.description}</p>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {tab === "sections" && (
            <>
              <div className="studio-block">
                <span className="studio-label">Social Media Links</span>
                <div className="seg-row seg-row--3">
                  {(["icons", "cards", "hidden"] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      className={`seg-pill${page.options.socialMode === mode ? " is-active" : ""}`}
                      onClick={() => updatePage((p) => ({ ...p, options: { ...p.options, socialMode: mode } }))}
                    >
                      {mode === "icons" ? "Icons" : mode === "cards" ? "Full Cards" : "Hidden"}
                    </button>
                  ))}
                </div>
              </div>

              <div className="studio-block">
                <span className="studio-label">Visible Modules</span>
                {SECTION_TOGGLES.map((item) => (
                  <label key={item.key} className="toggle-row">
                    <span>
                      <span className="toggle-row-title">{item.title}</span>
                      <span className="toggle-row-sub">{item.sub}</span>
                    </span>
                    <input
                      type="checkbox"
                      checked={page.options[item.key]}
                      onChange={(e) =>
                        updatePage((p) => ({
                          ...p,
                          options: { ...p.options, [item.key]: e.target.checked },
                        }))
                      }
                    />
                  </label>
                ))}
              </div>
            </>
          )}

          {tab === "content" && (
            <>
              <div className="studio-block">
                <span className="studio-label">Brand Identity</span>
                <div className="field-group">
                  <label className="field-label">Display Name</label>
                  <input
                    className="field-input"
                    value={page.name}
                    onChange={(e) => updatePage((p) => ({ ...p, name: e.target.value }))}
                  />
                </div>
                <div className="field-group">
                  <label className="field-label">Category / Subtitle</label>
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
                <div className="field-group">
                  <label className="field-label">Operating Hours</label>
                  <input
                    className="field-input"
                    value={page.hours}
                    onChange={(e) => updatePage((p) => ({ ...p, hours: e.target.value }))}
                  />
                </div>
              </div>

              <div className="studio-block">
                <div className="studio-label-row">
                  <span className="studio-label">Service Links ({page.links.length})</span>
                  <button type="button" className="mini-btn" onClick={addNewLink}>+ Add Link</button>
                </div>

                {page.links.map((link, idx) => (
                  <div key={link.id} className="link-editor-card">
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
                    <div className="link-editor-actions">
                      <div style={{ display: "flex", gap: 4 }}>
                        <button type="button" className="mini-btn" onClick={() => moveLink(idx, -1)}>↑</button>
                        <button type="button" className="mini-btn" onClick={() => moveLink(idx, 1)}>↓</button>
                      </div>
                      <button
                        type="button"
                        className="mini-btn mini-btn--danger"
                        onClick={() => updatePage((p) => ({ ...p, links: p.links.filter((_, i) => i !== idx) }))}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === "insights" && (
            <>
              <div className="studio-block">
                <div className="studio-label-row">
                  <span className="studio-label">SQLite Click Analytics</span>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button type="button" className="mini-btn" onClick={refreshInsights}>Refresh</button>
                    <button
                      type="button"
                      className="mini-btn mini-btn--danger"
                      onClick={async () => {
                        await resetAnalytics(slug);
                        refreshInsights();
                        notify("Analytics reset");
                      }}
                    >
                      Reset
                    </button>
                  </div>
                </div>

                <div className="insight-grid">
                  <div className="insight-box">
                    <span className="insight-label">Total Clicks</span>
                    <strong className="insight-val">{analytics?.totalClicks ?? 0}</strong>
                  </div>
                  <div className="insight-box">
                    <span className="insight-label">Top Action</span>
                    <strong className="insight-val">{analytics?.topAction || "—"}</strong>
                  </div>
                  <div className="insight-box">
                    <span className="insight-label">Top Source</span>
                    <strong className="insight-val">{analytics?.topSource || "direct"}</strong>
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {(analytics?.breakdown || []).map((row) => (
                    <div key={row.itemId} className="tracker-row">
                      <div className="tracker-row-top">
                        <span className="tracker-row-name">{row.label}</span>
                        <span className="tracker-row-clicks">{row.clicks} ({row.pct}%)</span>
                      </div>
                      <div className="tracker-bar-track">
                        <div className="tracker-bar-fill" style={{ width: `${row.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="studio-block">
                <span className="studio-label">Captured Catalog Leads ({leads.length})</span>
                {leads.length === 0 ? (
                  <p className="preset-desc">No emails submitted yet. Submit the form on /{page.slug} to test SQLite persistence.</p>
                ) : (
                  leads.map((l) => (
                    <div key={l.id} className="lead-item">
                      <span>{l.email}</span>
                      <span style={{ fontSize: 11, color: "#6b6f80" }}>
                        {new Date(l.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </>
          )}
        </div>

        <div className="studio-footer">
          <div className="studio-label-row">
            <span className="studio-label">Preview Frame</span>
            <div className="seg-row" style={{ width: 150 }}>
              <button
                type="button"
                className={`seg-pill${frameMode === "canvas" ? " is-active" : ""}`}
                onClick={() => setFrameMode("canvas")}
              >
                Canvas
              </button>
              <button
                type="button"
                className={`seg-pill${frameMode === "device" ? " is-active" : ""}`}
                onClick={() => setFrameMode("device")}
              >
                Phone
              </button>
            </div>
          </div>

          <button
            type="button"
            className={`publish-btn${dirty ? " is-dirty" : ""}`}
            disabled={saving}
            onClick={handleSave}
          >
            {saving ? "Publishing..." : dirty ? "Save & Publish Changes" : "Published ✓"}
          </button>
        </div>
      </aside>

      <div className="studio-preview-pane">
        <LivePreview page={page} frameMode={frameMode} totalClicks={analytics?.totalClicks ?? 0} />
      </div>

      {toast && (
        <div className="toast-region" aria-live="polite">
          <div className="toast">
            <span className="toast-dot" aria-hidden="true" />
            <span>{toast}</span>
          </div>
        </div>
      )}
    </div>
  );
}
