
export const projects = [
  {
    id: "lapsim",
    title: "LAPSSIM",
    stack: "Unity · Blender · Meta Quest · VR",
    summary:
      "Immersive SILS appendectomy simulator with skill-tracking metrics for risk-free practice.",
    outcome: "Meta Quest · Skill metrics · Award-backed",
    // FILL: add a screenshot as public/images/lapssim.webp, then set:
    // image: "images/lapssim.webp", imageAlt: "LAPSSIM VR surgical simulator",
    placeholder: { title: "LAPSSIM", subtitle: "VR Surgical Training" },
    caseStudy: {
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
      cta: "Discuss similar VR work",
    },
  },
  {
    // FILL: refine with your real stack and dataset name, and add `code` once the repo is public.
    id: "fedids",
    title: "Federated IoT Intrusion Detection",
    stack: "Federated Learning · XAI · IoT Security",
    summary:
      "Lightweight federated IDS for constrained IoT devices, with SHAP explanations analysts can act on.",
    outcome: "~91.4% accuracy · Non-IID clients · SHAP",
    placeholder: { title: "FED-IDS", subtitle: "Explainable IoT Security", variant: "ai" },
    caseStudy: {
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
      cta: "Discuss AI work",
    },
  },
  {
    id: "urbanstich",
    title: "UrbanStich",
    stack: "MERN Stack",
    summary:
      "Fashion e-commerce with cart, product admin, charts, and end-to-end MERN architecture.",
    outcome: "Cart + admin · Charts · Live on Vercel",
    image: "images/urbanstich.webp",
    imageAlt: "UrbanStich fashion e-commerce storefront",
    live: "https://urban-stich-mern.vercel.app/",
    caseStudy: {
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
    },
  },
  {
    id: "freshbite",
    title: "FreshBite",
    stack: "React · Firebase · Tailwind",
    summary:
      "Grocery ordering with real-time Firebase data, auth, and a mobile-first shopping flow.",
    outcome: "Live demo · Real-time catalogue · Auth-ready",
    image: "images/freshbite.webp",
    imageAlt: "FreshBite grocery ordering app",
    live: "https://ahmadcr17dev.github.io/freshbiteapp_Reactjs/",
    code: "https://github.com/ahmadcr17dev/freshbiteapp_Reactjs",
    caseStudy: {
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
    },
  },
  {
    id: "food",
    title: "Food Ordering Platform",
    stack: "MERN · Tailwind",
    summary:
      "Quick-service ordering with catalogue, cart, checkout flow, and REST APIs.",
    outcome: "Browse → cart → checkout · REST APIs",
    // FILL: this screenshot shows KFC/Pepsi branding. Replace it with an unbranded one.
    image: "images/food-ordering.webp",
    imageAlt: "Food ordering platform menu and cart",
    live: "https://kicksandfits.lovestoblog.com/",
    caseStudy: {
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
    },
  },
];
