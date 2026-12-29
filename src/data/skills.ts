export type SkillGroup = {
  id: string;
  title: string;
  description: string;
  items: string[];
  /** Primary groups are visually emphasised; secondary ones are quieter. */
  emphasis: "primary" | "secondary";
};

export const skillGroups: SkillGroup[] = [
  {
    id: "agentic-ai",
    title: "Agentic AI & AI Engineering",
    description: "Designing intelligent agents, guardrails, and LLM-powered workflows.",
    emphasis: "primary",
    items: [
      "Agentic AI Workflows",
      "LLM Integration",
      "Prompt Engineering",
      "Claude / GPT APIs",
      "AI-assisted development",
      "Context management",
      "Guardrails",
      "AI application workflows",
    ],
  },
  {
    id: "full-stack",
    title: "Full-Stack Development",
    description: "How ideas become fast, responsive, shippable web products.",
    emphasis: "primary",
    items: [
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "Node.js",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "REST APIs",
      "Sanity CMS",
      "Docusaurus",
    ],
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity & Forensics",
    description: "Defensive operations, SIEM, threat intelligence, and incident response.",
    emphasis: "primary",
    items: [
      "Wazuh",
      "Splunk",
      "Sysmon",
      "Shuffle SOAR",
      "Wireshark",
      "tcpdump",
      "Snort",
      "Suricata",
      "Zeek",
      "Nmap",
      "Nessus",
      "OpenVAS",
      "OWASP ZAP",
      "MITRE ATT&CK",
      "Threat Intelligence",
      "Windows Forensics",
      "VirusTotal",
      "Autopsy",
      "FTK Imager",
      "Volatility",
      "Ghidra",
      "IDA Pro",
      "x32/64dbg",
    ],
  },
  {
    id: "programming",
    title: "Programming, Data & Platforms",
    description: "Languages, analytics, and systems tooling I work across.",
    emphasis: "secondary",
    items: [
      "Python",
      "Linux",
      "Bash",
      "Java",
      "C++",
      "SQL",
      "Git/GitHub",
      "Vercel",
      "Windows Security",
      "Active Directory",
      "Data Analysis",
      "Technical Research",
    ],
  },
];
