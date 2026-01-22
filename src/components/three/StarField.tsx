"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface StarFieldProps {
  count?: number;
  depth?: number;
  speed?: number;
  scrollProgress?: number;
}

export function StarField({ count = 3000, depth = 100, speed = 0.5, scrollProgress = 0 }: StarFieldProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.PointsMaterial>(null);

  const [positions, colors, sizes] = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      // Distribute stars in a cylindrical volume
      const theta = Math.random() * Math.PI * 2;
      const radius = Math.random() * 50 + 5;

      positions[i3] = Math.cos(theta) * radius;
      positions[i3 + 1] = (Math.random() - 0.5) * 100;
      positions[i3 + 2] = Math.sin(theta) * radius - depth / 2;

      // Color variation between cyan and purple
      const colorMix = Math.random();
      colors[i3] = colorMix < 0.7 ? 0 : 0.5; // R
      colors[i3 + 1] = colorMix < 0.7 ? 0.96 : 0.36; // G
      colors[i3 + 2] = 1; // B

      sizes[i] = Math.random() * 2 + 0.5;
    }

    return [positions, colors, sizes];
  }, [count, depth]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;

    // Rotate slowly
    pointsRef.current.rotation.y += delta * 0.02 * speed;

    // Move stars based on scroll progress (hyperspace effect)
    const positionAttr = pointsRef.current.geometry.attributes.position;
    const array = positionAttr.array as Float32Array;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      array[i3 + 2] += scrollProgress * 2 + delta * speed;

      // Reset stars that go past camera
      if (array[i3 + 2] > 50) {
        array[i3 + 2] = -depth;
      }
    }

    positionAttr.needsUpdate = true;

    // Update material opacity based on scroll
    if (materialRef.current) {
      materialRef.current.opacity = Math.min(1, 0.6 + scrollProgress * 0.4);
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
        <bufferAttribute
          attach="attributes-size"
          args={[sizes, 1]}
        />
      </bufferGeometry>
      <pointsMaterial
        ref={materialRef}
        size={2}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
