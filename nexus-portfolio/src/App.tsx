import { useState } from "react";
import { LoadingScreen } from "./components/LoadingScreen";
import { CustomCursor } from "./components/CustomCursor";
import { CinematicBackdrop } from "./components/CinematicBackdrop";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { SkillsConstellation } from "./components/SkillsConstellation";
import { TimelineSection } from "./components/TimelineSection";
import { ContactSection } from "./components/ContactSection";
import { NexusAI } from "./components/NexusAI";
import { PORTFOLIO_CONFIG } from "./config/portfolio";

export function App() {
  const [aiOpen, setAiOpen] = useState(false);
  const [, setReady] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#050508] text-slate-100">
      <CinematicBackdrop />
      <LoadingScreen onComplete={() => setReady(true)} />
      <CustomCursor />

      <Navbar onOpenAI={() => setAiOpen(true)} />

      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsConstellation />
        <TimelineSection />
        <ContactSection />
      </main>

      <footer className="relative z-10 border-t border-white/10 bg-[#040407]/90 py-8 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center font-mono text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <p>
            NEXUS // {PORTFOLIO_CONFIG.identity.fullName} &copy;{" "}
            {new Date().getFullYear()}
          </p>
          <p>BUILT WITH REACT, THREE.JS, TAILWIND &amp; NODE.JS</p>
        </div>
      </footer>

      <NexusAI
        open={aiOpen}
        onOpen={() => setAiOpen(true)}
        onClose={() => setAiOpen(false)}
      />
    </div>
  );
}

export default App;
