import { useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Github } from "lucide-react";

import { cn } from "@/lib/utils";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const cardRef = useRef<HTMLElement | null>(null);
  const detailsId = `${project.id}-details`;
  const hasDetails = Boolean(project.description || project.repos?.length);
  const primaryHref = project.liveUrl ?? project.githubUrl;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const node = cardRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 6,
      ry: (px - 0.5) * 6,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        backgroundImage: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, oklch(0.82 0.135 205 / 0.08), transparent 60%)`,
      }}
      className="glow-ring group flex h-full flex-col rounded-2xl border border-border bg-surface/65 p-6 backdrop-blur-md transition-[transform,box-shadow,border-color] duration-200 ease-out sm:p-7"
    >
      <div className="flex items-center justify-between gap-4">
        <span className="rounded-full border border-border bg-background/40 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-primary">
          {project.category}
        </span>
        {project.year && (
          <span className="font-mono text-xs text-muted-foreground">{project.year}</span>
        )}
      </div>

      <h3 className="mt-5 text-xl font-semibold leading-snug sm:text-2xl">
        {primaryHref ? (
          <a
            href={primaryHref}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-primary"
          >
            <span>{project.title}</span>
            <ArrowUpRight
              className="size-4 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
              aria-hidden="true"
            />
          </a>
        ) : (
          project.title
        )}
      </h3>

      <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
        {project.shortDescription}
      </p>

      <ul className="mt-5 flex flex-wrap gap-2" aria-label={`Technologies used in ${project.title}`}>
        {project.technologies.map((tech) => (
          <li
            key={tech}
            className="rounded-md bg-secondary/80 px-2.5 py-1 font-mono text-[11px] text-muted-foreground transition-colors duration-200 hover:bg-primary/15 hover:text-primary"
          >
            {tech}
          </li>
        ))}
      </ul>

      {hasDetails && open && (
        <div id={detailsId} className="mt-5 animate-in fade-in slide-in-from-top-1 border-t border-border pt-5 duration-200">
          {project.description && (
            <p className="text-sm leading-relaxed text-muted-foreground">{project.description}</p>
          )}
          {project.repos?.length ? (
            <ul className="mt-4 space-y-2">
              {project.repos.map((repo) => (
                <li key={repo.href}>
                  <a
                    href={repo.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-primary hover:underline"
                  >
                    {repo.label}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      )}

      <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/40 px-3.5 py-2 text-xs font-medium transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-surface-raised"
          >
            <Github className="size-3.5" aria-hidden="true" />
            <span>
              GitHub<span className="sr-only"> repository for {project.title}</span>
            </span>
          </a>
        )}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-3.5 py-2 text-xs font-medium text-primary transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/25"
          >
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
            <span>
              Live demo<span className="sr-only"> of {project.title}</span>
            </span>
          </a>
        )}
        {hasDetails && (
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={detailsId}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            {open ? "Hide details" : "Details"}
            <ChevronDown
              className={cn("size-3.5 transition-transform duration-200", open && "rotate-180")}
              aria-hidden="true"
            />
          </button>
        )}
      </div>
    </article>
  );
}
