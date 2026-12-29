export type ProjectCategory = "Agentic AI" | "AI Engineering" | "Full-Stack" | "Cybersecurity";

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  id: string;
  title: string;
  shortDescription: string;
  description?: string;
  category: ProjectCategory;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  year?: string;
  /** Optional sub-repositories shown inside the details panel */
  repos?: ProjectLink[];
};

/**
 * Single source of truth for the Selected Work section.
 * Add a project by adding one object. Remove it by deleting the object.
 * See README.md → "How to add a project".
 */
export const projects: Project[] = [
  {
    id: "ai-robotic-textbook",
    title: "AI & Robotics Textbook",
    shortDescription:
      "A structured, versioned technical textbook site on AI and robotics, authored and deployed as a real documentation product.",
    description:
      "Authored and deployed a structured, versioned technical textbook site using Docusaurus, leveraging AI coding assistants (Claude, Gemini) for spec-driven content generation and workflow automation.",
    category: "AI Engineering",
    technologies: ["Docusaurus", "JavaScript", "Markdown", "AI-assisted development"],
    githubUrl: "https://github.com/Bernard-Hackwell98/ai-robotic-textbook-on-Docusaurus",
    liveUrl: "https://bernard-hackwell98.github.io/ai-robotic-textbook-on-Docusaurus/",
    featured: true,
    year: "2026",
  },
  {
    id: "agentic-ai-experiments",
    title: "Agentic AI Experiments",
    shortDescription:
      "An evolving collection of agentic AI applications exploring context management, guardrails, specialized task agents, and practical LLM-powered workflows.",
    description:
      "A grouped set of Python agent projects covering context management, input/output guardrails, and task-specific agents for poetry, shopping, crypto lookups, and translation. Each repository focuses on one agent concern so the patterns stay small and readable.",
    category: "Agentic AI",
    technologies: ["Python", "Agent SDKs", "LLM APIs", "Guardrails", "Context management"],
    githubUrl: "https://github.com/Bernard-Hackwell98?tab=repositories",
    featured: true,
    year: "2025 – 2026",
    repos: [
      {
        label: "Context_Management-Homework",
        href: "https://github.com/Bernard-Hackwell98/Context_Management-Homework",
      },
      {
        label: "IO-guardrails-Homework",
        href: "https://github.com/Bernard-Hackwell98/IO-guardrails-Homework",
      },
      {
        label: "Poetry-Agent-Homework",
        href: "https://github.com/Bernard-Hackwell98/Poetry-Agent-Homework",
      },
      {
        label: "ShoppingAgent-Homework",
        href: "https://github.com/Bernard-Hackwell98/ShoppingAgent-Homework",
      },
      {
        label: "CryptoCurrentAgent-Homework",
        href: "https://github.com/Bernard-Hackwell98/CryptoCurrentAgent-Homework",
      },
      {
        label: "Translator-Agent-Homework",
        href: "https://github.com/Bernard-Hackwell98/Translator-Agent-Homework",
      },
    ],
  },
  // {
  //   id: "hackathon-ai-book",
  //   title: "AI Hackathon Book",
  //   shortDescription:
  //     "A hackathon-built AI knowledge site, shipped and deployed within the event timebox.",
  //   description:
  //     "A separate documentation-style AI book produced for a hackathon and deployed to Vercel. Built quickly with an AI-assisted authoring workflow.",
  //   category: "AI Engineering",
  //   technologies: ["Docusaurus", "HTML", "JavaScript", "Vercel"],
  //   githubUrl: "https://github.com/Bernard-Hackwell98/hackathon-1-ai-book",
  //   liveUrl: "https://hackathon-1-ai-book-five.vercel.app",
  //   featured: true,
  //   year: "2025",
  // },
  {
    id: "personal-blog-platform",
    title: "Personal Blog Platform",
    shortDescription:
      "A full-stack blog with a headless CMS behind it, covering content modelling through production deployment.",
    description:
      "Developed a full-stack blog with Next.js and TypeScript, integrating Sanity as a headless CMS for structured content management; styled with Tailwind CSS and deployed on Vercel.",
    category: "Full-Stack",
    technologies: ["Next.js", "TypeScript", "Sanity CMS", "Tailwind CSS", "Vercel"],
    githubUrl: "https://github.com/Bernard-Hackwell98/mypersonalblog",
    liveUrl: "https://mypersonalblog-pink.vercel.app",
    featured: true,
    year: "2025",
  },
  {
    id: "dynamic-resume-builder",
    title: "Dynamic Resume Builder",
    shortDescription:
      "An interactive, form-driven resume builder with live preview and dynamic content rendering.",
    description:
      "Built an interactive, form-driven resume builder with real-time preview and dynamic content rendering; deployed a production build to Vercel.",
    category: "Full-Stack",
    technologies: ["TypeScript", "HTML", "CSS", "Vercel"],
    githubUrl: "https://github.com/Bernard-Hackwell98/Dynamic-Resume-Builder",
    liveUrl: "https://dynamic-resume-builder-kohl-five.vercel.app",
    year: "2025",
  },
  {
    id: "data-encryption-app",
    title: "Data Encryption App",
    shortDescription:
      "A Python app that encrypts user data and decrypts it with a passkey, with a master key for stored entries.",
    description:
      "A learning-focused encryption utility: data is encrypted on entry and recovered with a passkey, with a master key guarding stored data. Built to bridge security concepts and application development — not intended as production-grade cryptography.",
    category: "Cybersecurity",
    technologies: ["Python", "Streamlit", "Cryptography basics"],
    githubUrl: "https://github.com/Bernard-Hackwell98/Data-Encryption-App",
    year: "2025",
  },
  {
    id: "nike-react",
    title: "Nike-Inspired Product Page",
    shortDescription:
      "A responsive, pixel-accurate product showcase page built as a front-end craft exercise.",
    description:
      "Built a pixel-accurate, responsive Nike-inspired product showcase page with optimized layout, animations, and cross-device performance.",
    category: "Full-Stack",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    githubUrl: "https://github.com/Bernard-Hackwell98/nike",
    liveUrl: "https://nike-bernhackwell98.vercel.app",
    year: "2024",
  },
];

export const projectCategories: ProjectCategory[] = Array.from(
  new Set(projects.map((p) => p.category)),
) as ProjectCategory[];
