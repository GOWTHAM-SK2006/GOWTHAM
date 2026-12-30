"use client";

import { ExternalLink, Clock, Lightbulb, FlaskConical, Rocket, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/SocialIcons";
import { projects, type ProjectStatus } from "@/data/projects";
import { useReveal } from "@/lib/useReveal";

/* ─── Status config ──────────────────────────────────────────────────────────── */
const STATUS_CONFIG: Record<
  ProjectStatus,
  { label: string; className: string; Icon: React.ElementType }
> = {
  concept:        { label: "Concept",        className: "status-concept",        Icon: Lightbulb },
  "in-development":{ label: "In Development", className: "status-in-development", Icon: Clock },
  testing:        { label: "Testing",         className: "status-testing",        Icon: FlaskConical },
  deployed:       { label: "Live",            className: "status-deployed",       Icon: Rocket },
};

/* ─── Emoji visuals ──────────────────────────────────────────────────────────── */
const CARD_VISUAL: Record<string, { bg: string; emoji: string; label: string }> = {
  "college-bus-tracker": {
    bg: "from-blue-50 to-sky-100",
    emoji: "🚌",
    label: "Real-time tracking",
  },
  "cricket-performance-index": {
    bg: "from-green-50 to-emerald-100",
    emoji: "🏏",
    label: "Sports analytics",
  },
  "code-clash": {
    bg: "from-purple-50 to-violet-100",
    emoji: "⚔️",
    label: "Competitive coding",
  },
};

export default function Projects() {
  const headerRef = useReveal<HTMLDivElement>();
  const featured = projects.filter((p) => p.featured);

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        {/* Section header */}
        <div className="text-center mb-14 reveal" ref={headerRef}>
          <p className="section-label">Featured Work</p>
          <h2 id="projects-heading" className="section-title mx-auto" style={{ maxWidth: 520 }}>
            Projects I&apos;ve built and am building
          </h2>
          <p className="section-subtitle mx-auto text-center">
            Real projects with clear goals — each one designed to solve a meaningful problem using
            the technologies I actively use.
          </p>
        </div>

        {/* Cards — 3-col on desktop, 2-col on tablet, 1-col on mobile */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-7">
          {featured.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        <p className="text-center text-xs text-[#a3a3a3] mt-10">
          GitHub links will be added once repositories are made public. All status labels reflect
          actual implementation progress.
        </p>
      </div>
    </section>
  );
}

/* ─── Individual project card ────────────────────────────────────────────────── */
function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  const ref = useReveal<HTMLElement>();
  const status = STATUS_CONFIG[project.status];
  const StatusIcon = status.Icon;
  const visual = CARD_VISUAL[project.id];

  return (
    <article
      ref={ref}
      className="card card-lift flex flex-col overflow-hidden hover:border-[#fed7aa] reveal"
      style={{ transitionDelay: `${index * 80}ms` }}
      aria-label={`Project: ${project.name}`}
    >
      {/* Visual banner */}
      <div
        className={`h-44 bg-gradient-to-br ${visual?.bg ?? "from-gray-50 to-gray-100"} flex flex-col items-center justify-center gap-2 flex-shrink-0`}
        aria-hidden="true"
      >
        <span className="text-5xl">{visual?.emoji ?? "📁"}</span>
        <span className="text-xs font-semibold text-[#737373] uppercase tracking-wider">
          {visual?.label}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6">
        {/* Status + category row */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${status.className}`}
          >
            <StatusIcon size={11} aria-hidden="true" />
            {status.label}
          </span>
          <span className="text-xs px-2.5 py-1 rounded-full bg-[#f5f5f5] text-[#737373] border border-[#e5e5e5]">
            {project.category}
          </span>
        </div>

        {/* Name & tagline */}
        <h3 className="font-bold text-[#171717] text-[1.0625rem] mb-1.5 leading-tight">
          {project.name}
        </h3>
        <p className="text-sm text-[#737373] mb-4 leading-relaxed">{project.tagline}</p>

        {/* Problem / solution */}
        <div className="text-xs text-[#737373] leading-relaxed space-y-2 mb-4">
          <p>
            <strong className="text-[#525252] font-semibold">Problem — </strong>
            {project.problem}
          </p>
          <p>
            <strong className="text-[#525252] font-semibold">Solution — </strong>
            {project.solution}
          </p>
        </div>

        {/* Key features */}
        <div className="mb-4">
          <div className="text-[10px] font-bold uppercase tracking-widest text-[#a3a3a3] mb-2">
            Key Features
          </div>
          <ul className="space-y-1.5">
            {project.features.slice(0, 4).map((f) => (
              <li key={f} className="flex items-start gap-2 text-xs text-[#525252]">
                <span className="text-[#f97316] mt-px font-bold flex-shrink-0">›</span>
                {f}
              </li>
            ))}
            {project.features.length > 4 && (
              <li className="text-xs text-[#a3a3a3] pl-4">
                +{project.features.length - 4} more features
              </li>
            )}
          </ul>
        </div>

        {/* Tech badges */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#f5f5f5] text-[#525252] border border-[#e5e5e5]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Status note */}
        {project.statusNote && (
          <p className="text-[11px] text-[#a3a3a3] italic mb-4 leading-relaxed border-t border-[#f5f5f5] pt-3">
            {project.statusNote}
          </p>
        )}

        {/* Actions */}
        <div className="flex gap-2 mt-auto pt-2">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-sm flex-1"
              aria-label={`View ${project.name} on GitHub`}
            >
              <GithubIcon size={13} />
              GitHub
            </a>
          ) : (
            <span className="btn btn-ghost btn-sm flex-1 cursor-default text-[#c4c4c4] text-xs">
              <GithubIcon size={13} />
              Repo coming soon
            </span>
          )}

          {project.demoUrl ? (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
              aria-label={`View live demo of ${project.name}`}
            >
              <ExternalLink size={13} />
              Demo
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
