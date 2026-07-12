const body = document.body;
const header = document.querySelector("[data-header]");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelectorAll(".site-nav a");
const faqButtons = document.querySelectorAll(".faq-item__question");
const revealItems = document.querySelectorAll(".reveal");
const toast = document.querySelector("[data-toast]");

let toastTimer;

/* ---- Navigation ---- */
function setNavigation(open) {
  body.classList.toggle("nav-open", open);
  navToggle?.setAttribute("aria-expanded", String(open));
  navToggle?.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
}

navToggle?.addEventListener("click", () => {
  setNavigation(!body.classList.contains("nav-open"));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => setNavigation(false));
});

window.addEventListener("resize", () => {
  if (window.innerWidth >= 880) {
    setNavigation(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setNavigation(false);
  }
});

/* ---- FAQ accordion ---- */
faqButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const panelId = button.getAttribute("aria-controls");
    const panel = document.getElementById(panelId);
    const willOpen = button.getAttribute("aria-expanded") !== "true";

    button.setAttribute("aria-expanded", String(willOpen));
    if (panel) {
      panel.hidden = !willOpen;
    }
  });
});

/* ---- Toast ---- */
function showToast(message) {
  if (!toast) return;
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 3200);
}

/* ---- Header scroll ---- */
function updateHeader() {
  header?.classList.toggle("is-scrolled", window.scrollY > 12);
}

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

/* ---- Sticky CTA aria (desktop: hide from AT) ---- */
function updateStickyCta() {
  const stickyCta = document.querySelector(".sticky-cta");
  if (!stickyCta) return;
  const isDesktop = window.innerWidth >= 880;
  stickyCta.setAttribute("aria-hidden", String(isDesktop));
  const btn = stickyCta.querySelector("a");
  if (btn) {
    btn.setAttribute("tabindex", isDesktop ? "-1" : "0");
  }
}

window.addEventListener("resize", updateStickyCta, { passive: true });
updateStickyCta();

/* ---- Reveal on scroll ---- */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reduceMotion || !("IntersectionObserver" in window)) {
  revealItems.forEach((item) => item.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -40px",
    },
  );

  revealItems.forEach((item) => revealObserver.observe(item));
}
