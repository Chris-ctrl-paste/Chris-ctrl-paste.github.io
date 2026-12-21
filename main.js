/**
 * Duct Tape Digital — Interactive Rendering & Micro-interactions
 * Reads app catalog from window.STUDIO_CONFIG (apps-data.js)
 */

(function () {
  "use strict";

  const config = window.STUDIO_CONFIG || {
    studioName: "Duct Tape Digital",
    email: "duct.tape.digital2026@gmail.com",
    apps: []
  };

  /* ---------- Crisp Built-in SVG Icons for Upcoming Apps ---------- */
  const SVG_ICONS = {
    weather: `
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <circle cx="15" cy="14" r="6" fill="url(#sunGrad)"/>
        <path d="M12.5 27H25.2C27.85 27 30 24.85 30 22.2C30 19.72 28.11 17.68 25.69 17.43C24.82 14.3 21.95 12 18.55 12C14.46 12 11.15 15.31 11.15 19.4C11.15 19.58 11.16 19.75 11.18 19.93C9.35 20.43 8 22.1 8 24.08C8 25.7 9.3 27 10.92 27H12.5Z" fill="url(#cloudGrad)"/>
        <defs>
          <linearGradient id="sunGrad" x1="9" y1="8" x2="21" y2="20" gradientUnits="userSpaceOnUse">
            <stop stop-color="#FDE047"/>
            <stop offset="1" stop-color="#F59E0B"/>
          </linearGradient>
          <linearGradient id="cloudGrad" x1="8" y1="12" x2="30" y2="27" gradientUnits="userSpaceOnUse">
            <stop stop-color="#E0F2FE"/>
            <stop offset="1" stop-color="#38BDF8"/>
          </linearGradient>
        </defs>
      </svg>
    `,
    calories: `
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <circle cx="18" cy="18" r="11" stroke="rgba(52,211,153,0.22)" stroke-width="3.5"/>
        <path d="M18 7C24.075 7 29 11.925 29 18C29 22.58 26.2 26.5 22.22 28.16" stroke="url(#calGrad)" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M18.2 12.2C18.2 12.2 21.6 15.2 21.6 18.5C21.6 20.55 19.98 22.2 18 22.2C16.02 22.2 14.4 20.55 14.4 18.5C14.4 17.1 15.1 15.9 15.8 15C15.9 16.3 16.7 16.9 17.3 16.9C17.2 15.2 17.6 13.5 18.2 12.2Z" fill="#34D399"/>
        <defs>
          <linearGradient id="calGrad" x1="18" y1="7" x2="29" y2="28" gradientUnits="userSpaceOnUse">
            <stop stop-color="#6EE7B7"/>
            <stop offset="1" stop-color="#10B981"/>
          </linearGradient>
        </defs>
      </svg>
    `,
    shifts: `
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <rect x="6.5" y="9.5" width="23" height="20" rx="5" stroke="url(#shiftGrad)" stroke-width="2.4"/>
        <path d="M12.5 6.5V11.5M23.5 6.5V11.5M7 15.5H29" stroke="#C4B5FD" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="18" cy="22" r="4.2" fill="rgba(167,139,250,0.22)" stroke="#A78BFA" stroke-width="2"/>
        <path d="M18 20V22.2L19.5 23.2" stroke="#F5F3FF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        <defs>
          <linearGradient id="shiftGrad" x1="6.5" y1="9.5" x2="29.5" y2="29.5" gradientUnits="userSpaceOnUse">
            <stop stop-color="#C4B5FD"/>
            <stop offset="1" stop-color="#8B5CF6"/>
          </linearGradient>
        </defs>
      </svg>
    `,
    default: `
      <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <rect x="7" y="7" width="22" height="22" rx="6" stroke="#94A3B8" stroke-width="2.2"/>
        <circle cx="18" cy="18" r="4" fill="#F5B942"/>
      </svg>
    `
  };

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function hexToGlow(hex) {
    if (!hex || !hex.startsWith("#") || hex.length !== 7) {
      return "rgba(56, 189, 248, 0.14)";
    }
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, 0.16)`;
  }

  function statusPillClass(status) {
    const s = String(status || "").toLowerCase();
    if (s === "available") return "pill-emerald";
    if (s === "flagship") return "pill-gold";
    if (s === "launching soon" || s === "ready") return "pill-cyan";
    return "pill-muted";
  }

  function renderAppIcon(app) {
    if (app.iconType === "image" && app.iconSrc) {
      const fallbackAttr = app.iconFallback
        ? ` onerror="this.onerror=null;this.src='${escapeHtml(app.iconFallback)}';"`
        : "";
      return `<img src="${escapeHtml(app.iconSrc)}" alt="${escapeHtml(app.name)} app icon" loading="lazy"${fallbackAttr}>`;
    }
    return SVG_ICONS[app.iconKey] || SVG_ICONS.default;
  }

  /* ---------- Render App Catalog ---------- */
  function renderCatalog(filter) {
    const grid = document.getElementById("apps-grid");
    if (!grid) return;

    const apps = config.apps || [];
    const filtered = apps.filter((app) => {
      if (filter === "all") return true;
      return app.filterGroup === filter;
    });

    grid.classList.toggle("is-three", filtered.length === 3);

    grid.innerHTML = filtered
      .map((app) => {
        const chips = (app.features || [])
          .map((f) => `<span class="chip">${escapeHtml(f)}</span>`)
          .join("");

        const actionHtml = app.playStoreUrl
          ? `<a class="btn-ghost-sm" href="${escapeHtml(app.playStoreUrl)}" target="_blank" rel="noopener noreferrer">View on Google Play &rarr;</a>`
          : `<span>${escapeHtml(app.footerNote || (app.filterGroup === "live" ? "Google Play Release" : "In the Workshop"))}</span>`;

        const disclaimerHtml = app.disclaimer
          ? `
            <div class="app-disclaimer" role="note">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              <span><strong>Disclaimer:</strong> ${escapeHtml(app.disclaimer)}</span>
            </div>
          `
          : "";

        return `
          <article class="app-card" style="--card-glow: ${hexToGlow(app.accent)}">
            <div class="app-card-head">
              <div class="app-icon-box" style="border-color: ${hexToGlow(app.accent)}">
                ${renderAppIcon(app)}
              </div>
              <span class="pill ${statusPillClass(app.status)}">${escapeHtml(app.status)}</span>
            </div>
            <div class="app-meta-category">${escapeHtml(app.category)}</div>
            <h3>${escapeHtml(app.name)}</h3>
            <div class="app-card-body">
              <p class="app-card-desc">${escapeHtml(app.description)}</p>
              ${disclaimerHtml}
            </div>
            <div class="chip-row">${chips}</div>
            <div class="app-card-footer">
              <span>Android</span>
              ${actionHtml}
            </div>
          </article>
        `;
      })
      .join("");

    attachCardGlow(grid.querySelectorAll(".app-card"));
  }

  /* ---------- Sync Featured Milestone CTA if Play URL is Added ---------- */
  function syncFeaturedMilestone() {
    const milestone = (config.apps || []).find((a) => a.id === "milestone");
    const ctaWrap = document.getElementById("milestone-cta-wrap");
    if (!milestone || !ctaWrap) return;

    if (milestone.playStoreUrl) {
      ctaWrap.innerHTML = `
        <a class="btn btn-primary" href="${escapeHtml(milestone.playStoreUrl)}" target="_blank" rel="noopener noreferrer">
          Get Milestone on Google Play
        </a>
        <a class="btn btn-secondary" href="privacy.html">Privacy Policy</a>
      `;
    }
  }

  /* ---------- Interactive Mouse-Follow Spotlight ---------- */
  function attachCardGlow(elements) {
    elements.forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const rect = el.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        el.style.setProperty("--mx", `${x.toFixed(1)}%`);
        el.style.setProperty("--my", `${y.toFixed(1)}%`);
      });
    });
  }

  /* ---------- Filter Tabs ---------- */
  function setupFilters() {
    const tabs = document.querySelector(".filter-tabs");
    const buttons = document.querySelectorAll(".filter-btn");
    const apps = config.apps || [];

    const allBtn = document.querySelector('.filter-btn[data-filter="all"]');
    if (allBtn) {
      allBtn.textContent = `All (${apps.length})`;
    }

    const hasUpcoming = apps.some((a) => a.filterGroup === "upcoming");
    const hasLive = apps.some((a) => a.filterGroup === "live");
    if (tabs && (!hasUpcoming || !hasLive)) {
      tabs.style.display = "none";
      return;
    }

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        renderCatalog(btn.dataset.filter || "all");
      });
    });
  }

  /* ---------- Mobile Menu Toggle ---------- */
  function setupMobileNav() {
    const navbar = document.querySelector(".navbar");
    const toggle = document.getElementById("mobile-toggle");
    if (!navbar || !toggle) return;

    toggle.addEventListener("click", () => {
      const open = navbar.classList.toggle("menu-open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    navbar.querySelectorAll(".nav-links a").forEach((link) => {
      link.addEventListener("click", () => {
        navbar.classList.remove("menu-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Copy Email Button + Toast ---------- */
  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("visible");
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(() => {
      toast.classList.remove("visible");
    }, 2600);
  }

  function setupCopyEmail() {
    const btn = document.getElementById("copy-email-btn");
    if (!btn) return;
    btn.addEventListener("click", async () => {
      const email = config.email || "duct.tape.digital2026@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        showToast("Copied email to clipboard");
      } catch (_) {
        const temp = document.createElement("input");
        temp.value = email;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
        showToast("Copied email to clipboard");
      }
    });
  }

  /* ---------- Scroll Reveal ---------- */
  function setupReveal() {
    const targets = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      return;
    }
    document.documentElement.classList.add("js-ready");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    targets.forEach((el) => io.observe(el));
  }

  /* ---------- Init ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    renderCatalog("all");
    syncFeaturedMilestone();
    setupFilters();
    setupMobileNav();
    setupCopyEmail();
    setupReveal();
    attachCardGlow(document.querySelectorAll(".showcase-card"));
  });
})();
