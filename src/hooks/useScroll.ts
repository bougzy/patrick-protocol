"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import Lenis from "lenis";

interface ScrollState {
  progress: number;
  velocity: number;
  direction: "up" | "down" | null;
  scrollY: number;
}

export function useScroll() {
  const [scrollState, setScrollState] = useState<ScrollState>({
    progress: 0,
    velocity: 0,
    direction: null,
    scrollY: 0,
  });
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      touchMultiplier: 2,
    });

    lenisRef.current = lenis;

    lenis.on("scroll", ({ progress, velocity, direction, scroll }: { progress: number; velocity: number; direction: number; scroll: number }) => {
      setScrollState({
        progress,
        velocity,
        direction: direction === 1 ? "down" : direction === -1 ? "up" : null,
        scrollY: scroll,
      });
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  const scrollTo = useCallback((target: string | number | HTMLElement, options?: { offset?: number; duration?: number }) => {
    lenisRef.current?.scrollTo(target, options);
  }, []);

  const stop = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const start = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  return {
    ...scrollState,
    scrollTo,
    stop,
    start,
    lenis: lenisRef.current,
  };
}

export function useScrollProgress(elementRef: React.RefObject<HTMLElement | null>) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const handleScroll = () => {
      const rect = element.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const elementTop = rect.top;
      const elementHeight = rect.height;

      // Calculate progress from when element enters viewport to when it leaves
      const start = windowHeight;
      const end = -elementHeight;
      const current = elementTop;

      const progressValue = 1 - (current - end) / (start - end);
      setProgress(Math.max(0, Math.min(1, progressValue)));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [elementRef]);

  return progress;
}
