/** Personal details used across the site. Change them here only. */
export const site = {
  firstName: "Muhammad Ahmad",
  lastName: "Mobeen",
  role: "Software Engineer",
  disciplinesShort: "Software Engineer · VR · AI",
  disciplinesLong: "Software Engineer · Virtual Reality · Artificial Intelligence",
  email: "chaudaryahmad1041@gmail.com",
  phoneDisplay: "+92 319 5436507",
  phoneIntl: "+923195436507",
  whatsapp: "https://wa.me/923195436507",
  github: "https://github.com/ahmadcr17dev",
  githubLabel: "github.com/ahmadcr17dev",
  linkedin: "https://linkedin.com/in/chaudaryahmad",
  linkedinLabel: "linkedin.com/in/chaudaryahmad",
  cvFile: "assets/Muhammad_Ahmad_Mobeen_CV.pdf",
  portrait: "images/portrait.webp",
};

export const fullName = `${site.firstName} ${site.lastName}`;

/** Prefix a path inside public/ with the deploy base (e.g. /Portfolio/). */
export const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#research", label: "Research" },
  { href: "#projects", label: "Work" },
  { href: "#pricing", label: "Pricing" },
  { href: "#contact", label: "Contact" },
];

/** The mobile menu also links to the FAQ. */
export const mobileNavLinks = [
  ...navLinks.slice(0, 4),
  { href: "#faq", label: "FAQ" },
  navLinks[4],
];

export const heroMetrics = [
  { value: "2+", label: "Years shipping" },
  { value: "5+", label: "Production apps" },
  { value: "3", label: "Core disciplines" },
  { value: "3", label: "Competition awards" },
];

export const aboutHighlights = [
  { value: "TECFOLK", label: "Software Engineer, now" },
  { value: "2", label: "Research papers in progress" },
  { value: "Top 10", label: "National ideathon finalist" },
  { value: "3.44", label: "BS CS CGPA" },
];

export const atAGlance = [
  "Software Engineering · VR · AI",
  "Active research in Trustworthy AI & IoT IDS",
  "MERN · Next.js · TypeScript · Unity",
  "Open to full-time & freelance",
];

export const disciplines = [
  { icon: "fa-solid fa-code", label: "Software Engineering" },
  { icon: "fa-solid fa-vr-cardboard", label: "Virtual Reality" },
  { icon: "fa-solid fa-brain", label: "Artificial Intelligence" },
  { icon: "fa-solid fa-layer-group", label: "Full Stack Systems" },
  { icon: "fa-solid fa-cloud", label: "Cloud & DevOps" },
  { icon: "fa-solid fa-database", label: "Data Architecture" },
  { icon: "fa-solid fa-mobile-screen", label: "Product Engineering" },
];
