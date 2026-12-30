"use client";

import { useState } from "react";
import {
  Brain,
  Sparkles,
  Bot,
  Layers,
  Cpu,
  Eye,
  Code2,
  Monitor,
  Server,
  Database,
  Wrench,
} from "lucide-react";
import { useReveal } from "@/lib/useReveal";
import {
  skillCategories,
  skillGroups,
  type SkillCategory as SkillCategoryType,
  type SkillGroup,
  type SkillIconName,
} from "@/data/skills";

type FilterValue = "all" | SkillGroup;

const ICON_MAP: Record<SkillIconName, React.ElementType> = {
  Brain,
  Sparkles,
  Bot,
  Layers,
  Cpu,
  Eye,
  Code2,
  Monitor,
  Server,
  Database,
  Wrench,
};

const totalSkillsCount = skillCategories.reduce((sum, cat) => sum + cat.skills.length, 0);

export default function Skills() {
  const headerRef = useReveal<HTMLDivElement>();
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");

  const visibleGroups =
    activeFilter === "all"
      ? skillGroups
      : skillGroups.filter((group) => group.id === activeFilter);

  const filterTabs: { id: FilterValue; label: string; count: number }[] = [
    { id: "all", label: "All", count: skillCategories.length },
    ...skillGroups.map((group) => ({
      id: group.id,
      label: group.id === "ai" ? "AI & LLMs" : "Core Engineering",
      count: skillCategories.filter((cat) => cat.group === group.id).length,
    })),
  ];

  return (
    <section id="skills" className="section section-soft" aria-labelledby="skills-heading">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-10 reveal" ref={headerRef}>
          <p className="section-label">Technical Skills</p>
          <h2
            id="skills-heading"
            className="section-title mx-auto"
            style={{ maxWidth: 520 }}
          >
            Technologies I work with
          </h2>
          <p className="section-subtitle mx-auto text-center">
            {skillCategories.length} focused domains across {totalSkillsCount} technologies —
            organised honestly with no misleading progress bars or fabricated percentages.
          </p>
        </div>

        {/* Filter tabs */}
        <div
          className="flex flex-wrap justify-center gap-2 mb-12"
          role="tablist"
          aria-label="Filter skill categories"
        >
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#f97316] text-white border-[#f97316] shadow-[0_4px_14px_rgb(249_115_22/0.25)]"
                    : "bg-white text-[#525252] border-[#e5e5e5] hover:border-[#fed7aa] hover:text-[#f97316]"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[11px] px-1.5 py-0.5 rounded-full font-bold leading-none ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-[#f5f5f5] text-[#737373]"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Grouped skill grids */}
        <div className="space-y-12" key={activeFilter}>
          {visibleGroups.map((group) => {
            const items = skillCategories.filter((cat) => cat.group === group.id);
            const groupSkillCount = items.reduce((sum, cat) => sum + cat.skills.length, 0);
            const isCoreBento = group.id === "core" && items.length === 5;

            return (
              <div key={group.id}>
                {/* Group heading */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5 pb-3 border-b border-[#e5e5e5]">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          group.id === "ai" ? "bg-[#f97316]" : "bg-[#171717]"
                        }`}
                        aria-hidden="true"
                      />
                      <h3 className="font-bold text-[#171717] text-lg tracking-tight">
                        {group.label}
                      </h3>
                    </div>
                    <p className="text-xs text-[#737373] mt-1 pl-[18px]">
                      {group.description}
                    </p>
                  </div>
                  <span className="text-xs font-medium text-[#737373] pl-[18px] sm:pl-0 flex-shrink-0">
                    {items.length} categories · {groupSkillCount} skills
                  </span>
                </div>

                {/* Cards */}
                <div
                  className={
                    isCoreBento
                      ? "grid sm:grid-cols-2 lg:grid-cols-6 gap-5"
                      : "grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
                  }
                >
                  {items.map((cat, i) => {
                    const spanClass = isCoreBento
                      ? i < 3
                        ? "lg:col-span-2"
                        : "lg:col-span-3"
                      : "";

                    return (
                      <SkillCategoryCard
                        key={cat.id}
                        category={cat}
                        index={i}
                        className={spanClass}
                      />
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Disclaimer */}
        <p className="text-center text-xs text-[#a3a3a3] mt-12 max-w-lg mx-auto leading-relaxed">
          Skills reflect technologies used in coursework, personal projects and self-directed
          study. Proficiency varies — I am always learning and expanding this list.
        </p>
      </div>
    </section>
  );
}

function SkillCategoryCard({
  category,
  index,
  className = "",
}: {
  category: SkillCategoryType;
  index: number;
  className?: string;
}) {
  const Icon = ICON_MAP[category.icon];
  const isAi = category.group === "ai";

  return (
    <div
      className={`card card-lift p-6 flex flex-col hover:border-[#fed7aa] animate-fade-up ${
        isAi ? "border-t-2 border-t-[#f97316]/60" : ""
      } ${className}`}
      style={{ animationDelay: `${index * 45}ms` }}
      aria-label={`${category.label} skills`}
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-[#fff7ed] flex items-center justify-center flex-shrink-0">
            <Icon size={19} className="text-[#f97316]" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h4 className="font-bold text-[#171717] text-sm leading-tight">
              {category.label}
            </h4>
            <p className="text-[11px] text-[#a3a3a3] mt-0.5">
              {category.skills.length} {category.skills.length === 1 ? "skill" : "skills"}
            </p>
          </div>
        </div>
        {isAi && (
          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#fff7ed] text-[#f97316] border border-[#fed7aa] flex-shrink-0">
            AI
          </span>
        )}
      </div>

      {/* Category summary */}
      <p className="text-xs text-[#737373] leading-relaxed mb-4">
        {category.description}
      </p>

      {/* Pills */}
      <div
        className="flex flex-wrap gap-2 mt-auto"
        role="list"
        aria-label={`${category.label} technologies`}
      >
        {category.skills.map((skill) => (
          <span key={skill} className="skill-pill" role="listitem">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}
