import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PORTFOLIO_CONFIG } from "../config/portfolio";

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { about, identity } = PORTFOLIO_CONFIG;

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".about-reveal", {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/10 py-20 lg:py-28"
    >
      {/* Oversized Editorial Watermark */}
      <div
        className="pointer-events-none absolute right-0 top-10 select-none font-display text-[7rem] font-bold leading-none tracking-tighter text-white/[0.025] sm:text-[12rem]"
        aria-hidden="true"
      >
        HUMAN
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="about-reveal font-mono text-xs tracking-[0.22em] text-cyan-400">
          {about.eyebrow}
        </p>

        <h2 className="about-reveal mt-4 max-w-4xl font-display text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl">
          {about.headline}
        </h2>

        <p className="about-reveal mt-6 max-w-3xl font-display text-lg leading-relaxed text-slate-200 sm:text-2xl">
          {about.lead}
        </p>

        {/* Compact Academic & Base Spec Grid */}
        <div className="about-reveal mt-10 grid gap-4 border-y border-white/10 py-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <span className="block font-mono text-[10px] uppercase tracking-widest text-slate-500">
              Degree
            </span>
            <span className="mt-1 block text-sm font-medium text-white">
              B.Tech Information Technology
            </span>
          </div>
          <div>
            <span className="block font-mono text-[10px] uppercase tracking-widest text-slate-500">
              College
            </span>
            <span className="mt-1 block text-sm font-medium text-white">
              {identity.college}
            </span>
          </div>
          <div>
            <span className="block font-mono text-[10px] uppercase tracking-widest text-slate-500">
              Schooling (Till Class 12)
            </span>
            <span className="mt-1 block text-sm font-medium text-cyan-200">
              {identity.school}, {identity.schoolLocation}
            </span>
          </div>
          <div>
            <span className="block font-mono text-[10px] uppercase tracking-widest text-slate-500">
              Base
            </span>
            <span className="mt-1 block text-sm font-medium text-white">
              {identity.location}
            </span>
          </div>
        </div>

        {/* 4 Concise Pillars */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {about.pillars.map((pillar) => (
            <article
              key={pillar.code}
              className="about-reveal nexus-glass group p-5 transition-colors hover:border-cyan-400/50"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-widest text-violet-400">
                  {pillar.code}
                </span>
                <span className="h-1.5 w-1.5 bg-cyan-400/70 transition-transform group-hover:scale-150" />
              </div>
              <h3 className="mt-2 font-display text-base font-semibold text-white">
                {pillar.title}
              </h3>
              <p className="mt-1 text-xs text-slate-400">{pillar.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
