/* Jenil Mar Lim — site interactions. Vanilla JS, no dependencies. */
(function () {
  "use strict";
  const root = document.documentElement;
  root.classList.remove("no-js");

  /* ---------- Theme toggle (initial theme is set inline in <head>) ---------- */
  const themeBtn = document.querySelector(".theme-toggle");
  if (themeBtn) {
    const sync = () => themeBtn.setAttribute("aria-pressed", String(root.dataset.mode === "dark"));
    sync();
    themeBtn.addEventListener("click", () => {
      root.dataset.mode = root.dataset.mode === "dark" ? "light" : "dark";
      // Remembered only for this browser tab; every new visit starts in light mode.
      try { sessionStorage.setItem("mode", root.dataset.mode); } catch (e) { /* storage unavailable */ }
      sync();
    });
  }

  /* ---------- Mobile menu ---------- */
  const menuBtn = document.querySelector(".menu-toggle");
  const links = document.querySelector(".nav-links");
  if (menuBtn && links) {
    menuBtn.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    links.addEventListener("click", (e) => {
      if (e.target.closest("a")) { links.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
    });
  }

  /* ---------- Header border on scroll ---------- */
  const header = document.querySelector(".site-header");
  if (header) {
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Portfolio filters ---------- */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projects = document.querySelectorAll(".project");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const f = btn.dataset.filter;
      filterBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      projects.forEach((p) => {
        const tags = (p.dataset.tags || "").split(" ");
        p.hidden = !(f === "all" || tags.includes(f));
      });
    });
  });

  /* ---------- Lightbox (groups by data-gallery) ---------- */
  const triggers = document.querySelectorAll("[data-lightbox]");
  if (triggers.length && "HTMLDialogElement" in window) {
    const dlg = document.createElement("dialog");
    dlg.className = "lightbox";
    dlg.setAttribute("aria-label", "Image viewer");
    dlg.innerHTML =
      '<div class="lightbox-inner">' +
      '<img alt="">' +
      '<p class="lightbox-caption" aria-live="polite"></p>' +
      '<button class="lb-btn lb-close" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg></button>' +
      '<button class="lb-btn lb-prev" aria-label="Previous image"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg></button>' +
      '<button class="lb-btn lb-next" aria-label="Next image"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg></button>' +
      "</div>";
    document.body.appendChild(dlg);
    const img = dlg.querySelector("img");
    const cap = dlg.querySelector(".lightbox-caption");
    const prev = dlg.querySelector(".lb-prev");
    const next = dlg.querySelector(".lb-next");
    let set = [], idx = 0;

    const show = (i) => {
      idx = (i + set.length) % set.length;
      const item = set[idx];
      img.src = item.src;
      img.alt = item.alt;
      cap.textContent = item.alt + (set.length > 1 ? "  ·  " + (idx + 1) + " / " + set.length : "");
      prev.hidden = next.hidden = set.length < 2;
    };

    const open = (t, start) => {
      const group = t.dataset.gallery;
      const members = group ? document.querySelectorAll('[data-gallery="' + group + '"]') : [t];
      set = Array.from(members).flatMap((m) => {
        const caps = m.dataset.captions ? m.dataset.captions.split("|") : [];
        const base = m.dataset.caption || m.querySelector("img")?.alt || "";
        return (m.dataset.images || m.dataset.lightbox).split("|").map((src, n) => ({
          src: src.trim(),
          alt: caps[n] ? base + " · " + caps[n].trim() : base,
        }));
      });
      show(start || 0);
      dlg.showModal();
    };
    triggers.forEach((t) => {
      t.addEventListener("click", (e) => { e.preventDefault(); open(t, 0); });
    });
    document.querySelectorAll("[data-lb-start]").forEach((b) => {
      b.addEventListener("click", () => {
        const t = b.closest(".project")?.querySelector("[data-lightbox]");
        if (t) open(t, parseInt(b.dataset.lbStart, 10) || 0);
      });
    });
    prev.addEventListener("click", () => show(idx - 1));
    next.addEventListener("click", () => show(idx + 1));
    dlg.querySelector(".lb-close").addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => { if (e.target === dlg || e.target.classList.contains("lightbox-inner")) dlg.close(); });
    dlg.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") show(idx - 1);
      if (e.key === "ArrowRight") show(idx + 1);
    });
  }

  /* ---------- Reveal on scroll ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }

  /* ---------- Facebook embeds: scale to fit narrow phones ---------- */
  const embeds = document.querySelectorAll(".embed");
  if (embeds.length) {
    const fitEmbeds = () => embeds.forEach((box) => {
      const frame = box.querySelector("iframe");
      if (!frame) return;
      const scale = Math.min(1, box.clientWidth / 350);
      frame.style.transform = scale < 1 ? "scale(" + scale + ")" : "";
      frame.style.marginBottom = scale < 1 ? -frame.offsetHeight * (1 - scale) + "px" : "";
    });
    fitEmbeds();
    window.addEventListener("resize", fitEmbeds);
  }

  /* ---------- Footer year ---------- */
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
})();
