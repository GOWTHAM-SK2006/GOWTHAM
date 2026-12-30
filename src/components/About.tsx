"use client";

import { Code2, Server, Brain, BookOpen, Lightbulb, Wrench } from "lucide-react";
import { useReveal } from "@/lib/useReveal";

const INTERESTS = [
  {
    icon: <Code2 size={18} className="text-[#f97316]" aria-hidden="true" />,
    title: "Full-Stack Web Development",
    description:
      "From responsive React/Next.js frontends to Spring Boot APIs — I build complete, production-grade web applications and enjoy the end-to-end ownership of a feature.",
  },
  {
    icon: <Server size={18} className="text-[#f97316]" aria-hidden="true" />,
    title: "Java & Spring Boot",
    description:
      "REST API design, layered architecture, JPA/Hibernate data modelling and PostgreSQL integration. I focus on clean, testable backend code that scales.",
  },
  {
    icon: <Brain size={18} className="text-[#f97316]" aria-hidden="true" />,
    title: "AI & Machine Learning",
    description:
      "Applying Python ML libraries to real datasets — from supervised learning models to performance analytics. My AI/ML coursework drives my interest in intelligent systems.",
  },
  {
    icon: <BookOpen size={18} className="text-[#f97316]" aria-hidden="true" />,
    title: "Continuous Learning",
    description:
      "I actively explore new frameworks, read documentation and work through projects to deepen my understanding. Learning by building is my preferred approach.",
  },
  {
    icon: <Lightbulb size={18} className="text-[#f97316]" aria-hidden="true" />,
    title: "Real-World Problem Solving",
    description:
      "I am drawn to problems that affect real people — bus tracking for students, performance analytics for coaches, competitive platforms for developers.",
  },
  {
    icon: <Wrench size={18} className="text-[#f97316]" aria-hidden="true" />,
    title: "Shipping Useful Products",
    description:
      "I care about delivery, not just prototypes. Every project I build is aimed at producing software that is usable, maintainable and honest about what it does.",
  },
];

const QUICK_FACTS = [
  { value: "3+", label: "Projects built" },
  { value: "2+", label: "Languages" },
  { value: "2024", label: "Started coding" },
  { value: "AI/ML", label: "Specialisation" },
];

export default function About() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section id="about" className="section section-soft" aria-labelledby="about-heading">
      <div className="container">

        {/* Section header */}
        <div className="text-center mb-14 reveal" ref={ref as React.RefObject<HTMLDivElement>}>
          <p className="section-label">About Me</p>
          <h2 id="about-heading" className="section-title mx-auto" style={{ maxWidth: 560 }}>
            A developer who cares about{" "}
            <span className="text-[#f97316]">building things that work.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-[1fr_1fr] gap-14 lg:gap-20 items-start">

          {/* ── Left: narrative ── */}
          <div className="space-y-5">
            <p className="text-[#525252] leading-relaxed text-[1.0125rem]">
              I&apos;m <strong className="text-[#171717] font-semibold">Gowtham S</strong>, a
              first-year Computer Science and Engineering student specialising in Artificial
              Intelligence and Machine Learning at{" "}
              <span className="text-[#f97316] font-medium">Sri Sairam Engineering College</span>,
              Chennai (Batch 2024–2028).
            </p>

            <p className="text-[#525252] leading-relaxed">
              I got into programming because I wanted to build things — real things, not just academic
              exercises. My technical interests span the full development stack: clean React and Next.js
              frontends, well-structured Java Spring Boot backends, relational databases, and Python-based
              machine learning models.
            </p>

            <blockquote className="about-quote text-[0.9375rem]">
              &quot;I don&apos;t just want to learn technology — I want to use it to solve problems
              that matter to real people.&quot;
            </blockquote>

            <p className="text-[#525252] leading-relaxed">
              My projects reflect this mindset. The College Bus Tracking System was born from a real
              student frustration. Code Clash explores how competitive gaming mechanics can make
              programming practice genuinely engaging. The Cricket Performance Index applies structured
              data analysis to sports — because performance should be measurable.
            </p>

            <p className="text-[#525052] leading-relaxed">
              My goal is to become a well-rounded software engineer who can design systems, write
              production-quality code and apply AI/ML where it genuinely helps. I am actively looking
              for internships, project collaborations and freelance opportunities to grow faster.
            </p>

            {/* Quick stats */}
            <div className="grid grid-cols-4 gap-3 pt-4">
              {QUICK_FACTS.map((f) => (
                <div key={f.label} className="card stat-card">
                  <div className="stat-number">{f.value}</div>
                  <div className="stat-label">{f.label}</div>
                </div>
              ))}
            </div>

            {/* Education card */}
            <div className="card p-5 border-l-4 border-l-[#f97316] mt-2">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#fff7ed] flex items-center justify-center text-xl flex-shrink-0">
                  🎓
                </div>
                <div>
                  <div className="font-bold text-[#171717] text-sm leading-tight">
                    B.E. — Computer Science & Engineering (AI/ML)
                  </div>
                  <div className="text-sm text-[#f97316] font-semibold mt-0.5">
                    Sri Sairam Engineering College, Chennai
                  </div>
                  <div className="text-xs text-[#737373] mt-1">
                    Batch 2024–2028 · Anna University affiliated
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Right: interest cards ── */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#a3a3a3] mb-5">
              What I&apos;m focused on
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {INTERESTS.map((item) => (
                <div
                  key={item.title}
                  className="card card-lift p-5 hover:border-[#fed7aa] transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#fff7ed] flex items-center justify-center mb-3">
                    {item.icon}
                  </div>
                  <h3 className="font-semibold text-[#171717] text-sm mb-1.5 leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#737373] leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
