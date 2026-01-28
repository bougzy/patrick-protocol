"use client";

import { motion } from "framer-motion";
import { PROFILE } from "@/data/profile";

interface HeroSectionProps {
  visible: boolean;
}

export function HeroSection({ visible }: HeroSectionProps) {
  if (!visible) return null;

  return (
    <section className="relative flex min-h-screen items-center justify-center px-4">
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-cyber-black/60 via-cyber-black/40 to-cyber-black/60" />
      <div className="relative z-10 text-center">
        {/* Main title - Full name: Patrick Ubong Kingsley */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="mb-4 font-mono text-4xl font-bold tracking-tight text-white md:text-6xl lg:text-7xl">
            <span className="block text-cyber-cyan">PATRICK</span>
            <span className="block text-cyber-purple">UBONG</span>
            <span className="block text-white">KINGSLEY</span>
          </h1>
        </motion.div>

        {/* Role */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mb-6"
        >
          <span className="inline-block rounded-full border border-cyber-cyan/30 bg-cyber-cyan/10 px-6 py-2 font-mono text-sm text-cyber-cyan">
            {PROFILE.title}
          </span>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mx-auto max-w-lg font-mono text-lg text-gray-400"
        >
          {PROFILE.tagline}
        </motion.p>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-12"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2"
          >
            <span className="font-mono text-xs text-gray-500">SCROLL TO DESCEND</span>
            <div className="flex flex-col items-center gap-1">
              <div className="h-6 w-0.5 bg-gradient-to-b from-cyber-cyan to-transparent" />
              <svg
                className="h-4 w-4 text-cyber-cyan"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Corner brackets */}
        <div className="absolute left-8 top-1/4 h-16 w-16 border-l-2 border-t-2 border-cyber-cyan/20" />
        <div className="absolute right-8 top-1/4 h-16 w-16 border-r-2 border-t-2 border-cyber-cyan/20" />
        <div className="absolute bottom-1/4 left-8 h-16 w-16 border-b-2 border-l-2 border-cyber-cyan/20" />
        <div className="absolute bottom-1/4 right-8 h-16 w-16 border-b-2 border-r-2 border-cyber-cyan/20" />
      </div>
    </section>
  );
}
