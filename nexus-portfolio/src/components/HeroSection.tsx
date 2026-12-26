import { ArrowRight, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { PORTFOLIO_CONFIG } from "../config/portfolio";
import { Hero3D } from "./Hero3D";
import { MagneticButton } from "./MagneticButton";

export function HeroSection() {
  const { identity, hero } = PORTFOLIO_CONFIG;

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-20 pb-14 nexus-grid-bg"
    >
      {/* Atmospheric Radial Glows */}
      <div
        className="pointer-events-none absolute -left-32 top-24 h-96 w-96 rounded-full bg-violet-700/20 blur-[140px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-12 h-[420px] w-[420px] rounded-full bg-cyan-500/15 blur-[150px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left: Editorial Typography & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          {/* Live Status Indicator */}
          <div className="mb-6 inline-flex items-center gap-2.5 border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-emerald-300">
              {identity.statusText}
            </span>
          </div>

          {/* Identity */}
          <div className="mb-4 flex items-center gap-3">
            <img
              src={identity.profileImage}
              alt={identity.fullName}
              className="h-11 w-11 border border-cyan-400/50 object-cover object-top"
            />
            <div>
              <p className="font-display text-sm font-semibold tracking-wider text-white">
                {identity.fullName}
              </p>
              <p className="font-mono text-xs text-slate-400">
                {identity.role}
              </p>
            </div>
          </div>

          {/* Main Headline */}
          <h1 className="font-display text-4xl font-bold leading-[1.03] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {hero.headline.split("BEYOND")[0]}
            <span className="bg-gradient-to-r from-cyan-300 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              BEYOND
            </span>
            {hero.headline.split("BEYOND")[1]}
          </h1>

          {/* Subheadline */}
          <p className="mt-5 max-w-xl font-display text-lg font-medium text-slate-200 sm:text-xl">
            {hero.subheadline}
          </p>

          {/* Introduction */}
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
            {hero.intro}
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton
              href="#projects"
              className="inline-flex items-center gap-2.5 border border-cyan-400/60 bg-gradient-to-r from-violet-600 to-cyan-600 px-6 py-3 font-mono text-xs font-semibold uppercase tracking-widest text-white shadow-[0_0_28px_rgba(124,58,237,0.35)] transition-all hover:shadow-[0_0_36px_rgba(6,182,212,0.5)]"
            >
              <span>{hero.primaryCta}</span>
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              href="#contact"
              className="inline-flex items-center gap-2.5 border border-white/15 bg-white/5 px-6 py-3 font-mono text-xs font-semibold uppercase tracking-widest text-slate-200 backdrop-blur-md transition-colors hover:border-violet-400/60 hover:bg-white/10"
            >
              <Mail className="h-4 w-4 text-violet-300" />
              <span>{hero.secondaryCta}</span>
            </MagneticButton>
          </div>
        </motion.div>

        {/* Right: Interactive 3D Universe */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="lg:col-span-6"
        >
          <Hero3D />
        </motion.div>
      </div>
    </section>
  );
}
