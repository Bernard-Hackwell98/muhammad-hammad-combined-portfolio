import { BookOpen, Github, Linkedin, Mail } from "lucide-react";

import { profile } from "@/data/profile";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";

const channels = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
  { label: "LinkedIn", value: "muhammad-hammad", href: profile.links.linkedin, Icon: Linkedin },
  { label: "GitHub", value: "Bernard-Hackwell98", href: profile.links.github, Icon: Github },
  { label: "Blog", value: "thecyberblog97", href: profile.links.blog, Icon: BookOpen },
];

export function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's build something intelligent."
      subtitle="I'm interested in building AI-powered products, agentic workflows, and practical developer tools. If you're working on something interesting, let's talk."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {channels.map(({ label, value, href, Icon }, index) => {
          const external = !href.startsWith("mailto:");
          return (
            <Reveal key={label} delay={index * 60}>
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                className="glow-ring flex items-center gap-4 rounded-2xl border border-border bg-surface/50 p-5 transition-transform hover:-translate-y-0.5"
              >
                <span className="rounded-xl bg-primary/12 p-2.5 text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                    {label}
                  </span>
                  <span className="block truncate text-sm font-medium">{value}</span>
                </span>
              </a>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
