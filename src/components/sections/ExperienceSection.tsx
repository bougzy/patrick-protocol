"use client";

import { motion } from "framer-motion";
import { EXPERIENCE, PROFILE } from "@/data/profile";

interface ExperienceSectionProps {
  visible: boolean;
}

export function ExperienceSection({ visible }: ExperienceSectionProps) {
  if (!visible) return null;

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
          <span className="mb-4 inline-block font-mono text-sm text-green-500">
            04 // CAREER STREAM
          </span>
          <h2 className="font-mono text-3xl font-bold text-white md:text-4xl">
            PROFESSIONAL JOURNEY
          </h2>
        </motion.div>

        {/* Achievement highlight */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12 overflow-hidden rounded-2xl border border-green-500/30 bg-green-500/10 p-6"
        >
          <div className="flex items-center justify-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500/20 text-green-500">
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                />
              </svg>
            </div>
            <div>
              <p className="font-mono text-2xl font-bold text-green-500">
                {PROFILE.metrics.runtimeErrorReduction}
              </p>
              <p className="font-mono text-sm text-gray-400">
                Runtime Error Reduction
              </p>
            </div>
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 top-0 h-full w-0.5 bg-gradient-to-b from-cyber-cyan via-cyber-purple to-gray-700 md:left-1/2 md:-translate-x-1/2" />

          {/* Experience items */}
          {EXPERIENCE.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`relative mb-12 pl-8 md:w-1/2 md:pl-0 ${
                index % 2 === 0
                  ? "md:pr-12 md:text-right"
                  : "md:ml-auto md:pl-12 md:text-left"
              }`}
            >
              {/* Timeline dot */}
              <div
                className={`absolute left-0 top-0 flex h-4 w-4 items-center justify-center md:left-auto ${
                  index % 2 === 0
                    ? "md:-right-2 md:translate-x-1/2"
                    : "md:-left-2 md:-translate-x-1/2"
                }`}
              >
                <div
                  className={`h-4 w-4 rounded-full border-2 ${
                    exp.endYear === null
                      ? "border-cyber-cyan bg-cyber-cyan"
                      : "border-cyber-purple bg-cyber-dark"
                  }`}
                />
              </div>

              {/* Content card */}
              <div className="glass rounded-xl p-6">
                {/* Current badge */}
                {exp.endYear === null && (
                  <span className="mb-3 inline-block rounded-full bg-green-500/20 px-3 py-1 font-mono text-xs text-green-500">
                    CURRENT
                  </span>
                )}

                {/* Period */}
                <p className="mb-2 font-mono text-sm text-cyber-cyan">
                  {exp.period}
                </p>

                {/* Company */}
                <h3 className="mb-1 font-mono text-xl font-bold text-white">
                  {exp.company}
                </h3>

                {/* Role */}
                <p className="mb-4 font-mono text-sm text-gray-400">
                  {exp.role}
                </p>

                {/* Description */}
                <p className="mb-4 text-sm text-gray-300">{exp.description}</p>

                {/* Highlights */}
                <ul className="mb-4 space-y-2">
                  {exp.highlights.map((highlight, hIndex) => (
                    <li
                      key={hIndex}
                      className={`flex items-start gap-2 text-sm text-gray-400 ${
                        index % 2 === 0 ? "md:flex-row-reverse md:text-right" : ""
                      }`}
                    >
                      <span className="mt-1 text-cyber-cyan">*</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech stack */}
                <div
                  className={`flex flex-wrap gap-2 ${
                    index % 2 === 0 ? "md:justify-end" : ""
                  }`}
                >
                  {exp.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-gray-700 px-2 py-1 font-mono text-xs text-gray-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
