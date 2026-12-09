// Theme toggle
document.querySelectorAll(".theme-toggle").forEach((btn) => {
  btn.addEventListener("click", () => {
    const root = document.documentElement;
    const next = root.classList.contains("dark") ? "light" : "dark";
    root.classList.toggle("dark", next === "dark");
    localStorage.setItem("theme", next);
  });
});

// Freelance pricing — PKR base (Pakistan market), convert for display
(() => {
  const rates = {
    PKR: { perPkr: 1, code: "PKR", locale: "en-PK" },
    USD: { perPkr: 1 / 278, code: "USD", locale: "en-US" },
    EUR: { perPkr: 1 / 300, code: "EUR", locale: "en-EU" },
    GBP: { perPkr: 1 / 350, code: "GBP", locale: "en-GB" },
    AED: { perPkr: 1 / 76, code: "AED", locale: "en-AE" },
    SAR: { perPkr: 1 / 74, code: "SAR", locale: "en-SA" },
  };
  const switcher = document.getElementById("currency-switch");
  if (!switcher) return;
  const nodes = document.querySelectorAll("[data-price-pkr]");
  const buttons = [...switcher.querySelectorAll(".currency-btn")];

  function formatAmount(pkr, currency) {
    const cfg = rates[currency] || rates.PKR;
    const value = Math.round(Number(pkr) * cfg.perPkr);
    try {
      return new Intl.NumberFormat(cfg.locale, {
        style: "currency",
        currency: cfg.code,
        maximumFractionDigits: 0,
      }).format(value);
    } catch {
      return cfg.code + " " + value.toLocaleString("en-US");
    }
  }

  function applyCurrency(currency) {
    const cfg = rates[currency] || rates.PKR;
    buttons.forEach((btn) =>
      btn.classList.toggle("is-active", btn.dataset.currency === currency),
    );
    nodes.forEach((el) => {
      const pkr = el.getAttribute("data-price-pkr");
      el.textContent = formatAmount(pkr, currency);
    });
    localStorage.setItem("pricing-currency", currency);
    switcher.setAttribute("data-active", cfg.code);
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => applyCurrency(btn.dataset.currency));
  });

  const saved = localStorage.getItem("pricing-currency");
  applyCurrency(rates[saved] ? saved : "PKR");
})();

// Mobile nav
const burger = document.getElementById("burger");
const mobileNav = document.getElementById("mobile-nav");
function setMobileNav(open) {
  mobileNav.classList.toggle("hidden", !open);
  burger.setAttribute("aria-expanded", String(open));
}
burger.addEventListener("click", () =>
  setMobileNav(mobileNav.classList.contains("hidden")),
);
mobileNav.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => setMobileNav(false));
});

// Navbar scroll
const nav = document.getElementById("nav-bar");
window.addEventListener(
  "scroll",
  () => {
    nav.classList.toggle("scrolled", window.scrollY > 40);
  },
  { passive: true },
);

// Active nav link
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");
window.addEventListener(
  "scroll",
  () => {
    let cur = "";
    sections.forEach((s) => {
      if (window.scrollY >= s.offsetTop - 140) cur = s.id;
    });
    navLinks.forEach((l) => {
      l.classList.toggle("active", l.getAttribute("href") === "#" + cur);
    });
  },
  { passive: true },
);

// Reveal on scroll
const ro = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("visible");
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
);
document.querySelectorAll(".reveal").forEach((el) => ro.observe(el));


// Skills stack matrix tabs
(() => {
  const root = document.getElementById("skill-matrix");
  if (!root) return;
  const tabs = [...root.querySelectorAll(".skill-tab")];
  const panels = [...root.querySelectorAll(".skill-panel")];

  function activate(id) {
    tabs.forEach((tab) => {
      const on = tab.dataset.panel === id;
      tab.classList.toggle("is-active", on);
      tab.setAttribute("aria-selected", on ? "true" : "false");
    });
    panels.forEach((panel) => {
      const on = panel.id === "skill-panel-" + id;
      panel.classList.toggle("is-active", on);
      panel.hidden = !on;
      if (on) {
        panel.querySelectorAll(".skill-fill").forEach((fill) => {
          fill.style.width = "0";
          requestAnimationFrame(() => {
            fill.style.width = fill.style.getPropertyValue("--lvl");
          });
        });
      }
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => activate(tab.dataset.panel));
  });
})();


