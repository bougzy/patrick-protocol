"use client";

import { useEffect, useState, useCallback } from "react";

type PerformanceLevel = "high" | "medium" | "low";

interface PerformanceState {
  level: PerformanceLevel;
  fps: number;
  isLowEnd: boolean;
  shouldUseLiteMode: boolean;
  forceFullMode: boolean;
  setForceFullMode: (value: boolean) => void;
}

export function usePerformance(): PerformanceState {
  const [level, setLevel] = useState<PerformanceLevel>("high");
  const [fps, setFps] = useState(60);
  const [forceFullMode, setForceFullMode] = useState(false);
  const [isLowEnd, setIsLowEnd] = useState(false);

  useEffect(() => {
    // Initial device capability check
    const checkDeviceCapabilities = () => {
      // Check for low-end indicators
      const lowEndIndicators: boolean[] = [];

      // 1. Check device memory (if available)
      if ("deviceMemory" in navigator) {
        const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
        if (memory && memory < 4) {
          lowEndIndicators.push(true);
        }
      }

      // 2. Check hardware concurrency (CPU cores)
      if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
        lowEndIndicators.push(true);
      }

      // 3. Check connection type
      if ("connection" in navigator) {
        const conn = (navigator as Navigator & { connection?: { effectiveType?: string; saveData?: boolean } }).connection;
        if (conn?.effectiveType === "2g" || conn?.effectiveType === "slow-2g" || conn?.saveData) {
          lowEndIndicators.push(true);
        }
      }

      // 4. Check screen size (small screens often = mobile = lower performance needed)
      if (window.innerWidth < 768) {
        lowEndIndicators.push(true);
      }

      // 5. Check pixel ratio (high DPI = more GPU work)
      if (window.devicePixelRatio > 2) {
        lowEndIndicators.push(true);
      }

      // If 2+ indicators suggest low-end, use lite mode
      const isLowEndDevice = lowEndIndicators.filter(Boolean).length >= 2;
      setIsLowEnd(isLowEndDevice);

      if (isLowEndDevice) {
        setLevel("low");
      }
    };

    checkDeviceCapabilities();
  }, []);

  // FPS monitoring
  useEffect(() => {
    let frameCount = 0;
    let lastTime = performance.now();
    let animationId: number;
    const fpsHistory: number[] = [];

    const measureFps = () => {
      frameCount++;
      const currentTime = performance.now();

      if (currentTime - lastTime >= 1000) {
        const currentFps = Math.round(frameCount / ((currentTime - lastTime) / 1000));
        fpsHistory.push(currentFps);

        // Keep last 5 seconds
        if (fpsHistory.length > 5) {
          fpsHistory.shift();
        }

        // Calculate average FPS
        const avgFps = Math.round(fpsHistory.reduce((a, b) => a + b, 0) / fpsHistory.length);
        setFps(avgFps);

        // Determine performance level based on FPS
        if (avgFps >= 50) {
          setLevel("high");
        } else if (avgFps >= 30) {
          setLevel("medium");
        } else {
          setLevel("low");
        }

        frameCount = 0;
        lastTime = currentTime;
      }

      animationId = requestAnimationFrame(measureFps);
    };

    // Start measuring after a short delay to let the page settle
    const startTimeout = setTimeout(() => {
      animationId = requestAnimationFrame(measureFps);
    }, 2000);

    return () => {
      clearTimeout(startTimeout);
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, []);

  // Determine if lite mode should be used
  const shouldUseLiteMode = !forceFullMode && (isLowEnd || level === "low" || fps < 25);

  return {
    level,
    fps,
    isLowEnd,
    shouldUseLiteMode,
    forceFullMode,
    setForceFullMode,
  };
}
