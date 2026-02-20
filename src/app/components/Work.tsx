import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef, useState } from "react";
import { ArrowUpRight, ArrowRight } from "lucide-react";

const projects = [
  {
    title: "Rural Veterinary Access Program",
    category: "Veterinary Healthcare",
    image:
      "https://images.unsplash.com/photo-1597317319427-8fe74703a940?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaXZlc3RvY2slMjBjYXR0bGUlMjBmYXJtJTIwdmV0ZXJpbmFyeXxlbnwxfHx8fDE3NzEzMjc3OTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    title: "AI-Powered Field Intelligence Platform",
    category: "Digital Innovation",
    image:
      "https://images.unsplash.com/photo-1763718528755-4bca23f82ac3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBSSUyMHRlY2hub2xvZ3klMjBkYXNoYm9hcmQlMjBhbmFseXRpY3N8ZW58MXx8fHwxNzcxMzI3Nzk5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    title: "Dairy Farmer Health Initiative",
    category: "Veterinary Healthcare",
    image:
      "https://images.unsplash.com/photo-1748955868561-cf74f93b1e71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYWlyeSUyMGZhcm0lMjBjb3clMjBoZWFsdGh8ZW58MXx8fHwxNzcxMzI3Nzk5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    title: "Cardiovascular Care Program",
    category: "Therapeutic Solutions",
    image:
      "https://images.unsplash.com/photo-1758691463610-3c2ecf5fb3fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwbWVkaWNhbCUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzcxMjQ1NzUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    title: "Oncology Research Partnership",
    category: "Clinical Development",
    image:
      "https://images.unsplash.com/photo-1576670159805-622729b5b9eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaGFybWFjZXV0aWNhbCUyMGxhYm9yYXRvcnklMjByZXNlYXJjaHxlbnwxfHx8fDE3NzEzMTQ0NTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    title: "Chronic Disease Management Platform",
    category: "Care Delivery Systems",
    image:
      "https://images.unsplash.com/photo-1646392206581-2527b1cae5cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2luZSUyMHBpbGxzJTIwcHJlc2NyaXB0aW9ufGVufDF8fHx8MTc3MTI1NTYxMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
];

export function Work() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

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
            Most Recent Work
          </h2>
        </motion.div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="group cursor-pointer"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/5] overflow-hidden mb-4 bg-white">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-[var(--ontra-orange)]/60 to-[var(--ontra-yellow)]/40 z-10"
                  initial={{ opacity: 0.7 }}
                  animate={{ opacity: hoveredIndex === index ? 0 : 0.7 }}
                  transition={{ duration: 0.4 }}
                />
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover"
                  loading="lazy"
                  animate={{
                    scale: hoveredIndex === index ? 1.05 : 1,
                  }}
                  transition={{ duration: 0.6 }}
                />
                <div className="absolute top-6 right-6 z-20">
                  <motion.div
                    animate={{
                      scale: hoveredIndex === index ? 1.1 : 1,
                      rotate: hoveredIndex === index ? 45 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <ArrowUpRight className="w-8 h-8 text-white" />
                  </motion.div>
                </div>
              </div>

              {/* Project Info */}
              <div>
                <p className="text-xs tracking-[0.2em] uppercase font-mono text-[var(--ontra-orange)] mb-2">
                  {project.category}
                </p>
                <h3 className="text-xl lg:text-2xl text-[var(--ontra-black)] leading-tight group-hover:text-[var(--ontra-orange)] transition-colors">
                  {project.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <button className="group flex items-center gap-3 border-2 border-[var(--ontra-black)] text-[var(--ontra-black)] px-8 py-4 hover:bg-[var(--ontra-black)] hover:text-white transition-all">
            <span className="text-sm tracking-[0.15em] uppercase font-mono">
              View All Work
            </span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}