"use client";

import { Canvas } from "@react-three/fiber";
import { Preload, PerformanceMonitor } from "@react-three/drei";
import { Suspense, useState, useCallback, ReactNode } from "react";
import { EffectComposer, Bloom, ChromaticAberration, Vignette } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";

interface SceneProps {
  children: ReactNode;
  className?: string;
}

export function Scene({ children, className = "" }: SceneProps) {
  const [dpr, setDpr] = useState(1.5);

  const handleIncline = useCallback(() => {
    setDpr(Math.min(2, dpr + 0.5));
  }, [dpr]);

  const handleDecline = useCallback(() => {
    setDpr(Math.max(0.5, dpr - 0.5));
  }, [dpr]);

  return (
    <div className={`canvas-container ${className}`}>
      <Canvas
        dpr={dpr}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1,
        }}
        camera={{
          fov: 75,
          near: 0.1,
          far: 2000,
          position: [0, 0, 5],
        }}
      >
        <PerformanceMonitor
          onIncline={handleIncline}
          onDecline={handleDecline}
          flipflops={3}
          factor={1}
        >
          <Suspense fallback={null}>
            <ambientLight intensity={0.05} />
            <pointLight position={[10, 10, 10]} intensity={0.25} color="#00f5ff" />
            <pointLight position={[-10, -10, -10]} intensity={0.15} color="#8b5cf6" />
            {children}
            <PostProcessing />
          </Suspense>
        </PerformanceMonitor>
        <Preload all />
      </Canvas>
    </div>
  );
}

function PostProcessing() {
  return (
    <EffectComposer multisampling={0}>
      <Bloom
        intensity={0.4}
        luminanceThreshold={0.3}
        luminanceSmoothing={0.9}
        mipmapBlur
      />
      <ChromaticAberration
        blendFunction={BlendFunction.NORMAL}
        offset={new THREE.Vector2(0.0003, 0.0003)}
        radialModulation={false}
        modulationOffset={0}
      />
      <Vignette
        offset={0.2}
        darkness={0.8}
        blendFunction={BlendFunction.NORMAL}
      />
    </EffectComposer>
  );
}
