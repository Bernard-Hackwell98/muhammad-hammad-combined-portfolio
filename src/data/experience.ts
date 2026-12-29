export type ExperienceItem = {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  points: string[];
};

export const experience: ExperienceItem[] = [
  {
    id: "leneuer",
    role: "Cybersecurity Research Analyst",
    company: "Leneuer",
    period: "Jan 2026 – May 2026",
    location: "Karachi, Pakistan",
    points: [
      "Produced 20+ in-depth cybersecurity research reports covering emerging threats, zero-day vulnerabilities, ransomware campaigns, and attacker TTPs.",
      "Standardized report templates and synthesized technical threat intelligence.",
      "Supported client risk assessments and security posture observations.",
      "Improved research turnaround and documentation quality.",
    ],
  },
  {
    id: "ssgc",
    role: "IT Intern",
    company: "SSGC",
    period: "Sep 2025 – Oct 2025",
    location: "Karachi, Pakistan",
    points: [
      "Diagnosed network request-timeout incidents.",
      "Reconfigured switch connections and restored connectivity.",
      "Configured and tested 15+ Ethernet runs to TIA/EIA-568A/B standards.",
      "Verified switch and router configurations.",
    ],
  },
  {
    id: "ataflex",
    role: "Cybersecurity Intern",
    company: "AtAflex Solutions",
    period: "Jul 2025 – Aug 2025",
    location: "Karachi, Pakistan",
    points: [
      "Performed live network threat analysis with Wireshark and identified anomalous traffic.",
      "Worked with firewall and encryption controls.",
      "Performed controlled web security testing using OWASP ZAP and WebGoat against SQL injection, XSS, and CSRF.",
      "Produced severity-rated remediation reporting.",
    ],
  },
  {
    id: "octanet",
    role: "Python Developer Intern",
    company: "OctaNet",
    period: "Aug 2024 – Sep 2024",
    location: "Remote",
    points: [
      "Built Python development projects including an interactive ATM simulation.",
      "Implemented a TCP client/server management application using Python socket programming.",
    ],
  },
];

export type EducationItem = {
  degree: string;
  institution: string;
  period: string;
  location: string;
  coursework: string[];
};

export const education: EducationItem = {
  degree: "B.Sc. Cybersecurity",
  institution: "Dawood University of Engineering & Technology",
  period: "Oct 2022 – Jun 2026",
  location: "Karachi, Pakistan",
  coursework: [
    "Network Security",
    "Digital Forensics",
    "Programming Fundamentals",
    "Technical Writing",
    "Computer Organization & Assembly Language",
  ],
};
