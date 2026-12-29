import { ArrowRight, BookOpen, Github, Linkedin, ShieldCheck } from "lucide-react";

import { profile } from "@/data/profile";
import { Reveal } from "@/components/Reveal";

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pb-14 pt-28 sm:pb-20 sm:pt-36"
    >
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-primary backdrop-blur-md">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-primary" />
              </span>
              {profile.hero.eyebrow}
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1
              id="hero-heading"
              className="mt-6 text-balance text-4xl font-semibold leading-[1.08] sm:text-5xl md:text-6xl"
            >
              <span className="text-gradient">{profile.hero.heading}</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              {profile.hero.supporting}
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="glow-ring inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                Explore Projects
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer noopener"
                className="glow-ring inline-flex items-center gap-2 rounded-full bg-surface/75 px-4 py-3 text-sm font-medium backdrop-blur-md transition-transform hover:-translate-y-0.5"
              >
                <Github className="size-4" aria-hidden="true" />
                GitHub
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="glow-ring inline-flex items-center gap-2 rounded-full bg-surface/75 px-4 py-3 text-sm font-medium backdrop-blur-md transition-transform hover:-translate-y-0.5"
              >
                <Linkedin className="size-4" aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href={profile.links.blog}
                target="_blank"
                rel="noreferrer noopener"
                className="glow-ring inline-flex items-center gap-2 rounded-full bg-surface/75 px-4 py-3 text-sm font-medium backdrop-blur-md transition-transform hover:-translate-y-0.5"
              >
                <BookOpen className="size-4" aria-hidden="true" />
                Blog
              </a>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <p className="mt-10 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {profile.hero.secondary}
            </p>
          </Reveal>
        </div>

        {/* Animated Cybersecurity & AI Terminal Visual */}
        <Reveal delay={180} className="relative flex items-center justify-center py-4">
          <div
            aria-hidden="true"
            className="animate-orbit-slow pointer-events-none absolute size-72 rounded-full border border-dashed border-primary/25 sm:size-88"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute size-60 rounded-full border border-primary/20 shadow-[inset_0_0_60px_rgba(115,217,232,0.12)] sm:size-72"
          />

          <div className="glow-ring relative z-10 w-full max-w-md -rotate-1 rounded-2xl border border-border bg-surface/80 shadow-2xl backdrop-blur-xl transition-transform duration-500 hover:rotate-0">
            <div className="flex items-center gap-2 border-b border-border px-4 py-3 font-mono text-[11px] text-muted-foreground">
              <span className="size-2.5 rounded-full bg-rose-400/80" />
              <span className="size-2.5 rounded-full bg-amber-300/80" />
              <span className="size-2.5 rounded-full bg-emerald-400/80" />
              <span className="ml-2 truncate">{profile.terminal.host}</span>
              <ShieldCheck className="ml-auto size-4 text-primary" aria-hidden="true" />
            </div>

            <div className="space-y-1.5 p-5 font-mono text-xs leading-relaxed">
              <p>
                <span className="text-primary">➜</span> whoami
              </p>
              <p className="pl-4 text-muted-foreground">{profile.terminal.whoami}</p>
              <p className="pt-1">
                <span className="text-primary">➜</span> focus --areas
              </p>
              <p className="pl-4 text-muted-foreground">{profile.terminal.focus}</p>
              <p className="pt-1">
                <span className="text-primary">➜</span> status
              </p>
              <p className="flex items-center gap-2 pl-4 text-foreground">
                <span className="size-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
                <span>
                  {profile.terminal.status}
                  <span className="animate-blink-cursor ml-0.5 text-primary">_</span>
                </span>
              </p>

              <div className="my-4 h-px bg-border" />

              <div className="grid grid-cols-3 gap-3 pt-1">
                {profile.terminal.stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="font-display text-lg font-bold text-primary">{stat.value}</div>
                    <div className="text-[10px] text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="animate-float-tag absolute -top-1 right-2 z-20 rounded-md border border-primary/40 bg-surface/90 px-2.5 py-1 font-mono text-[10px] tracking-wider text-primary backdrop-blur-md"
          >
            [ THREAT DETECTION ]
          </div>
          <div
            aria-hidden="true"
            className="animate-float-tag absolute -bottom-1 left-2 z-20 rounded-md border border-primary/40 bg-surface/90 px-2.5 py-1 font-mono text-[10px] tracking-wider text-primary backdrop-blur-md"
            style={{ animationDelay: "1.6s" }}
          >
            [ AGENTIC AI ]
          </div>
        </Reveal>
      </div>

      {/* Animated marquee ticker */}
      <div
        aria-hidden="true"
        className="mt-16 overflow-hidden border-y border-border bg-surface/55 py-3.5 backdrop-blur-md"
      >
        <div className="ticker-track items-center gap-8 font-mono text-[11px] tracking-[0.18em]">
          {[...profile.tickerItems, ...profile.tickerItems].map((item, idx) => (
            <span key={`${item}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
              <span className="text-foreground/85">{item}</span>
              <span className="text-primary">✳</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
