import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef, useState } from "react";
import { ChevronDown, ArrowRight } from "lucide-react";

const capabilities = [
  {
    title: "Veterinary Healthcare Solutions",
    description:
      "Delivering science-backed veterinary solutions for livestock that enhance animal health, boost productivity, and empower farmers. From preventive care to therapeutic interventions across immunity, mastitis, metabolic disorders, fertility, and anthelmintic resistance—strengthening the rural economy through improved income and sustainable livelihoods.",
  },
  {
    title: "AI Field Decision Intelligence",
    description:
      "Transform voice into strategy. Our flagship AI product converts unstructured field feedback into structured strategic intelligence. Surface revenue risks, competitive threats, and launch insights in real-time—empowering marketing directors and commercial teams with actionable field intelligence.",
  },
  {
    title: "Therapeutic Solutions",
    description:
      "Developing pharmaceutical products across multiple therapeutic areas including cardiology, neurology, oncology, and chronic disease management. Our formulations combine scientific rigor with patient-centric design.",
  },
  {
    title: "Healthcare Access",
    description:
      "Building distribution networks and affordability programs that ensure our medicines reach every patient who needs them. We operate at the intersection of innovation and accessibility.",
  },
  {
    title: "Clinical Development",
    description:
      "Conducting rigorous clinical trials and research programs that meet global standards while addressing local healthcare needs. Evidence-based medicine is at the core of everything we do.",
  },
];

export function Capabilities() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section ref={ref} className="bg-[var(--ontra-light-gray)] py-32 lg:py-40">
      <div className="mx-auto max-w-[1440px] px-20">
        {/* Split Headline */}
        <div className="grid grid-cols-12 gap-6 mb-24">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="col-span-12 lg:col-span-6"
          >
            <h2 className="text-7xl lg:text-8xl tracking-tight text-[var(--ontra-black)]">
              Our
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="col-span-12 lg:col-span-6"
          >
            <h2 className="text-7xl lg:text-8xl tracking-tight text-[var(--ontra-black)] lg:text-right">
              Capabilities
            </h2>
          </motion.div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: Image Panel */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="aspect-[4/5] w-full overflow-hidden bg-white">
              <img
                src="https://images.unsplash.com/photo-1576670159805-622729b5b9eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaGFybWFjZXV0aWNhbCUyMGxhYm9yYXRvcnklMjByZXNlYXJjaHxlbnwxfHx8fDE3NzEzMTQ0NTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Pharmaceutical Research"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* Right: Accordion List */}
          <div className="lg:col-span-7">
            <div className="space-y-4">
              {capabilities.map((capability, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  className="border-b border-[var(--ontra-black)]/20"
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="w-full py-6 flex items-center justify-between text-left group"
                  >
                    <span className="text-2xl lg:text-3xl text-[var(--ontra-black)] group-hover:text-[var(--ontra-orange)] transition-colors">
                      {capability.title}
                    </span>
                    <ChevronDown
                      className={`w-6 h-6 text-[var(--ontra-black)] transition-transform ${
                        openIndex === index ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <motion.div
                    initial={false}
                    animate={{
                      height: openIndex === index ? "auto" : 0,
                      opacity: openIndex === index ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-6 text-lg text-[var(--ontra-black)]/70 leading-relaxed">
                      {capability.description}
                    </p>
                  </motion.div>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1 }}
              className="mt-12"
            >
              <button className="group flex items-center gap-3 bg-[var(--ontra-orange)] text-white px-8 py-4 hover:bg-[var(--ontra-yellow)] hover:text-[var(--ontra-black)] transition-all">
                <span className="text-sm tracking-[0.15em] uppercase font-mono">
                  View Capabilities
                </span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}