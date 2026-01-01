"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export default function FloatingGrid() {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    mesh.current.rotation.x = -Math.PI / 2;
    mesh.current.position.z = Math.sin(clock.elapsedTime) * 0.2;
  });

  return (
    <mesh ref={mesh}>
      <planeGeometry args={[30, 30, 40, 40]} />
      <meshStandardMaterial
        color="#00f5ff"
        wireframe
        opacity={0.15}
        transparent
      />
    </mesh>
  );
}