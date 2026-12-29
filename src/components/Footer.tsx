import { BookOpen, Github, Linkedin } from "lucide-react";

import { profile } from "@/data/profile";

const links = [
  { label: "GitHub", href: profile.links.github, Icon: Github },
  { label: "LinkedIn", href: profile.links.linkedin, Icon: Linkedin },
  { label: "Blog", href: profile.links.blog, Icon: BookOpen },
];

export function Footer() {
  return (
    <footer className="border-t border-border/70 py-12">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-lg font-semibold">{profile.name}</p>
          <p className="mt-1 text-sm text-muted-foreground">{profile.supportingRole}</p>
        </div>
        <ul className="flex items-center gap-3">
          {links.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${label} — opens in a new tab`}
                className="glow-ring inline-flex rounded-full bg-surface p-3 text-muted-foreground transition-colors hover:text-foreground"
              >
                <Icon className="size-4" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="mx-auto mt-10 w-full max-w-6xl border-t border-border/70 px-5 pt-6 sm:px-8">
        <p className="text-xs text-muted-foreground">
          © 2026 {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
