"use client";

import { useRef, useState } from "react";
import { useFrame, ThreeEvent } from "@react-three/fiber";
import { Text, Ring, Torus } from "@react-three/drei";
import * as THREE from "three";
import { PROFILE } from "@/data/profile";

interface ContactPortalProps {
  visible: boolean;
  onContactClick?: () => void;
}

export function ContactPortal({ visible, onContactClick }: ContactPortalProps) {
  const groupRef = useRef<THREE.Group>(null);
  const portalRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (!groupRef.current || !portalRef.current) return;
    const time = state.clock.elapsedTime;

    // Portal rotation
    portalRef.current.rotation.z = time * 0.2;

    // Pulse effect
    const scale = hovered ? 1.1 + Math.sin(time * 5) * 0.05 : 1;
    portalRef.current.scale.setScalar(scale);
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
    onContactClick?.();
  };

  if (!visible) return null;

  return (
    <group ref={groupRef}>
      {/* Title */}
      <Text
        position={[0, 3, 0]}
        fontSize={0.4}
        color="#00f5ff"
        anchorX="center"
        fontWeight="bold"
      >
        INITIALIZE CONNECTION
      </Text>

      {/* Portal rings */}
      <group position={[0, 0, 0]}>
        <Ring
          ref={portalRef}
          args={[1.8, 2, 64]}
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
          onClick={handleClick}
        >
          <meshStandardMaterial
            color="#00f5ff"
            emissive="#00f5ff"
            emissiveIntensity={hovered ? 0.8 : 0.3}
            metalness={0.9}
            roughness={0.1}
            side={THREE.DoubleSide}
          />
        </Ring>

        {/* Inner decorative rings */}
        <Torus args={[1.5, 0.02, 16, 64]} rotation={[Math.PI / 2, 0, 0]}>
          <meshBasicMaterial color="#8b5cf6" transparent opacity={0.5} />
        </Torus>

        <Torus args={[1.2, 0.02, 16, 64]} rotation={[Math.PI / 2, 0, 0]}>
          <meshBasicMaterial color="#00f5ff" transparent opacity={0.3} />
        </Torus>

        {/* Center CTA */}
        <Text
          position={[0, 0.1, 0.1]}
          fontSize={0.15}
          color={hovered ? "#ffffff" : "#00f5ff"}
          anchorX="center"
          fontWeight="bold"
        >
          CLICK TO
        </Text>
        <Text
          position={[0, -0.15, 0.1]}
          fontSize={0.2}
          color={hovered ? "#ffffff" : "#00f5ff"}
          anchorX="center"
          fontWeight="bold"
        >
          CONNECT
        </Text>
      </group>

      {/* Contact info cards */}
      <ContactCard
        icon="@"
        label="EMAIL"
        value={PROFILE.email}
        position={[-3, 0, 0]}
        color="#00f5ff"
      />

      <ContactCard
        icon="#"
        label="PHONE"
        value={PROFILE.phone}
        position={[3, 0, 0]}
        color="#8b5cf6"
      />

      {/* Tagline */}
      <Text
        position={[0, -2.5, 0]}
        fontSize={0.15}
        color="#888888"
        anchorX="center"
        maxWidth={6}
        textAlign="center"
      >
        {PROFILE.tagline}
      </Text>
    </group>
  );
}

interface ContactCardProps {
  icon: string;
  label: string;
  value: string;
  position: [number, number, number];
  color: string;
}

function ContactCard({ icon, label, value, position, color }: ContactCardProps) {
  const [hovered, setHovered] = useState(false);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.elapsedTime;
    groupRef.current.position.y = position[1] + Math.sin(time + position[0]) * 0.05;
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
    if (label === "EMAIL") {
      window.location.href = `mailto:${value}`;
    } else if (label === "PHONE") {
      window.location.href = `tel:${value.replace(/\s/g, "")}`;
    }
  };

  return (
    <group
      ref={groupRef}
      position={position}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onClick={handleClick}
    >
      {/* Card background */}
      <mesh>
        <planeGeometry args={[2.5, 1.2]} />
        <meshBasicMaterial
          color="#0d0d14"
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* Border */}
      <mesh>
        <planeGeometry args={[2.55, 1.25]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={hovered ? 0.8 : 0.3}
          wireframe
        />
      </mesh>

      {/* Icon */}
      <Text
        position={[-0.9, 0.2, 0.01]}
        fontSize={0.3}
        color={color}
        anchorX="center"
      >
        {icon}
      </Text>

      {/* Label */}
      <Text
        position={[0.2, 0.25, 0.01]}
        fontSize={0.1}
        color="#888888"
        anchorX="left"
      >
        {label}
      </Text>

      {/* Value */}
      <Text
        position={[0.2, -0.05, 0.01]}
        fontSize={0.12}
        color={hovered ? "#ffffff" : color}
        anchorX="left"
        maxWidth={1.8}
      >
        {value}
      </Text>

      {/* Hover hint */}
      {hovered && (
        <Text
          position={[0, -0.45, 0.01]}
          fontSize={0.08}
          color="#888888"
          anchorX="center"
        >
          Click to {label === "EMAIL" ? "send email" : "call"}
        </Text>
      )}
    </group>
  );
}
