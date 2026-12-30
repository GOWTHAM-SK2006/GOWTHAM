"use client";

import Image from "next/image";
import { Download, ArrowRight, ChevronDown } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";
import { siteConfig } from "@/data/siteConfig";

const TAGS = ["Full Stack Developer", "AI / ML Enthusiast", "CSE — AI/ML Student"];

export default function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative flex items-center min-h-screen pt-16 overflow-hidden"
      aria-label="Hero section"
    >
      {/* ── Subtle grid background ── */}
      <div className="hero-grid-bg" aria-hidden="true" />

      {/* ── Decorative orange blob ── */}
      <div
        className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full opacity-[0.07] blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #f97316 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      <div className="container relative z-10 py-20">
        <div className="grid lg:grid-cols-[1fr_420px] gap-12 lg:gap-16 items-center">

          {/* ── LEFT: Text content ── */}
          <div>
            {/* Availability badge */}
            {siteConfig.availableForFreelance && (
              <div className="inline-flex items-center gap-2 mb-6 badge animate-fade-up">
                <span className="w-2 h-2 rounded-full bg-[#f97316] animate-pulse-dot" aria-hidden="true" />
                {siteConfig.availabilityMessage}
              </div>
            )}

            {/* Headline */}
            <h1
              className="font-extrabold text-[#171717] leading-[1.12] mb-5 animate-fade-up animate-fade-up-delay-1"
              style={{
                fontSize: "clamp(2rem, 4.5vw, 3.25rem)",
                letterSpacing: "-0.025em",
              }}
            >
              Building Real-World Software{" "}
              <span className="text-gradient">with Code & AI.</span>
            </h1>

            {/* Sub-headline */}
            <p className="text-lg text-[#525252] leading-relaxed mb-6 max-w-xl animate-fade-up animate-fade-up-delay-2">
              I&apos;m <strong className="text-[#171717] font-semibold">Gowtham S</strong> — a
              CSE–AI/ML student at Sri Sairam Engineering College, Full Stack Developer and AI/ML enthusiast.
              I build modern web applications, robust backend systems and intelligent software solutions
              that solve real problems.
            </p>

            {/* Role tags */}
            <div className="flex flex-wrap gap-2 mb-8 animate-fade-up animate-fade-up-delay-2">
              {TAGS.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-semibold px-3 py-1.5 rounded-full border border-[#e5e5e5] bg-white text-[#525252]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-3 mb-8 animate-fade-up animate-fade-up-delay-3">
              <button
                onClick={() => scrollTo("projects")}
                className="btn btn-primary"
                aria-label="View Gowtham's projects"
              >
                View Projects
                <ArrowRight size={16} aria-hidden="true" />
              </button>

              <button
                onClick={() => scrollTo("contact")}
                className="btn btn-outline"
                aria-label="Contact Gowtham"
              >
                Contact Me
              </button>

              {siteConfig.resumeAvailable ? (
                <a
                  href="/resume.pdf"
                  download={siteConfig.resumeFilename}
                  className="btn btn-ghost"
                  aria-label="Download Gowtham's resume"
                >
                  <Download size={15} aria-hidden="true" />
                  Resume
                </a>
              ) : null}
            </div>

            {/* Social links */}
            <div className="flex items-center gap-5 animate-fade-up animate-fade-up-delay-4">
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-[#737373] hover:text-[#171717] transition-colors group"
                aria-label="Gowtham's GitHub profile (opens in new tab)"
              >
                <GithubIcon size={17} className="group-hover:text-[#f97316] transition-colors" />
                <span className="font-medium">GitHub</span>
              </a>
              <span className="w-px h-4 bg-[#e5e5e5]" aria-hidden="true" />
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-[#737373] hover:text-[#171717] transition-colors group"
                aria-label="Gowtham's LinkedIn profile (opens in new tab)"
              >
                <LinkedinIcon size={17} className="group-hover:text-[#f97316] transition-colors" />
                <span className="font-medium">LinkedIn</span>
              </a>
            </div>
          </div>

          {/* ── RIGHT: Profile photo ── */}
          <div className="hidden lg:flex justify-center items-center animate-fade-up animate-fade-up-delay-3">
            <ProfilePhoto />
          </div>
        </div>

        {/* Scroll cue */}
        <button
          onClick={() => scrollTo("about")}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-[#a3a3a3] hover:text-[#f97316] transition-colors animate-float"
          aria-label="Scroll to About section"
        >
          <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
          <ChevronDown size={18} />
        </button>
      </div>
    </section>
  );
}

/* ─── Profile photo ─────────────────────────────────────────────────────────── */
function ProfilePhoto() {
  return (
    <div className="relative w-[360px] flex-shrink-0">
      {/* Orange glow behind */}
      <div
        className="absolute inset-0 rounded-3xl opacity-20 blur-2xl"
        style={{
          background: "linear-gradient(135deg, #f97316, #fb923c)",
          transform: "scale(0.95) translateY(8px)",
        }}
        aria-hidden="true"
      />

      {/* Rotated accent frame */}
      <div
        className="absolute inset-0 rounded-3xl"
        style={{
          background: "linear-gradient(145deg, #f97316 0%, #fed7aa 60%, #fff7ed 100%)",
          transform: "rotate(3deg)",
          zIndex: 0,
        }}
        aria-hidden="true"
      />

      {/* Photo */}
      <div
        className="relative z-10 rounded-3xl overflow-hidden border-4 border-white shadow-2xl"
        style={{ aspectRatio: "3/4" }}
      >
        <Image
          src="/images/gowtham.png"
          alt="Gowtham S — Full Stack Developer & AI/ML student at Sri Sairam Engineering College"
          fill
          style={{ objectFit: "cover", objectPosition: "top center" }}
          priority
          sizes="360px"
        />
      </div>

      {/* Floating badge — bottom left */}
      <div className="absolute -bottom-4 -left-4 z-20 bg-white rounded-2xl px-4 py-3 shadow-xl border border-[#e5e5e5] animate-float">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-[#fff7ed] flex items-center justify-center text-base">🎓</div>
          <div>
            <div className="text-xs font-bold text-[#171717] leading-tight">Sri Sairam</div>
            <div className="text-[10px] text-[#737373]">CSE · AI/ML · 2028</div>
          </div>
        </div>
      </div>

      {/* Floating badge — top right */}
      <div
        className="absolute -top-3 -right-4 z-20 bg-white rounded-2xl px-4 py-3 shadow-xl border border-[#e5e5e5]"
        style={{ animationDelay: "1s" }}
      >
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#22c55e] animate-pulse-dot flex-shrink-0" aria-hidden="true" />
          <span className="text-xs font-semibold text-[#171717]">Open to Work</span>
        </div>
      </div>
    </div>
  );
}
