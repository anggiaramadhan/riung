(function () {
  const app = document.getElementById("app");
  if (!app) return;

  const slug = app.getAttribute("data-slug") || "vervedigital";
  const publicUrl = app.getAttribute("data-public-url") || window.location.href;
  const utmSource = new URLSearchParams(window.location.search).get("utm_source") || "direct";

  let toastTimer = null;
  function showToast(message) {
    const region = document.getElementById("toastRegion");
    if (!region) return;
    region.innerHTML = `<div class="toast"><span class="toast-dot" aria-hidden="true"></span><span>${message}</span></div>`;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { region.innerHTML = ""; }, 2400);
  }

  function openModal(el) {
    if (!el) return;
    el.hidden = false;
    el.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal(el) {
    if (!el) return;
    el.hidden = true;
    el.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function trackClick(itemId, label) {
    const payload = JSON.stringify({ itemId, label, utmSource, referrer: document.referrer || "" });
    if (navigator.sendBeacon) {
      navigator.sendBeacon(`/api/pages/${encodeURIComponent(slug)}/clicks`, new Blob([payload], { type: "application/json" }));
    } else {
      fetch(`/api/pages/${encodeURIComponent(slug)}/clicks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: true,
      }).catch(() => {});
    }
    const badge = document.getElementById("totalClicksBadge");
    if (badge) {
      badge.textContent = String((parseInt(badge.textContent || "0", 10) || 0) + 1);
    }
  }

  app.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-track-id]");
    if (!link) return;
    const id = link.getAttribute("data-track-id");
    const label = link.getAttribute("data-track-label") || "Link";
    trackClick(id, label);
  });

  // Theme toggle (Clean Editorial mode)
  const themeBtn = document.getElementById("themeToggleBtn");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const html = document.documentElement;
      const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
      html.setAttribute("data-theme", next);
      try { localStorage.setItem("riung_theme_v1", next); } catch {}
    });
  }

  // Bold Book Call button scrolls to brochure/featured
  const boldBookBtn = document.getElementById("boldSubscribeBtn");
  if (boldBookBtn) {
    boldBookBtn.addEventListener("click", () => {
      trackClick("featured-consultation", "Book Discovery Call");
      const brochure = document.getElementById("brochureSection");
      if (brochure && !brochure.hidden) {
        brochure.scrollIntoView({ behavior: "smooth", block: "center" });
      } else {
        showToast("Opening discovery booking");
      }
    });
  }

  // Share modal
  const shareModal = document.getElementById("shareModal");
  const shareBtn = document.getElementById("shareBtn");
  const closeShareBtn = document.getElementById("closeShareModalBtn");
  if (shareBtn) shareBtn.addEventListener("click", () => openModal(shareModal));
  if (closeShareBtn) closeShareBtn.addEventListener("click", () => closeModal(shareModal));
  if (shareModal) {
    shareModal.addEventListener("click", (e) => { if (e.target === shareModal) closeModal(shareModal); });
  }

  const copyBtn = document.getElementById("copyLinkBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(publicUrl);
      } catch {
        const input = document.createElement("input");
        input.value = publicUrl;
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        input.remove();
      }
      copyBtn.textContent = "Copied!";
      showToast("Link copied");
      setTimeout(() => { copyBtn.textContent = "Copy"; }, 1800);
    });
  }

  document.querySelectorAll("[data-share]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const channel = btn.getAttribute("data-share");
      const text = encodeURIComponent(`Check out ${document.title}:`);
      const url = encodeURIComponent(publicUrl);
      const targets = {
        whatsapp: `https://wa.me/?text=${text}%20${url}`,
        linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
        x: `https://x.com/intent/tweet?text=${text}&url=${url}`,
      };
      if (targets[channel]) {
        window.open(targets[channel], "_blank", "noopener,noreferrer");
      }
    });
  });

  // Live SQLite Click Telemetry drawer
  const trackerDrawer = document.getElementById("trackerDrawer");
  async function refreshAnalytics() {
    try {
      const res = await fetch(`/api/pages/${encodeURIComponent(slug)}/analytics`);
      if (!res.ok) return;
      const data = await res.json();
      const totalEl = document.getElementById("metricTotalClicks");
      const topEl = document.getElementById("metricTopLink");
      const srcEl = document.getElementById("metricSource");
      const badgeEl = document.getElementById("totalClicksBadge");
      const listEl = document.getElementById("trackerBreakdown");

      if (totalEl) totalEl.textContent = String(data.totalClicks || 0);
      if (badgeEl) badgeEl.textContent = String(data.totalClicks || 0);
      if (topEl) topEl.textContent = data.topAction || "No clicks yet";
      if (srcEl) srcEl.textContent = data.topSource || "direct";

      if (listEl && Array.isArray(data.breakdown)) {
        listEl.innerHTML = data.breakdown
          .map(
            (item) => `
          <div class="tracker-row">
            <div class="tracker-row-top">
              <span class="tracker-row-name">${item.label}</span>
              <span class="tracker-row-clicks">${item.clicks} ${item.clicks === 1 ? "click" : "clicks"} (${item.pct}%)</span>
            </div>
            <div class="tracker-bar-track">
              <div class="tracker-bar-fill" style="width: ${item.pct}%"></div>
            </div>
          </div>`
          )
          .join("");
      }
    } catch {}
  }

  const trackerBtn = document.getElementById("trackerToggleBtn");
  const closeTrackerBtn = document.getElementById("closeTrackerBtn");
  const resetStatsBtn = document.getElementById("resetStatsBtn");
  if (trackerBtn) {
    trackerBtn.addEventListener("click", () => {
      refreshAnalytics();
      openModal(trackerDrawer);
    });
  }
  if (closeTrackerBtn) closeTrackerBtn.addEventListener("click", () => closeModal(trackerDrawer));
  if (trackerDrawer) {
    trackerDrawer.addEventListener("click", (e) => { if (e.target === trackerDrawer) closeModal(trackerDrawer); });
  }
  if (resetStatsBtn) {
    resetStatsBtn.addEventListener("click", async () => {
      await fetch(`/api/pages/${encodeURIComponent(slug)}/analytics/reset`, { method: "POST" });
      await refreshAnalytics();
      showToast("Click analytics reset");
    });
  }

  // Brochure / Service Catalog PDF Lead Capture -> SQLite
  const form = document.getElementById("brochureForm");
  if (form) {
    const emailInput = document.getElementById("brochureEmail");
    const feedback = document.getElementById("brochureFeedback");
    const submitBtn = document.getElementById("brochureSubmitBtn");

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = (emailInput.value || "").trim();
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      feedback.className = "newsletter-feedback";

      if (!valid) {
        feedback.textContent = "Please enter a valid work email address.";
        feedback.classList.add("newsletter-feedback--error");
        emailInput.focus();
        return;
      }

      submitBtn.disabled = true;
      try {
        const res = await fetch(`/api/pages/${encodeURIComponent(slug)}/leads`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        });
        if (!res.ok) throw new Error("request failed");
        feedback.textContent = `Sent! Our 2026 Service Catalog is on its way to ${email}.`;
        feedback.classList.add("newsletter-feedback--success");
        emailInput.value = "";
        submitBtn.textContent = "Sent ✓";
        trackClick("brochure-request", "Service Catalog Request");
        setTimeout(() => { submitBtn.textContent = "Send PDF"; }, 2200);
      } catch {
        feedback.textContent = "Something went wrong. Please try again.";
        feedback.classList.add("newsletter-feedback--error");
      } finally {
        submitBtn.disabled = false;
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (shareModal && !shareModal.hidden) closeModal(shareModal);
    if (trackerDrawer && !trackerDrawer.hidden) closeModal(trackerDrawer);
  });
})();
