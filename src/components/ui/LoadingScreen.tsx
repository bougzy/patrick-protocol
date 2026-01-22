"use client";

import { motion } from "framer-motion";

interface LoadingScreenProps {
  progress: number;
}

export function LoadingScreen({ progress }: LoadingScreenProps) {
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
        Initializing 3D environment...
      </motion.p>
    </div>
  );
}
