import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { useInView } from "motion/react";
import { useRef, useState } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const productCategories = [
  {
    category: "Low Immunity & Viral Diseases",
    products: ["BOVINIX® LIQ", "MECOACT® GEL"],
    color: "orange",
  },
  {
    category: "Mastitis & Poor Udder Health",
    products: ["MEGFLAM® INJ+BOLUS", "UDRAMAX® LIQ"],
    color: "yellow",
  },
  {
    category: "Metabolic Disorders",
    subtitle: "(Milk Fever, Ketosis, Fatty Liver)",
    products: ["CHOLIV® LIQ / BOLUS", "LACTORIS® GEL"],
    color: "orange",
  },
  {
    category: "Infertility & Reproductive Diseases",
    products: ["HEATON® KIT", "PHOSFOLIFE® GEL"],
    color: "yellow",
  },
  {
    category: "Anthelmintic Resistance",
    products: ["IVERAL-F®", "IVERAL-AB® BOLUS/ SUSP"],
    color: "orange",
  },
];

const formulations = [
  "Oral Gels",
  "Oral Liquid",
  "Powders",
  "Injectables",
  "Bolus",
];

export function VeterinarySolutions() {
  const ref = useRef(null);
  const imageRef = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Advanced parallax scroll effects with spring physics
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
  const y2 = useTransform(smoothProgress, [0, 1], [-100, 100]);
  const opacity = useTransform(smoothProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0.3]);
  const scale = useTransform(smoothProgress, [0, 0.3, 0.7, 1], [0.85, 1, 1, 0.95]);
  const rotateX = useTransform(smoothProgress, [0, 0.5, 1], [15, 0, -15]);
  const imageScale = useTransform(smoothProgress, [0, 0.5, 1], [1.2, 1, 1.1]);

  return (
    <section ref={ref} className="bg-[var(--ontra-black)] py-32 lg:py-40 relative overflow-hidden" style={{ position: 'relative' }}>
      {/* Animated Background Elements with liquid motion */}
      <motion.div
        style={{ y: y1, scale: smoothProgress }}
        className="absolute top-0 right-0 w-[800px] h-[800px] bg-[var(--ontra-orange)]/10 rounded-full blur-[120px]"
      />
      <motion.div
        style={{ y: y2 }}
        className="absolute bottom-0 left-0 w-[700px] h-[700px] bg-[var(--ontra-yellow)]/10 rounded-full blur-[100px]"
      />
      
      {/* Animated Grid Pattern */}
      <motion.div 
        style={{ opacity: useTransform(smoothProgress, [0, 0.5, 1], [0.03, 0.05, 0.03]) }}
        className="absolute inset-0"
      >
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, var(--ontra-orange) 1px, transparent 0)`,
          backgroundSize: '50px 50px'
        }} />
      </motion.div>

      <div className="mx-auto max-w-[1440px] px-20 relative z-10">
        {/* Section Header with advanced text reveals */}
        <motion.div className="mb-20 relative">
          {/* Decorative line animation */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={isInView ? { scaleX: 1, opacity: 1 } : {}}
            transition={{ duration: 1.5, delay: 0.1, ease: [0.87, 0, 0.13, 1] }}
            style={{ transformOrigin: "left" }}
            className="absolute -left-20 top-8 w-16 h-[2px] bg-gradient-to-r from-[var(--ontra-orange)] to-transparent"
          />

          <motion.p
            initial={{ opacity: 0, x: -80, filter: "blur(10px)" }}
            animate={isInView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-xs tracking-[0.3em] uppercase font-mono text-[var(--ontra-yellow)] mb-6"
          >
            Veterinary Healthcare
          </motion.p>
          
          <div className="overflow-hidden">
            <motion.h2
              initial={{ opacity: 0, y: 100 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="text-6xl lg:text-8xl text-[var(--ontra-off-white)] mb-8 leading-[0.95]"
            >
              <motion.span
                initial={{ opacity: 0, y: 80, rotateX: 90 }}
                animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block"
                style={{ transformStyle: "preserve-3d" }}
              >
                Empowering Farmers,
              </motion.span>
              <br />
              <motion.span
                initial={{ opacity: 0, y: 80, rotateX: 90 }}
                animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                transition={{ duration: 1, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block"
                style={{ transformStyle: "preserve-3d" }}
              >
                Strengthening Rural Economy
              </motion.span>
            </motion.h2>
          </div>
          
          <motion.p
            initial={{ opacity: 0, y: 40, filter: "blur(5px)" }}
            animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 1, delay: 0.9 }}
            className="text-2xl text-[var(--ontra-off-white)]/80 max-w-4xl leading-relaxed"
          >
            Science-backed veterinary solutions for livestock that enhance animal health,
            boost productivity, and create sustainable livelihoods.
          </motion.p>

          {/* Floating number decoration */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? { opacity: 0.05, scale: 1 } : {}}
            transition={{ duration: 1.5, delay: 1, ease: [0.34, 1.56, 0.64, 1] }}
            className="absolute -right-10 -top-10 text-[200px] font-bold text-[var(--ontra-orange)] leading-none select-none pointer-events-none"
          >
            01
          </motion.div>
        </motion.div>

        {/* Two Column Layout with sophisticated animations */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
          {/* Left: Image with complex reveal */}
          <motion.div
            ref={imageRef}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-5 relative"
          >
            <motion.div
              style={{ scale, rotateX }}
              className="aspect-[4/5] w-full overflow-hidden bg-[var(--ontra-orange)]/10 relative group"
            >
              {/* Multi-layer reveal animation */}
              <motion.div
                initial={{ scaleY: 1 }}
                animate={isInView ? { scaleY: 0 } : {}}
                transition={{ duration: 1.4, delay: 0.6, ease: [0.87, 0, 0.13, 1] }}
                style={{ transformOrigin: "bottom" }}
                className="absolute inset-0 z-30 bg-[var(--ontra-orange)]"
              />
              <motion.div
                initial={{ scaleY: 1 }}
                animate={isInView ? { scaleY: 0 } : {}}
                transition={{ duration: 1.2, delay: 0.8, ease: [0.87, 0, 0.13, 1] }}
                style={{ transformOrigin: "bottom" }}
                className="absolute inset-0 z-20 bg-[var(--ontra-yellow)]"
              />
              <motion.div
                initial={{ scaleY: 1 }}
                animate={isInView ? { scaleY: 0 } : {}}
                transition={{ duration: 1, delay: 1, ease: [0.87, 0, 0.13, 1] }}
                style={{ transformOrigin: "bottom" }}
                className="absolute inset-0 z-10 bg-[var(--ontra-black)]"
              />

              <motion.div
                style={{ scale: imageScale }}
                className="h-full w-full"
              >
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1708615485469-88c00d3fbfa2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYWlyeSUyMGNhdHRsZSUyMG1pbGslMjBpbmRpYXxlbnwxfHx8fDE3NzEzMjgzNjl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Indian Dairy Cattle Healthcare"
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-[1500ms]"
                  loading="lazy"
                />
              </motion.div>

              {/* Gradient overlay on hover */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0 bg-gradient-to-t from-[var(--ontra-orange)]/60 via-transparent to-transparent"
              />
              
              {/* Animated corner brackets */}
              <motion.div
                initial={{ width: 0, height: 0 }}
                animate={isInView ? { width: "80px", height: "80px" } : {}}
                transition={{ duration: 1, delay: 1.8, ease: [0.34, 1.56, 0.64, 1] }}
                className="absolute top-0 left-0 border-t-[3px] border-l-[3px] border-[var(--ontra-yellow)]"
              />
              <motion.div
                initial={{ width: 0, height: 0 }}
                animate={isInView ? { width: "80px", height: "80px" } : {}}
                transition={{ duration: 1, delay: 2, ease: [0.34, 1.56, 0.64, 1] }}
                className="absolute bottom-0 right-0 border-b-[3px] border-r-[3px] border-[var(--ontra-yellow)]"
              />
            </motion.div>

            {/* Floating stats card */}
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.8 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 2.2, ease: [0.34, 1.56, 0.64, 1] }}
              className="absolute -bottom-8 -right-8 bg-[var(--ontra-off-white)] p-6 shadow-2xl border-l-4 border-[var(--ontra-orange)]"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ duration: 1, delay: 2.5, ease: "backOut" }}
                className="text-4xl font-bold text-[var(--ontra-orange)] mb-1"
              >
                5+
              </motion.div>
              <div className="text-xs tracking-wider uppercase text-[var(--ontra-black)]/70 font-mono">
                Product Categories
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Formulations with premium animations */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.2, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 1, delay: 0.8, ease: [0.87, 0, 0.13, 1] }}
              style={{ transformOrigin: "left" }}
              className="w-24 h-1 bg-gradient-to-r from-[var(--ontra-orange)] to-[var(--ontra-yellow)] mb-8"
            />

            <motion.h3
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1 }}
              className="text-4xl lg:text-5xl text-[var(--ontra-off-white)] mb-6 leading-tight"
            >
              Preventive & Therapeutic Care
            </motion.h3>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="text-xl text-[var(--ontra-off-white)]/70 mb-10 leading-relaxed"
            >
              Comprehensive formulation portfolio designed for ease of administration
              and maximum efficacy:
            </motion.p>
            
            <div className="flex flex-wrap gap-4">
              {formulations.map((form, index) => (
                <motion.div
                  key={form}
                  initial={{ opacity: 0, scale: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.8,
                    delay: 1.3 + index * 0.1,
                    ease: [0.34, 1.56, 0.64, 1],
                  }}
                  whileHover={{
                    scale: 1.08,
                    y: -8,
                    transition: { duration: 0.3, ease: "backOut" },
                  }}
                  className="relative px-8 py-4 border-2 border-[var(--ontra-orange)] text-[var(--ontra-off-white)] hover:bg-[var(--ontra-orange)] hover:text-white hover:shadow-[0_10px_40px_rgba(255,123,61,0.4)] transition-all cursor-pointer overflow-hidden group"
                >
                  {/* Slide-in background on hover */}
                  <motion.div
                    initial={{ x: "-100%" }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.4, ease: [0.87, 0, 0.13, 1] }}
                    className="absolute inset-0 bg-[var(--ontra-orange)] -z-10"
                  />
                  <span className="text-sm tracking-[0.12em] uppercase font-mono relative z-10">
                    {form}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Product Categories Grid with premium stagger */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          {productCategories.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 100, rotateX: 45, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, rotateX: 0, scale: 1 } : {}}
              transition={{
                duration: 1,
                delay: 1.6 + index * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              whileHover={{ 
                y: -12, 
                scale: 1.02,
                transition: { duration: 0.4, ease: [0.34, 1.56, 0.64, 1] } 
              }}
              className="group relative bg-[var(--ontra-light-gray)] p-8 hover:bg-[var(--ontra-off-white)] transition-all border-l-4 border-[var(--ontra-orange)] hover:border-[var(--ontra-yellow)] cursor-pointer overflow-hidden shadow-lg hover:shadow-2xl"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Animated gradient sweep on hover */}
              <motion.div
                animate={{
                  x: hoveredIndex === index ? ["-100%", "200%"] : "-100%",
                }}
                transition={{
                  duration: 1.2,
                  ease: [0.87, 0, 0.13, 1],
                }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-[var(--ontra-orange)]/20 to-transparent z-0"
              />

              <div className="relative z-10">
                <motion.h4
                  animate={{
                    x: hoveredIndex === index ? 8 : 0,
                  }}
                  transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
                  className="text-xl text-[var(--ontra-black)] mb-2 font-semibold"
                >
                  {item.category}
                </motion.h4>
                {item.subtitle && (
                  <p className="text-sm text-[var(--ontra-black)]/60 mb-4 italic">
                    {item.subtitle}
                  </p>
                )}
                <div className="space-y-3 mt-5">
                  {item.products.map((product, pIndex) => (
                    <motion.div
                      key={pIndex}
                      initial={{ opacity: 0, x: -30 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{
                        duration: 0.6,
                        delay: 1.8 + index * 0.12 + pIndex * 0.08,
                      }}
                      whileHover={{ x: 8 }}
                      className="flex items-center gap-3 text-[var(--ontra-black)]/80"
                    >
                      <motion.div
                        animate={{
                          scale: hoveredIndex === index ? [1, 1.6, 1] : 1,
                        }}
                        transition={{ 
                          duration: 0.6, 
                          repeat: hoveredIndex === index ? Infinity : 0, 
                          repeatDelay: 0.8 
                        }}
                        className={`w-2 h-2 rounded-full ${
                          item.color === "orange"
                            ? "bg-[var(--ontra-orange)]"
                            : "bg-[var(--ontra-yellow)]"
                        }`}
                      />
                      <span className="text-sm font-mono">{product}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Large background number */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{
                  opacity: hoveredIndex === index ? 0.15 : 0,
                  scale: hoveredIndex === index ? 1 : 0.5,
                  rotate: hoveredIndex === index ? 0 : -10,
                }}
                transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
                className="absolute top-4 right-4 text-9xl font-bold text-[var(--ontra-black)] leading-none"
              >
                {String(index + 1).padStart(2, "0")}
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Impact Statement with sophisticated reveal */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 2.5 }}
          className="border-t border-[var(--ontra-orange)]/30 pt-20 text-center relative"
        >
          {/* Animated border line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 2, delay: 2.6, ease: [0.87, 0, 0.13, 1] }}
            style={{ transformOrigin: "center" }}
            className="absolute top-0 left-1/4 right-1/4 h-[3px] bg-gradient-to-r from-transparent via-[var(--ontra-orange)] to-transparent"
          />

          <motion.p
            style={{ opacity, scale }}
            className="text-3xl lg:text-5xl text-[var(--ontra-off-white)]/90 leading-[1.4] max-w-5xl mx-auto font-light"
          >
            {[
              "Strengthening the rural economy",
              "through improved animal health,",
              "enhanced productivity, and sustainable",
              "livelihoods for farmers across the region.",
            ].map((line, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
                animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
                transition={{ 
                  duration: 1, 
                  delay: 2.8 + i * 0.15,
                  ease: [0.22, 1, 0.36, 1]
                }}
                className="block"
              >
                {line}
              </motion.span>
            ))}
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}