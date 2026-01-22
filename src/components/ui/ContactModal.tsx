"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PROFILE } from "@/data/profile";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setIsSubmitting(true);

      // Simulate form submission
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // In production, you'd send this to your API
      console.log("Form submitted:", formState);

      setIsSubmitting(false);
      setIsSubmitted(true);

      setTimeout(() => {
        onClose();
        setIsSubmitted(false);
        setFormState({ name: "", email: "", message: "" });
      }, 2000);
    },
    [formState, onClose]
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormState((prev) => ({
        ...prev,
        [e.target.name]: e.target.value,
      }));
    },
    []
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

          {/* Modal */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="glass relative w-full max-w-lg overflow-hidden rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Scan line effect */}
            <div className="scan-lines pointer-events-none absolute inset-0" />

            {/* Header */}
            <div className="border-b border-cyber-cyan/20 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-mono text-xl font-bold text-cyber-cyan">
                    INITIALIZE CONNECTION
                  </h2>
                  <p className="mt-1 font-mono text-xs text-gray-500">
                    Establish communication protocol
                  </p>
                </div>
                <motion.button
                  onClick={onClose}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-700 text-gray-400 transition-colors hover:border-red-500 hover:text-red-500"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  X
                </motion.button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-8 text-center"
                >
                  <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full border-2 border-green-500 text-green-500">
                    <svg
                      className="h-8 w-8"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <h3 className="font-mono text-lg text-green-500">
                    CONNECTION ESTABLISHED
                  </h3>
                  <p className="mt-2 text-sm text-gray-400">
                    Message transmitted successfully
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name field */}
                  <div>
                    <label className="mb-2 block font-mono text-xs text-gray-400">
                      IDENTIFIER
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formState.name}
                      onChange={handleChange}
                      required
                      placeholder="Your name"
                      className="w-full rounded-lg border border-gray-700 bg-cyber-dark px-4 py-3 font-mono text-sm text-white placeholder-gray-600 outline-none transition-colors focus:border-cyber-cyan"
                    />
                  </div>

                  {/* Email field */}
                  <div>
                    <label className="mb-2 block font-mono text-xs text-gray-400">
                      TRANSMISSION ADDRESS
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formState.email}
                      onChange={handleChange}
                      required
                      placeholder="your.email@example.com"
                      className="w-full rounded-lg border border-gray-700 bg-cyber-dark px-4 py-3 font-mono text-sm text-white placeholder-gray-600 outline-none transition-colors focus:border-cyber-cyan"
                    />
                  </div>

                  {/* Message field */}
                  <div>
                    <label className="mb-2 block font-mono text-xs text-gray-400">
                      MESSAGE PAYLOAD
                    </label>
                    <textarea
                      name="message"
                      value={formState.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      placeholder="Your message..."
                      className="w-full resize-none rounded-lg border border-gray-700 bg-cyber-dark px-4 py-3 font-mono text-sm text-white placeholder-gray-600 outline-none transition-colors focus:border-cyber-cyan"
                    />
                  </div>

                  {/* Submit button */}
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    className="relative w-full overflow-hidden rounded-lg border border-cyber-cyan bg-cyber-cyan/10 py-4 font-mono text-sm font-bold text-cyber-cyan transition-all hover:bg-cyber-cyan hover:text-black disabled:cursor-not-allowed disabled:opacity-50"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center gap-2">
                        <motion.span
                          className="h-4 w-4 rounded-full border-2 border-current border-t-transparent"
                          animate={{ rotate: 360 }}
                          transition={{
                            duration: 1,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                        />
                        TRANSMITTING...
                      </span>
                    ) : (
                      "TRANSMIT MESSAGE"
                    )}
                  </motion.button>
                </form>
              )}

              {/* Quick contact options */}
              <div className="mt-6 border-t border-gray-800 pt-6">
                <p className="mb-3 text-center font-mono text-xs text-gray-500">
                  OR USE DIRECT CHANNELS
                </p>
                <div className="flex justify-center gap-4">
                  <motion.a
                    href={`mailto:${PROFILE.email}`}
                    className="flex items-center gap-2 rounded-lg border border-gray-700 px-4 py-2 font-mono text-xs text-gray-400 transition-colors hover:border-cyber-cyan hover:text-cyber-cyan"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span>@</span>
                    EMAIL
                  </motion.a>
                  <motion.a
                    href={`tel:${PROFILE.phone.replace(/\s/g, "")}`}
                    className="flex items-center gap-2 rounded-lg border border-gray-700 px-4 py-2 font-mono text-xs text-gray-400 transition-colors hover:border-cyber-purple hover:text-cyber-purple"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span>#</span>
                    CALL
                  </motion.a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
