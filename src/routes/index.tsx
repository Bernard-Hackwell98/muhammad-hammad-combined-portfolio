import { createFileRoute } from "@tanstack/react-router";

import { profile } from "@/data/profile";
import { HackerBackground3D } from "@/components/HackerBackground3D";
import { CyberEnhancements } from "@/components/CyberEnhancements";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { CurrentFocus } from "@/components/CurrentFocus";
import { Writing } from "@/components/Writing";
import { Certifications } from "@/components/Certifications";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

const title = "Muhammad Hammad — Cybersecurity & Agentic AI Developer";
const description =
  "Muhammad Hammad is a cybersecurity graduate and Agentic AI developer in Karachi, building LLM-powered agents, full-stack TypeScript and Next.js applications, and security research.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "author", content: profile.name },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: profile.name,
          jobTitle: profile.role,
          email: `mailto:${profile.email}`,
          address: { "@type": "PostalAddress", addressLocality: "Karachi", addressCountry: "PK" },
          knowsAbout: [
            "Agentic AI",
            "LLM applications",
            "Cybersecurity",
            "Threat Intelligence",
            "TypeScript",
            "Next.js",
            "React",
            "Python",
          ],
          sameAs: [profile.links.github, profile.links.linkedin, profile.links.blog],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen bg-background">
      <HackerBackground3D />
      <CyberEnhancements />
      <div className="relative z-10">
        <a
          href="#projects"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <Navbar />
        <main>
          <Hero />
          <About />
          <Projects />
          <Experience />
          <Skills />
          <CurrentFocus />
          <Writing />
          <Certifications />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
