"use client";

import { Briefcase, Trophy, BookOpen, Star, Cpu, ExternalLink, GraduationCap } from "lucide-react";
import { experiences, education, type ExperienceEntry, type ExperienceType } from "@/data/experience";
import { useReveal } from "@/lib/useReveal";

const TYPE_CONFIG: Record<
  ExperienceType,
  { label: string; icon: React.ReactNode; color: string; bg: string }
> = {
  internship:  { label: "Internship",   icon: <Briefcase size={14} />, color: "#f97316", bg: "#fff7ed" },
  hackathon:   { label: "Hackathon",    icon: <Cpu size={14} />,       color: "#7c3aed", bg: "#faf5ff" },
  academic:    { label: "Academic",     icon: <BookOpen size={14} />,  color: "#0ea5e9", bg: "#f0f9ff" },
  achievement: { label: "Achievement",  icon: <Star size={14} />,      color: "#ca8a04", bg: "#fefce8" },
  event:       { label: "Event",        icon: <Trophy size={14} />,    color: "#16a34a", bg: "#f0fdf4" },
};

export default function Experience() {
  const headerRef = useReveal<HTMLDivElement>();
  const isEmpty = experiences.length === 0;

  return (
    <section id="experience" className="section section-soft" aria-labelledby="experience-heading">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-14 reveal" ref={headerRef}>
          <p className="section-label">Background</p>
          <h2 id="experience-heading" className="section-title mx-auto" style={{ maxWidth: 480 }}>
            Experience & Achievements
          </h2>
          <p className="section-subtitle mx-auto text-center">
            Internships, hackathons, events and academic highlights — all verified details only.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_320px] gap-10">

          {/* ── Timeline / Empty state ── */}
          <div>
            {isEmpty ? <EmptyState /> : (
              <div className="space-y-5" role="list" aria-label="Experience timeline">
                {experiences.map((entry, i) => (
                  <ExperienceCard key={entry.id} entry={entry} index={i} />
                ))}
              </div>
            )}
          </div>

          {/* ── Sidebar ── */}
          <div className="space-y-5">
            <EducationCard />
            <AddDataHint />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Experience card ────────────────────────────────────────────────────────── */
function ExperienceCard({
  entry,
  index,
}: {
  entry: ExperienceEntry;
  index: number;
}) {
  const ref = useReveal<HTMLElement>();
  const config = TYPE_CONFIG[entry.type];

  return (
    <article
      ref={ref}
      role="listitem"
      className="card p-6 hover:border-[#fed7aa] reveal card-lift"
      style={{ transitionDelay: `${index * 80}ms` }}
      aria-label={`${entry.role} at ${entry.organization}`}
    >
      <div className="flex items-start justify-between gap-4 mb-3">
        {/* Type badge */}
        <span
          className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full"
          style={{ background: config.bg, color: config.color, border: `1px solid ${config.color}30` }}
        >
          {config.icon}
          {config.label}
        </span>
        <span className="text-xs text-[#a3a3a3] whitespace-nowrap flex-shrink-0 pt-0.5">
          {entry.startDate}{entry.endDate ? ` – ${entry.endDate}` : " – Present"}
        </span>
      </div>

      <h3 className="font-bold text-[#171717] text-base mb-0.5">{entry.role}</h3>
      <div className="text-sm font-semibold text-[#f97316] mb-1">
        {entry.organization}
        {entry.location && (
          <span className="text-[#a3a3a3] font-normal"> · {entry.location}</span>
        )}
      </div>

      <p className="text-sm text-[#737373] leading-relaxed mb-3">{entry.description}</p>

      {entry.highlights && entry.highlights.length > 0 && (
        <ul className="space-y-1.5 mb-3">
          {entry.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2 text-xs text-[#525252]">
              <span className="text-[#f97316] mt-px font-bold flex-shrink-0">›</span>
              {h}
            </li>
          ))}
        </ul>
      )}

      {entry.technologies && entry.technologies.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-3">
          {entry.technologies.map((t) => (
            <span
              key={t}
              className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#f5f5f5] text-[#525252] border border-[#e5e5e5]"
            >
              {t}
            </span>
          ))}
        </div>
      )}

      {entry.link && (
        <a
          href={entry.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs text-[#f97316] hover:underline"
          aria-label={`View certificate for ${entry.role}`}
        >
          <ExternalLink size={11} /> View Certificate
        </a>
      )}
    </article>
  );
}

/* ─── Education card ─────────────────────────────────────────────────────────── */
function EducationCard() {
  return (
    <div className="card p-6 border-l-4 border-l-[#f97316]">
      <div className="flex items-center gap-2 mb-4">
        <GraduationCap size={18} className="text-[#f97316]" aria-hidden="true" />
        <h3 className="font-bold text-[#171717] text-sm">Education</h3>
      </div>

      <div className="space-y-2">
        <div className="font-bold text-[#171717] text-sm leading-tight">
          {education.degree}
        </div>
        <div className="text-sm font-semibold text-[#f97316]">
          Specialisation: {education.specialization}
        </div>
        <div className="text-sm text-[#525252]">{education.institution}</div>
        <div className="text-xs text-[#737373]">{education.location}</div>
        <div className="flex items-center gap-2 mt-3 pt-3 border-t border-[#f5f5f5]">
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#fff7ed] text-[#f97316] border border-[#fed7aa]">
            {education.batch ?? `2024 – ${education.expectedGraduation}`}
          </span>
          <span className="text-xs text-[#a3a3a3]">Currently enrolled</span>
        </div>
      </div>
    </div>
  );
}

/* ─── Empty state ────────────────────────────────────────────────────────────── */
function EmptyState() {
  return (
    <div className="card p-10 text-center border-dashed border-2">
      <div className="text-4xl mb-4">📋</div>
      <h3 className="font-bold text-[#171717] mb-2 text-lg">Experience coming soon</h3>
      <p className="text-sm text-[#737373] leading-relaxed max-w-sm mx-auto">
        Internships, hackathon participations and achievements will be listed here with
        verified details. Add your entries in{" "}
        <code className="bg-[#f5f5f5] px-1.5 py-0.5 rounded text-[#525252] text-[11px]">
          src/data/experience.ts
        </code>
      </p>
    </div>
  );
}

/* ─── Add data hint ──────────────────────────────────────────────────────────── */
function AddDataHint() {
  return (
    <div className="card p-5 bg-[#fafafa] border-dashed">
      <div className="text-sm font-bold text-[#171717] mb-1.5">✏️ Edit this section</div>
      <p className="text-xs text-[#737373] leading-relaxed">
        Add your internships, hackathons and achievements in{" "}
        <code className="bg-[#f5f5f5] px-1 py-0.5 rounded text-[#525252]">
          src/data/experience.ts
        </code>
        . Only add entries with accurate information.
      </p>
    </div>
  );
}
