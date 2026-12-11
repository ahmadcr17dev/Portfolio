
export const testimonials = [
  {
    quote:
      "I hired Ahmad for our company website and it was a smooth experience. He asked the right questions, kept me updated on WhatsApp, and delivered on the date we agreed. The site looks clean and our customers notice it.",
    name: "Sulman Ahmad",
    context: "Business owner · Website project",
  },
  {
    quote:
      "Worked with Ahmad on a full-stack build. He doesn’t overcomplicate things — writes clean code, fixes issues the same day, and explains everything in simple words. Easy person to collaborate with.",
    name: "Zeeshan Rasool",
    context: "Software engineer · MERN collaboration",
  },
  {
    quote:
      "We had a VR training idea that could have gone nowhere. Ahmad kept the scope realistic, focused on what trainees actually need, and the demo felt usable — not just flashy. Would hire him again.",
    name: "Javed Ahmad",
    context: "Project lead · Immersive prototype",
  },
];

export const processSteps = [
  {
    title: "Discovery",
    copy: "Short call or WhatsApp chat about goals, users, budget, and deadline. I tell you honestly if I’m the right fit.",
  },
  {
    title: "Proposal",
    copy: "Written scope, milestones, and a fixed or phased quote — so there are no surprise invoices mid-project.",
  },
  {
    title: "Build & review",
    copy: "I ship in checkpoints you can click and test. Feedback rounds are planned into the schedule, not rushed at the end.",
  },
  {
    title: "Launch & support",
    copy: "Go-live help, handoff notes, and a short support window so you’re not stuck after delivery.",
  },
];

export const currencies = {
  PKR: { perPkr: 1, locale: "en-PK" },
  USD: { perPkr: 1 / 278, locale: "en-US" },
  EUR: { perPkr: 1 / 300, locale: "en-EU" },
  GBP: { perPkr: 1 / 350, locale: "en-GB" },
  AED: { perPkr: 1 / 76, locale: "en-AE" },
  SAR: { perPkr: 1 / 74, locale: "en-SA" },
};

export const hourlyRatePkr = 1000;

export const pricingPlans = [
  {
    name: "Starter Presence",
    tagline: "Landing page or compact business site for a sharp first impression.",
    pricePkr: 35000,
    features: ["1–5 responsive pages", "Mobile-first UI + basic SEO", "Contact / WhatsApp CTA", "1 revision round · 5–10 days"],
  },
  {
    name: "Business Web",
    tagline: "Multi-page site or WordPress build with content structure that converts.",
    pricePkr: 75000,
    featured: true,
    features: ["Up to 10 pages · CMS ready", "WordPress / React options", "Performance + on-page SEO", "2 revision rounds · 2–3 weeks"],
  },
  {
    name: "Full Stack Product",
    tagline: "Custom web apps, dashboards, and e-commerce with auth and APIs.",
    pricePkr: 180000,
    features: ["MERN / Next.js architecture", "Auth, admin, REST APIs", "Deploy + basic CI/CD", "Scoped milestones · 4–8 weeks"],
  },
  {
    name: "VR & AI Specialty",
    tagline: "Immersive Unity experiences or practical AI feature integration.",
    pricePkr: 250000,
    features: ["Unity / Meta Quest prototypes", "LLM workflows & automation", "Skill metrics / product hooks", "Discovery call required"],
  },
];

export const projectTypes = [
  "Starter Presence (Landing / small site)",
  "Business Web (Multi-page / WordPress)",
  "Full Stack Product / E-commerce",
  "VR / Immersive Experience",
  "AI Feature Integration",
  "Hourly Support / Retainer",
  "Custom / Not sure yet",
];

export const budgetRanges = [
  "Under PKR 50,000",
  "PKR 50,000 – 150,000",
  "PKR 150,000 – 400,000",
  "PKR 400,000+",
  "Open / discuss in USD / EUR / GBP",
];

export const faqs = [
  {
    question: "How long does a typical project take?",
    answer:
      "Landing pages and small business sites usually take 1–3 weeks. Full-stack products and e-commerce are more like 4–10 weeks, depending on features. VR / AI work is scoped after a discovery call.",
  },
  {
    question: "How do payments work?",
    answer:
      "For most packages: 40% to start, 40% at the main review milestone, 20% on launch. Hourly work can be weekly or milestone-based. Bank transfer and common local methods are fine.",
  },
  {
    question: "How many revision rounds are included?",
    answer:
      "Packages include planned review rounds (usually 2). Extra redesigns or scope changes are quoted separately so the schedule stays honest.",
  },
  {
    question: "Do you work with clients outside Pakistan?",
    answer:
      "Yes. Pricing is shown in PKR with USD / EUR / GBP / AED / SAR previews. Communication stays on WhatsApp, email, or video call — whichever you prefer.",
  },
  {
    question: "What do you not take on?",
    answer:
      "I skip vague “make me an app like X” briefs with no budget or timeline, and I don’t copy competitors’ brands or content. Clear goals and respectful collaboration work best.",
  },
];
