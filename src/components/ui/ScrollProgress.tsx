"use client";

import { motion } from "framer-motion";

interface ScrollProgressProps {
  progress: number;
  visible: boolean;
}

export function ScrollProgress({ progress, visible }: ScrollProgressProps) {
  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 z-30 flex items-center gap-3">
      {/* Progress bar */}
      <div className="h-1 w-32 overflow-hidden rounded-full bg-cyber-gray">
        <motion.div
          className="h-full bg-gradient-to-r from-cyber-cyan to-cyber-purple"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      {/* Percentage */}
      <span className="font-mono text-xs text-gray-500">
        {Math.round(progress * 100)}%
      </span>

      {/* Depth indicator */}
      <span className="font-mono text-xs text-cyber-cyan">
        DEPTH: {Math.round(progress * 1000)}m
      </span>
    </div>
  );
}
