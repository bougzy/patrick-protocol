"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Navigation, ScrollProgress, ContactModal, LoadingScreen, FloatingContact } from "@/components/ui";
import {
  HeroSection,
  SkillsSection,
  ProjectsSection,
  ExperienceSection,
  EducationSection,
  ContactSection,
} from "@/components/sections";
import { useDevice, usePerformance } from "@/hooks";

// Dynamically import 3D scenes to avoid SSR issues
const Scene = dynamic(() => import("@/components/three/Scene").then((mod) => mod.Scene), {
  ssr: false,
});

const Experience = dynamic(() => import("@/components/Experience").then((mod) => mod.Experience), {
  ssr: false,
});

const LiteScene = dynamic(() => import("@/components/three/LiteScene").then((mod) => mod.LiteScene), {
  ssr: false,
});

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [terminalComplete, setTerminalComplete] = useState(false);
  const [showMainContent, setShowMainContent] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentSection, setCurrentSection] = useState(0);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [skipToContent, setSkipToContent] = useState(false);

  const device = useDevice();
  const performance = usePerformance();
  const mainRef = useRef<HTMLDivElement>(null);
  const loadStartTime = useRef(Date.now());

  // Determine which 3D mode to use
  const useLiteMode = device.isMobile || device.reducedMotion || performance.shouldUseLiteMode;
  const use3D = !device.reducedMotion && !skipToContent;

  // Smarter loading with timeout
  useEffect(() => {
    const maxLoadTime = 6000; // 6 second max load time
    const minLoadTime = 1500; // Minimum 1.5 seconds to show loading

    const interval = setInterval(() => {
      setLoadingProgress((prev) => {
        const elapsed = Date.now() - loadStartTime.current;

        // If we've exceeded max time, jump to complete
        if (elapsed > maxLoadTime) {
          clearInterval(interval);
          setIsLoading(false);
          return 1;
        }

        // Normal progress
        if (prev >= 1) {
          clearInterval(interval);
          // Ensure minimum load time for smooth UX
          const remaining = Math.max(0, minLoadTime - elapsed);
          setTimeout(() => setIsLoading(false), remaining);
          return 1;
        }

        // Faster initial progress, slower at the end (feels more natural)
        const increment = prev < 0.7 ? 0.15 : 0.05;
        return Math.min(prev + increment, 1);
      });
    }, 200);

    return () => clearInterval(interval);
  }, []);

  // Handle scroll progress
  useEffect(() => {
    if (!showMainContent) return;

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = Math.min(scrollTop / docHeight, 1);
      setScrollProgress(progress);
      setCurrentSection(Math.floor(progress * 6));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [showMainContent]);

  const handleSkipLoading = useCallback(() => {
    setSkipToContent(true);
    setIsLoading(false);
    setTerminalComplete(true);
    setShowMainContent(true);
    document.body.classList.remove("no-scroll");
  }, []);

  const handleAccessGranted = useCallback(() => {
    // Start showing main content but keep terminal overlay
  }, []);

  const handleTerminalComplete = useCallback(() => {
    setTerminalComplete(true);
    setTimeout(() => {
      setShowMainContent(true);
      document.body.classList.remove("no-scroll");
    }, 100);
  }, []);

  const handleNavigate = useCallback((section: string) => {
    const sectionMap: Record<string, number> = {
      identity: 0,
      skills: 1,
      projects: 2,
      experience: 3,
      education: 4,
      contact: 5,
    };

    const sectionIndex = sectionMap[section] ?? 0;
    const targetScroll = (sectionIndex / 6) * (document.documentElement.scrollHeight - window.innerHeight);

    window.scrollTo({
      top: targetScroll,
      behavior: "smooth",
    });
  }, []);

  const handleContactClick = useCallback(() => {
    setIsContactOpen(true);
  }, []);

  // Lock scroll during terminal phase
  useEffect(() => {
    if (!showMainContent) {
      document.body.classList.add("no-scroll");
    }
    return () => {
      document.body.classList.remove("no-scroll");
    };
  }, [showMainContent]);

  return (
    <>
      {/* Loading screen */}
      <AnimatePresence>
        {isLoading && (
          <LoadingScreen
            progress={loadingProgress}
            onSkip={handleSkipLoading}
          />
        )}
      </AnimatePresence>

      {/* Terminal boot sequence */}
      <AnimatePresence>
        {!isLoading && !terminalComplete && (
          <Terminal
            onComplete={handleTerminalComplete}
            onAccessGranted={handleAccessGranted}
          />
        )}
      </AnimatePresence>

      {/* Main content */}
      <AnimatePresence>
        {showMainContent && (
          <motion.div
            ref={mainRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            {/* Full 3D Canvas - Desktop with good performance */}
            {use3D && !useLiteMode && (
              <Scene>
                <Experience
                  scrollProgress={scrollProgress}
                  terminalComplete={terminalComplete}
                  onContactClick={handleContactClick}
                />
              </Scene>
            )}

            {/* Lite 3D Canvas - Mobile or lower performance */}
            {use3D && useLiteMode && (
              <LiteScene scrollProgress={scrollProgress} />
            )}

            {/* Static background fallback - reduced motion or skipped */}
            {!use3D && (
              <div className="fixed inset-0 z-0">
                <div
                  className="h-full w-full"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, #0d1117 0%, #0a0a0f 100%)",
                  }}
                />
                <div
                  className="absolute inset-0 opacity-30"
                  style={{
                    background:
                      "linear-gradient(45deg, rgba(0,245,255,0.1) 0%, transparent 50%, rgba(139,92,246,0.1) 100%)",
                  }}
                />
              </div>
            )}

            {/* Navigation */}
            <Navigation
              visible={showMainContent}
              onNavigate={handleNavigate}
              currentSection={currentSection}
            />

            {/* Scroll progress indicator */}
            <ScrollProgress progress={scrollProgress} visible={showMainContent} />

            {/* Persistent floating contact button */}
            <FloatingContact visible={showMainContent} />

            {/* Performance indicator (dev only - remove in production) */}
            {process.env.NODE_ENV === "development" && (
              <div className="fixed bottom-4 right-24 z-40 rounded bg-black/50 px-2 py-1 font-mono text-xs text-gray-400">
                {performance.fps} FPS | {useLiteMode ? "LITE" : "FULL"}
              </div>
            )}

            {/* Content sections overlay */}
            <main className="content-overlay relative z-10">
              <div
                id="identity"
                className={`${useLiteMode ? "" : "pointer-events-none"}`}
              >
                <HeroSection visible />
              </div>

              <div
                id="skills"
                className={`${useLiteMode ? "" : "pointer-events-none"}`}
              >
                <SkillsSection visible />
              </div>

              <div
                id="projects"
                className={`${useLiteMode ? "" : "pointer-events-none"}`}
              >
                <ProjectsSection visible />
              </div>

              <div
                id="experience"
                className={`${useLiteMode ? "" : "pointer-events-none"}`}
              >
                <ExperienceSection visible />
              </div>

              <div
                id="education"
                className={`${useLiteMode ? "" : "pointer-events-none"}`}
              >
                <EducationSection visible />
              </div>

              <div id="contact">
                <ContactSection visible onContactClick={handleContactClick} />
              </div>
            </main>

            {/* Contact modal */}
            <ContactModal
              isOpen={isContactOpen}
              onClose={() => setIsContactOpen(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
