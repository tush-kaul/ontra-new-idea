import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Building2, Users, TrendingUp, Award } from "lucide-react";

const values = [
  {
    icon: Building2,
    title: "Builders at Heart",
    description: "Products, systems, teams, and long-term value",
  },
  {
    icon: Users,
    title: "Patient-First",
    description: "Real-world needs drive our innovation",
  },
  {
    icon: TrendingUp,
    title: "Science Driven",
    description: "Evidence-based solutions with measurable impact",
  },
  {
    icon: Award,
    title: "Accountability",
    description: "Transparent, ethical, and responsible",
  },
];

export function WhoWeAre() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const y1 = useTransform(smoothProgress, [0, 1], [150, -150]);
  const y2 = useTransform(smoothProgress, [0, 1], [-100, 100]);
  const opacity = useTransform(smoothProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0.5]);
  const scale = useTransform(smoothProgress, [0, 0.5, 1], [0.95, 1, 0.95]);

  return (
    <section ref={ref} className="bg-[var(--ontra-off-white)] py-32 lg:py-40 relative overflow-hidden" style={{ position: 'relative' }}>
      {/* Animated backgrounds */}
      <motion.div
        style={{ y: y1 }}
        className="absolute top-0 left-0 w-[700px] h-[700px] bg-[var(--ontra-orange)]/5 rounded-full blur-[100px]"
      />
      <motion.div
        style={{ y: y2 }}
        className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[var(--ontra-yellow)]/5 rounded-full blur-[100px]"
      />

      <div className="mx-auto max-w-[1440px] px-20 relative z-10">
        {/* Section Label */}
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
            className="w-32 h-1 bg-gradient-to-r from-[var(--ontra-orange)] to-[var(--ontra-yellow)] mb-8"
          />

          <motion.p
            initial={{ opacity: 0, x: -60, filter: "blur(8px)" }}
            animate={isInView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="text-xs tracking-[0.3em] uppercase font-mono text-[var(--ontra-orange)] mb-6"
          >
            Who We Are
          </motion.p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-24">
          {/* Left: Main statement */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.4, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-10"
          >
            <motion.h2
              style={{ scale }}
              className="text-5xl lg:text-7xl text-[var(--ontra-black)] leading-[1.1] font-bold"
            >
              {["Ontra Labs is a", "new-age healthcare", "and pharmaceutical", "company"].map((line, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 80, rotateX: 45 }}
                  animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                  transition={{
                    duration: 1,
                    delay: 0.6 + i * 0.15,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {line}
                </motion.span>
              ))}
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
              transition={{ duration: 1.2, delay: 1.2, ease: [0.87, 0, 0.13, 1] }}
              style={{ transformOrigin: "left" }}
              className="border-l-[5px] border-[var(--ontra-orange)] pl-8 space-y-6"
            >
              <motion.p
                initial={{ opacity: 0, x: -40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 1, delay: 1.4 }}
                className="text-xl text-[var(--ontra-black)]/80 leading-relaxed"
              >
                We are focused on building trusted solutions across therapeutic and care 
                segments. We operate at the intersection of{" "}
                <span className="text-[var(--ontra-orange)] font-semibold">
                  science, access, and accountability
                </span>
                —where innovation meets real-world needs.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, x: -40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 1, delay: 1.6 }}
                className="text-xl text-[var(--ontra-black)]/80 leading-relaxed"
              >
                We are builders at heart. Builders of{" "}
                <span className="text-[var(--ontra-orange)] font-semibold">
                  products, systems, teams, and long-term value
                </span>
                .
              </motion.p>
            </motion.div>
          </motion.div>

          {/* Right: Values grid */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.4, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-2 gap-6"
          >
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 60, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                  transition={{
                    duration: 0.8,
                    delay: 0.8 + index * 0.15,
                    ease: [0.34, 1.56, 0.64, 1],
                  }}
                  whileHover={{
                    y: -10,
                    scale: 1.05,
                    transition: { duration: 0.3 },
                  }}
                  className="bg-white p-8 border-t-4 border-[var(--ontra-orange)] shadow-lg hover:shadow-2xl transition-shadow relative overflow-hidden group"
                >
                  {/* Hover gradient */}
                  <motion.div
                    initial={{ x: "-100%" }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.5, ease: [0.87, 0, 0.13, 1] }}
                    className="absolute inset-0 bg-gradient-to-br from-[var(--ontra-orange)]/5 to-transparent"
                  />

                  <div className="relative z-10">
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      className="mb-4"
                    >
                      <Icon className="w-10 h-10 text-[var(--ontra-orange)]" />
                    </motion.div>
                    <h4 className="text-lg font-semibold text-[var(--ontra-black)] mb-2">
                      {value.title}
                    </h4>
                    <p className="text-sm text-[var(--ontra-black)]/70 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Tagline - Large statement */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.4, delay: 1.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          {/* Decorative top line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 2, delay: 2, ease: [0.87, 0, 0.13, 1] }}
            style={{ transformOrigin: "center" }}
            className="absolute top-0 left-1/4 right-1/4 h-[3px] bg-gradient-to-r from-transparent via-[var(--ontra-orange)] to-transparent mb-16"
          />

          <div className="pt-20 text-center">
            <motion.p
              style={{ opacity, scale }}
              className="text-4xl lg:text-6xl text-[var(--ontra-black)] leading-[1.3] font-light max-w-5xl mx-auto"
            >
              {[
                "Science with intent.",
                "Healthcare with impact.",
              ].map((line, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
                  animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
                  transition={{
                    duration: 1.2,
                    delay: 2.2 + i * 0.2,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block mb-4"
                >
                  {line}
                </motion.span>
              ))}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 2.6 }}
              className="text-xl text-[var(--ontra-black)]/70 mt-8 max-w-4xl mx-auto leading-relaxed"
            >
              At Ontra Labs, every idea, every action, and every dose is driven by one 
              purpose—creating measurable impact that lasts beyond prescriptions.
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
