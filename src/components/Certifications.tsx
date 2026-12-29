import { Award, GraduationCap } from "lucide-react";

import { certifications } from "@/data/certifications";
import { education } from "@/data/experience";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";

export function Certifications() {
  return (
    <Section id="credentials" eyebrow="Credentials" title="Education & certifications">
      <div className="grid gap-5 md:grid-cols-2">
        <Reveal>
          <div className="glow-ring h-full rounded-2xl border border-border bg-surface/50 p-6">
            <GraduationCap className="size-5 text-primary" aria-hidden="true" />
            <h3 className="mt-4 text-lg font-semibold">{education.degree}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{education.institution}</p>
            <p className="mt-1 font-mono text-xs text-muted-foreground">
              {education.period} · {education.location}
            </p>
            <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              Relevant coursework
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {education.coursework.map((course) => (
                <li
                  key={course}
                  className="rounded-md bg-secondary px-2.5 py-1 text-[11px] text-muted-foreground"
                >
                  {course}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="glow-ring h-full rounded-2xl border border-border bg-surface/50 p-6">
            <Award className="size-5 text-primary" aria-hidden="true" />
            <h3 className="mt-4 text-lg font-semibold">Certifications</h3>
            <ul className="mt-5 space-y-4">
              {certifications.map((cert) => (
                <li key={cert.id} className="border-l border-primary/40 pl-4">
                  <p className="text-sm font-medium">{cert.name}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{cert.issuer}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
