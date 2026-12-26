import { useState } from "react";
import { motion } from "framer-motion";
import { PORTFOLIO_CONFIG, type SkillNode } from "../config/portfolio";
import { nexusSound } from "../utils/sound";

const CATEGORIES: Array<"All" | SkillNode["category"]> = [
  "All",
  "Programming",
  "Web",
  "Data and AI",
  "Other",
];

const CATEGORY_COLORS: Record<SkillNode["category"], string> = {
  Programming: "#a855f7",
  Web: "#06b6d4",
  "Data and AI": "#38bdf8",
  Other: "#818cf8",
};

export function SkillsConstellation() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | SkillNode["category"]
  >("All");
  const [activeSkill, setActiveSkill] = useState<SkillNode>(
    PORTFOLIO_CONFIG.skills[0]
  );

  const visibleSkills =
    selectedCategory === "All"
      ? PORTFOLIO_CONFIG.skills
      : PORTFOLIO_CONFIG.skills.filter((s) => s.category === selectedCategory);

  const nodePositions = visibleSkills.map((_, idx) => {
    const angle = (idx / visibleSkills.length) * Math.PI * 2;
    const radius = idx % 2 === 0 ? 128 : 165;
    return {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius * 0.78,
    };
  });

  return (
    <section
      id="skills"
      className="relative border-t border-white/10 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] text-cyan-400">
              03 // TECHNICAL DNA
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              SKILL CONSTELLATION
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  nexusSound.playClick();
                  setSelectedCategory(cat);
                }}
                className={`border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                  selectedCategory === cat
                    ? "border-violet-400 bg-violet-500/15 text-violet-200"
                    : "border-white/10 bg-white/5 text-slate-400 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-12">
          {/* Interactive Orbital Constellation with SVG Threads */}
          <div className="relative flex h-[360px] items-center justify-center overflow-hidden border border-white/10 bg-[#070710]/90 p-4 sm:h-[420px] lg:col-span-6">
            {/* Glowing Constellation Connector Lines */}
            <svg
              viewBox="-220 -200 440 400"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <circle cx="0" cy="0" r="88" fill="none" stroke="rgba(255,255,255,0.06)" />
              <circle cx="0" cy="0" r="138" fill="none" stroke="rgba(139,92,246,0.18)" strokeDasharray="4 6" />
              <circle cx="0" cy="0" r="176" fill="none" stroke="rgba(6,182,212,0.14)" />
              {visibleSkills.map((skill, idx) => {
                const pos = nodePositions[idx];
                const isSelected =
                  activeSkill.name === skill.name &&
                  activeSkill.category === skill.category;
                return (
                  <line
                    key={`line-${skill.category}-${skill.name}`}
                    x1="0"
                    y1="0"
                    x2={pos.x}
                    y2={pos.y}
                    stroke={
                      isSelected
                        ? CATEGORY_COLORS[skill.category]
                        : "rgba(255,255,255,0.08)"
                    }
                    strokeWidth={isSelected ? "1.8" : "0.8"}
                  />
                );
              })}
            </svg>

            {/* Core */}
            <div className="z-10 flex h-24 w-24 flex-col items-center justify-center rounded-full border border-cyan-400/60 bg-[#050508]/95 text-center shadow-[0_0_45px_rgba(6,182,212,0.3)]">
              <span className="font-mono text-[9px] tracking-widest text-cyan-400">
                CORE
              </span>
              <span className="mt-0.5 px-2 font-display text-xs font-bold text-white">
                {activeSkill.name}
              </span>
            </div>

            {/* Orbiting Nodes */}
            {visibleSkills.map((skill, idx) => {
              const pos = nodePositions[idx];
              const isSelected =
                activeSkill.name === skill.name &&
                activeSkill.category === skill.category;

              return (
                <motion.button
                  key={`${skill.category}-${skill.name}`}
                  type="button"
                  onClick={() => {
                    nexusSound.playClick();
                    setActiveSkill(skill);
                  }}
                  onMouseEnter={() => {
                    nexusSound.playHover();
                    setActiveSkill(skill);
                  }}
                  animate={{ x: pos.x, y: pos.y }}
                  transition={{ type: "spring", stiffness: 110, damping: 16 }}
                  className={`absolute z-20 border px-2.5 py-1 font-mono text-[11px] backdrop-blur-md transition-colors ${
                    isSelected
                      ? "border-cyan-400 bg-cyan-500/25 text-white shadow-[0_0_18px_rgba(6,182,212,0.45)]"
                      : "border-white/15 bg-[#0c0c18]/85 text-slate-300 hover:border-violet-400"
                  }`}
                >
                  {skill.name}
                  {skill.note ? ` (${skill.note})` : ""}
                </motion.button>
              );
            })}
          </div>

          {/* Right: Compact Matrix */}
          <div className="space-y-5 lg:col-span-6">
            <div className="nexus-glass p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
                  {activeSkill.category}
                </span>
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{
                    backgroundColor: CATEGORY_COLORS[activeSkill.category],
                  }}
                />
              </div>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-white">
                {activeSkill.name}
                {activeSkill.note && (
                  <span className="ml-2 font-mono text-xs font-normal text-violet-300">
                    ({activeSkill.note})
                  </span>
                )}
              </h3>
              <div className="mt-3 h-1.5 w-full bg-white/10">
                <div
                  className="h-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all duration-300"
                  style={{ width: `${activeSkill.level}%` }}
                />
              </div>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {visibleSkills.map((skill) => {
                const isSelected =
                  activeSkill.name === skill.name &&
                  activeSkill.category === skill.category;
                return (
                  <button
                    key={`card-${skill.category}-${skill.name}`}
                    type="button"
                    onClick={() => {
                      nexusSound.playClick();
                      setActiveSkill(skill);
                    }}
                    className={`flex items-center justify-between border px-3.5 py-2.5 text-left transition-colors ${
                      isSelected
                        ? "border-cyan-400/60 bg-cyan-500/10"
                        : "border-white/10 bg-white/[0.03] hover:border-white/25"
                    }`}
                  >
                    <div>
                      <span className="block font-display text-sm font-medium text-white">
                        {skill.name}
                      </span>
                      <span className="block font-mono text-[10px] text-slate-400">
                        {skill.category}
                        {skill.note ? ` • ${skill.note}` : ""}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-cyan-300">
                      {skill.level}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
