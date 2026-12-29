import { ArrowUpRight } from "lucide-react";

import { profile } from "@/data/profile";
import { writingTopics } from "@/data/certifications";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";

export function Writing() {
  return (
    <Section
      id="writing"
      eyebrow="Writing & Research"
      title="Writing & Research"
      subtitle="I document what I learn — mostly hands-on security labs, tooling walkthroughs, and Python experiments."
    >
      <Reveal>
        <div className="glow-ring rounded-2xl border border-border bg-surface/50 p-6 sm:p-8">
          <h3 className="text-lg font-semibold">Topics I write about</h3>
          <ul className="mt-5 flex flex-wrap gap-2">
            {writingTopics.map((topic) => (
              <li
                key={topic}
                className="rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground"
              >
                {topic}
              </li>
            ))}
          </ul>
          <a
            href={profile.links.blog}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            Read my cybersecurity blog
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </Reveal>
    </Section>
  );
}
