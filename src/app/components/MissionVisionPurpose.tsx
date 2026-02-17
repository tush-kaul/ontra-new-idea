import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { useInView } from "motion/react";
import { useRef, useState } from "react";
import { Target, Eye, Compass } from "lucide-react";

const pillars = [
  {
    id: "purpose",
    icon: Compass,
    label: "Our Purpose",
    title: "Creating Measurable Impact",
    content: "To create measurable impact that lasts beyond prescriptions. Every solution we build—from veterinary care to AI-powered insights—is designed to strengthen communities, improve outcomes, and build long-term value.",
    color: "orange",
    stats: { label: "Impact Focus", value: "Long-term" },
  },
  {
    id: "mission",
    icon: Target,
    label: "Our Mission",
    title: "Science with Intent, Healthcare with Impact",
    content: "To deliver science-backed solutions across therapeutic and care segments that are trusted, accessible, and accountable. We combine rigorous research, innovative technology, and patient-centric design to address real-world healthcare challenges.",
    color: "yellow",
    stats: { label: "Approach", value: "Evidence-Based" },
  },
  {
    id: "vision",
    icon: Eye,
    label: "Our Vision",
    title: "Transforming Healthcare Delivery",
    content: "To become a globally recognized healthcare company that sets new standards in therapeutic innovation, field intelligence, and patient outcomes. We envision a future where data drives decisions, science guides action, and access reaches everyone.",
    color: "orange",
    stats: { label: "Reach", value: "Global" },
  },
];

