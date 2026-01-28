"use client";

import { motion } from "framer-motion";
import { PROFILE } from "@/data/profile";

interface ContactSectionProps {
  visible: boolean;
  onContactClick: () => void;
}

export function ContactSection({ visible, onContactClick }: ContactSectionProps) {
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
          <span className="mb-4 inline-block font-mono text-sm text-cyber-cyan">
            06 // INITIALIZE CONNECTION
          </span>
          <h2 className="font-mono text-3xl font-bold text-white md:text-4xl">
            LET&apos;S BUILD TOGETHER
          </h2>
        </motion.div>

        {/* Contact content */}
        <div className="grid gap-8 md:grid-cols-2">
          {/* Left side - Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="glass rounded-2xl p-8">
              <h3 className="mb-6 font-mono text-xl font-bold text-white">
                READY TO COLLABORATE?
              </h3>

              <p className="mb-8 text-gray-300">
                I&apos;m always open to discussing new projects, creative ideas, or
                opportunities to be part of your vision. Whether you need a
                full-stack solution, mobile app, or technical consultation,
                let&apos;s connect.
              </p>

              {/* Contact cards */}
              <div className="space-y-4">
                {/* Email */}
                <motion.a
                  href={`mailto:${PROFILE.email}`}
                  className="group flex items-center gap-4 rounded-xl border border-gray-700 bg-cyber-dark/50 p-4 transition-all hover:border-cyber-cyan"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-cyber-cyan bg-cyber-cyan/10 text-cyber-cyan">
                    <span className="text-xl">@</span>
                  </div>
                  <div>
                    <p className="font-mono text-xs text-gray-500">EMAIL</p>
                    <p className="font-mono text-sm text-cyber-cyan group-hover:text-white">
                      {PROFILE.email}
                    </p>
                  </div>
                </motion.a>

                {/* Phone */}
                <motion.a
                  href={`tel:${PROFILE.phone.replace(/\s/g, "")}`}
                  className="group flex items-center gap-4 rounded-xl border border-gray-700 bg-cyber-dark/50 p-4 transition-all hover:border-cyber-purple"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-cyber-purple bg-cyber-purple/10 text-cyber-purple">
                    <span className="text-xl">#</span>
                  </div>
                  <div>
                    <p className="font-mono text-xs text-gray-500">PHONE</p>
                    <p className="font-mono text-sm text-cyber-purple group-hover:text-white">
                      {PROFILE.phone}
                    </p>
                  </div>
                </motion.a>

                {/* Location */}
                <div className="flex items-center gap-4 rounded-xl border border-gray-700 bg-cyber-dark/50 p-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-green-500 bg-green-500/10 text-green-500">
                    <span className="text-xl">*</span>
                  </div>
                  <div>
                    <p className="font-mono text-xs text-gray-500">LOCATION</p>
                    <p className="font-mono text-sm text-green-500">
                      {PROFILE.location} (Remote Available)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right side - CTA */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col items-center justify-center"
          >
            {/* Portal animation */}
            <motion.div
              className="relative mb-8"
              animate={{
                boxShadow: [
                  "0 0 30px rgba(0, 245, 255, 0.3)",
                  "0 0 60px rgba(0, 245, 255, 0.5)",
                  "0 0 30px rgba(0, 245, 255, 0.3)",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <motion.div
                className="flex h-48 w-48 items-center justify-center rounded-full border-4 border-cyber-cyan"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <motion.div
                  className="flex h-36 w-36 items-center justify-center rounded-full border-2 border-cyber-purple"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                >
                  <motion.button
                    onClick={onContactClick}
                    className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-cyber-cyan/20 transition-all hover:bg-cyber-cyan/40"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="font-mono text-xs text-white">CLICK</span>
                    <span className="font-mono text-xs text-cyber-cyan">
                      TO CONNECT
                    </span>
                  </motion.button>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Tagline */}
            <p className="text-center font-mono text-sm text-gray-400">
              {PROFILE.tagline}
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <motion.button
                onClick={onContactClick}
                className="overflow-hidden rounded-lg border border-cyber-cyan bg-cyber-cyan/10 px-8 py-4 font-mono text-sm font-bold text-cyber-cyan transition-all hover:bg-cyber-cyan hover:text-black"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                SEND MESSAGE
              </motion.button>

              <motion.a
                href={PROFILE.resumeUrl}
                download="Patrick_Ubong_Kingsley_Resume.pdf"
                className="flex items-center justify-center gap-2 overflow-hidden rounded-lg border border-green-500 bg-green-500/10 px-8 py-4 font-mono text-sm font-bold text-green-500 transition-all hover:bg-green-500 hover:text-black"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                DOWNLOAD CV
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-20 border-t border-gray-800 pt-8 text-center"
        >
          <p className="font-mono text-xs text-gray-500">
            Designed & Built by {PROFILE.fullName}
          </p>
          <p className="mt-2 font-mono text-xs text-gray-600">
            THE PATRICK PROTOCOL v6.0
          </p>
        </motion.div>
      </div>
    </section>
  );
}
