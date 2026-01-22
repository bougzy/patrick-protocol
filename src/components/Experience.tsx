"use client";

import { useRef, useEffect, useCallback, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import {
  StarField,
  ParticleExplosion,
  HyperspaceEffect,
  TechNebula,
  ProjectMonoliths,
  CareerTimeline,
  EducationGrid,
  ContactPortal,
} from "@/components/three";
import { Text } from "@react-three/drei";
import { PROFILE, PROJECTS } from "@/data/profile";

interface ExperienceProps {
  scrollProgress: number;
  terminalComplete: boolean;
  onContactClick?: () => void;
}

export function Experience({
  scrollProgress,
  terminalComplete,
  onContactClick,
}: ExperienceProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [showParticles, setShowParticles] = useState(false);
  const [particlesComplete, setParticlesComplete] = useState(false);
  const { camera } = useThree();

  // Calculate current section based on scroll progress
  const currentSection = Math.floor(scrollProgress * 6);

  // Handle camera movement based on scroll
  useFrame(() => {
    if (!groupRef.current) return;

    // Z-axis depth penetration effect
    const targetZ = 5 - scrollProgress * 50;
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.05);

    // Subtle camera sway
    const time = Date.now() * 0.001;
    camera.position.x = Math.sin(time * 0.2) * 0.2;
    camera.position.y = Math.cos(time * 0.15) * 0.1;
  });

  // Trigger particle explosion when terminal completes
  useEffect(() => {
    if (terminalComplete && !showParticles) {
      setShowParticles(true);
    }
  }, [terminalComplete, showParticles]);

  const handleParticlesComplete = useCallback(() => {
    setParticlesComplete(true);
  }, []);

  // Section visibility based on scroll progress
  const getSectionVisibility = (sectionIndex: number) => {
    const sectionProgress = scrollProgress * 6;
    const sectionStart = sectionIndex;
    const sectionEnd = sectionIndex + 1.5;
    return sectionProgress >= sectionStart - 0.5 && sectionProgress <= sectionEnd;
  };

  return (
    <group ref={groupRef}>
      {/* Background star field - always visible */}
      <StarField
        count={2000}
        depth={150}
        speed={0.5}
        scrollProgress={scrollProgress}
      />

      {/* Particle explosion effect */}
      <ParticleExplosion
        trigger={showParticles}
        onComplete={handleParticlesComplete}
      />

      {/* Hyperspace effect when scrolling */}
      <HyperspaceEffect
        active={particlesComplete && scrollProgress > 0.05}
        scrollProgress={scrollProgress}
        intensity={1}
      />

      {/* Section 0: Identity - Hero text in 3D */}
      {getSectionVisibility(0) && (
        <group position={[0, 0, -5]}>
          <Text
            position={[0, 1, 0]}
            fontSize={1.5}
            color="#00f5ff"
            anchorX="center"
            fontWeight="bold"
            outlineWidth={0.02}
            outlineColor="#000000"
          >
            {PROFILE.name.split(" ")[0].toUpperCase()}
          </Text>
          <Text
            position={[0, -0.5, 0]}
            fontSize={1.2}
            color="#ffffff"
            anchorX="center"
            fontWeight="bold"
            outlineWidth={0.02}
            outlineColor="#000000"
          >
            {PROFILE.name.split(" ")[1].toUpperCase()}
          </Text>
          <Text
            position={[0, -1.8, 0]}
            fontSize={0.2}
            color="#888888"
            anchorX="center"
          >
            {PROFILE.title}
          </Text>
        </group>
      )}

      {/* Section 1: Skills Nebula */}
      <group position={[0, 0, -25]}>
        <TechNebula
          visible={getSectionVisibility(1)}
          scrollProgress={(scrollProgress - 0.15) * 4}
        />
      </group>

      {/* Section 2: Project Monoliths */}
      <group position={[0, 0, -45]}>
        <ProjectMonoliths
          visible={getSectionVisibility(2)}
          scrollProgress={(scrollProgress - 0.3) * 4}
          projects={PROJECTS}
        />
      </group>

      {/* Section 3: Career Timeline */}
      <group position={[0, 0, -65]}>
        <CareerTimeline
          visible={getSectionVisibility(3)}
          scrollProgress={(scrollProgress - 0.45) * 4}
        />
      </group>

      {/* Section 4: Education Grid */}
      <group position={[0, 0, -85]}>
        <EducationGrid
          visible={getSectionVisibility(4)}
          scrollProgress={(scrollProgress - 0.6) * 4}
        />
      </group>

      {/* Section 5: Contact Portal */}
      <group position={[0, 0, -105]}>
        <ContactPortal
          visible={getSectionVisibility(5)}
          onContactClick={onContactClick}
        />
      </group>
    </group>
  );
}
