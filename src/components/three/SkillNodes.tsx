"use client";

import { useRef, useMemo, useState } from "react";
import { useFrame, ThreeEvent } from "@react-three/fiber";
import { Text, Sphere, Line } from "@react-three/drei";
import * as THREE from "three";
import { SKILLS } from "@/data/profile";

interface SkillNodeProps {
  name: string;
  level: number;
  position: [number, number, number];
  color: string;
  onHover?: (name: string | null) => void;
}

function SkillNode({ name, level, position, color, onHover }: SkillNodeProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const scale = 0.1 + (level / 100) * 0.15;

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.elapsedTime;
    meshRef.current.rotation.y = time * 0.5;
    meshRef.current.rotation.x = Math.sin(time * 0.3) * 0.1;

    // Pulse effect when hovered
    if (hovered) {
      meshRef.current.scale.setScalar(scale * (1 + Math.sin(time * 5) * 0.1));
    } else {
      meshRef.current.scale.setScalar(scale);
    }
  });

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHovered(true);
    onHover?.(name);
    document.body.style.cursor = "pointer";
  };

  const handlePointerOut = () => {
    setHovered(false);
    onHover?.(null);
    document.body.style.cursor = "auto";
  };

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={hovered ? 1 : 0.3}
          metalness={0.8}
          roughness={0.2}
          wireframe
        />
      </mesh>

      {/* Glow sphere */}
      <Sphere args={[scale * 0.8, 16, 16]} visible={hovered}>
        <meshBasicMaterial color={color} transparent opacity={0.2} />
      </Sphere>

      {/* Label */}
      <Text
        position={[0, scale + 0.3, 0]}
        fontSize={0.15}
        color={hovered ? "#ffffff" : color}
        anchorX="center"
        anchorY="bottom"
        outlineWidth={0.02}
        outlineColor="#000000"
      >
        {name}
      </Text>

      {/* Level indicator */}
      {hovered && (
        <Text
          position={[0, -scale - 0.2, 0]}
          fontSize={0.1}
          color={color}
          anchorX="center"
          anchorY="top"
        >
          {level}%
        </Text>
      )}
    </group>
  );
}

interface SkillCategoryProps {
  category: keyof typeof SKILLS;
  centerPosition: [number, number, number];
  onHover?: (name: string | null) => void;
}

function SkillCategory({ category, centerPosition, onHover }: SkillCategoryProps) {
  const data = SKILLS[category];
  const nodePositions = useMemo(() => {
    const positions: [number, number, number][] = [];
    const count = data.items.length;
    const radius = 1.5;

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius * 0.6;
      const z = Math.sin(angle * 2) * 0.3;
      positions.push([x, y, z]);
    }

    return positions;
  }, [data.items.length]);

  // Connection lines
  const linePoints = useMemo(() => {
    const points: THREE.Vector3[][] = [];
    const center = new THREE.Vector3(0, 0, 0);

    nodePositions.forEach((pos) => {
      points.push([center, new THREE.Vector3(...pos)]);
    });

    return points;
  }, [nodePositions]);

  return (
    <group position={centerPosition}>
      {/* Category title */}
      <Text
        position={[0, 2.2, 0]}
        fontSize={0.3}
        color={data.color}
        anchorX="center"
        fontWeight="bold"
        outlineWidth={0.02}
        outlineColor="#000000"
      >
        {data.title.toUpperCase()}
      </Text>

      {/* Connection lines */}
      {linePoints.map((points, i) => (
        <Line
          key={`line-${i}`}
          points={points}
          color={data.color}
          lineWidth={1}
          transparent
          opacity={0.3}
        />
      ))}

      {/* Skill nodes */}
      {data.items.map((skill, index) => (
        <SkillNode
          key={skill.name}
          name={skill.name}
          level={skill.level}
          position={nodePositions[index]}
          color={data.color}
          onHover={onHover}
        />
      ))}
    </group>
  );
}

interface TechNebulaProps {
  visible: boolean;
  scrollProgress: number;
}

export function TechNebula({ visible, scrollProgress }: TechNebulaProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.elapsedTime;

    // Gentle rotation of entire nebula
    groupRef.current.rotation.y = time * 0.05;

    // Parallax based on scroll
    groupRef.current.position.z = -scrollProgress * 10;
  });

  if (!visible) return null;

  return (
    <group ref={groupRef}>
      {/* Ambient particles */}
      <NebulaParticles />

      {/* Skill categories positioned in space */}
      <SkillCategory
        category="frontend"
        centerPosition={[-4, 1, 0]}
        onHover={setHoveredSkill}
      />
      <SkillCategory
        category="backend"
        centerPosition={[4, 1, 0]}
        onHover={setHoveredSkill}
      />
      <SkillCategory
        category="mobile"
        centerPosition={[-2, -2, 2]}
        onHover={setHoveredSkill}
      />
      <SkillCategory
        category="tools"
        centerPosition={[2, -2, 2]}
        onHover={setHoveredSkill}
      />
    </group>
  );
}

function NebulaParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const particleCount = 500;

  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;

      positions[i3] = (Math.random() - 0.5) * 20;
      positions[i3 + 1] = (Math.random() - 0.5) * 10;
      positions[i3 + 2] = (Math.random() - 0.5) * 10;

      // Mix of category colors
      const colorChoice = Math.random();
      if (colorChoice < 0.25) {
        // Cyan
        colors[i3] = 0;
        colors[i3 + 1] = 0.96;
        colors[i3 + 2] = 1;
      } else if (colorChoice < 0.5) {
        // Purple
        colors[i3] = 0.55;
        colors[i3 + 1] = 0.36;
        colors[i3 + 2] = 0.96;
      } else if (colorChoice < 0.75) {
        // Pink
        colors[i3] = 0.93;
        colors[i3 + 1] = 0.29;
        colors[i3 + 2] = 0.6;
      } else {
        // Green
        colors[i3] = 0.06;
        colors[i3 + 1] = 0.73;
        colors[i3 + 2] = 0.51;
      }
    }

    return [positions, colors];
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const time = state.clock.elapsedTime;

    const positionAttr = pointsRef.current.geometry.attributes.position;
    const array = positionAttr.array as Float32Array;

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      // Gentle floating movement
      array[i3 + 1] += Math.sin(time + i) * 0.001;
    }

    positionAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
