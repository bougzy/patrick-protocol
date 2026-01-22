"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, Line } from "@react-three/drei";
import * as THREE from "three";
import { EXPERIENCE } from "@/data/profile";

interface TimelineNodeProps {
  experience: typeof EXPERIENCE[number];
  position: [number, number, number];
  index: number;
}

function TimelineNode({ experience, position, index }: TimelineNodeProps) {
  const groupRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!groupRef.current || !pulseRef.current) return;
    const time = state.clock.elapsedTime;

    // Pulse animation
    const scale = 1 + Math.sin(time * 2 + index) * 0.1;
    pulseRef.current.scale.setScalar(scale);

    // Gentle hover
    groupRef.current.position.y = position[1] + Math.sin(time + index) * 0.05;
  });

  const isCurrent = experience.endYear === null;
  const nodeColor = isCurrent ? "#00f5ff" : "#8b5cf6";

  return (
    <group ref={groupRef} position={position}>
      {/* Node point */}
      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial
          color={nodeColor}
          emissive={nodeColor}
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Outer ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.25, 0.02, 16, 32]} />
        <meshBasicMaterial color={nodeColor} transparent opacity={0.5} />
      </mesh>

      {/* Company name */}
      <Text
        position={[0.5, 0.3, 0]}
        fontSize={0.2}
        color={nodeColor}
        anchorX="left"
        fontWeight="bold"
      >
        {experience.company}
      </Text>

      {/* Role */}
      <Text
        position={[0.5, 0.05, 0]}
        fontSize={0.12}
        color="#ffffff"
        anchorX="left"
      >
        {experience.role}
      </Text>

      {/* Period */}
      <Text
        position={[0.5, -0.15, 0]}
        fontSize={0.1}
        color="#888888"
        anchorX="left"
      >
        {experience.period}
      </Text>

      {/* Current indicator */}
      {isCurrent && (
        <group position={[-0.5, 0.3, 0]}>
          <mesh>
            <boxGeometry args={[0.4, 0.15, 0.05]} />
            <meshBasicMaterial color="#10b981" />
          </mesh>
          <Text
            position={[0, 0, 0.03]}
            fontSize={0.07}
            color="#000000"
            anchorX="center"
            anchorY="middle"
          >
            CURRENT
          </Text>
        </group>
      )}
    </group>
  );
}

interface DataStreamProps {
  startPos: [number, number, number];
  endPos: [number, number, number];
  color: string;
}

function DataStream({ startPos, endPos, color }: DataStreamProps) {
  const lineRef = useRef<THREE.Line>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const particleCount = 20;

  const [positions] = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const t = i / particleCount;
      positions[i * 3] = startPos[0] + (endPos[0] - startPos[0]) * t;
      positions[i * 3 + 1] = startPos[1] + (endPos[1] - startPos[1]) * t;
      positions[i * 3 + 2] = startPos[2] + (endPos[2] - startPos[2]) * t;
    }
    return [positions];
  }, [startPos, endPos]);

  useFrame((state) => {
    if (!particlesRef.current) return;
    const time = state.clock.elapsedTime;

    const positionAttr = particlesRef.current.geometry.attributes.position;
    const array = positionAttr.array as Float32Array;

    for (let i = 0; i < particleCount; i++) {
      const baseT = (i / particleCount + time * 0.3) % 1;
      array[i * 3] = startPos[0] + (endPos[0] - startPos[0]) * baseT;
      array[i * 3 + 1] = startPos[1] + (endPos[1] - startPos[1]) * baseT;
      array[i * 3 + 2] = startPos[2] + (endPos[2] - startPos[2]) * baseT;
    }

    positionAttr.needsUpdate = true;
  });

  return (
    <group>
      {/* Static line */}
      <Line
        points={[startPos, endPos]}
        color={color}
        lineWidth={1}
        transparent
        opacity={0.3}
        dashed
        dashSize={0.1}
        gapSize={0.05}
      />

      {/* Animated particles along line */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.05}
          color={color}
          transparent
          opacity={0.8}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

interface MetricAlertProps {
  text: string;
  position: [number, number, number];
}

function MetricAlert({ text, position }: MetricAlertProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.elapsedTime;

    // Pulse effect
    groupRef.current.scale.setScalar(1 + Math.sin(time * 3) * 0.05);
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Background glow */}
      <mesh>
        <planeGeometry args={[4, 0.6]} />
        <meshBasicMaterial
          color="#10b981"
          transparent
          opacity={0.15}
        />
      </mesh>

      {/* Border */}
      <mesh>
        <planeGeometry args={[4.05, 0.65]} />
        <meshBasicMaterial
          color="#10b981"
          transparent
          opacity={0.5}
          wireframe
        />
      </mesh>

      {/* Alert icon */}
      <Text
        position={[-1.5, 0, 0.01]}
        fontSize={0.2}
        color="#10b981"
        anchorX="center"
      >
        [!]
      </Text>

      {/* Alert text */}
      <Text
        position={[0.3, 0, 0.01]}
        fontSize={0.18}
        color="#ffffff"
        anchorX="center"
        fontWeight="bold"
      >
        {text}
      </Text>
    </group>
  );
}

interface CareerTimelineProps {
  visible: boolean;
  scrollProgress: number;
}

export function CareerTimeline({ visible, scrollProgress }: CareerTimelineProps) {
  const groupRef = useRef<THREE.Group>(null);

  const nodePositions: [number, number, number][] = [
    [-3, 2, 0],
    [0, 0, -2],
    [3, -2, 0],
  ];

  useFrame(() => {
    if (!groupRef.current) return;
    groupRef.current.position.z = -scrollProgress * 5;
  });

  if (!visible) return null;

  return (
    <group ref={groupRef}>
      {/* Timeline title */}
      <Text
        position={[0, 4, 0]}
        fontSize={0.4}
        color="#00f5ff"
        anchorX="center"
        fontWeight="bold"
      >
        CAREER TRAJECTORY
      </Text>

      {/* Experience nodes */}
      {EXPERIENCE.map((exp, index) => (
        <TimelineNode
          key={exp.id}
          experience={exp}
          position={nodePositions[index]}
          index={index}
        />
      ))}

      {/* Data streams connecting nodes */}
      <DataStream
        startPos={nodePositions[0]}
        endPos={nodePositions[1]}
        color="#8b5cf6"
      />
      <DataStream
        startPos={nodePositions[1]}
        endPos={nodePositions[2]}
        color="#8b5cf6"
      />

      {/* Achievement alert */}
      <MetricAlert
        text="25% RUNTIME ERROR REDUCTION"
        position={[0, -4, 0]}
      />
    </group>
  );
}
