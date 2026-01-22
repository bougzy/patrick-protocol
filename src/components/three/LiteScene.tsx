"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface LiteSceneProps {
  scrollProgress: number;
}

// Minimal star field - much lighter than full version
function LiteStars({ count = 500, scrollProgress }: { count?: number; scrollProgress: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const radius = Math.random() * 30 + 5;
      pos[i * 3] = Math.cos(theta) * radius;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 50;
      pos[i * 3 + 2] = Math.sin(theta) * radius - 25;
    }
    return pos;
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.02;

    // Simple parallax
    pointsRef.current.position.z = scrollProgress * 20;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={1.5}
        color="#00f5ff"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

// Simple floating particles
function FloatingParticles({ scrollProgress }: { scrollProgress: number }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.elapsedTime;
    groupRef.current.rotation.y = time * 0.05;
    groupRef.current.position.z = -scrollProgress * 10;
  });

  const particles = useMemo(() => {
    const items = [];
    for (let i = 0; i < 20; i++) {
      items.push({
        position: [
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 20,
        ] as [number, number, number],
        color: Math.random() > 0.5 ? "#00f5ff" : "#8b5cf6",
        scale: Math.random() * 0.3 + 0.1,
      });
    }
    return items;
  }, []);

  return (
    <group ref={groupRef}>
      {particles.map((p, i) => (
        <mesh key={i} position={p.position} scale={p.scale}>
          <icosahedronGeometry args={[1, 0]} />
          <meshBasicMaterial color={p.color} wireframe transparent opacity={0.5} />
        </mesh>
      ))}
    </group>
  );
}

export function LiteScene({ scrollProgress }: LiteSceneProps) {
  return (
    <div className="canvas-container">
      <Canvas
        dpr={1} // Lower DPR for performance
        gl={{
          antialias: false, // Disable for performance
          alpha: true,
          powerPreference: "low-power",
        }}
        camera={{
          fov: 75,
          near: 0.1,
          far: 100,
          position: [0, 0, 5],
        }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.2} />
          <LiteStars scrollProgress={scrollProgress} />
          <FloatingParticles scrollProgress={scrollProgress} />
        </Suspense>
      </Canvas>
    </div>
  );
}
