"use client";

import { useRef, useState } from "react";
import { useFrame, ThreeEvent } from "@react-three/fiber";
import { Text, RoundedBox, Float } from "@react-three/drei";
import * as THREE from "three";

interface ProjectMonolithProps {
  title: string;
  subtitle: string;
  description: string;
  techStack: readonly string[];
  metrics: readonly string[];
  color: string;
  position: [number, number, number];
  rotation?: [number, number, number];
  index: number;
}

export function ProjectMonolith({
  title,
  subtitle,
  description,
  techStack,
  metrics,
  color,
  position,
  rotation = [0, 0, 0],
  index,
}: ProjectMonolithProps) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);

  useFrame((state) => {
    if (!groupRef.current || !meshRef.current) return;
    const time = state.clock.elapsedTime;

    // Subtle floating animation
    groupRef.current.position.y = position[1] + Math.sin(time * 0.5 + index) * 0.1;

    // Glow pulse on hover
    const material = meshRef.current.material as THREE.MeshStandardMaterial;
    if (hovered) {
      material.emissiveIntensity = 0.3 + Math.sin(time * 3) * 0.1;
    } else {
      material.emissiveIntensity = 0.1;
    }
  });

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHovered(true);
    document.body.style.cursor = "pointer";
  };

  const handlePointerOut = () => {
    setHovered(false);
    document.body.style.cursor = "auto";
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    setClicked(!clicked);
  };

  return (
    <Float
      speed={1.5}
      rotationIntensity={0.1}
      floatIntensity={0.3}
      enabled={!hovered}
    >
      <group
        ref={groupRef}
        position={position}
        rotation={rotation as unknown as THREE.Euler}
      >
        {/* Main monolith slab */}
        <RoundedBox
          ref={meshRef}
          args={[3, 4, 0.3]}
          radius={0.05}
          smoothness={4}
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
          onClick={handleClick}
        >
          <meshStandardMaterial
            color="#0d0d14"
            emissive={color}
            emissiveIntensity={0.1}
            metalness={0.9}
            roughness={0.1}
            side={THREE.DoubleSide}
          />
        </RoundedBox>

        {/* Edge glow */}
        <RoundedBox args={[3.05, 4.05, 0.25]} radius={0.05} smoothness={4}>
          <meshBasicMaterial
            color={color}
            transparent
            opacity={hovered ? 0.3 : 0.1}
            wireframe
          />
        </RoundedBox>

        {/* Content */}
        <group position={[0, 0, 0.2]}>
          {/* Title */}
          <Text
            position={[0, 1.5, 0]}
            fontSize={0.25}
            color={color}
            anchorX="center"
            fontWeight="bold"
            maxWidth={2.5}
          >
            {title.toUpperCase()}
          </Text>

          {/* Subtitle */}
          <Text
            position={[0, 1.15, 0]}
            fontSize={0.12}
            color="#888888"
            anchorX="center"
          >
            {subtitle}
          </Text>

          {/* Divider line */}
          <mesh position={[0, 0.9, 0]}>
            <boxGeometry args={[2, 0.01, 0.01]} />
            <meshBasicMaterial color={color} transparent opacity={0.5} />
          </mesh>

          {/* Description (shown on hover/click) */}
          {(hovered || clicked) && (
            <Text
              position={[0, 0.4, 0]}
              fontSize={0.1}
              color="#cccccc"
              anchorX="center"
              maxWidth={2.5}
              textAlign="center"
              lineHeight={1.4}
            >
              {description}
            </Text>
          )}

          {/* Tech stack */}
          <group position={[0, -0.3, 0]}>
            <Text
              position={[0, 0.3, 0]}
              fontSize={0.08}
              color="#666666"
              anchorX="center"
            >
              TECH STACK
            </Text>
            {techStack.map((tech, i) => (
              <Text
                key={tech}
                position={[(i - (techStack.length - 1) / 2) * 0.6, 0.05, 0]}
                fontSize={0.09}
                color={color}
                anchorX="center"
              >
                {tech}
              </Text>
            ))}
          </group>

          {/* Metrics */}
          <group position={[0, -0.9, 0]}>
            {metrics.map((metric, i) => (
              <Text
                key={metric}
                position={[0, -i * 0.2, 0]}
                fontSize={0.1}
                color="#ffffff"
                anchorX="center"
              >
                {metric}
              </Text>
            ))}
          </group>
        </group>

        {/* Category badge */}
        <group position={[-1.2, 1.7, 0.2]}>
          <mesh>
            <circleGeometry args={[0.15, 32]} />
            <meshBasicMaterial color={color} />
          </mesh>
          <Text
            position={[0, 0, 0.01]}
            fontSize={0.06}
            color="#000000"
            anchorX="center"
            anchorY="middle"
          >
            {(index + 1).toString().padStart(2, "0")}
          </Text>
        </group>
      </group>
    </Float>
  );
}

interface ProjectMonolithsProps {
  visible: boolean;
  scrollProgress: number;
  projects: readonly {
    id: number;
    title: string;
    subtitle: string;
    description: string;
    techStack: readonly string[];
    metrics: readonly string[];
    color: string;
  }[];
}

export function ProjectMonoliths({ visible, scrollProgress, projects }: ProjectMonolithsProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!groupRef.current) return;
    // Parallax movement based on scroll
    groupRef.current.position.z = -scrollProgress * 5;
  });

  if (!visible) return null;

  const positions: [number, number, number][] = [
    [-4, 0, 0],
    [0, 0.5, -3],
    [4, 0, 0],
    [0, -0.5, -6],
  ];

  const rotations: [number, number, number][] = [
    [0, 0.3, 0],
    [0, 0, 0],
    [0, -0.3, 0],
    [0, 0, 0],
  ];

  return (
    <group ref={groupRef}>
      {projects.map((project, index) => (
        <ProjectMonolith
          key={project.id}
          {...project}
          position={positions[index]}
          rotation={rotations[index]}
          index={index}
        />
      ))}
    </group>
  );
}
