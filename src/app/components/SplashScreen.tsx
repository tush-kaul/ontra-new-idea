import { motion } from "motion/react";
import { useEffect, useState } from "react";
import logoImage from "@/assets/a02e0ce9aa62336f26174f4e39f4046802334832.png";

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [stage, setStage] = useState<"crosshair" | "logo" | "exit">("crosshair");

  useEffect(() => {
    // Crosshair phase: 800ms
    const crosshairTimer = setTimeout(() => {
      setStage("logo");
    }, 800);

    // Logo phase: 1500ms
    const logoTimer = setTimeout(() => {
      setStage("exit");
    }, 2300);

    // Exit phase: 800ms, then complete
    const exitTimer = setTimeout(() => {
      onComplete();
    }, 3100);

    return () => {
      clearTimeout(crosshairTimer);
      clearTimeout(logoTimer);
      clearTimeout(exitTimer);
    };
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      initial={{ opacity: 1 }}
      animate={{
        opacity: stage === "exit" ? 0 : 1,
        x: stage === "exit" ? "-100%" : 0,
      }}
      transition={{
        opacity: { duration: 0.6, ease: [0.43, 0.13, 0.23, 0.96] },
        x: { duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] },
      }}
      style={{
        background: stage === "crosshair" 
          ? "linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%)"
          : "var(--ontra-black)",
      }}
    >
      {/* Crosshair Animation Phase */}
      {stage === "crosshair" && (
        <div className="relative w-full h-full flex items-center justify-center">
          {/* Horizontal Line */}
          <motion.div
            className="absolute h-px bg-gradient-to-r from-transparent via-[var(--ontra-orange)] to-transparent"
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: "80%", opacity: [0, 1, 0.6] }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
          
          {/* Vertical Line */}
          <motion.div
            className="absolute w-px bg-gradient-to-b from-transparent via-[var(--ontra-yellow)] to-transparent"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "80%", opacity: [0, 1, 0.6] }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />

          {/* Center Dot */}
          <motion.div
            className="absolute w-2 h-2 rounded-full bg-[var(--ontra-orange)]"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 1.5, 1], opacity: [0, 1, 0.8] }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          />
        </div>
      )}

      {/* Logo Phase */}
      {stage === "logo" && (
        <motion.div
          className="flex flex-col items-center justify-center gap-8"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
        >
          {/* Logo with Glow Effect */}
          <motion.div
            className="relative"
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {/* Glow Ring */}
            <motion.div
              className="absolute inset-0 rounded-full blur-2xl"
              style={{
                background: "radial-gradient(circle, var(--ontra-orange) 0%, transparent 70%)",
              }}
              animate={{
                opacity: [0.3, 0.6, 0.3],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            
            <img
              src={logoImage}
              alt="Ontra Labs"
              className="relative h-24 w-auto"
            />
          </motion.div>

          {/* Company Name */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h1 className="text-4xl font-light tracking-[0.2em] text-[var(--ontra-off-white)] uppercase">
              Ontra Labs
            </h1>
            <motion.div
              className="mt-4 h-px bg-gradient-to-r from-transparent via-[var(--ontra-orange)] to-transparent"
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: "100%", opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            />
          </motion.div>

          {/* Loading Indicator */}
          <motion.div
            className="flex gap-2 mt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-2 h-2 rounded-full bg-[var(--ontra-orange)]"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.3, 1, 0.3],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  delay: i * 0.2,
                  ease: "easeInOut",
                }}
              />
            ))}
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
}
