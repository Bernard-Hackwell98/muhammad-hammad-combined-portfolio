import { experience } from "@/data/experience";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Where I've worked"
      subtitle="Research, IT operations, and security engineering roles that shaped how I approach building software."
    >
      <ol className="relative space-y-5 border-l border-border pl-6 sm:pl-8">
        {experience.map((job, index) => (
          <Reveal as="li" key={job.id} delay={index * 80} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[1.85rem] top-7 size-2.5 rounded-full bg-primary ring-4 ring-background sm:-left-[2.35rem]"
            />
            <div className="glow-ring rounded-2xl border border-border bg-surface/50 p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-lg font-semibold sm:text-xl">
                  {job.role} <span className="text-primary">· {job.company}</span>
                </h3>
                <p className="font-mono text-xs text-muted-foreground">{job.period}</p>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{job.location}</p>
              <ul className="mt-4 space-y-2">
                {job.points.map((point) => (
                  <li
                    key={point}
                    className="relative pl-4 text-sm leading-relaxed text-muted-foreground before:absolute before:left-0 before:top-2.5 before:size-1 before:rounded-full before:bg-primary/70"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
