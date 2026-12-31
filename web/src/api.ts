import type { AnalyticsSummary, Lead, Page } from "./types";

export async function fetchPage(slug: string): Promise<Page> {
  const res = await fetch(`/api/pages/${encodeURIComponent(slug)}`);
  if (!res.ok) throw new Error(`Failed to load page (${res.status})`);
  return res.json();
}

export async function savePage(slug: string, page: Page): Promise<Page> {
  const res = await fetch(`/api/pages/${encodeURIComponent(slug)}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(page),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: "Save failed" }));
    throw new Error(err.error || "Save failed");
  }
  return res.json();
}

export async function uploadHeroImage(slug: string, file: File): Promise<{ url: string; filename: string }> {
  const form = new FormData();
  form.append("file", file);
  const res = await fetch(`/api/pages/${encodeURIComponent(slug)}/hero`, {
    method: "POST",
    body: form,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: "Upload failed" }));
    throw new Error(err.error || "Upload failed");
  }
  return res.json();
}

export async function fetchAnalytics(slug: string): Promise<AnalyticsSummary> {
  const res = await fetch(`/api/pages/${encodeURIComponent(slug)}/analytics`);
  if (!res.ok) throw new Error("Failed to load analytics");
  return res.json();
}

export async function resetAnalytics(slug: string): Promise<void> {
  const res = await fetch(`/api/pages/${encodeURIComponent(slug)}/analytics/reset`, { method: "POST" });
  if (!res.ok) throw new Error("Failed to reset analytics");
}

export async function fetchLeads(slug: string): Promise<Lead[]> {
  const res = await fetch(`/api/pages/${encodeURIComponent(slug)}/leads`);
  if (!res.ok) throw new Error("Failed to load leads");
  const data = await res.json();
  return data.leads || [];
}
