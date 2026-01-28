"use client";

import { motion } from "framer-motion";
import { EDUCATION } from "@/data/profile";

interface EducationSectionProps {
  visible: boolean;
}

export function EducationSection({ visible }: EducationSectionProps) {
  if (!visible) return null;

  const equations = [
    "f(x) = \u03A3 n\u00B2",
    "\u222B x dx",
    "P(A|B)",
    "\u03C3\u00B2 = E[(X-\u03BC)\u00B2]",
    "lim x\u2192\u221E",
    "\u2207 \u00B7 F",
  ];

  return (
    <section className="relative min-h-screen px-4 py-20">
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-cyber-black/50 via-cyber-black/70 to-cyber-black/50" />
      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block font-mono text-sm text-cyber-purple">
            05 // THE FOUNDATION
          </span>
          <h2 className="font-mono text-3xl font-bold text-white md:text-4xl">
            EDUCATIONAL BACKGROUND
          </h2>
        </motion.div>

        {/* Main education card */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* Floating equations background */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {equations.map((eq, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 0.1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="absolute font-mono text-cyber-cyan"
                style={{
                  left: `${(index % 3) * 35 + 10}%`,
                  top: `${Math.floor(index / 3) * 40 + 20}%`,
                  fontSize: `${Math.random() * 20 + 14}px`,
                }}
              >
                {eq}
              </motion.span>
            ))}
          </div>

          <div className="glass relative overflow-hidden rounded-2xl p-8 md:p-12">
            {/* Grid pattern background */}
            <div
              className="absolute inset-0 opacity-5"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(0, 245, 255, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 245, 255, 0.5) 1px, transparent 1px)",
                backgroundSize: "30px 30px",
              }}
            />

            <div className="relative text-center">
              {/* Degree icon */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.5, type: "spring" }}
                viewport={{ once: true }}
                className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border-2 border-cyber-cyan bg-cyber-cyan/10"
              >
                <svg
                  className="h-10 w-10 text-cyber-cyan"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"
                  />
                </svg>
              </motion.div>

              {/* Degree */}
              <motion.h3
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}
                className="mb-2 font-mono text-2xl font-bold text-white"
              >
                {EDUCATION.degree}
              </motion.h3>

              {/* Field */}
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}
                className="mb-4 font-mono text-xl text-cyber-purple"
              >
                {EDUCATION.field}
              </motion.p>

              {/* Divider */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ delay: 0.4 }}
                viewport={{ once: true }}
                className="mx-auto mb-4 h-0.5 w-32 bg-gradient-to-r from-transparent via-cyber-cyan to-transparent"
              />

              {/* University */}
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                viewport={{ once: true }}
                className="mb-6 font-mono text-lg text-gray-400"
              >
                {EDUCATION.university}
              </motion.p>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                viewport={{ once: true }}
                className="mx-auto max-w-lg text-gray-300"
              >
                {EDUCATION.description}
              </motion.p>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                viewport={{ once: true }}
                className="mt-8 grid grid-cols-3 gap-4"
              >
                <div className="rounded-lg bg-cyber-dark/50 p-4">
                  <p className="font-mono text-2xl font-bold text-cyber-cyan">
                    Logic
                  </p>
                  <p className="font-mono text-xs text-gray-500">Foundation</p>
                </div>
                <div className="rounded-lg bg-cyber-dark/50 p-4">
                  <p className="font-mono text-2xl font-bold text-cyber-purple">
                    Data
                  </p>
                  <p className="font-mono text-xs text-gray-500">Analysis</p>
                </div>
                <div className="rounded-lg bg-cyber-dark/50 p-4">
                  <p className="font-mono text-2xl font-bold text-green-500">
                    Problem
                  </p>
                  <p className="font-mono text-xs text-gray-500">Solving</p>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
