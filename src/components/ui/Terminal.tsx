"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TERMINAL_LOGS } from "@/data/profile";

interface TerminalProps {
  onComplete: () => void;
  onAccessGranted: () => void;
}

export function Terminal({ onComplete, onAccessGranted }: TerminalProps) {
  const [logs, setLogs] = useState<string[]>([]);
  const [currentLogIndex, setCurrentLogIndex] = useState(0);
  const [showAccessGranted, setShowAccessGranted] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    if (currentLogIndex >= TERMINAL_LOGS.length) {
      // All logs displayed, show access granted immediately
      const timer = setTimeout(() => {
        setShowAccessGranted(true);
        onAccessGranted();
      }, 100);
      return () => clearTimeout(timer);
    }

    const log = TERMINAL_LOGS[currentLogIndex];
    const timer = setTimeout(() => {
      if (log.text) {
        setLogs((prev) => [...prev, log.text]);
      } else {
        setLogs((prev) => [...prev, ""]);
      }
      setCurrentLogIndex((prev) => prev + 1);
    }, log.delay);

    return () => clearTimeout(timer);
  }, [currentLogIndex, onAccessGranted]);

  useEffect(() => {
    if (showAccessGranted) {
      // Give users time to see ACCESS GRANTED before exiting
      const timer = setTimeout(() => {
        setIsExiting(true);
        setTimeout(onComplete, 400);
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [showAccessGranted, onComplete]);

  const skipIntro = useCallback(() => {
    setShowAccessGranted(true);
    onAccessGranted();
    setTimeout(() => {
      setIsExiting(true);
      setTimeout(onComplete, 400);
    }, 800);
  }, [onAccessGranted, onComplete]);

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-cyber-black"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.5,
            filter: "blur(20px)",
          }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          {/* Background grid */}
          <div className="absolute inset-0 opacity-10">
            <div
              className="h-full w-full"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(0, 245, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 245, 255, 0.1) 1px, transparent 1px)",
                backgroundSize: "50px 50px",
              }}
            />
          </div>

          {/* Terminal window */}
          <motion.div
            className="relative mx-4 w-full max-w-2xl"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* Glass terminal effect */}
            <div className="glass glow-box relative overflow-hidden rounded-lg">
              {/* Scan line effect */}
              <div className="scan-lines pointer-events-none absolute inset-0" />

              {/* Terminal header */}
              <div className="flex items-center gap-2 border-b border-cyber-cyan/20 bg-cyber-dark/50 px-4 py-3">
                <div className="flex gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-500/80" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
                  <div className="h-3 w-3 rounded-full bg-green-500/80" />
                </div>
                <span className="ml-4 font-mono text-xs text-cyber-cyan/60">
                  patrick_protocol_v6.0 -- bash
                </span>
              </div>

              {/* Terminal content */}
              <div className="h-[400px] overflow-hidden p-4 font-mono text-sm">
                <div className="space-y-1">
                  {logs.map((log, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={`${
                        log.includes("[OK]")
                          ? "text-green-400"
                          : log.includes("═")
                          ? "text-cyber-cyan"
                          : log.includes("USER:")
                          ? "text-cyber-purple"
                          : log.includes("PASS:")
                          ? "text-cyber-purple"
                          : "text-gray-400"
                      }`}
                    >
                      {log || "\u00A0"}
                    </motion.div>
                  ))}

                  {/* Blinking cursor */}
                  {!showAccessGranted && (
                    <span className="inline-block h-4 w-2 animate-pulse bg-cyber-cyan" />
                  )}
                </div>

                {/* Access Granted animation */}
                <AnimatePresence>
                  {showAccessGranted && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="mt-8 text-center"
                    >
                      <motion.div
                        className="inline-block rounded-lg border-2 border-green-400 bg-green-500/30 px-8 py-4 backdrop-blur-sm"
                        initial={{ boxShadow: "0 0 0px rgba(16, 185, 129, 0)" }}
                        animate={{
                          boxShadow: [
                            "0 0 20px rgba(74, 222, 128, 0.4), inset 0 0 20px rgba(74, 222, 128, 0.1)",
                            "0 0 40px rgba(74, 222, 128, 0.8), inset 0 0 30px rgba(74, 222, 128, 0.2)",
                            "0 0 20px rgba(74, 222, 128, 0.4), inset 0 0 20px rgba(74, 222, 128, 0.1)",
                          ],
                        }}
                        transition={{
                          duration: 0.8,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        <span className="text-xl font-bold tracking-wider text-green-400 drop-shadow-[0_0_10px_rgba(74,222,128,0.8)]">
                          ACCESS GRANTED
                        </span>
                      </motion.div>

                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="mt-6 text-lg text-cyber-cyan"
                      >
                        Initializing 3D environment...
                      </motion.p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Skip button */}
            <motion.button
              onClick={skipIntro}
              className="absolute -bottom-12 left-1/2 -translate-x-1/2 font-mono text-xs text-gray-500 transition-colors hover:text-cyber-cyan"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              [PRESS TO SKIP]
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
