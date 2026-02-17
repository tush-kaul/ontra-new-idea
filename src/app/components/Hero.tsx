import { motion } from "motion/react";
import { Menu } from "lucide-react";
import logoImage from "@/assets/a02e0ce9aa62336f26174f4e39f4046802334832.png";
import heroBackgroundImage from "@/assets/7a7078def97cba8e84d0012a817ff3012322d5ca.png";

interface HeroProps {
  onMenuClick: () => void;
}

export function Hero({ onMenuClick }: HeroProps) {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroBackgroundImage}
          alt=""
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-[var(--ontra-black)] opacity-85" />
      </div>

      {/* Grid Overlay */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="mx-auto max-w-[1440px] h-full px-20">
          <div className="grid grid-cols-12 gap-6 h-full">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="border-l border-[var(--ontra-orange)]/10" />
            ))}
          </div>
        </div>
      </div>

      {/* Header Navigation */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="absolute top-0 left-0 right-0 z-20 px-20 py-8"
      >
        <div className="max-w-[1440px] mx-auto flex justify-between items-center">
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <img src={logoImage} alt="Ontra Labs" className="h-10 w-auto" />
          </motion.div>
          <button
            onClick={onMenuClick}
            className="text-[var(--ontra-off-white)] hover:text-[var(--ontra-orange)] transition-colors"
            aria-label="Open menu"
          >
            <Menu className="w-8 h-8" />
          </button>
        </div>
      </motion.header>

      {/* Hero Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="mx-auto max-w-[1440px] w-full px-20">
          <div className="grid grid-cols-12 gap-6">
            {/* Left: Main Headline */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="col-span-12 lg:col-span-7"
            >
              <h1 className="text-[8rem] lg:text-[10rem] leading-[0.9] tracking-tight text-[var(--ontra-off-white)]">
                Ontra
                <br />
                Labs
              </h1>
            </motion.div>

            {/* Right: Tagline */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="col-span-12 lg:col-span-5 flex items-end justify-end"
            >
              <p className="text-2xl lg:text-3xl text-[var(--ontra-off-white)] text-right leading-relaxed max-w-md">
                Science with intent. Healthcare with impact.
              </p>
            </motion.div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="absolute bottom-16 left-20"
          >
            <div className="flex items-center gap-4">
              <div className="w-px h-16 bg-[var(--ontra-orange)] animate-pulse" />
              <span className="text-[var(--ontra-orange)] text-xs tracking-[0.2em] uppercase font-mono">
                Scroll
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}