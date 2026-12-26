import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) {
      setVisible(false);
      onComplete();
      return;
    }

    const interval = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          window.clearInterval(interval);
          return 100;
        }
        return Math.min(100, prev + 14);
      });
    }, 85);

    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 1150);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: "easeInOut" } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050508] nexus-grid-bg"
          aria-label="Loading NEXUS experience"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center gap-5 px-6 text-center"
          >
            <div className="relative flex h-16 w-16 items-center justify-center border border-violet-500/40 bg-violet-950/20">
              <span className="font-display text-2xl font-bold tracking-widest text-cyan-300">
                N
              </span>
              <span className="absolute -left-1 -top-1 h-2 w-2 border-l border-t border-cyan-400" />
              <span className="absolute -bottom-1 -right-1 h-2 w-2 border-b border-r border-violet-400" />
            </div>

            <div className="space-y-1">
              <p className="font-display text-sm tracking-[0.38em] text-slate-200">
                INITIALIZING NEXUS
              </p>
              <p className="font-mono text-xs text-slate-500">
                SPATIAL INTERFACE // {progress}%
              </p>
            </div>

            <div className="h-[2px] w-56 overflow-hidden bg-white/10">
              <div
                className="h-full bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 transition-all duration-100"
                style={{ width: `${progress}%` }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
