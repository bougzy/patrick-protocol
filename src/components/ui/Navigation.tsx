"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PROFILE } from "@/data/profile";

interface NavigationProps {
  visible: boolean;
  onNavigate: (section: string) => void;
  currentSection: number;
}

const NAV_ITEMS = [
  { id: "identity", label: "IDENTITY", index: 0 },
  { id: "skills", label: "SKILLS", index: 1 },
  { id: "projects", label: "PROJECTS", index: 2 },
  { id: "experience", label: "EXPERIENCE", index: 3 },
  { id: "education", label: "EDUCATION", index: 4 },
  { id: "contact", label: "CONTACT", index: 5 },
];

export function Navigation({ visible, onNavigate, currentSection }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavClick = useCallback(
    (id: string) => {
      onNavigate(id);
      setIsMenuOpen(false);
    },
    [onNavigate]
  );

  const handleContactClick = useCallback(() => {
    onNavigate("contact");
    setIsMenuOpen(false);
  }, [onNavigate]);

  const handleResumeClick = useCallback(() => {
    // Open resume or scroll to contact
    onNavigate("contact");
    setIsMenuOpen(false);
  }, [onNavigate]);

  return (
    <AnimatePresence>
      {visible && (
        <>
          {/* Top navigation bar */}
          <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed left-0 right-0 top-0 z-40 px-4 py-4 md:px-8"
          >
            <div className="glass mx-auto flex max-w-7xl items-center justify-between rounded-full px-6 py-3">
              {/* Logo */}
              <motion.div
                className="flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full border border-cyber-cyan bg-cyber-cyan/10">
                  <span className="font-mono text-sm font-bold text-cyber-cyan">
                    PK
                  </span>
                </div>
                <span className="hidden font-mono text-sm text-white md:block">
                  {PROFILE.name.toUpperCase()}
                </span>
              </motion.div>

              {/* Desktop navigation */}
              <div className="hidden items-center gap-1 md:flex">
                {NAV_ITEMS.map((item) => (
                  <motion.button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`relative px-4 py-2 font-mono text-xs transition-colors ${
                      currentSection === item.index
                        ? "text-cyber-cyan"
                        : "text-gray-400 hover:text-white"
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {item.label}
                    {currentSection === item.index && (
                      <motion.div
                        layoutId="nav-indicator"
                        className="absolute bottom-0 left-1/2 h-0.5 w-4 -translate-x-1/2 bg-cyber-cyan"
                      />
                    )}
                  </motion.button>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex items-center gap-3">
                {/* Emergency teleport button */}
                <motion.button
                  onClick={handleContactClick}
                  className="group relative overflow-hidden rounded-full border border-cyber-cyan bg-cyber-cyan/10 px-4 py-2 font-mono text-xs text-cyber-cyan transition-all hover:bg-cyber-cyan hover:text-black"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="relative z-10">CONTACT</span>
                </motion.button>

                {/* Mobile menu button */}
                <motion.button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-700 md:hidden"
                  whileTap={{ scale: 0.9 }}
                >
                  <div className="space-y-1.5">
                    <motion.div
                      className="h-0.5 w-5 bg-white"
                      animate={{
                        rotate: isMenuOpen ? 45 : 0,
                        y: isMenuOpen ? 8 : 0,
                      }}
                    />
                    <motion.div
                      className="h-0.5 w-5 bg-white"
                      animate={{ opacity: isMenuOpen ? 0 : 1 }}
                    />
                    <motion.div
                      className="h-0.5 w-5 bg-white"
                      animate={{
                        rotate: isMenuOpen ? -45 : 0,
                        y: isMenuOpen ? -8 : 0,
                      }}
                    />
                  </div>
                </motion.button>
              </div>
            </div>
          </motion.nav>

          {/* Mobile menu */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="fixed left-4 right-4 top-24 z-30 md:hidden"
              >
                <div className="glass rounded-2xl p-4">
                  <div className="space-y-2">
                    {NAV_ITEMS.map((item) => (
                      <motion.button
                        key={item.id}
                        onClick={() => handleNavClick(item.id)}
                        className={`block w-full rounded-lg px-4 py-3 text-left font-mono text-sm ${
                          currentSection === item.index
                            ? "bg-cyber-cyan/20 text-cyber-cyan"
                            : "text-gray-400"
                        }`}
                        whileTap={{ scale: 0.98 }}
                      >
                        {item.label}
                      </motion.button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Side scroll indicator */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-2 md:flex"
          >
            {NAV_ITEMS.map((item, index) => (
              <motion.button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`group relative h-2 w-2 rounded-full transition-all ${
                  currentSection === index
                    ? "scale-150 bg-cyber-cyan"
                    : "bg-gray-600 hover:bg-gray-400"
                }`}
                whileHover={{ scale: 1.5 }}
              >
                {/* Tooltip */}
                <span className="absolute right-6 top-1/2 -translate-y-1/2 whitespace-nowrap rounded bg-cyber-dark px-2 py-1 font-mono text-xs opacity-0 transition-opacity group-hover:opacity-100">
                  {item.label}
                </span>
              </motion.button>
            ))}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
