import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { useInView } from "motion/react";
import { useRef, useState, useEffect } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { TrendingUp, AlertTriangle, Target, Rocket, ArrowRight, Zap, Activity } from "lucide-react";

const capabilities = [
  {
    icon: TrendingUp,
    title: "Organisational Strengths",
    description: "Identify what's working across territories and replicate success",
    metric: "98%",
    label: "Accuracy",
  },
  {
    icon: AlertTriangle,
    title: "Revenue Risks",
    description: "Surface threats before they impact numbers",
    metric: "24hrs",
    label: "Detection",
  },
  {
    icon: Target,
    title: "Competitive Alerts",
    description: "Detect aggressive schemes and competitor moves in real-time",
    metric: "Real-time",
    label: "Updates",
  },
  {
    icon: Rocket,
    title: "Launch Performance Insights",
    description: "Understand early product traction and market response",
    metric: "360°",
    label: "Coverage",
  },
];

const workflowSteps = [
  {
    step: "01",
    title: "Capture",
    description: "Field teams record voice notes, objections, and observations naturally during their day",
    features: ["Voice Recording", "Image Capture", "Real-time Sync"],
  },
  {
    step: "02",
    title: "Structure",
    description: "AI converts unstructured feedback into categorized, searchable intelligence",
    features: ["NLP Processing", "Auto-categorization", "Smart Tagging"],
  },
  {
    step: "03",
    title: "Act",
    description: "Marketing and leadership teams receive real-time dashboards with actionable insights",
    features: ["Live Dashboards", "Alerts & Notifications", "Predictive Analytics"],
  },
];

