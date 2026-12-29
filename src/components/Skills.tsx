import { cn } from "@/lib/utils";
import { skillGroups } from "@/data/skills";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Tools I build and defend with"
      subtitle="Grouped by how I actually use them — AI engineering first, with a security foundation underneath."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {skillGroups.map((group, index) => (
          <Reveal key={group.id} delay={index * 70}>
            <div
              className={cn(
                "glow-ring h-full rounded-2xl border border-border p-6",
                group.emphasis === "primary" ? "bg-surface/70" : "bg-surface/30",
              )}
            >
              <h3
                className={cn(
                  "text-lg font-semibold",
                  group.emphasis === "primary" ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {group.title}
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{group.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className={cn(
                      "rounded-md px-2.5 py-1 font-mono text-[11px]",
                      group.emphasis === "primary"
                        ? "bg-primary/12 text-primary"
                        : "bg-secondary text-muted-foreground",
                    )}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
