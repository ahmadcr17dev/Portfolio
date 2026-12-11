
export const domains = [
  {
    name: "Software Engineering",
    copy: "End-to-end product engineering — architecture, APIs, authentication, performance, SEO, and maintainable frontends that scale with the business.",
    tags: ["React / Next.js", "Node.js", "TypeScript", "System Design"],
  },
  {
    name: "Virtual Reality",
    copy: "Immersive training and simulation experiences with Unity, Blender, and Meta Quest — focused on skill practice, spatial interaction, and measurable learning outcomes.",
    tags: ["Unity", "C#", "Blender", "Meta Quest"],
  },
  {
    name: "Artificial Intelligence",
    copy: "Practical AI integration for modern products — intelligent workflows, prompt-driven features, and data-aware interfaces that augment users instead of replacing clarity.",
    tags: ["LLM Integration", "Prompt Systems", "Python", "Automation"],
  },
  {
    name: "Full Stack & Cloud",
    copy: "MERN platforms, REST APIs, JWT auth, CI/CD pipelines, and cloud deployments on Vercel, Render, and AWS — from local prototype to production release.",
    tags: ["MongoDB", "CI/CD", "AWS", "Vercel"],
  },
  {
    name: "Product & Commerce",
    copy: "Customer-facing stores and content platforms with WordPress, WooCommerce, and custom React storefronts — optimized for conversion, SEO, and mobile-first UX.",
    tags: ["E-commerce", "WordPress", "WooCommerce", "UX"],
  },
];

export const research = [
  {
    status: "In progress",
    type: "Systematic literature review",
    title: "Trustworthy AI for Cybersecurity: Explainability, Robustness, and Privacy",
    summary:
      "A structured review of how trustworthy-AI properties are studied in cybersecurity — covering explainability, adversarial robustness, and privacy-preserving learning across intrusion detection, malware analysis, anomaly detection, and related tasks.",
    points: [
      "Screening and synthesis framed around PRISMA-style review methodology across recent AI/ML cybersecurity literature.",
      "Multidimensional taxonomy and conceptual framing for explainability, robustness, privacy, integrated, and deployment-oriented approaches.",
      "Focus on evaluation gaps: accuracy vs interpretability, robustness, privacy, analyst usability, and computational cost.",
    ],
    tags: ["Trustworthy AI", "XAI", "Adversarial Robustness", "Privacy-Preserving ML", "Cybersecurity"],
  },
  {
    status: "In progress",
    type: "Empirical study",
    title:
      "Lightweight Federated Intrusion Detection with Post-hoc Explainability for Resource-Constrained IoT Networks",
    summary:
      "Evaluating a compact federated IDS for IoT settings where devices cannot afford heavy models — measuring detection quality, resource use, communication cost, and post-hoc feature attributions for analyst-facing clarity.",
    points: [
      "Federated Averaging across non-IID clients on a multi-class IoT intrusion benchmark, with mutual-information feature selection.",
      "Strong aggregate metrics in the studied setup (~91.4% accuracy) while remaining lightweight in latency and memory; pruning retains most performance.",
      "Post-hoc SHAP attributions for feature-level explanation, with open challenges around minority-class detection and explanation fidelity.",
    ],
    tags: ["Federated Learning", "Intrusion Detection", "IoT Security", "Explainable AI", "Edge Constraints"],
  },
];
