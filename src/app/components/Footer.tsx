import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";

export function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <footer ref={ref} className="bg-[var(--ontra-black)] py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-20">
        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-24 border-b border-[var(--ontra-orange)]/20 pb-16"
        >
          <h2 className="text-5xl lg:text-7xl text-[var(--ontra-off-white)] mb-8 leading-tight max-w-4xl">
            Ready to transform healthcare together?
          </h2>
          <button className="group flex items-center gap-3 bg-[var(--ontra-orange)] text-white px-8 py-4 hover:bg-[var(--ontra-yellow)] hover:text-[var(--ontra-black)] transition-all">
            <span className="text-sm tracking-[0.15em] uppercase font-mono">
              Partner with Us
            </span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>

        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-2xl text-[var(--ontra-off-white)] mb-4">Ontra Labs</h3>
            <p className="text-[var(--ontra-off-white)]/70 text-sm leading-relaxed">
              Science with intent. Healthcare with impact.
            </p>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="text-xs tracking-[0.2em] uppercase font-mono text-[var(--ontra-orange)] mb-4">
              Solutions
            </h4>
            <ul className="space-y-2">
              {["Veterinary Healthcare", "AI Field Intelligence", "Therapeutic Solutions", "Clinical Development"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-[var(--ontra-off-white)]/80 hover:text-[var(--ontra-orange)] transition-colors text-sm"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </motion.div>

          {/* Company */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h4 className="text-xs tracking-[0.2em] uppercase font-mono text-[var(--ontra-orange)] mb-4">
              Company
            </h4>
            <ul className="space-y-2">
              {["About", "Work", "Insights", "Careers"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-[var(--ontra-off-white)]/80 hover:text-[var(--ontra-orange)] transition-colors text-sm"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <h4 className="text-xs tracking-[0.2em] uppercase font-mono text-[var(--ontra-orange)] mb-4">
              Connect
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="mailto:hello@ontralabs.com"
                  className="text-[var(--ontra-off-white)]/80 hover:text-[var(--ontra-orange)] transition-colors text-sm"
                >
                  hello@ontralabs.com
                </a>
              </li>
              {["Twitter", "LinkedIn", "GitHub"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-[var(--ontra-off-white)]/80 hover:text-[var(--ontra-orange)] transition-colors text-sm"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="pt-8 border-t border-[var(--ontra-orange)]/20 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-[var(--ontra-off-white)]/60 text-sm font-mono">
            © 2026 Ontra Labs. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-[var(--ontra-off-white)]/60 hover:text-[var(--ontra-orange)] transition-colors text-sm font-mono"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-[var(--ontra-off-white)]/60 hover:text-[var(--ontra-orange)] transition-colors text-sm font-mono"
            >
              Terms of Service
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}