export function AIFieldIntelligence() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [activeStep, setActiveStep] = useState(0);

  // Advanced parallax with spring physics
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const y1 = useTransform(smoothProgress, [0, 1], [250, -250]);
  const y2 = useTransform(smoothProgress, [0, 1], [-150, 150]);
  const rotateY = useTransform(smoothProgress, [0, 0.5, 1], [-5, 0, 5]);
  const scale = useTransform(smoothProgress, [0, 0.3, 0.7, 1], [0.9, 1, 1, 0.95]);
  const imageScale = useTransform(smoothProgress, [0, 0.5, 1], [1.15, 1, 1.1]);

  // Auto-cycle through steps
  useEffect(() => {
    if (!isInView) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 3);
    }, 4000);
    return () => clearInterval(interval);
  }, [isInView]);

  return (
    <section 
      ref={ref} 
      className="bg-[var(--ontra-light-gray)] py-32 lg:py-40 relative overflow-hidden" 
      style={{ position: 'relative' }}
    >
      {/* Sophisticated background patterns */}
      <motion.div
        style={{ y: y1 }}
        className="absolute top-0 right-0 w-[900px] h-[900px] bg-gradient-radial from-[var(--ontra-orange)]/15 via-[var(--ontra-orange)]/5 to-transparent blur-[100px]"
      />
      <motion.div
        style={{ y: y2 }}
        className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-gradient-radial from-[var(--ontra-yellow)]/15 via-[var(--ontra-yellow)]/5 to-transparent blur-[100px]"
      />

      {/* Dynamic grid system */}
      <motion.div
        style={{ 
          opacity: useTransform(smoothProgress, [0, 0.5, 1], [0.08, 0.12, 0.08]),
          rotateZ: useTransform(smoothProgress, [0, 1], [0, 2])
        }}
        className="absolute inset-0"
      >
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(to right, var(--ontra-orange) 1px, transparent 1px),
            linear-gradient(to bottom, var(--ontra-orange) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px'
        }} />
      </motion.div>

      {/* Floating geometric elements */}
      <motion.div
        animate={{
          y: [0, -30, 0],
          rotate: [0, 10, 0],
          scale: [1, 1.05, 1],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-32 right-32 w-40 h-40 border-[3px] border-[var(--ontra-yellow)]/40 rotate-45"
      />
      <motion.div
        animate={{
          y: [0, 40, 0],
          rotate: [0, -8, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-48 left-24 w-28 h-28 rounded-full border-[3px] border-[var(--ontra-orange)]/40"
      />

      <div className="mx-auto max-w-[1440px] px-20 relative z-10">
        {/* Section Header with premium reveals */}
        <motion.div className="mb-24 relative">
          {/* Animated accent line */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={isInView ? { scaleX: 1, opacity: 1 } : {}}
            transition={{ duration: 1.8, delay: 0.1, ease: [0.87, 0, 0.13, 1] }}
            style={{ transformOrigin: "left" }}
            className="absolute -left-20 top-12 w-20 h-[3px] bg-gradient-to-r from-[var(--ontra-orange)] via-[var(--ontra-yellow)] to-transparent"
          />

          <motion.p
            initial={{ opacity: 0, x: -100, filter: "blur(12px)" }}
            animate={isInView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 1.4, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-xs tracking-[0.35em] uppercase font-mono text-[var(--ontra-orange)] mb-8 flex items-center gap-3"
          >
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-[var(--ontra-orange)]"
            />
            AI Field Decision Intelligence
          </motion.p>

          <div className="overflow-hidden">
            <motion.h2
              initial={{ opacity: 0, y: 120 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="text-6xl lg:text-9xl text-[var(--ontra-black)] mb-10 leading-[0.9] font-bold"
            >
              {["Transform Voice", "into Strategy"].map((line, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 100, rotateX: 60 }}
                  animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                  transition={{ 
                    duration: 1.2, 
                    delay: 0.5 + i * 0.25,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  className="block"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {line}
                </motion.span>
              ))}
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 50, filter: "blur(8px)" }}
            animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 1.2, delay: 1 }}
            className="text-2xl text-[var(--ontra-black)]/70 max-w-4xl leading-relaxed"
          >
            Our flagship AI product converts unstructured field voice feedback into
            structured strategic intelligence. Every conversation, objection, and field
            observation becomes actionable insight.
          </motion.p>

          {/* Floating badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0, rotate: -10 }}
            animate={isInView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
            transition={{ duration: 1, delay: 1.2, ease: [0.34, 1.56, 0.64, 1] }}
            className="absolute -right-16 top-16 bg-[var(--ontra-orange)] text-white px-6 py-3 rotate-3 shadow-xl"
          >
            <div className="text-xs tracking-[0.2em] uppercase font-mono">Live Now</div>
          </motion.div>
        </motion.div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-28">
          {/* Left: Content with data visualization effect */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.4, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-10"
          >
            {/* Main content block */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.7, ease: [0.87, 0, 0.13, 1] }}
              style={{ transformOrigin: "left" }}
              className="border-l-[5px] border-[var(--ontra-orange)] pl-10 relative"
            >
              {/* Animated pulse on border */}
              <motion.div
                animate={{
                  scaleY: [0, 1, 0],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute left-0 top-0 w-[5px] h-full bg-gradient-to-b from-[var(--ontra-yellow)] to-transparent"
                style={{ transformOrigin: "top" }}
              />

              <motion.h3
                initial={{ opacity: 0, x: -40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 1, delay: 0.9 }}
                className="text-4xl text-[var(--ontra-black)] mb-5 font-semibold"
              >
                From Field to Boardroom
              </motion.h3>
              
              <motion.p
                initial={{ opacity: 0, x: -40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 1, delay: 1.1 }}
                className="text-lg text-[var(--ontra-black)]/70 leading-relaxed"
              >
                Field teams capture nuanced feedback daily—doctor objections, chemist
                concerns, competitive activity. Most of this intelligence is lost in
                reports and spreadsheets. We turn it into strategy.
              </motion.p>
            </motion.div>

            {/* Target Buyers - Premium card */}
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 1.3 }}
              whileHover={{ 
                scale: 1.03, 
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                transition: { duration: 0.3 }
              }}
              className="bg-[var(--ontra-black)] p-10 border-l-[5px] border-[var(--ontra-yellow)] relative overflow-hidden group shadow-2xl"
            >
              {/* Animated scan line */}
              <motion.div
                animate={{
                  x: ["-100%", "200%"],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-transparent via-[var(--ontra-yellow)]/30 to-transparent skew-x-12"
              />

              <div className="relative z-10">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 1.5 }}
                  className="flex items-center gap-3 mb-6"
                >
                  <Zap className="w-5 h-5 text-[var(--ontra-yellow)]" />
                  <p className="text-xs tracking-[0.25em] uppercase font-mono text-[var(--ontra-yellow)]">
                    Target Buyers
                  </p>
                </motion.div>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    "Marketing Directors",
                    "Commercial Excellence Teams",
                    "Business Unit Heads",
                    "Sales Operations Leaders",
                  ].map((buyer, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -40 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.6, delay: 1.6 + index * 0.1 }}
                      whileHover={{ 
                        x: 8, 
                        transition: { duration: 0.2 }
                      }}
                      className="flex items-center gap-3 text-[var(--ontra-off-white)] cursor-pointer group/item"
                    >
                      <motion.div
                        animate={{
                          scale: [1, 1.4, 1],
                          rotate: [0, 180, 360],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          delay: index * 0.5,
                        }}
                        className="w-1.5 h-1.5 bg-[var(--ontra-orange)]"
                        style={{ clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }}
                      />
                      <span className="text-sm group-hover/item:text-[var(--ontra-yellow)] transition-colors">
                        {buyer}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 1.8 }}
              className="grid grid-cols-3 gap-4"
            >
              {[
                { value: "10k+", label: "Field Reports" },
                { value: "500+", label: "Territories" },
                { value: "95%", label: "Satisfaction" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.6, delay: 2 + index * 0.1, ease: "backOut" }}
                  whileHover={{ 
                    scale: 1.05, 
                    y: -5,
                    transition: { duration: 0.2 }
                  }}
                  className="bg-white p-5 text-center border-t-[3px] border-[var(--ontra-orange)] shadow-lg"
                >
                  <div className="text-3xl font-bold text-[var(--ontra-orange)] mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs text-[var(--ontra-black)]/60 uppercase tracking-wider font-mono">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Image with advanced reveal */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.4, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <motion.div
              style={{ scale, rotateY }}
              className="aspect-[4/5] w-full overflow-hidden bg-[var(--ontra-orange)]/10 relative group shadow-2xl"
            >
              {/* Wipe reveal effect */}
              <motion.div
                initial={{ scaleX: 1 }}
                animate={isInView ? { scaleX: 0 } : {}}
                transition={{ duration: 1.6, delay: 0.9, ease: [0.87, 0, 0.13, 1] }}
                style={{ transformOrigin: "right" }}
                className="absolute inset-0 z-30 bg-[var(--ontra-yellow)]"
              />
              <motion.div
                initial={{ scaleX: 1 }}
                animate={isInView ? { scaleX: 0 } : {}}
                transition={{ duration: 1.4, delay: 1.1, ease: [0.87, 0, 0.13, 1] }}
                style={{ transformOrigin: "right" }}
                className="absolute inset-0 z-20 bg-[var(--ontra-orange)]"
              />

              <motion.div
                style={{ scale: imageScale }}
                className="h-full w-full"
              >
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1763718528755-4bca23f82ac3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBSSUyMHRlY2hub2xvZ3klMjBkYXNoYm9hcmQlMjBhbmFseXRpY3N8ZW58MXx8fHwxNzcxMzI3Nzk5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="AI Dashboard Analytics"
                  className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-[2000ms]"
                  loading="lazy"
                />
              </motion.div>

              {/* Gradient overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0 bg-gradient-to-br from-[var(--ontra-orange)]/40 via-transparent to-[var(--ontra-yellow)]/40"
              />

              {/* Corner accents - larger and more prominent */}
              <motion.div
                initial={{ width: 0, height: 0 }}
                animate={isInView ? { width: "100px", height: "100px" } : {}}
                transition={{ duration: 1.2, delay: 2, ease: [0.34, 1.56, 0.64, 1] }}
                className="absolute top-0 left-0 border-t-[4px] border-l-[4px] border-[var(--ontra-orange)]"
              />
              <motion.div
                initial={{ width: 0, height: 0 }}
                animate={isInView ? { width: "100px", height: "100px" } : {}}
                transition={{ duration: 1.2, delay: 2.2, ease: [0.34, 1.56, 0.64, 1] }}
                className="absolute bottom-0 right-0 border-b-[4px] border-r-[4px] border-[var(--ontra-orange)]"
              />
            </motion.div>

            {/* Floating AI badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0, y: 40 }}
              animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 2.4, ease: [0.34, 1.56, 0.64, 1] }}
              className="absolute -bottom-10 -left-10 bg-[var(--ontra-off-white)] p-8 shadow-2xl border-l-[5px] border-[var(--ontra-orange)]"
            >
              <div className="flex items-center gap-4">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                >
                  <Activity className="w-10 h-10 text-[var(--ontra-orange)]" />
                </motion.div>
                <div>
                  <div className="text-3xl font-bold text-[var(--ontra-orange)]">AI-Powered</div>
                  <div className="text-xs tracking-wider uppercase text-[var(--ontra-black)]/70 font-mono">
                    Intelligence
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Key Capabilities - Redesigned grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.2 }}
          className="mb-28"
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1.5, delay: 1.4, ease: [0.87, 0, 0.13, 1] }}
            style={{ transformOrigin: "left" }}
            className="w-32 h-1 bg-gradient-to-r from-[var(--ontra-orange)] to-[var(--ontra-yellow)] mb-10"
          />

          <motion.h3
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 1.6 }}
            className="text-5xl text-[var(--ontra-black)] mb-16 font-bold"
          >
            Key Capabilities
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {capabilities.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 120, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                  transition={{
                    duration: 1.2,
                    delay: 1.7 + index * 0.15,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onMouseEnter={() => setHoveredCard(index)}
                  onMouseLeave={() => setHoveredCard(null)}
                  whileHover={{
                    y: -15,
                    scale: 1.03,
                    transition: { duration: 0.4, ease: [0.34, 1.56, 0.64, 1] },
                  }}
                  className="group relative bg-white p-10 hover:bg-[var(--ontra-black)] transition-all border-t-[5px] border-[var(--ontra-orange)] hover:border-[var(--ontra-yellow)] cursor-pointer overflow-hidden shadow-lg hover:shadow-2xl"
                >
                  {/* Expanding glow on hover */}
                  <motion.div
                    animate={{
                      scale: hoveredCard === index ? 2 : 0,
                      opacity: hoveredCard === index ? 0.2 : 0,
                    }}
                    transition={{ duration: 0.8, ease: [0.87, 0, 0.13, 1] }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-[var(--ontra-orange)] rounded-full blur-3xl"
                  />

                  <div className="relative z-10">
                    {/* Icon with advanced animation */}
                    <motion.div
                      animate={{
                        y: hoveredCard === index ? -5 : 0,
                        scale: hoveredCard === index ? 1.15 : 1,
                      }}
                      transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
                      className="mb-6"
                    >
                      <Icon className="w-12 h-12 text-[var(--ontra-orange)] group-hover:text-[var(--ontra-yellow)] transition-colors" />
                    </motion.div>

                    {/* Metric display */}
                    <motion.div
                      animate={{
                        y: hoveredCard === index ? 0 : 10,
                        opacity: hoveredCard === index ? 1 : 0.7,
                      }}
                      className="mb-4"
                    >
                      <div className="text-4xl font-bold text-[var(--ontra-orange)] group-hover:text-[var(--ontra-yellow)] transition-colors">
                        {item.metric}
                      </div>
                      <div className="text-xs text-[var(--ontra-black)]/60 group-hover:text-[var(--ontra-off-white)]/60 uppercase tracking-wider font-mono">
                        {item.label}
                      </div>
                    </motion.div>

                    <motion.h4
                      animate={{
                        x: hoveredCard === index ? 5 : 0,
                      }}
                      className="text-xl text-[var(--ontra-black)] group-hover:text-[var(--ontra-off-white)] mb-4 font-semibold transition-colors leading-tight"
                    >
                      {item.title}
                    </motion.h4>

                    <motion.p
                      animate={{
                        opacity: hoveredCard === index ? 1 : 0.7,
                      }}
                      className="text-sm text-[var(--ontra-black)]/70 group-hover:text-[var(--ontra-off-white)]/80 leading-relaxed transition-colors"
                    >
                      {item.description}
                    </motion.p>
                  </div>

                  {/* Background number */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{
                      opacity: hoveredCard === index ? 0.1 : 0.05,
                      scale: hoveredCard === index ? 1 : 0.9,
                    }}
                    transition={{ duration: 0.4 }}
                    className="absolute bottom-4 right-4 text-8xl font-bold text-[var(--ontra-black)] group-hover:text-[var(--ontra-off-white)] transition-colors leading-none"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* How It Works - Completely redesigned without negative space */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.4, delay: 2.2 }}
          className="bg-[var(--ontra-black)] p-16 lg:p-20 relative overflow-hidden"
        >
          {/* Animated background pattern */}
          <motion.div
            animate={{
              backgroundPosition: ["0% 0%", "100% 100%"],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: `radial-gradient(circle, var(--ontra-orange) 1px, transparent 1px)`,
              backgroundSize: '30px 30px'
            }}
          />

          {/* Scan line effect */}
          <motion.div
            animate={{
              y: ["-100%", "200%"],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute left-0 w-full h-1 bg-gradient-to-r from-transparent via-[var(--ontra-orange)] to-transparent blur-sm"
          />

          <div className="relative z-10">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.5, delay: 2.4, ease: [0.87, 0, 0.13, 1] }}
              style={{ transformOrigin: "left" }}
              className="w-32 h-1 bg-gradient-to-r from-[var(--ontra-yellow)] to-[var(--ontra-orange)] mb-12"
            />

            <motion.h3
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 2.6 }}
              className="text-5xl lg:text-6xl text-[var(--ontra-off-white)] mb-20 font-bold"
            >
              How It Works
            </motion.h3>

            {/* Workflow steps - full width cards */}
            <div className="space-y-8">
              {workflowSteps.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -80 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 1, delay: 2.8 + index * 0.2, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{
                    scale: 1.02,
                    x: 10,
                    transition: { duration: 0.3 }
                  }}
                  className="relative bg-[var(--ontra-off-white)]/5 backdrop-blur-sm border-l-[6px] border-[var(--ontra-orange)] p-10 lg:p-12 hover:bg-[var(--ontra-off-white)]/10 transition-all cursor-pointer group"
                >
                  {/* Progress bar */}
                  <motion.div
                    animate={{
                      scaleX: activeStep === index ? 1 : 0,
                    }}
                    transition={{ duration: 4, ease: "linear" }}
                    style={{ transformOrigin: "left" }}
                    className="absolute top-0 left-0 right-0 h-1 bg-[var(--ontra-yellow)]"
                  />

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    {/* Step number */}
                    <div className="lg:col-span-2">
                      <motion.div
                        animate={{
                          scale: activeStep === index ? [1, 1.1, 1] : 1,
                          color: activeStep === index ? "var(--ontra-yellow)" : "var(--ontra-orange)",
                        }}
                        transition={{ duration: 0.5 }}
                        className="text-8xl font-bold leading-none"
                      >
                        {item.step}
                      </motion.div>
                    </div>

                    {/* Content */}
                    <div className="lg:col-span-6">
                      <motion.h4
                        animate={{
                          color: activeStep === index ? "var(--ontra-yellow)" : "var(--ontra-off-white)",
                        }}
                        className="text-3xl lg:text-4xl mb-4 font-semibold"
                      >
                        {item.title}
                      </motion.h4>
                      <motion.p
                        animate={{
                          opacity: activeStep === index ? 1 : 0.8,
                        }}
                        className="text-lg text-[var(--ontra-off-white)]/80 leading-relaxed"
                      >
                        {item.description}
                      </motion.p>
                    </div>

                    {/* Features list */}
                    <div className="lg:col-span-4">
                      <div className="space-y-3">
                        {item.features.map((feature, fIndex) => (
                          <motion.div
                            key={fIndex}
                            initial={{ opacity: 0, x: 20 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.6, delay: 3 + index * 0.2 + fIndex * 0.1 }}
                            whileHover={{ x: 10 }}
                            className="flex items-center gap-3 text-[var(--ontra-off-white)]/70 group-hover:text-[var(--ontra-off-white)] transition-colors"
                          >
                            <motion.div
                              animate={{
                                rotate: [0, 90, 180, 270, 360],
                              }}
                              transition={{
                                duration: 4,
                                repeat: Infinity,
                                delay: fIndex * 0.5,
                              }}
                              className="w-2 h-2 bg-[var(--ontra-yellow)]"
                              style={{ clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }}
                            />
                            <span className="text-sm font-mono">{feature}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Arrow connector */}
                  {index < workflowSteps.length - 1 && (
                    <motion.div
                      animate={{
                        y: [0, 10, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="absolute -bottom-4 left-1/2 -translate-x-1/2"
                    >
                      <ArrowRight className="w-8 h-8 text-[var(--ontra-orange)] rotate-90" />
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* CTA with advanced interaction */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 3.8 }}
          className="mt-20 text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative inline-flex items-center gap-4 bg-[var(--ontra-orange)] text-white px-12 py-6 text-lg hover:bg-[var(--ontra-yellow)] hover:text-[var(--ontra-black)] transition-all overflow-hidden shadow-2xl hover:shadow-[0_20px_60px_rgba(255,123,61,0.4)]"
          >
            {/* Animated background shine */}
            <motion.div
              animate={{
                x: ["-100%", "200%"],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatDelay: 1,
              }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12"
            />
            
            <span className="tracking-[0.15em] uppercase font-mono font-semibold relative z-10">
              Request a Demo
            </span>
            
            <motion.div
              animate={{
                x: [0, 8, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative z-10"
            >
              <ArrowRight className="w-6 h-6" />
            </motion.div>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}