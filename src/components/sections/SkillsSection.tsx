"use client";

import { motion } from "framer-motion";
import { SKILLS } from "@/data/profile";

interface SkillsSectionProps {
  visible: boolean;
}

export function SkillsSection({ visible }: SkillsSectionProps) {
  if (!visible) return null;

  const skillCategories = Object.entries(SKILLS);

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
          <span className="mb-4 inline-block font-mono text-sm text-cyber-cyan">
            02 // TECH NEBULA
          </span>
          <h2 className="font-mono text-3xl font-bold text-white md:text-4xl">
            SKILLS & EXPERTISE
          </h2>
        </motion.div>

        {/* Skills grid */}
        <div className="grid gap-8 md:grid-cols-2">
          {skillCategories.map(([key, category], categoryIndex) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
              className="glass rounded-2xl p-6"
            >
              {/* Category header */}
              <div className="mb-6 flex items-center gap-3">
                <div
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: category.color }}
                />
                <h3
                  className="font-mono text-lg font-bold"
                  style={{ color: category.color }}
                >
                  {category.title.toUpperCase()}
                </h3>
              </div>

              {/* Skills list */}
              <div className="space-y-4">
                {category.items.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: categoryIndex * 0.1 + skillIndex * 0.05,
                    }}
                    viewport={{ once: true }}
                  >
                    <div className="mb-1 flex justify-between">
                      <span className="font-mono text-sm text-white">
                        {skill.name}
                      </span>
                      <span
                        className="font-mono text-xs"
                        style={{ color: category.color }}
                      >
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-cyber-gray">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{
                          duration: 1,
                          delay: categoryIndex * 0.1 + skillIndex * 0.05,
                          ease: "easeOut",
                        }}
                        viewport={{ once: true }}
                        className="h-full rounded-full"
                        style={{
                          backgroundColor: category.color,
                          boxShadow: `0 0 10px ${category.color}`,
                        }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