export function MissionVisionPurpose() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });
  const [activePillar, setActivePillar] = useState(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const y1 = useTransform(smoothProgress, [0, 1], [200, -200]);
  const y2 = useTransform(smoothProgress, [0, 1], [-150, 150]);
  const scale = useTransform(smoothProgress, [0, 0.5, 1], [0.9, 1, 0.9]);
  const rotateY = useTransform(smoothProgress, [0, 0.5, 1], [-8, 0, 8]);

  return (
    <section ref={ref} className="bg-[var(--ontra-black)] py-32 lg:py-40 relative overflow-hidden" style={{ position: 'relative' }}>
      {/* Animated backgrounds */}
      <motion.div
        style={{ y: y1 }}
        className="absolute top-0 right-0 w-[800px] h-[800px] bg-[var(--ontra-orange)]/10 rounded-full blur-[120px]"
      />
      <motion.div
        style={{ y: y2 }}
        className="absolute bottom-0 left-0 w-[700px] h-[700px] bg-[var(--ontra-yellow)]/10 rounded-full blur-[120px]"
      />

      {/* Animated grid overlay */}
      <motion.div
        style={{ opacity: useTransform(smoothProgress, [0, 0.5, 1], [0.03, 0.06, 0.03]) }}
        className="absolute inset-0"
      >
        <div className="absolute inset-0" style={{
          backgroundImage: `
            repeating-linear-gradient(0deg, var(--ontra-orange) 0px, transparent 1px, transparent 60px),
            repeating-linear-gradient(90deg, var(--ontra-orange) 0px, transparent 1px, transparent 60px)
          `,
        }} />
      </motion.div>

      <div className="mx-auto max-w-[1440px] px-20 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-24 text-center"
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1.8, delay: 0.2, ease: [0.87, 0, 0.13, 1] }}
            style={{ transformOrigin: "center" }}
            className="w-40 h-1 bg-gradient-to-r from-transparent via-[var(--ontra-orange)] to-transparent mx-auto mb-10"
          />

          <motion.h2
            initial={{ opacity: 0, y: 80, filter: "blur(10px)" }}
            animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 1.4, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="text-6xl lg:text-8xl text-[var(--ontra-off-white)] mb-8 font-bold leading-tight"
          >
            What Drives Us
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-xl text-[var(--ontra-off-white)]/70 max-w-3xl mx-auto"
          >
            Our purpose, mission, and vision form the foundation of everything we build
          </motion.p>
        </motion.div>

        {/* Three Pillars - Full Width Cards */}
        <div className="space-y-8">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            const isActive = activePillar === index;

            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 100 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 1.2,
                  delay: 0.8 + index * 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onMouseEnter={() => setActivePillar(index)}
                whileHover={{
                  scale: 1.02,
                  transition: { duration: 0.3 },
                }}
                className="relative bg-[var(--ontra-off-white)]/5 backdrop-blur-sm border-l-[6px] hover:bg-[var(--ontra-off-white)]/10 transition-all cursor-pointer overflow-hidden group"
                style={{
                  borderLeftColor: pillar.color === "orange" ? "var(--ontra-orange)" : "var(--ontra-yellow)",
                }}
              >
                {/* Active indicator bar */}
                <motion.div
                  animate={{
                    scaleY: isActive ? 1 : 0,
                  }}
                  transition={{ duration: 0.5, ease: [0.87, 0, 0.13, 1] }}
                  style={{ transformOrigin: "top" }}
                  className="absolute left-0 top-0 bottom-0 w-[6px] z-10"
                  style={{
                    backgroundColor: pillar.color === "orange" ? "var(--ontra-yellow)" : "var(--ontra-orange)",
                  }}
                />

                {/* Animated background sweep */}
                <motion.div
                  animate={{
                    x: isActive ? ["0%", "100%"] : "0%",
                  }}
                  transition={{
                    duration: 1.5,
                    ease: [0.87, 0, 0.13, 1],
                  }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-[var(--ontra-orange)]/10 to-transparent"
                />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 p-12 lg:p-16 items-center relative z-10">
                  {/* Left: Icon and Label */}
                  <div className="lg:col-span-3 space-y-6">
                    <motion.div
                      animate={{
                        rotate: isActive ? 360 : 0,
                        scale: isActive ? 1.1 : 1,
                      }}
                      transition={{ duration: 0.8 }}
                      className="inline-block"
                    >
                      <Icon
                        className="w-16 h-16 lg:w-20 lg:h-20"
                        style={{
                          color: pillar.color === "orange" ? "var(--ontra-orange)" : "var(--ontra-yellow)",
                        }}
                      />
                    </motion.div>

                    <div>
                      <p className="text-xs tracking-[0.3em] uppercase font-mono mb-2"
                        style={{
                          color: pillar.color === "orange" ? "var(--ontra-orange)" : "var(--ontra-yellow)",
                        }}
                      >
                        {pillar.label}
                      </p>
                      <motion.div
                        animate={{
                          scaleX: isActive ? 1 : 0,
                        }}
                        transition={{ duration: 0.6, ease: [0.87, 0, 0.13, 1] }}
                        style={{ transformOrigin: "left" }}
                        className="w-20 h-0.5"
                        style={{
                          backgroundColor: pillar.color === "orange" ? "var(--ontra-orange)" : "var(--ontra-yellow)",
                        }}
                      />
                    </div>

                    {/* Stats badge */}
                    <motion.div
                      animate={{
                        y: isActive ? 0 : 10,
                        opacity: isActive ? 1 : 0.7,
                      }}
                      className="bg-[var(--ontra-black)]/50 backdrop-blur-sm px-4 py-3 inline-block"
                    >
                      <div className="text-2xl font-bold"
                        style={{
                          color: pillar.color === "orange" ? "var(--ontra-orange)" : "var(--ontra-yellow)",
                        }}
                      >
                        {pillar.stats.value}
                      </div>
                      <div className="text-xs text-[var(--ontra-off-white)]/60 uppercase tracking-wider font-mono">
                        {pillar.stats.label}
                      </div>
                    </motion.div>
                  </div>

                  {/* Middle: Title and Content */}
                  <div className="lg:col-span-7 space-y-6">
                    <motion.h3
                      animate={{
                        x: isActive ? 10 : 0,
                        color: isActive
                          ? (pillar.color === "orange" ? "var(--ontra-orange)" : "var(--ontra-yellow)")
                          : "var(--ontra-off-white)",
                      }}
                      transition={{ duration: 0.3 }}
                      className="text-3xl lg:text-5xl font-bold leading-tight"
                    >
                      {pillar.title}
                    </motion.h3>

                    <motion.p
                      animate={{
                        opacity: isActive ? 1 : 0.8,
                      }}
                      className="text-lg lg:text-xl text-[var(--ontra-off-white)]/80 leading-relaxed"
                    >
                      {pillar.content}
                    </motion.p>
                  </div>

                  {/* Right: Large Number */}
                  <div className="lg:col-span-2 flex items-center justify-center">
                    <motion.div
                      animate={{
                        opacity: isActive ? 0.2 : 0.1,
                        scale: isActive ? 1 : 0.9,
                        rotate: isActive ? 0 : -5,
                      }}
                      transition={{ duration: 0.5 }}
                      className="text-[120px] lg:text-[180px] font-bold leading-none"
                      style={{
                        color: pillar.color === "orange" ? "var(--ontra-orange)" : "var(--ontra-yellow)",
                      }}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Statement */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, delay: 2 }}
          className="mt-24 text-center"
        >
          <motion.p
            style={{ scale }}
            className="text-3xl lg:text-4xl text-[var(--ontra-off-white)]/80 leading-relaxed max-w-4xl mx-auto font-light"
          >
            Together, these principles guide every decision,
            <br />
            <span className="text-[var(--ontra-orange)] font-semibold">
              every innovation, and every patient outcome.
            </span>
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
