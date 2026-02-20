import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuItems = [
  { label: "Home", href: "#" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Process", href: "#process" },
  { label: "Work", href: "#work" },
  { label: "Insights", href: "#insights" },
  { label: "Contact", href: "#contact" },
];

export function MenuOverlay({ isOpen, onClose }: MenuOverlayProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 bg-[var(--ontra-black)]"
        >
          {/* Close Button */}
          <motion.button
            initial={{ opacity: 0, rotate: -90 }}
            animate={{ opacity: 1, rotate: 0 }}
            exit={{ opacity: 0, rotate: 90 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            onClick={onClose}
            className="absolute top-8 right-20 text-[var(--ontra-off-white)] hover:text-[var(--ontra-orange)] transition-colors z-10"
            aria-label="Close menu"
          >
            <X className="w-8 h-8" />
          </motion.button>

          {/* Menu Content */}
          <div className="h-full flex items-center justify-center">
            <nav className="px-20">
              <ul className="space-y-6">
                {menuItems.map((item, index) => (
                  <motion.li
                    key={item.label}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 50 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.1 + index * 0.1,
                      type: "spring",
                      stiffness: 100,
                    }}
                  >
                    <a
                      href={item.href}
                      onClick={onClose}
                      className="group block text-7xl lg:text-8xl xl:text-9xl text-[var(--ontra-off-white)] hover:text-[var(--ontra-orange)] transition-colors leading-none"
                    >
                      <span className="inline-block group-hover:translate-x-4 transition-transform duration-300">
                        {item.label}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Footer Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="absolute bottom-12 left-20 right-20 flex justify-between items-end"
          >
            <div className="text-[var(--ontra-off-white)]/60 text-sm font-mono">
              <p>hello@ontralabs.com</p>
              <p className="mt-2">© 2026 Ontra Labs</p>
            </div>
            <div className="flex gap-8 text-[var(--ontra-off-white)]/60 text-sm font-mono">
              <a href="#" className="hover:text-[var(--ontra-orange)] transition-colors">
                Twitter
              </a>
              <a href="#" className="hover:text-[var(--ontra-orange)] transition-colors">
                LinkedIn
              </a>
              <a href="#" className="hover:text-[var(--ontra-orange)] transition-colors">
                GitHub
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}