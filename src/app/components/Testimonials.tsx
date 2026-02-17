import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef, useState } from "react";

const testimonials = [
  {
    quote:
      "The veterinary solutions from Ontra Labs transformed our dairy cooperative's productivity. Mastitis cases dropped by 60% in six months, and our farmers saw immediate income improvements. Science-backed products that actually work in the field.",
    author: "Rajesh Patel, Cooperative Director",
    client: "Maharashtra Dairy Farmers Association",
  },
  {
    quote:
      "The AI Field Intelligence platform gave us visibility we never had before. We identified revenue risks across three territories within the first month—issues that would have cost us millions. It's like having a strategic analyst in every field conversation.",
    author: "Priya Menon, Marketing Director",
    client: "Leading Pharma Company",
  },
  {
    quote:
      "Ontra Labs doesn't just supply medicines—they build systems, train our teams, and stay committed through every phase. Their clinical rigor and patient-centric approach set them apart from any pharmaceutical partner we've worked with.",
    author: "Dr. James Mitchell, Chief Medical Officer",
    client: "Regional Healthcare Network",
  },
];

export function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section ref={ref} className="bg-white py-32 lg:py-40">
      <div className="mx-auto max-w-[1440px] px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left: Client Name + Navigation */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <h3 className="text-6xl lg:text-7xl tracking-tight text-[var(--ontra-black)] mb-12">
                {testimonials[activeIndex].client}
              </h3>

              {/* Vertical Stepper Navigation */}
              <div className="flex items-start gap-6">
                <div className="flex flex-col gap-4">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveIndex(index)}
                      className="relative flex items-center gap-4 group"
                    >
                      <div
                        className={`w-3 h-3 rounded-full transition-all ${
                          activeIndex === index
                            ? "bg-[var(--ontra-orange)] scale-125"
                            : "bg-[var(--ontra-black)]/30 hover:bg-[var(--ontra-black)]/50"
                        }`}
                      />
                      <span
                        className={`text-2xl font-mono transition-opacity ${
                          activeIndex === index
                            ? "opacity-100 text-[var(--ontra-orange)]"
                            : "opacity-40 text-[var(--ontra-black)]"
                        }`}
                      >
                        0{index + 1}
                      </span>
                      {activeIndex === index && (
                        <motion.div
                          layoutId="activeIndicator"
                          className="absolute left-0 w-3 h-3 rounded-full bg-[var(--ontra-orange)] blur-sm"
                        />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Quote Block */}
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="bg-[var(--ontra-black)] p-10 lg:p-16 border-l-4 border-[var(--ontra-yellow)]">
              <blockquote className="text-2xl lg:text-3xl text-[var(--ontra-off-white)] leading-relaxed mb-8">
                "{testimonials[activeIndex].quote}"
              </blockquote>
              <cite className="not-italic text-lg text-[var(--ontra-orange)]">
                — {testimonials[activeIndex].author}
              </cite>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}