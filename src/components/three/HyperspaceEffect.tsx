"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface HyperspaceEffectProps {
  active: boolean;
  scrollProgress: number;
  intensity?: number;
}

export function HyperspaceEffect({ active, scrollProgress, intensity = 1 }: HyperspaceEffectProps) {
  const linesRef = useRef<THREE.LineSegments>(null);
  const materialRef = useRef<THREE.LineBasicMaterial>(null);

  const lineCount = 200;
  const lineLength = 50;

  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(lineCount * 6); // 2 vertices per line, 3 components each
    const colors = new Float32Array(lineCount * 6);

    for (let i = 0; i < lineCount; i++) {
      const i6 = i * 6;

      // Random position in a cylinder
      const theta = Math.random() * Math.PI * 2;
      const radius = Math.random() * 30 + 5;
      const z = Math.random() * -200;

      const x = Math.cos(theta) * radius;
      const y = Math.sin(theta) * radius;

      // Start point
      positions[i6] = x;
      positions[i6 + 1] = y;
      positions[i6 + 2] = z;

      // End point (stretched backward)
      positions[i6 + 3] = x;
      positions[i6 + 4] = y;
      positions[i6 + 5] = z - lineLength;

      // Color gradient (cyan to white)
      const brightness = Math.random() * 0.5 + 0.5;
      colors[i6] = brightness * 0.2;
      colors[i6 + 1] = brightness;
      colors[i6 + 2] = 1;
      colors[i6 + 3] = brightness * 0.2;
      colors[i6 + 4] = brightness;
      colors[i6 + 5] = 1;
    }

    return [positions, colors];
  }, []);

  useFrame((state, delta) => {
    if (!linesRef.current || !active) return;

    const positionAttr = linesRef.current.geometry.attributes.position;
    const array = positionAttr.array as Float32Array;

    const speed = (5 + scrollProgress * 50) * intensity;

    for (let i = 0; i < lineCount; i++) {
      const i6 = i * 6;

      // Move lines toward camera
      array[i6 + 2] += speed * delta;
      array[i6 + 5] += speed * delta;

      // Reset lines that pass the camera
      if (array[i6 + 2] > 50) {
        const theta = Math.random() * Math.PI * 2;
        const radius = Math.random() * 30 + 5;

        array[i6] = Math.cos(theta) * radius;
        array[i6 + 1] = Math.sin(theta) * radius;
        array[i6 + 2] = -200;

        array[i6 + 3] = array[i6];
        array[i6 + 4] = array[i6 + 1];
        array[i6 + 5] = array[i6 + 2] - lineLength * (1 + scrollProgress);
      }
    }

    positionAttr.needsUpdate = true;

    // Adjust opacity based on scroll
    if (materialRef.current) {
      materialRef.current.opacity = Math.min(0.8, scrollProgress * 2) * intensity;
    }
  });

  if (!active) return null;

  return (
    <lineSegments ref={linesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <lineBasicMaterial
        ref={materialRef}
        vertexColors
        transparent
        opacity={0}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </lineSegments>
  );
}
