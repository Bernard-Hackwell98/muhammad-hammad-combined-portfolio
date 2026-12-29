export type Certification = {
  id: string;
  name: string;
  issuer: string;
};

export const certifications: Certification[] = [
  {
    id: "giaic-agentic-ai",
    name: "Agentic AI Engineer",
    issuer: "GIAIC (Governor's Initiative for AI & Computing)",
  },
  {
    id: "google-cybersecurity",
    name: "Google Cybersecurity Professional Certificate",
    issuer: "Google / Coursera",
  },
  {
    id: "isc2-cc",
    name: "ISC2 Certified in Cybersecurity (CC)",
    issuer: "ISC2 · Cybersecurity Fundamentals",
  },
  {
    id: "blue-team-jr",
    name: "Blue Team Junior Analyst",
    issuer: "Security Blue Team · Defensive Security",
  },
];

export type WritingTopic = string;

/**
 * Topics currently covered on the blog.
 */
export const writingTopics: WritingTopic[] = [
  "Threat hunting with Wireshark",
  "Vulnerability management with Tenable Nessus",
  "Snort installation, configuration & challenges",
  "Windows 10 endpoint telemetry with Sysmon",
  "Incident handling walkthroughs",
  "Networking labs in Cisco Packet Tracer",
  "TCP client/server programming in Python",
];
