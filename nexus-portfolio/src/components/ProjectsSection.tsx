import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Code2 } from "lucide-react";
import {
  PORTFOLIO_CONFIG,
  type ProjectItem,
  type ProjectStatus,
} from "../config/portfolio";
import { nexusSound } from "../utils/sound";

const STATUS_BADGE: Record<ProjectStatus, { label: string; classes: string }> =
  {
    planned: {
      label: "CONCEPT // PLANNED",
      classes: "border-violet-500/40 bg-violet-500/10 text-violet-300",
    },
    "in-progress": {
      label: "ACTIVE // IN PROGRESS",
      classes: "border-cyan-500/40 bg-cyan-500/10 text-cyan-300",
    },
    completed: {
      label: "SHIPPED // COMPLETED",
      classes: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
    },
  };

function ProjectHologramVisual({ project }: { project: ProjectItem }) {
  const color = project.accentColor;

  if (project.id === "insightx") {
    return (
      <svg viewBox="0 0 400 180" className="h-40 w-full">
        <defs>
          <linearGradient id="ixFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.45" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M20 140 C80 125, 110 65, 175 85 C235 105, 270 30, 380 42 L380 165 L20 165 Z"
          fill="url(#ixFill)"
        />
        <path
          d="M20 140 C80 125, 110 65, 175 85 C235 105, 270 30, 380 42"
          fill="none"
          stroke={color}
          strokeWidth="2.5"
        />
        <circle cx="175" cy="85" r="4.5" fill="#38bdf8" />
        <circle cx="290" cy="48" r="5" fill="#ffffff" />
      </svg>
    );
  }

  if (project.id === "network-intrusion-detection") {
    return (
      <svg viewBox="0 0 400 180" className="h-40 w-full">
        <circle cx="200" cy="90" r="68" fill="none" stroke={color} strokeOpacity="0.25" />
        <circle cx="200" cy="90" r="44" fill="none" stroke={color} strokeOpacity="0.45" />
        <circle cx="200" cy="90" r="20" fill="none" stroke="#38bdf8" strokeOpacity="0.7" />
        <line x1="200" y1="90" x2="255" y2="48" stroke="#38bdf8" strokeWidth="2" />
        <circle cx="242" cy="58" r="4" fill="#f43f5e" />
        <circle cx="162" cy="112" r="3.5" fill={color} />
      </svg>
    );
  }

  if (project.id === "cloud-resource-monitor") {
    return (
      <svg viewBox="0 0 400 180" className="h-40 w-full">
        <rect x="65" y="42" width="70" height="44" rx="4" fill="#0f0f20" stroke={color} />
        <rect x="165" y="96" width="70" height="44" rx="4" fill="#0f0f20" stroke="#38bdf8" />
        <rect x="265" y="42" width="70" height="44" rx="4" fill="#0f0f20" stroke={color} />
        <path d="M135 64 L165 116 M235 116 L265 64 M135 64 L265 64" stroke="#38bdf8" strokeOpacity="0.5" strokeDasharray="4 4" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 400 180" className="h-40 w-full">
      <ellipse cx="200" cy="90" rx="135" ry="42" fill="none" stroke={color} strokeOpacity="0.5" transform="rotate(-12 200 90)" />
      <ellipse cx="200" cy="90" rx="135" ry="42" fill="none" stroke="#38bdf8" strokeOpacity="0.45" transform="rotate(14 200 90)" />
      <polygon points="200,36 244,90 200,144 156,90" fill="none" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1.5" />
      <circle cx="200" cy="90" r="8" fill={color} />
    </svg>
  );
}

function Interactive3DPreview({ project }: { project: ProjectItem }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 12, ry: x * 14 });
  };

  return (
    <div
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      className="relative flex h-72 w-full items-center justify-center overflow-hidden border border-white/10 bg-[#070710] p-5 sm:h-80 lg:h-[360px]"
      style={{ perspective: "1000px" }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          background: `radial-gradient(circle at 50% 45%, ${project.accentColor}, transparent 68%)`,
        }}
      />

      <div
        className="relative flex h-full w-full flex-col justify-between border border-white/15 bg-[#0b0b18]/90 p-5 shadow-2xl transition-transform duration-150 ease-out"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: "preserve-3d",
        }}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <span className="font-mono text-[10px] tracking-widest text-slate-400">
            EXP_{project.number} // {project.category.toUpperCase()}
          </span>
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: project.accentColor }}
          />
        </div>

        <div className="my-auto" style={{ transform: "translateZ(26px)" }}>
          <ProjectHologramVisual project={project} />
        </div>

        <div className="flex flex-wrap gap-2 border-t border-white/10 pt-3">
          {project.highlights.map((h) => (
            <span
              key={h}
              className="border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-slate-300"
            >
              {h}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<"all" | ProjectStatus>("all");
  const [selectedId, setSelectedId] = useState(
    PORTFOLIO_CONFIG.projects[0].id
  );

  const filtered =
    filter === "all"
      ? PORTFOLIO_CONFIG.projects
      : PORTFOLIO_CONFIG.projects.filter((p) => p.status === filter);

  const activeProject =
    filtered.find((p) => p.id === selectedId) ||
    filtered[0] ||
    PORTFOLIO_CONFIG.projects[0];

  const activeIndex = filtered.findIndex((p) => p.id === activeProject.id);

  const stepProject = (dir: -1 | 1) => {
    if (!filtered.length) return;
    nexusSound.playClick();
    const nextIdx = (activeIndex + dir + filtered.length) % filtered.length;
    setSelectedId(filtered[nextIdx].id);
  };

  return (
    <section
      id="projects"
      className="relative border-t border-white/10 py-20 lg:py-28 nexus-grid-bg"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] text-cyan-400">
              02 // DIGITAL EXPERIMENTS
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              PROJECT CONCEPTS &amp; LABS
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {(["all", "planned", "in-progress", "completed"] as const).map(
              (status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => {
                    nexusSound.playClick();
                    setFilter(status);
                  }}
                  className={`border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                    filter === status
                      ? "border-cyan-400 bg-cyan-500/15 text-cyan-300"
                      : "border-white/10 bg-white/5 text-slate-400 hover:text-white"
                  }`}
                >
                  {status === "all" ? "All" : status.replace("-", " ")}
                </button>
              )
            )}
          </div>
        </div>

        {activeProject ? (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28 }}
              className="mt-10 grid items-center gap-8 border border-white/10 bg-[#080812]/85 p-6 backdrop-blur-xl lg:grid-cols-12 lg:p-8"
            >
              <div className="lg:col-span-6">
                <Interactive3DPreview project={activeProject} />
              </div>

              <div className="flex flex-col justify-between space-y-5 lg:col-span-6">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-xs text-slate-500">
                      PROJECT {activeProject.number}
                    </span>
                    <span
                      className={`border px-2.5 py-0.5 font-mono text-[10px] tracking-wider ${
                        STATUS_BADGE[activeProject.status].classes
                      }`}
                    >
                      {STATUS_BADGE[activeProject.status].label}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">
                    {activeProject.title}
                  </h3>
                  <p className="mt-1 font-display text-base text-cyan-300">
                    {activeProject.tagline}
                  </p>
                  <p className="mt-3 text-sm text-slate-300">
                    {activeProject.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {activeProject.techStack.map((tech, i) => (
                    <motion.span
                      key={tech}
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.04 }}
                      className="border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-xs text-slate-200"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <div className="flex flex-wrap gap-3">
                    {activeProject.githubUrl ? (
                      <a
                        href={activeProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border border-white/15 bg-white/5 px-4 py-2 font-mono text-xs text-white hover:border-cyan-400"
                      >
                        <Code2 className="h-3.5 w-3.5" />
                        <span>Repository</span>
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 border border-white/10 bg-white/[0.02] px-3.5 py-2 font-mono text-[11px] text-slate-500">
                        <Code2 className="h-3.5 w-3.5" />
                        <span>Concept Stage</span>
                      </span>
                    )}

                    {activeProject.liveUrl && (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border border-cyan-400/50 bg-cyan-500/15 px-4 py-2 font-mono text-xs text-cyan-200 hover:bg-cyan-500/25"
                      >
                        <span>Live Preview</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => stepProject(-1)}
                      aria-label="Previous project"
                      className="flex h-9 w-9 items-center justify-center border border-white/15 bg-white/5 text-slate-300 hover:border-cyan-400 hover:text-white"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepProject(1)}
                      aria-label="Next project"
                      className="flex h-9 w-9 items-center justify-center border border-white/15 bg-white/5 text-slate-300 hover:border-cyan-400 hover:text-white"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        ) : (
          <div className="mt-10 border border-white/10 bg-white/5 p-8 text-center font-mono text-xs text-slate-400">
            No projects currently match &ldquo;{filter}&rdquo;.
          </div>
        )}

        {/* Horizontal Gallery Strip */}
        <div className="mt-5 flex gap-3 overflow-x-auto pb-3">
          {filtered.map((proj) => {
            const isSelected = proj.id === activeProject?.id;
            return (
              <button
                key={proj.id}
                type="button"
                onClick={() => {
                  nexusSound.playClick();
                  setSelectedId(proj.id);
                }}
                onMouseEnter={() => nexusSound.playHover()}
                className={`min-w-[220px] flex-1 border p-3.5 text-left transition-all ${
                  isSelected
                    ? "border-cyan-400 bg-cyan-500/10"
                    : "border-white/10 bg-[#090912]/80 hover:border-violet-500/50"
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
                  <span>{proj.number}</span>
                  <span>{proj.category}</span>
                </div>
                <p className="mt-1.5 font-display text-sm font-semibold text-white">
                  {proj.title}
                </p>
                <p className="mt-0.5 truncate text-xs text-slate-400">
                  {proj.tagline}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