// Soft eased scroll (replaces hard native jump/smooth)
(() => {
  let animId = 0;

  function easeInOutCubic(t) {
    return t < 0.5
      ? 4 * t * t * t
      : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function softScrollTo(targetY, duration) {
    const startY = window.scrollY;
    const dist = targetY - startY;
    if (Math.abs(dist) < 2) return;
    const start = performance.now();
    cancelAnimationFrame(animId);

    function frame(now) {
      const t = Math.min(1, (now - start) / duration);
      window.scrollTo(0, startY + dist * easeInOutCubic(t));
      if (t < 1) animId = requestAnimationFrame(frame);
    }
    animId = requestAnimationFrame(frame);
  }

  function navOffset() {
    const nav = document.getElementById("nav-bar");
    return (nav ? nav.offsetHeight : 72) + 12;
  }

  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const href = a.getAttribute("href");
      if (!href || href === "#") return;
      const t = document.querySelector(href);
      if (!t) return;
      e.preventDefault();
      const top =
        t.getBoundingClientRect().top + window.scrollY - navOffset();
      const distance = Math.abs(top - window.scrollY);
      const duration = Math.min(1400, Math.max(650, distance * 0.55));
      softScrollTo(Math.max(0, top), duration);
      history.pushState(null, "", href);
    });
  });
})();

