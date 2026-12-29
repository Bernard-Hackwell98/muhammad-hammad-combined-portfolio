import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { profile } from "@/data/profile";
import { projectCategories, projects } from "@/data/projects";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { ProjectCard } from "@/components/ProjectCard";

export function Projects() {
  const [filter, setFilter] = useState<string>("All");

  const filters = useMemo(() => ["All", ...projectCategories], []);
  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <Section
      id="projects"
      eyebrow="Selected Work"
      title="Selected Work"
      subtitle="A focused selection of projects across Agentic AI, full-stack engineering, and cybersecurity."
    >
      <Reveal>
        <div
          role="group"
          aria-label="Filter projects by category"
          className="mb-10 flex flex-wrap gap-2"
        >
          {filters.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
              aria-pressed={filter === category}
              className={cn(
                "rounded-full border px-3.5 py-2 text-xs font-medium transition-colors",
                filter === category
                  ? "border-primary/60 bg-primary/15 text-primary"
                  : "border-border text-muted-foreground hover:text-foreground",
              )}
            >
              {category}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="grid gap-5 sm:grid-cols-2">
        {visible.map((project, index) => (
          <Reveal
            key={project.id}
            delay={Math.min(index * 60, 240)}
            className={cn(project.featured && index === 0 && "sm:col-span-2")}
          >
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-10">
        <a
          href={profile.links.githubRepos}
          target="_blank"
          rel="noreferrer noopener"
          className="glow-ring inline-flex items-center gap-2 rounded-full bg-surface px-5 py-3 text-sm font-medium transition-transform hover:-translate-y-0.5"
        >
          View all GitHub repositories
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </Reveal>
    </Section>
  );
}
