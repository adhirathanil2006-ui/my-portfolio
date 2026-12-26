import { useEffect, useState } from "react";

export function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hoveringInteractive, setHoveringInteractive] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (coarse || reduced) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        "a, button, input, textarea, [data-cursor-hover]"
      );
      setHoveringInteractive(Boolean(interactive));
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  if (!enabled) return null;

  return (
    <div
      className="nexus-custom-cursor pointer-events-none fixed inset-0 z-[90] overflow-hidden"
      aria-hidden="true"
    >
      {/* Outer ring */}
      <div
        className="fixed -translate-x-1/2 -translate-y-1/2 rounded-full border transition-transform duration-150 ease-out"
        style={{
          left: pos.x,
          top: pos.y,
          width: hoveringInteractive ? 42 : 28,
          height: hoveringInteractive ? 42 : 28,
          borderColor: hoveringInteractive
            ? "rgba(6, 182, 212, 0.75)"
            : "rgba(168, 85, 247, 0.45)",
          backgroundColor: hoveringInteractive
            ? "rgba(6, 182, 212, 0.08)"
            : "transparent",
        }}
      />
      {/* Center dot */}
      <div
        className="fixed h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400"
        style={{ left: pos.x, top: pos.y }}
      />
    </div>
  );
}
