import { Check } from "lucide-react";

import { profile } from "@/data/profile";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="Curiosity with a technical edge."
      subtitle={profile.positioning}
    >
      <div className="grid gap-10 md:grid-cols-[1.25fr_1fr] md:gap-12">
        <Reveal className="space-y-5">
          {profile.about.map((paragraph) => (
            <p key={paragraph} className="text-pretty leading-relaxed text-muted-foreground">
              {paragraph}
            </p>
          ))}
          <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-border pt-6 text-sm">
            <div>
              <dt className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Based in
              </dt>
              <dd className="mt-1 font-medium">{profile.location}</dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Focus
              </dt>
              <dd className="mt-1 font-medium">Cybersecurity &amp; Agentic AI</dd>
            </div>
          </dl>
        </Reveal>

        <div className="space-y-6">
          <Reveal delay={100}>
            <div className="rounded-2xl border border-border bg-surface/65 p-6 backdrop-blur-md">
              <ul className="space-y-3">
                {profile.aboutHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={180}>
            <div className="rounded-2xl border border-border bg-surface/65 p-6 backdrop-blur-md">
              {profile.focusPillars.map((pillar, idx) => (
                <div
                  key={pillar.num}
                  className={
                    idx !== profile.focusPillars.length - 1
                      ? "flex gap-4 border-b border-border py-3.5 first:pt-0"
                      : "flex gap-4 pt-3.5"
                  }
                >
                  <span className="font-mono text-xs text-primary">{pillar.num}</span>
                  <div>
                    <h3 className="text-sm font-semibold">{pillar.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
