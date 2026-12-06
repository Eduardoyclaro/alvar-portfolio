
"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  Sparkles,
  Text,
  Html,
  useTexture,
} from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

function Earth() {
  const earthRef = useRef<THREE.Mesh>(null);
  const cloudRef = useRef<THREE.Mesh>(null);

  const [earthTexture, cloudTexture] = useTexture([
    "/earth_atmos_2048.jpg",
    "/earth_clouds_1024.png",
  ]);

  earthTexture.colorSpace = THREE.SRGBColorSpace;
  cloudTexture.colorSpace = THREE.SRGBColorSpace;

  useFrame((_, delta) => {
    if (earthRef.current) {
      earthRef.current.rotation.y += delta * 0.06;
    }

    if (cloudRef.current) {
      cloudRef.current.rotation.y += delta * 0.075;
    }
  });

  return (
    <group>
      {/* Earth */}
      <mesh ref={earthRef}>
        <sphereGeometry args={[1.5, 96, 96]} />
        <meshStandardMaterial
          map={earthTexture}
          roughness={1}
          metalness={0}
        />
      </mesh>

      {/* Clouds */}
      <mesh ref={cloudRef} scale={1.012}>
        <sphereGeometry args={[1.5, 96, 96]} />
        <meshStandardMaterial
          map={cloudTexture}
          transparent
          opacity={0.35}
          depthWrite={false}
        />
      </mesh>

      {/* Atmosphere */}
      <mesh scale={1.08}>
        <sphereGeometry args={[1.5, 96, 96]} />
        <meshBasicMaterial
          color="#278bff"
          side={THREE.BackSide}
          transparent
          opacity={0.18}
        />
      </mesh>
    </group>
  );
}

// Technology logo badge

function TechLogo({
  file,
  radius,
  phase,
  speed,
  height,
  glow,
}: {
  file: string;
  radius: number;
  phase: number;
  speed: number;
  height: number;
  glow: string;
}) {
  const orbitRef = useRef<THREE.Group>(null);
  const logoRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!orbitRef.current || !logoRef.current) return;

    // Each logo has a different 3D orbital direction
    orbitRef.current.rotation.x += delta * speed * 0.37;
    orbitRef.current.rotation.y += delta * speed;
    orbitRef.current.rotation.z += delta * speed * 0.23;

    // Independent floating and spinning
    logoRef.current.rotation.z += delta * 0.7;
    logoRef.current.rotation.y += delta * 0.45;
  });

  return (
    <group
      ref={orbitRef}
      rotation={[
        phase * 0.45,
        phase,
        phase * 0.7,
      ]}
    >
      <group
        ref={logoRef}
        position={[radius, height * 0.25, 0]}
      >
        {/* Small glow */}
        <mesh position={[0, 0, -0.025]}>
          <circleGeometry args={[0.20, 32]} />
          <meshBasicMaterial
            color={glow}
            transparent
            opacity={0.16}
            depthWrite={false}
          />
        </mesh>

        {/* Small technology logo */}
        <Html
          transform
          sprite
          center
          distanceFactor={12}
          style={{
            width: "28px",
            height: "28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              width: "34px",
              height: "34px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "50%",
              background: "rgba(10, 20, 40, 0.9)",
              border: `1px solid ${glow}`,
              boxShadow: `0 0 10px ${glow}55`,
            }}
          >
            <img
              src={`/logos/${file}.svg`}
              alt={`${file} logo`}
              draggable={false}
              style={{
                width: "20px",
                height: "20px",
                objectFit: "contain",
              }}
            />
          </div>
        </Html>
      </group>
    </group>
  );
}




// Objects orbiting Earth
function OrbitingObjects() {
  const shipOrbit = useRef<THREE.Group>(null);

  useFrame(({ clock }, delta) => {
    if (shipOrbit.current) {
      shipOrbit.current.rotation.y += delta * 0.16;
      shipOrbit.current.position.y =
        Math.sin(clock.elapsedTime * 0.8) * 0.08;
    }
  });

  return (
    <>
      {/* C++ */}
      <TechLogo
        file="cplusplus"
        radius={2.15}
        phase={0}
        speed={0.28}
        height={0.7}
        glow="#659AD2"
      />

      {/* JavaScript */}
      <TechLogo
        file="javascript"
        radius={2.3}
        phase={1.2}
        speed={0.22}
        height={-0.4}
        glow="#F7DF1E"
      />

      {/* Python */}
      <TechLogo
        file="python"
        radius={2.45}
        phase={2.4}
        speed={0.19}
        height={1.0}
        glow="#3776AB"
      />

      {/* React */}
      <TechLogo
        file="react"
        radius={2.2}
        phase={3.6}
        speed={0.25}
        height={-0.9}
        glow="#61DAFB"
      />

      {/* Next.js */}
      <TechLogo
        file="nextdotjs"
        radius={2.5}
        phase={4.8}
        speed={0.17}
        height={0.3}
        glow="#FFFFFF"
      />

      {/* Vercel */}
      <TechLogo
        file="vercel"
        radius={2.35}
        phase={5.8}
        speed={0.23}
        height={-0.1}
        glow="#FFFFFF"
      />

     
    </>
  );
}

// Main scene
export default function HeroScene() {
  return (
    <div className="three-scene">
      <Canvas
  camera={{
    position: [0, 0, 7.5],
    fov: 65,
    near: 0.1,
    far: 100,
  }}
>
        <Suspense fallback={null}>
          <ambientLight intensity={0.7} />

          <directionalLight
            position={[4, 3, 5]}
            intensity={2.5}
          />

          <pointLight
            position={[-3, -2, 2]}
            color="#319cff"
            intensity={4}
          />

          <Earth />
          <OrbitingObjects />

          <Sparkles
            count={120}
            scale={7}
            size={1.5}
            speed={0.2}
            color="#b9dcff"
          />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate={false}
          />
        </Suspense>
      </Canvas>

      <div className="scene-caption">
        EXPLORING THE DIGITAL WORLD
      </div>
    </div>
  );
}
