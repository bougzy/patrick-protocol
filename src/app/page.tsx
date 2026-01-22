"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Navigation, ScrollProgress, ContactModal, LoadingScreen } from "@/components/ui";
import {
  HeroSection,
  SkillsSection,
  ProjectsSection,
  ExperienceSection,
  EducationSection,
  ContactSection,
} from "@/components/sections";
import { useDevice } from "@/hooks";

// Dynamically import 3D scene to avoid SSR issues
const Scene = dynamic(() => import("@/components/three/Scene").then((mod) => mod.Scene), {
  ssr: false,
});

const Experience = dynamic(() => import("@/components/Experience").then((mod) => mod.Experience), {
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

  const device = useDevice();
  const mainRef = useRef<HTMLDivElement>(null);

  // Simulate loading progress
  useEffect(() => {
    const interval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 1) {
          clearInterval(interval);
          setTimeout(() => setIsLoading(false), 500);
          return 1;
        }
        return prev + 0.1;
      });
    }, 150);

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
        {isLoading && <LoadingScreen progress={loadingProgress} />}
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
            {/* 3D Canvas - Only on desktop */}
            {!device.isMobile && !device.reducedMotion && (
              <Scene>
                <Experience
                  scrollProgress={scrollProgress}
                  terminalComplete={terminalComplete}
                  onContactClick={handleContactClick}
                />
              </Scene>
            )}

            {/* Mobile background fallback */}
            {(device.isMobile || device.reducedMotion) && (
              <div className="fixed inset-0 z-0">
                <div
                  className="h-full w-full"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, #0d1117 0%, #0a0a0f 100%)",
                  }}
                />
                {/* Animated gradient overlay */}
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

            {/* Content sections overlay */}
            <main className="content-overlay relative z-10">
              {/* Section spacers for scroll - each section takes viewport height */}
              <div
                id="identity"
                className={`${device.isMobile || device.reducedMotion ? "" : "pointer-events-none"}`}
              >
                <HeroSection visible />
              </div>

              <div
                id="skills"
                className={`${device.isMobile || device.reducedMotion ? "" : "pointer-events-none"}`}
              >
                <SkillsSection visible />
              </div>

              <div
                id="projects"
                className={`${device.isMobile || device.reducedMotion ? "" : "pointer-events-none"}`}
              >
                <ProjectsSection visible />
              </div>

              <div
                id="experience"
                className={`${device.isMobile || device.reducedMotion ? "" : "pointer-events-none"}`}
              >
                <ExperienceSection visible />
              </div>

              <div
                id="education"
                className={`${device.isMobile || device.reducedMotion ? "" : "pointer-events-none"}`}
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
