import { profile } from "@/data/profile";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";

export function CurrentFocus() {
  return (
    <Section
      id="focus"
      eyebrow="Current Focus"
      title="What I'm building toward"
      subtitle="An honest snapshot of where my time and curiosity go right now."
    >
      <ul className="grid gap-4 sm:grid-cols-2">
        {profile.currentFocus.map((item, index) => (
          <Reveal as="li" key={item} delay={index * 70}>
            <div className="glow-ring flex h-full items-start gap-4 rounded-2xl border border-border bg-surface/50 p-6">
              <span className="font-mono text-xs text-primary">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="text-sm leading-relaxed text-foreground/90">{item}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
