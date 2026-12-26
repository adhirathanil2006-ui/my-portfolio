import { useEffect, useState } from "react";
import { Menu, Sparkles, Volume2, VolumeX, X } from "lucide-react";
import { PORTFOLIO_CONFIG } from "../config/portfolio";
import { nexusSound } from "../utils/sound";

interface NavbarProps {
  onOpenAI: () => void;
}

const NAV_ITEMS = [
  { label: "Universe", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Experiments", href: "#projects" },
  { label: "Technical DNA", href: "#skills" },
  { label: "Timeline", href: "#timeline" },
  { label: "Connect", href: "#contact" },
];

export function Navbar({ onOpenAI }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [activeHash, setActiveHash] = useState("#hero");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.querySelector(item.href)
    ).filter(Boolean) as Element[];

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHash(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    nexusSound.setEnabled(next);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-[#050508]/85 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#hero"
          onClick={() => nexusSound.playClick()}
          className="flex items-center gap-3 group"
        >
          <div className="relative flex h-9 w-9 items-center justify-center border border-violet-500/40 bg-violet-950/30 transition-colors group-hover:border-cyan-400">
            <span className="font-display text-sm font-bold text-cyan-300">
              N
            </span>
          </div>
          <div className="leading-tight">
            <span className="block font-display text-sm font-bold tracking-[0.22em] text-white">
              {PORTFOLIO_CONFIG.brand.name}
            </span>
            <span className="block font-mono text-[10px] tracking-widest text-slate-400">
              {PORTFOLIO_CONFIG.identity.fullName.toUpperCase()}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive = activeHash === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => nexusSound.playClick()}
                onMouseEnter={() => nexusSound.playHover()}
                className={`px-3 py-1.5 font-mono text-xs tracking-wider transition-colors ${
                  isActive
                    ? "text-cyan-300 bg-cyan-500/10 border border-cyan-500/30"
                    : "text-slate-400 hover:text-white border border-transparent"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundOn ? "Disable UI sound" : "Enable UI sound"}
            title={soundOn ? "Sound: ON" : "Sound: OFF"}
            className={`flex h-9 w-9 items-center justify-center border transition-colors ${
              soundOn
                ? "border-cyan-500/50 bg-cyan-500/10 text-cyan-300"
                : "border-white/10 bg-white/5 text-slate-400 hover:text-white"
            }`}
          >
            {soundOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => {
              nexusSound.playOpen();
              onOpenAI();
            }}
            className="hidden items-center gap-2 border border-violet-500/50 bg-violet-600/20 px-3.5 py-1.5 font-mono text-xs font-medium tracking-wider text-violet-200 transition-all hover:border-cyan-400 hover:bg-violet-600/30 sm:flex"
          >
            <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
            <span>NEXUS AI</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center border border-white/10 bg-white/5 text-slate-200 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-b border-white/10 bg-[#050508]/95 px-4 py-4 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => {
                  nexusSound.playClick();
                  setMobileOpen(false);
                }}
                className={`px-3 py-2 font-mono text-xs tracking-wider ${
                  activeHash === item.href
                    ? "border border-cyan-500/30 bg-cyan-500/10 text-cyan-300"
                    : "text-slate-300"
                }`}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAI();
              }}
              className="mt-2 flex items-center justify-center gap-2 border border-violet-500/50 bg-violet-600/20 px-3 py-2 font-mono text-xs text-violet-200"
            >
              <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
              <span>LAUNCH NEXUS AI</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
