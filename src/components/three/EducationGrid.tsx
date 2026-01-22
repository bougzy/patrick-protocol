"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, Line } from "@react-three/drei";
import * as THREE from "three";
import { EDUCATION } from "@/data/profile";

interface GridLinesProps {
  size: number;
  divisions: number;
  color: string;
}

function GridLines({ size, divisions, color }: GridLinesProps) {
  const lines = useMemo(() => {
    const lineData: [THREE.Vector3, THREE.Vector3][] = [];
    const half = size / 2;
    const step = size / divisions;

    // Horizontal lines
    for (let i = 0; i <= divisions; i++) {
      const z = -half + i * step;
      lineData.push([
        new THREE.Vector3(-half, 0, z),
        new THREE.Vector3(half, 0, z),
      ]);
    }

    // Vertical lines
    for (let i = 0; i <= divisions; i++) {
      const x = -half + i * step;
      lineData.push([
        new THREE.Vector3(x, 0, -half),
        new THREE.Vector3(x, 0, half),
      ]);
    }

    return lineData;
  }, [size, divisions]);

  return (
    <group>
      {lines.map((points, i) => (
        <Line
          key={i}
          points={points}
          color={color}
          lineWidth={1}
          transparent
          opacity={0.3}
        />
      ))}
    </group>
  );
}

function FloatingEquation({ equation, position, color }: { equation: string; position: [number, number, number]; color: string }) {
  const textRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!textRef.current) return;
    const time = state.clock.elapsedTime;
    textRef.current.position.y = position[1] + Math.sin(time * 0.5 + position[0]) * 0.1;
    textRef.current.rotation.y = Math.sin(time * 0.3) * 0.1;
  });

  return (
    <Text
      ref={textRef}
      position={position}
      fontSize={0.15}
      color={color}
      anchorX="center"
      fillOpacity={0.5}
    >
      {equation}
    </Text>
  );
}

interface EducationGridProps {
  visible: boolean;
  scrollProgress: number;
}

export function EducationGrid({ visible, scrollProgress }: EducationGridProps) {
  const groupRef = useRef<THREE.Group>(null);

  const equations = [
    "f(x) = \u03A3 n\u00B2",
    "\u222B x dx",
    "P(A|B)",
    "\u03C3\u00B2 = E[(X-\u03BC)\u00B2]",
    "y = mx + b",
    "\u2207 \u00B7 F = 0",
    "lim x\u2192\u221E",
    "d/dx",
  ];

  const equationPositions: [number, number, number][] = [
    [-4, 1, -2],
    [4, 0.8, -3],
    [-3, 1.2, 1],
    [3, 1, 2],
    [-5, 0.9, 0],
    [5, 1.1, -1],
    [-2, 1.3, -4],
    [2, 0.7, 3],
  ];

  useFrame(() => {
    if (!groupRef.current) return;
    groupRef.current.position.z = -scrollProgress * 5;
  });

  if (!visible) return null;

  return (
    <group ref={groupRef}>
      {/* Foundation grid */}
      <group position={[0, -2, 0]}>
        <GridLines size={20} divisions={20} color="#00f5ff" />
      </group>

      {/* Main education info */}
      <group position={[0, 0, 0]}>
        {/* Title */}
        <Text
          position={[0, 2, 0]}
          fontSize={0.35}
          color="#00f5ff"
          anchorX="center"
          fontWeight="bold"
        >
          THE FOUNDATION
        </Text>

        {/* Degree */}
        <Text
          position={[0, 1.2, 0]}
          fontSize={0.3}
          color="#ffffff"
          anchorX="center"
          fontWeight="bold"
        >
          {EDUCATION.degree}
        </Text>

        {/* Field */}
        <Text
          position={[0, 0.7, 0]}
          fontSize={0.25}
          color="#8b5cf6"
          anchorX="center"
        >
          {EDUCATION.field}
        </Text>

        {/* University */}
        <Text
          position={[0, 0.2, 0]}
          fontSize={0.18}
          color="#888888"
          anchorX="center"
        >
          {EDUCATION.university}
        </Text>

        {/* Description */}
        <Text
          position={[0, -0.5, 0]}
          fontSize={0.12}
          color="#666666"
          anchorX="center"
          maxWidth={8}
          textAlign="center"
          lineHeight={1.5}
        >
          {EDUCATION.description}
        </Text>
      </group>

      {/* Floating equations representing mathematical foundation */}
      {equations.map((eq, i) => (
        <FloatingEquation
          key={i}
          equation={eq}
          position={equationPositions[i]}
          color={i % 2 === 0 ? "#00f5ff" : "#8b5cf6"}
        />
      ))}

      {/* Animated data points rising from grid */}
      <RisingDataPoints />
    </group>
  );
}

function RisingDataPoints() {
  const pointsRef = useRef<THREE.Points>(null);
  const particleCount = 100;

  const [positions, velocities] = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 15;
      positions[i * 3 + 1] = -2 + Math.random() * 4;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 15;
      velocities[i] = Math.random() * 0.02 + 0.005;
    }

    return [positions, velocities];
  }, []);

  useFrame(() => {
    if (!pointsRef.current) return;

    const positionAttr = pointsRef.current.geometry.attributes.position;
    const array = positionAttr.array as Float32Array;

    for (let i = 0; i < particleCount; i++) {
      array[i * 3 + 1] += velocities[i];

      // Reset when too high
      if (array[i * 3 + 1] > 3) {
        array[i * 3 + 1] = -2;
        array[i * 3] = (Math.random() - 0.5) * 15;
        array[i * 3 + 2] = (Math.random() - 0.5) * 15;
      }
    }

    positionAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        color="#00f5ff"
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
