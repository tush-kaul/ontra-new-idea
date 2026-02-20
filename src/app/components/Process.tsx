import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { useInView } from "motion/react";
import { useRef, useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const processSteps = [
  {
    number: "01",
    title: "Research & Discovery",
    description: "Identifying therapeutic needs and conducting foundational research to develop novel formulations. We combine molecular science with patient insights to create solutions that matter.",
    highlights: ["Molecular Science", "Patient Insights", "Novel Formulations"],
  },
  {
    number: "02",
    title: "Clinical Trials",
    description: "Rigorous testing protocols across multiple phases to ensure safety, efficacy, and optimal dosing. Our trials meet international standards while serving diverse patient populations.",
    highlights: ["Multi-Phase Testing", "International Standards", "Safety Protocols"],
  },
  {
    number: "03",
    title: "Regulatory Approval",
    description: "Navigating complex regulatory pathways with transparency and accountability. We work closely with health authorities to bring safe medicines to market efficiently.",
    highlights: ["Compliance", "Transparency", "Efficient Pathways"],
  },
  {
    number: "04",
    title: "Manufacturing Excellence",
    description: "Scaling production with world-class quality control and sustainable practices. Every batch is tested to ensure consistency, purity, and compliance with global standards.",
    highlights: ["Quality Control", "Sustainability", "Global Standards"],
  },
  {
    number: "05",
    title: "Distribution & Access",
    description: "Building supply chains and partnerships that make medicines accessible and affordable. From hospital systems to rural pharmacies, we ensure reach and reliability.",
    highlights: ["Supply Chain", "Accessibility", "Partnerships"],
  },
  {
    number: "06",
    title: "Post-Market Surveillance",
    description: "Continuous monitoring of real-world outcomes and safety profiles. We gather feedback, track effectiveness, and iterate to serve patients better over time.",
    highlights: ["Real-World Monitoring", "Feedback Loop", "Continuous Improvement"],
  },
];

export function Process() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const y1 = useTransform(smoothProgress, [0, 1], [100, -100]);
  const opacity = useTransform(smoothProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0.5]);

  return (
    <section ref={ref} className="bg-white py-32 lg:py-40 relative overflow-hidden" style={{ position: 'relative' }}>
      {/* Background elements */}
      <motion.div
        style={{ y: y1 }}
        className="absolute top-20 right-20 w-[500px] h-[500px] bg-[var(--ontra-orange)]/5 rounded-full blur-[100px]"
      />

      <div className="mx-auto max-w-[1440px] px-20 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1.5, delay: 0.2, ease: [0.87, 0, 0.13, 1] }}
            style={{ transformOrigin: "left" }}
            className="w-32 h-1 bg-gradient-to-r from-[var(--ontra-orange)] to-[var(--ontra-yellow)] mb-10"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
            <motion.h2
              initial={{ opacity: 0, y: 60, filter: "blur(8px)" }}
              animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="text-6xl lg:text-8xl leading-[1] tracking-tight text-[var(--ontra-black)] font-bold"
            >
              Here at every step
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.5 }}
              className="text-xl text-[var(--ontra-black)]/70 leading-relaxed"
            >
              Our comprehensive process ensures quality, safety, and impact at every stage—from research to real-world monitoring.
            </motion.p>
          </div>
        </motion.div>

        {/* Process Steps - Compact horizontal cards */}
        <div className="space-y-4">
          {processSteps.map((step, index) => {
            const isHovered = hoveredStep === index;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -100 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{
                  duration: 1,
                  delay: 0.6 + index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onMouseEnter={() => setHoveredStep(index)}
                onMouseLeave={() => setHoveredStep(null)}
                whileHover={{
                  x: 10,
                  transition: { duration: 0.3, ease: "backOut" },
                }}
                className="relative bg-[var(--ontra-light-gray)] hover:bg-[var(--ontra-off-white)] border-l-[5px] border-[var(--ontra-orange)] hover:border-[var(--ontra-yellow)] transition-all cursor-pointer overflow-hidden shadow-lg hover:shadow-2xl group"
              >
                {/* Animated progress bar on top */}
                <motion.div
                  animate={{
                    scaleX: isHovered ? 1 : 0,
                  }}
                  transition={{ duration: 0.6, ease: [0.87, 0, 0.13, 1] }}
                  style={{ transformOrigin: "left" }}
                  className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--ontra-orange)] to-[var(--ontra-yellow)] z-10"
                />

                {/* Animated background sweep */}
                <motion.div
                  animate={{
                    x: isHovered ? ["-100%", "100%"] : "-100%",
                  }}
                  transition={{
                    duration: 1,
                    ease: [0.87, 0, 0.13, 1],
                  }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-[var(--ontra-orange)]/10 to-transparent"
                />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-8 lg:p-10 items-center relative z-10">
                  {/* Step Number */}
                  <div className="lg:col-span-2">
                    <motion.div
                      animate={{
                        scale: isHovered ? 1.05 : 1,
                        x: isHovered ? 5 : 0,
                      }}
                      transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
                      className="text-7xl lg:text-8xl text-[var(--ontra-orange)] font-mono leading-none font-bold"
                    >
                      {step.number}
                    </motion.div>
                  </div>

                  {/* Title and Description */}
                  <div className="lg:col-span-6 space-y-3">
                    <motion.h3
                      animate={{
                        x: isHovered ? 8 : 0,
                        color: isHovered ? "var(--ontra-orange)" : "var(--ontra-black)",
                      }}
                      transition={{ duration: 0.3 }}
                      className="text-2xl lg:text-3xl font-semibold"
                    >
                      {step.title}
                    </motion.h3>
                    <motion.p
                      animate={{
                        opacity: isHovered ? 1 : 0.8,
                      }}
                      className="text-base lg:text-lg text-[var(--ontra-black)]/70 leading-relaxed"
                    >
                      {step.description}
                    </motion.p>
                  </div>

                  {/* Highlights */}
                  <div className="lg:col-span-4 space-y-2">
                    {step.highlights.map((highlight, hIndex) => (
                      <motion.div
                        key={hIndex}
                        initial={{ opacity: 0, x: 20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{
                          duration: 0.5,
                          delay: 0.8 + index * 0.12 + hIndex * 0.08,
                        }}
                        whileHover={{ x: 8 }}
                        className="flex items-center gap-3 text-[var(--ontra-black)]/70 group-hover:text-[var(--ontra-black)] transition-colors"
                      >
                        <motion.div
                          animate={{
                            scale: isHovered ? [1, 1.3, 1] : 1,
                          }}
                          transition={{
                            duration: 0.6,
                            repeat: isHovered ? Infinity : 0,
                            repeatDelay: 1,
                          }}
                        >
                          <CheckCircle2 className="w-4 h-4 text-[var(--ontra-orange)]" />
                        </motion.div>
                        <span className="text-sm font-mono">{highlight}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Arrow connector to next step */}
                {index < processSteps.length - 1 && (
                  <motion.div
                    animate={{
                      y: [0, 8, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: index * 0.3,
                    }}
                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 z-20"
                  >
                    <ArrowRight className="w-6 h-6 text-[var(--ontra-orange)] rotate-90" />
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Bottom statement */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, delay: 2 }}
          className="mt-20 text-center"
        >
          <motion.p
            style={{ opacity }}
            className="text-2xl lg:text-3xl text-[var(--ontra-black)]/70 leading-relaxed max-w-4xl mx-auto"
          >
            From lab to last mile,{" "}
            <span className="text-[var(--ontra-orange)] font-semibold">
              we're committed to excellence at every stage
            </span>{" "}
            of the healthcare journey.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}