// Case studies
(() => {
  const cases = {
    freshbite: {
      title: "FreshBite",
      meta: "React · Firebase · Tailwind · Live product",
      problem:
        "Users needed a simple grocery ordering experience with reliable auth and up-to-date catalogue data — without a heavy backend ops burden.",
      solution:
        "Built a responsive React app on Firebase for authentication and real-time data, with Tailwind UI patterns optimized for mobile shopping flows.",
      results: [
        "Live public demo for stakeholder walkthroughs",
        "Real-time catalogue sync (no manual refresh for product updates)",
        "Auth + mobile-first cart flow ready for customer use",
        "Firebase backend — no separate server ops to maintain",
      ],
      role: "Solo full-stack / frontend engineer — UI, auth wiring, data flow, and deployment.",
      live: "https://ahmadcr17dev.github.io/freshbiteapp_Reactjs/",
      code: "https://github.com/ahmadcr17dev/freshbiteapp_Reactjs",
    },
    urbanstich: {
      title: "UrbanStich",
      meta: "MERN · Charts · Admin · Vercel",
      problem:
        "A fashion storefront needed cart, product management, and analytics in one stack that could grow beyond a static catalogue.",
      solution:
        "Delivered a MERN e-commerce system with product admin, cart flows, and chart-based insights — mobile-first UI on the storefront.",
      results: [
        "Production storefront live on Vercel",
        "Cart + product admin in one MERN codebase",
        "Chart views for catalogue / sales visibility",
        "Mobile-first commerce UI ready for real traffic",
      ],
      role: "Full-stack engineer — API, data models, admin UX, and frontend commerce UI.",
      live: "https://urban-stich-mern.vercel.app/",
    },
    food: {
      title: "Food Ordering Platform",
      meta: "MERN · Tailwind · REST APIs",
      problem:
        "Demonstrate a complete food-ordering journey — browse, cart, checkout — with a maintainable API-backed architecture.",
      solution:
        "Implemented catalogue, cart, and checkout against REST APIs, with Tailwind styling for a fast quick-service ordering experience.",
      results: [
        "Complete browse → cart → checkout loop in production demo",
        "REST API split for catalogue and order actions",
        "Reusable commerce patterns for similar QSR builds",
        "Tailwind UI tuned for fast menu browsing on mobile",
      ],
      role: "Full-stack engineer — API design, UI states, and order flow.",
      live: "https://kicksandfits.lovestoblog.com/",
    },
    lapsim: {
      title: "LAPSSIM",
      meta: "Unity · C# · Blender · Meta Quest · VR",
      problem:
        "Surgical trainees need risk-free SILS appendectomy practice with feedback that goes beyond ‘completed / not completed’.",
      solution:
        "Designed an immersive VR simulator in Unity with Blender assets and Meta Quest interaction, including skill-tracking metrics for practice quality.",
      results: [
        "Hands-on Meta Quest training loop without clinical risk",
        "Skill-tracking metrics beyond pass/fail completion",
        "Competition-backed immersive prototype (award context)",
        "Clear interaction design trainees can actually follow",
      ],
      role: "VR engineer — interaction design, simulation flow, and metric framing.",
      live: "",
      cta: "Discuss similar VR work",
    },
    // FILL: refine with your real stack, dataset name, and repo link.
    fedids: {
      title: "Federated IoT Intrusion Detection",
      meta: "Federated Learning · Explainable AI · IoT Security",
      problem:
        "IoT devices are too constrained for heavy intrusion-detection models, and centralising their traffic data raises privacy concerns.",
      solution:
        "Trained a compact intrusion-detection model with Federated Averaging across non-IID clients on a multi-class IoT benchmark, using mutual-information feature selection and post-hoc SHAP attributions.",
      results: [
        "~91.4% aggregate accuracy in the studied setup",
        "Low latency and memory footprint; pruning keeps most performance",
        "Raw traffic stays on each client — only model updates are shared",
        "SHAP feature attributions make alerts explainable to analysts",
      ],
      role: "Researcher and ML engineer — experiment design, training pipeline, evaluation, and explainability.",
      live: "",
      code: "",
      cta: "Discuss AI work",
    },
  };

  const modal = document.getElementById("case-modal");
  const title = document.getElementById("case-title");
  const meta = document.getElementById("case-meta");
  const body = document.getElementById("case-body");
  const actions = document.getElementById("case-actions");
  const closeBtn = document.getElementById("case-close");
  if (!modal) return;

  function openCase(id) {
    const data = cases[id];
    if (!data) return;
    title.textContent = data.title;
    meta.textContent = data.meta;
    body.innerHTML =
      '<div class="case-block"><h4>Problem</h4><p>' +
      data.problem +
      "</p></div>" +
      '<div class="case-block"><h4>Solution</h4><p>' +
      data.solution +
      "</p></div>" +
      '<div class="case-block"><h4>Results</h4><ul>' +
      data.results.map((r) => "<li>" + r + "</li>").join("") +
      "</ul></div>" +
      '<div class="case-block"><h4>Role</h4><p>' +
      data.role +
      "</p></div>";
    const external = (href, label, icon) =>
      '<a class="btn-primary" href="' + href + '" target="_blank" rel="noopener">' +
      label + ' <i class="' + icon + ' text-xs"></i></a>';
    actions.innerHTML =
      (data.live
        ? external(data.live, "Open live demo", "fa-solid fa-arrow-up-right-from-square")
        : '<a class="btn-primary" href="#contact" data-case-dismiss>' + (data.cta || "Get in touch") + "</a>") +
      (data.code ? external(data.code, "View code", "fab fa-github") : "") +
      '<button type="button" class="btn-ghost" data-case-dismiss>Close</button>';
    modal.hidden = false;
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeCase() {
    modal.classList.remove("is-open");
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".case-trigger").forEach((btn) => {
    btn.addEventListener("click", () => openCase(btn.dataset.case));
  });
  closeBtn.addEventListener("click", closeCase);
  modal.addEventListener("click", (e) => {
    if (e.target === modal || e.target.closest("[data-case-dismiss]")) {
      closeCase();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) {
      closeCase();
    }
  });
})();

// Contact form — FormSubmit email delivery + WhatsApp backup
document
  .getElementById("contact-form")
  .addEventListener("submit", async function (e) {
    e.preventDefault();
    const form = this;
    const btnText = document.getElementById("btn-text");
    const btnLoad = document.getElementById("btn-loading");
    const status = document.getElementById("form-status");
    const btn = document.getElementById("submit-btn");
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const project = String(data.get("project") || "").trim();
    const budget = String(data.get("budget") || "Not specified").trim();
    const message = String(data.get("message") || "").trim();

    const plain =
      "New freelance inquiry from portfolio\n\n" +
      "Name: " +
      name +
      "\nEmail: " +
      email +
      "\nProject: " +
      project +
      "\nBudget: " +
      budget +
      "\n\nMessage:\n" +
      message;

    btn.disabled = true;
    btnText.classList.add("hidden");
    btnLoad.classList.remove("hidden");
    status.classList.add("hidden");

    const payload = new FormData();
    payload.append("name", name);
    payload.append("email", email);
    payload.append("project", project);
    payload.append("budget", budget);
    payload.append("message", message);
    payload.append("_subject", "Portfolio inquiry — " + project);
    payload.append("_template", "table");
    payload.append("_captcha", "false");

    let emailed = false;
    try {
      const res = await fetch(
        "https://formsubmit.co/ajax/chaudaryahmad1041@gmail.com",
        {
          method: "POST",
          headers: { Accept: "application/json" },
          body: payload,
        },
      );
      emailed = res.ok;
    } catch (_) {
      emailed = false;
    }

    const wa =
      "https://wa.me/923195436507?text=" + encodeURIComponent(plain);

    btn.disabled = false;
    btnText.classList.remove("hidden");
    btnLoad.classList.add("hidden");
    status.classList.remove("hidden");
    status.className =
      "text-sm font-medium rounded-md px-4 py-3 text-accent border border-line";
    status.style.background = "var(--accent-soft)";

    if (emailed) {
      status.textContent =
        "Message sent to my inbox. Opening WhatsApp as a backup so we can continue the chat.";
      form.reset();
      window.open(wa, "_blank", "noopener");
    } else {
      status.textContent =
        "Email relay needs a one-time confirm from FormSubmit (check chaudaryahmad1041@gmail.com). Opening WhatsApp with your message now.";
      window.open(wa, "_blank", "noopener");
    }
    setTimeout(() => status.classList.add("hidden"), 9000);
  });
