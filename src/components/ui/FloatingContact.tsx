"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PROFILE } from "@/data/profile";

interface FloatingContactProps {
  visible: boolean;
}

export function FloatingContact({ visible }: FloatingContactProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!visible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="glass absolute bottom-16 right-0 mb-2 w-64 rounded-xl p-4"
          >
            <p className="mb-3 font-mono text-xs font-bold text-white">
              QUICK CONTACT
            </p>

            {/* Email */}
            <a
              href={`mailto:${PROFILE.email}`}
              className="mb-2 flex items-center gap-3 rounded-lg border border-gray-700 bg-cyber-dark/50 p-3 transition-all hover:border-cyber-cyan"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-cyber-cyan/20 text-cyber-cyan">
                <span className="text-sm">@</span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[10px] text-gray-500">EMAIL</p>
                <p className="truncate font-mono text-xs text-cyber-cyan">
                  {PROFILE.email}
                </p>
              </div>
            </a>

            {/* Phone */}
            <a
              href={`tel:${PROFILE.phone.replace(/\s/g, "")}`}
              className="mb-2 flex items-center gap-3 rounded-lg border border-gray-700 bg-cyber-dark/50 p-3 transition-all hover:border-cyber-purple"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-cyber-purple/20 text-cyber-purple">
                <span className="text-sm">#</span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[10px] text-gray-500">PHONE</p>
                <p className="truncate font-mono text-xs text-cyber-purple">
                  {PROFILE.phone}
                </p>
              </div>
            </a>

            {/* Download Resume placeholder */}
            <button
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-green-500/30 bg-green-500/10 p-2 font-mono text-xs text-green-500 transition-all hover:bg-green-500/20"
              onClick={() => {
                // In production, link to actual resume PDF
                alert("Resume download - Add your resume PDF to public/resume.pdf");
              }}
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              DOWNLOAD RESUME
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main floating button */}
      <motion.button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`group relative flex h-14 w-14 items-center justify-center rounded-full border-2 transition-all ${
          isExpanded
            ? "border-cyber-cyan bg-cyber-cyan text-black"
            : "border-cyber-cyan bg-cyber-dark text-cyber-cyan hover:bg-cyber-cyan hover:text-black"
        }`}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={{
          boxShadow: isExpanded
            ? "0 0 30px rgba(0, 245, 255, 0.5)"
            : [
                "0 0 15px rgba(0, 245, 255, 0.3)",
                "0 0 25px rgba(0, 245, 255, 0.5)",
                "0 0 15px rgba(0, 245, 255, 0.3)",
              ],
        }}
        transition={{
          boxShadow: {
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
      >
        <motion.div
          animate={{ rotate: isExpanded ? 45 : 0 }}
          transition={{ duration: 0.2 }}
        >
          {isExpanded ? (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          )}
        </motion.div>

        {/* Pulse ring - only when closed */}
        {!isExpanded && (
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-cyber-cyan"
            animate={{
              scale: [1, 1.3, 1.3],
              opacity: [0.5, 0, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeOut",
            }}
          />
        )}
      </motion.button>

      {/* Tooltip when not expanded */}
      {!isExpanded && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-full right-0 mb-2 whitespace-nowrap rounded bg-cyber-dark px-2 py-1 font-mono text-[10px] text-gray-400 opacity-0 transition-opacity group-hover:opacity-100"
        >
          Quick Contact
        </motion.div>
      )}
    </div>
  );
}
