import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";

export function Intro() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section
      ref={ref}
      className="relative bg-[var(--ontra-black)] overflow-hidden"
    >
      {/* Main Content */}
      <div className="mx-auto max-w-[1440px] px-20 py-32 lg:py-40">
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-4xl lg:text-6xl text-[var(--ontra-off-white)] leading-[1.2] max-w-5xl"
        >
          At Ontra Labs, every idea, every action, and every dose is driven by one purpose—creating measurable impact that lasts beyond prescriptions.
        </motion.p>
      </div>

      {/* Geometric Stepped Transition */}
      <div className="relative h-24">
        <div className="absolute inset-0 bg-[var(--ontra-black)]" />
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            className="w-full"
            viewBox="0 0 1440 96"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
          >
            <path
              d="M0 96V32L120 32V64L240 64V32L360 32V96L480 96V16L600 16V48L720 48V16L840 16V64L960 64V32L1080 32V96L1200 96V48L1320 48V96H1440V0H0V96Z"
              fill="var(--ontra-light-gray)"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}