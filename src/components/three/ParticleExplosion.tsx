"use client";

import { useRef, useMemo, useEffect, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { easeOutExpo } from "@/lib/utils";

interface ParticleExplosionProps {
  trigger: boolean;
  onComplete?: () => void;
  particleCount?: number;
}

export function ParticleExplosion({ trigger, onComplete, particleCount = 2000 }: ParticleExplosionProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const [isExploding, setIsExploding] = useState(false);
  const [explosionProgress, setExplosionProgress] = useState(0);
  const startTimeRef = useRef<number | null>(null);

  const [initialPositions, velocities, colors, sizes] = useMemo(() => {
    const initialPositions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    // Create terminal-shaped particle arrangement
    const terminalWidth = 4;
    const terminalHeight = 3;

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;

      // Start in a rectangular terminal shape
      const isEdge = Math.random() > 0.3;

      if (isEdge) {
        // Edge particles
        const side = Math.floor(Math.random() * 4);
        switch (side) {
          case 0: // Top
            initialPositions[i3] = (Math.random() - 0.5) * terminalWidth;
            initialPositions[i3 + 1] = terminalHeight / 2;
            break;
          case 1: // Bottom
            initialPositions[i3] = (Math.random() - 0.5) * terminalWidth;
            initialPositions[i3 + 1] = -terminalHeight / 2;
            break;
          case 2: // Left
            initialPositions[i3] = -terminalWidth / 2;
            initialPositions[i3 + 1] = (Math.random() - 0.5) * terminalHeight;
            break;
          case 3: // Right
            initialPositions[i3] = terminalWidth / 2;
            initialPositions[i3 + 1] = (Math.random() - 0.5) * terminalHeight;
            break;
        }
      } else {
        // Interior particles
        initialPositions[i3] = (Math.random() - 0.5) * terminalWidth * 0.9;
        initialPositions[i3 + 1] = (Math.random() - 0.5) * terminalHeight * 0.9;
      }

      initialPositions[i3 + 2] = (Math.random() - 0.5) * 0.1;

      // Explosion velocities - radial outward
      const angle = Math.atan2(initialPositions[i3 + 1], initialPositions[i3]);
      const speed = Math.random() * 15 + 10;

      velocities[i3] = Math.cos(angle) * speed + (Math.random() - 0.5) * 5;
      velocities[i3 + 1] = Math.sin(angle) * speed + (Math.random() - 0.5) * 5;
      velocities[i3 + 2] = (Math.random() - 0.5) * 20 - 10; // Mostly backward

      // Cyan color with variation
      colors[i3] = 0 + Math.random() * 0.2;
      colors[i3 + 1] = 0.8 + Math.random() * 0.2;
      colors[i3 + 2] = 1;

      sizes[i] = Math.random() * 3 + 1;
    }

    return [initialPositions, velocities, colors, sizes];
  }, [particleCount]);

  useEffect(() => {
    if (trigger && !isExploding) {
      setIsExploding(true);
      startTimeRef.current = null;
    }
  }, [trigger, isExploding]);

  useFrame((state) => {
    if (!pointsRef.current || !isExploding) return;

    if (startTimeRef.current === null) {
      startTimeRef.current = state.clock.elapsedTime;
    }

    const elapsed = state.clock.elapsedTime - startTimeRef.current;
    const duration = 2.5;
    const progress = Math.min(elapsed / duration, 1);
    const easedProgress = easeOutExpo(progress);

    setExplosionProgress(progress);

    const positionAttr = pointsRef.current.geometry.attributes.position;
    const array = positionAttr.array as Float32Array;

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;

      // Apply velocity with easing
      array[i3] = initialPositions[i3] + velocities[i3] * easedProgress;
      array[i3 + 1] = initialPositions[i3 + 1] + velocities[i3 + 1] * easedProgress;
      array[i3 + 2] = initialPositions[i3 + 2] + velocities[i3 + 2] * easedProgress;
    }

    positionAttr.needsUpdate = true;

    // Update material
    const material = pointsRef.current.material as THREE.PointsMaterial;
    material.opacity = 1 - progress * 0.8;

    if (progress >= 1 && onComplete) {
      onComplete();
    }
  });

  if (!isExploding) return null;

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[initialPositions.slice(), 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={3}
        sizeAttenuation
        vertexColors
        transparent
        opacity={1}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
