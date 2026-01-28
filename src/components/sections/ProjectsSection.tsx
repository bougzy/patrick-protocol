"use client";

import { motion } from "framer-motion";
import { PROJECTS } from "@/data/profile";

interface ProjectsSectionProps {
  visible: boolean;
}

export function ProjectsSection({ visible }: ProjectsSectionProps) {
  if (!visible) return null;

  return (
    <section className="relative min-h-screen px-4 py-20">
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-cyber-black/50 via-cyber-black/70 to-cyber-black/50" />
      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block font-mono text-sm text-cyber-purple">
            03 // PROJECT MONOLITHS
          </span>
          <h2 className="font-mono text-3xl font-bold text-white md:text-4xl">
            FEATURED PROJECTS
          </h2>
        </motion.div>

        {/* Projects grid */}
        <div className="grid gap-8 md:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="glass relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:border-opacity-50">
                {/* Project number */}
                <div
                  className="absolute right-4 top-4 font-mono text-5xl font-bold opacity-10"
                  style={{ color: project.color }}
                >
                  {String(index + 1).padStart(2, "0")}
                </div>

                {/* Category badge */}
                <div
                  className="mb-4 inline-block rounded-full px-3 py-1 font-mono text-xs"
                  style={{
                    backgroundColor: `${project.color}20`,
                    color: project.color,
                    border: `1px solid ${project.color}40`,
                  }}
                >
                  {project.category}
                </div>

                {/* Title and subtitle */}
                <h3
                  className="mb-2 font-mono text-xl font-bold"
                  style={{ color: project.color }}
                >
                  {project.title}
                </h3>
                <p className="mb-4 font-mono text-sm text-gray-400">
                  {project.subtitle}
                </p>

                {/* Description */}
                <p className="mb-6 text-sm text-gray-300">
                  {project.description}
                </p>

                {/* Tech stack */}
                <div className="mb-6">
                  <p className="mb-2 font-mono text-xs text-gray-500">
                    TECH STACK
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-gray-700 bg-cyber-dark px-2 py-1 font-mono text-xs text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-2 border-t border-gray-800 pt-4">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric}
                      className="text-center font-mono text-xs text-white"
                    >
                      {metric}
                    </div>
                  ))}
                </div>

                {/* Hover glow effect */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background: `radial-gradient(circle at 50% 50%, ${project.color}10 0%, transparent 70%)`,
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
