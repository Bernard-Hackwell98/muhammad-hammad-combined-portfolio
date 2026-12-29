export type SocialLink = {
  label: string;
  href: string;
  /** lucide-react icon name used by the UI */
  icon: "github" | "linkedin" | "mail" | "book-open";
};

export type FocusPillar = {
  num: string;
  title: string;
  description: string;
};

export const profile = {
  name: "Muhammad Hammad",
  headline: "Cybersecurity Graduate · Agentic AI & Full-Stack Developer",
  role: "Cybersecurity & Agentic AI Developer",
  supportingRole: "Agentic AI Engineer · Full-Stack Developer · Security Researcher",
  location: "Karachi, Pakistan",
  email: "hammad8za@gmail.com",
  positioning:
    "I combine a cybersecurity foundation with practical Agentic AI workflows and full-stack engineering — turning complex security and technical problems into clear, shippable outcomes.",
  hero: {
    eyebrow: "Cybersecurity · Agentic AI · Full-Stack",
    heading: "Turning complex problems into intelligent, secure outcomes.",
    supporting:
      "I'm Muhammad Hammad — a cybersecurity graduate and Agentic AI developer working across security operations, threat research, full-stack applications, and AI-powered automation.",
    secondary: "Karachi, Pakistan · Open to opportunities",
  },
  terminal: {
    host: "hammad@security-lab:~",
    whoami: "cybersecurity graduate & agentic ai developer",
    focus: "[ SOC, DFIR, Agentic-AI, Full-Stack ]",
    status: "building · learning · investigating",
    stats: [
      { value: "20+", label: "Threat reports" },
      { value: "11", label: "Blue-team labs" },
      { value: "06+", label: "Live & GitHub builds" },
    ],
  },
  tickerItems: [
    "SECURITY OPERATIONS",
    "AGENTIC AI",
    "THREAT INTELLIGENCE",
    "FULL-STACK ENGINEERING",
    "DIGITAL FORENSICS",
    "LLM GUARDRAILS",
    "DATA ANALYSIS",
    "SECURITY AUTOMATION",
  ],
  about: [
    "I'm a cybersecurity graduate from Karachi with hands-on experience in SOC operations, threat research, incident response, and Windows/network forensics — paired with full-stack development in JavaScript/TypeScript, React, and Next.js.",
    "Alongside technical security work, I build Agentic AI applications with proper context management and guardrails, integrating LLM APIs into real products and turning research into structured, actionable deliverables.",
  ],
  focusPillars: [
    {
      num: "01",
      title: "Defend & investigate",
      description:
        "Log analysis, SIEM workflows, endpoint visibility, incident triage and digital forensics.",
    },
    {
      num: "02",
      title: "Build & automate",
      description:
        "Agentic AI workflows, LLM guardrails, and full-stack TypeScript, React, and Next.js products.",
    },
    {
      num: "03",
      title: "Research & analyze",
      description:
        "Threat intelligence, technical writing, data analysis, and clear insight reporting.",
    },
  ] satisfies FocusPillar[],
  aboutHighlights: [
    "Google Cybersecurity Professional & ISC2 CC",
    "GIAIC-credentialed Agentic AI Engineer",
    "20+ threat & vulnerability research reports",
    "End-to-end TypeScript, React & Next.js builds",
    "Focused on practical AI agents & security",
  ],
  currentFocus: [
    "Building practical agentic AI applications",
    "Improving LLM integration, context & guardrails",
    "Combining AI with secure software engineering",
    "Turning experiments into deployable products",
  ],
  links: {
    github: "https://github.com/Bernard-Hackwell98",
    githubRepos: "https://github.com/Bernard-Hackwell98?tab=repositories",
    linkedin: "https://www.linkedin.com/in/muhammad-hammad-136341254/",
    blog: "https://thecyberblog97.blogspot.com/",
  },
} as const;

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: profile.links.github, icon: "github" },
  { label: "LinkedIn", href: profile.links.linkedin, icon: "linkedin" },
  { label: "Blog", href: profile.links.blog, icon: "book-open" },
  { label: "Email", href: `mailto:${profile.email}`, icon: "mail" },
];

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Writing", href: "#writing" },
  { label: "Contact", href: "#contact" },
];
