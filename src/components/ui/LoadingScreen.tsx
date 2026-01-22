"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { PROFILE } from "@/data/profile";

interface LoadingScreenProps {
  progress: number;
  onSkip?: () => void;
}

export function LoadingScreen({ progress, onSkip }: LoadingScreenProps) {
  const [showSkip, setShowSkip] = useState(false);
  const [loadingTooLong, setLoadingTooLong] = useState(false);

  // Show skip button after 2 seconds
  useEffect(() => {
    const skipTimer = setTimeout(() => setShowSkip(true), 2000);
    return () => clearTimeout(skipTimer);
  }, []);

  // Show "taking too long" message after 5 seconds
  useEffect(() => {
    const longTimer = setTimeout(() => setLoadingTooLong(true), 5000);
    return () => clearTimeout(longTimer);
  }, []);

  return (
    <div className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-cyber-black">
      {/* Logo */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="mb-8"
      >
        <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-cyber-cyan">
          <span className="font-mono text-2xl font-bold text-cyber-cyan">
            PK
          </span>
        </div>
      </motion.div>

      {/* Loading bar */}
      <div className="w-64">
        <div className="mb-2 flex justify-between font-mono text-xs">
          <span className="text-gray-500">LOADING ASSETS</span>
          <span className="text-cyber-cyan">{Math.round(progress * 100)}%</span>
        </div>
        <div className="h-1 overflow-hidden rounded-full bg-cyber-gray">
          <motion.div
            className="h-full bg-gradient-to-r from-cyber-cyan to-cyber-purple"
            initial={{ width: 0 }}
            animate={{ width: `${progress * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Loading text */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-4 font-mono text-xs text-gray-500"
      >
        {loadingTooLong
          ? "Almost there... optimizing for your device"
          : "Initializing 3D environment..."}
      </motion.p>

      {/* Skip button - appears after 2 seconds */}
      {showSkip && (
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={onSkip}
          className="mt-6 rounded border border-gray-700 px-4 py-2 font-mono text-xs text-gray-400 transition-all hover:border-cyber-cyan hover:text-cyber-cyan"
        >
          SKIP TO PORTFOLIO
        </motion.button>
      )}

      {/* Quick contact - always visible at bottom */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-0 right-0 text-center"
      >
        <p className="mb-2 font-mono text-xs text-gray-600">In a hurry? Contact directly:</p>
        <div className="flex justify-center gap-4">
          <a
            href={`mailto:${PROFILE.email}`}
            className="font-mono text-xs text-cyber-cyan transition-colors hover:text-white"
          >
            {PROFILE.email}
          </a>
          <span className="text-gray-700">|</span>
          <a
            href={`tel:${PROFILE.phone.replace(/\s/g, "")}`}
            className="font-mono text-xs text-cyber-purple transition-colors hover:text-white"
          >
            {PROFILE.phone}
          </a>
        </div>
      </motion.div>
    </div>
  );
}
