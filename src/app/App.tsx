import { useState, lazy, Suspense } from "react";
import { Hero } from "./components/Hero";
import { Intro } from "./components/Intro";
import { MenuOverlay } from "./components/MenuOverlay";
import { SplashScreen } from "./components/SplashScreen";

// Lazy load below-fold sections so they don't block initial render
const WhoWeAre = lazy(() => import("./components/WhoWeAre").then(m => ({ default: m.WhoWeAre })));
const MissionVisionPurpose = lazy(() => import("./components/MissionVisionPurpose").then(m => ({ default: m.MissionVisionPurpose })));
const Capabilities = lazy(() => import("./components/Capabilities").then(m => ({ default: m.Capabilities })));
const VeterinarySolutions = lazy(() => import("./components/VeterinarySolutions").then(m => ({ default: m.VeterinarySolutions })));
const AIFieldIntelligence = lazy(() => import("./components/AIFieldIntelligence").then(m => ({ default: m.AIFieldIntelligence })));
const Process = lazy(() => import("./components/Process").then(m => ({ default: m.Process })));
const Work = lazy(() => import("./components/Work").then(m => ({ default: m.Work })));
const Testimonials = lazy(() => import("./components/Testimonials").then(m => ({ default: m.Testimonials })));
const Insights = lazy(() => import("./components/Insights").then(m => ({ default: m.Insights })));
const Footer = lazy(() => import("./components/Footer").then(m => ({ default: m.Footer })));

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showSplash, setShowSplash] = useState(true);

  return (
    <>
      {/* Splash screen overlays main content (fixed z-[9999]) while images preload behind it */}
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}

      <div className="min-h-screen bg-white">
        {/* Menu Overlay */}
        <MenuOverlay isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

        {/* Page Sections */}
        <Hero onMenuClick={() => setIsMenuOpen(true)} />
        <Intro />
        <Suspense fallback={null}>
          <WhoWeAre />
          <MissionVisionPurpose />
          <Capabilities />
          <VeterinarySolutions />
          <AIFieldIntelligence />
          <Process />
          <Work />
          <Testimonials />
          <Insights />
          <Footer />
        </Suspense>
      </div>
    </>
  );
}