import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";

export function Insights() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="bg-[var(--ontra-light-gray)] py-32 lg:py-40">
      <div className="mx-auto max-w-[1440px] px-20">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-6xl lg:text-7xl tracking-tight text-[var(--ontra-black)]">
            Latest Insights
          </h2>
        </motion.div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left: Featured Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="aspect-[4/5] w-full overflow-hidden bg-white">
              <img
                src="https://images.unsplash.com/photo-1738778344503-f6e0df318895?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwcmVzZWFyY2glMjBtaWNyb3Njb3BlfGVufDF8fHx8MTc3MTMyNjU2NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Medical Research"
                className="h-full w-full object-cover hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* Right: Content Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col justify-center"
          >
            <div className="bg-[var(--ontra-black)] p-10 lg:p-12 h-full flex flex-col justify-between border-l-4 border-[var(--ontra-orange)]">
              <div>
                <p className="text-xs tracking-[0.2em] uppercase font-mono text-[var(--ontra-yellow)] mb-6">
                  Featured Article
                </p>
                <h3 className="text-3xl lg:text-4xl text-[var(--ontra-off-white)] mb-6 leading-tight">
                  Building Healthcare Systems That Scale: From Lab to Last Mile
                </h3>
                <p className="text-lg text-[var(--ontra-off-white)]/80 leading-relaxed mb-8">
                  A deep dive into how pharmaceutical companies can bridge the gap between clinical excellence and accessible care—combining regulatory compliance, supply chain resilience, and patient-first design.
                </p>
              </div>

              <button className="group flex items-center gap-3 text-[var(--ontra-orange)] hover:text-[var(--ontra-yellow)] transition-colors self-start">
                <span className="text-sm tracking-[0.15em] uppercase font-mono">
                  Read More
                </span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Additional Articles */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {[
            {
              title: "AI in Pharma Field Intelligence: Turning Voice into Competitive Advantage",
              date: "February 10, 2026",
            },
            {
              title: "Veterinary Healthcare Economics: How Animal Health Transforms Rural Livelihoods",
              date: "February 3, 2026",
            },
            {
              title: "The Future of Affordable Medicine: Innovation Without Compromise",
              date: "January 28, 2026",
            },
          ].map((article, index) => (
            <div
              key={index}
              className="border-t-2 border-[var(--ontra-orange)] pt-6 group cursor-pointer"
            >
              <p className="text-xs tracking-[0.2em] uppercase font-mono text-[var(--ontra-black)]/60 mb-3">
                {article.date}
              </p>
              <h4 className="text-xl text-[var(--ontra-black)] group-hover:text-[var(--ontra-orange)] transition-colors leading-tight">
                {article.title}
              </h4>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}