"use client";

import { useEffect, useState } from "react";

interface DeviceState {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isTouch: boolean;
  reducedMotion: boolean;
  width: number;
  height: number;
  pixelRatio: number;
}

export function useDevice(): DeviceState {
  const [device, setDevice] = useState<DeviceState>({
    isMobile: false,
    isTablet: false,
    isDesktop: true,
    isTouch: false,
    reducedMotion: false,
    width: 1920,
    height: 1080,
    pixelRatio: 1,
  });

  useEffect(() => {
    const updateDevice = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const isMobile = width < 768;
      const isTablet = width >= 768 && width < 1024;
      const isDesktop = width >= 1024;
      const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const pixelRatio = Math.min(window.devicePixelRatio, 2);

      setDevice({
        isMobile,
        isTablet,
        isDesktop,
        isTouch,
        reducedMotion,
        width,
        height,
        pixelRatio,
      });
    };

    updateDevice();

    window.addEventListener("resize", updateDevice);
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    mediaQuery.addEventListener("change", updateDevice);

    return () => {
      window.removeEventListener("resize", updateDevice);
      mediaQuery.removeEventListener("change", updateDevice);
    };
  }, []);

  return device;
}
