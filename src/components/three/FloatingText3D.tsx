"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, Float } from "@react-three/drei";
import * as THREE from "three";

interface FloatingText3DProps {
  text: string;
  position?: [number, number, number];
  fontSize?: number;
  color?: string;
  emissive?: string;
  emissiveIntensity?: number;
  floating?: boolean;
  floatIntensity?: number;
  rotationSpeed?: number;
}

export function FloatingText3D({
  text,
  position = [0, 0, 0],
  fontSize = 1,
  color = "#00f5ff",
  emissive = "#00f5ff",
  emissiveIntensity = 0.5,
  floating = true,
  floatIntensity = 1,
  rotationSpeed = 0,
}: FloatingText3DProps) {
  const textRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!textRef.current || rotationSpeed === 0) return;
    textRef.current.rotation.y += delta * rotationSpeed;
  });

  const TextComponent = (
    <Text
      ref={textRef}
      position={position}
      fontSize={fontSize}
      font="/fonts/inter-bold.woff"
      anchorX="center"
      anchorY="middle"
      maxWidth={20}
    >
      {text}
      <meshStandardMaterial
        color={color}
        emissive={emissive}
        emissiveIntensity={emissiveIntensity}
        metalness={0.8}
        roughness={0.2}
      />
    </Text>
  );

  if (floating) {
    return (
      <Float
        speed={2}
        rotationIntensity={0.2}
        floatIntensity={floatIntensity}
        floatingRange={[-0.1, 0.1]}
      >
        {TextComponent}
      </Float>
    );
  }

  return TextComponent;
}

interface Text3DLayerProps {
  lines: string[];
  startPosition?: [number, number, number];
  spacing?: number;
  fontSize?: number;
  color?: string;
  scrollOffset?: number;
}

export function Text3DLayer({
  lines,
  startPosition = [0, 0, 0],
  spacing = 1.5,
  fontSize = 0.8,
  color = "#00f5ff",
  scrollOffset = 0,
}: Text3DLayerProps) {
  return (
    <group position={startPosition}>
      {lines.map((line, index) => (
        <FloatingText3D
          key={index}
          text={line}
          position={[0, -index * spacing + scrollOffset, 0]}
          fontSize={fontSize}
          color={color}
          floating={false}
        />
      ))}
    </group>
  );
}
