/* Gomacon Finance GmbH — light interactions (desktop) */

// Scroll-reveal: fade sections in as they enter the viewport.
(function () {
  const targets = document.querySelectorAll(
    ".section-head, .card, .usp, .step, .estat, .expertise-text, .cta-form, .fb-doc, .diploma-card, .pillar, .founder-quote"
  );

  targets.forEach((el, i) => {
    el.classList.add("reveal");
    el.style.transitionDelay = (i % 4) * 70 + "ms";
  });

  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );

  targets.forEach((el) => io.observe(el));
})();

// Mobile / tablet navigation toggle.
(function () {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");
  if (!toggle || !nav) return;

  const close = () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Menü öffnen");
  };

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Menü schließen" : "Menü öffnen");
  });

  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));

  // Reset state when leaving the mobile breakpoint.
  window.matchMedia("(min-width: 1001px)").addEventListener("change", (e) => {
    if (e.matches) close();
  });
})();

// Cookie consent banner — only technically necessary cookies are used,
// so this records the visitor's choice and dismisses the notice.
(function () {
  const banner = document.getElementById("cookieBanner");
  if (!banner) return;

  const STORAGE_KEY = "gomacon-cookie-consent";

  let stored = null;
  try {
    stored = localStorage.getItem(STORAGE_KEY);
  } catch (e) {
    stored = null;
  }

  // Already decided → keep the banner hidden.
  if (stored === "all" || stored === "necessary") return;

  banner.hidden = false;
  // Next frame so the slide-in transition can run.
  requestAnimationFrame(() => banner.classList.add("is-visible"));

  const decide = (choice) => {
    try {
      localStorage.setItem(STORAGE_KEY, choice);
    } catch (e) {
      /* storage blocked – just dismiss for this session */
    }
    banner.classList.remove("is-visible");
    banner.addEventListener(
      "transitionend",
      () => {
        banner.hidden = true;
      },
      { once: true }
    );
  };

  banner.querySelectorAll("[data-cookie]").forEach((btn) => {
    btn.addEventListener("click", () => decide(btn.getAttribute("data-cookie")));
  });
})();

// Smooth-scroll offset for the sticky header on anchor clicks.
(function () {
  const header = document.querySelector(".site-header");
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href");
      if (id === "#" || id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const offset = (header ? header.offsetHeight : 0) + 14;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    });
  });
})();
