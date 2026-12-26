import { PORTFOLIO_CONFIG } from "../config/portfolio";

export function TimelineSection() {
  return (
    <section
      id="timeline"
      className="relative border-t border-white/10 py-24 lg:py-32 nexus-grid-bg"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs tracking-[0.22em] text-cyan-400">
          04 // EXPERIENCE &amp; EDUCATION
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
          TRAJECTORY &amp; MILESTONES
        </h2>

        <div className="relative mt-14 space-y-6 border-l border-white/15 pl-6 sm:pl-10">
          {PORTFOLIO_CONFIG.timeline.map((item) => (
            <article
              key={item.id}
              className="nexus-glass relative p-6 transition-colors hover:border-violet-500/50"
            >
              {/* Timeline Node Marker */}
              <span
                className="absolute -left-[31px] top-7 h-3 w-3 border border-cyan-400 bg-[#050508] sm:-left-[47px]"
                aria-hidden="true"
              />

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs text-cyan-300">
                  {item.period}
                </span>
                <span
                  className={`border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                    item.isPlaceholder
                      ? "border-amber-500/40 bg-amber-500/10 text-amber-300"
                      : "border-violet-500/40 bg-violet-500/10 text-violet-300"
                  }`}
                >
                  {item.type}
                </span>
              </div>

              <h3 className="mt-3 font-display text-xl font-bold text-white">
                {item.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-slate-300">
                {item.organization}
                {item.location ? ` • ${item.location}` : ""}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
