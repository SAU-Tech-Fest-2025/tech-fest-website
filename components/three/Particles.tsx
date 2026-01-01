"use client";

import { useMemo } from "react";
import { Points } from "@react-three/drei";

/**
 * Deterministic pseudo-random generator
 * Pure, idempotent, React-safe
 */
function pseudoRandom(n: number) {
  return Math.abs(Math.sin(n) * 43758.5453123) % 1;
}

export default function Particles() {
  const positions = useMemo(() => {
    const count = 600;
    const arr = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      arr[i3]     = (pseudoRandom(i + 1) - 0.5) * 20;
      arr[i3 + 1] = (pseudoRandom(i + 2) - 0.5) * 20;
      arr[i3 + 2] = (pseudoRandom(i + 3) - 0.5) * 20;
    }

    return arr;
  }, []);

  return (
    <Points positions={positions} stride={3}>
      <pointsMaterial
        color="#00f5ff"
        size={0.045}
        sizeAttenuation
        transparent
        opacity={0.6}
      />
    </Points>
  );
}