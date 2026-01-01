"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import FloatingGrid from "./FloatingGrid";
import Particles from "./Particles";

export default function Scene() {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ width: "100vw", height: "100vh" }}
    >
      <Canvas
        camera={{ position: [0, 2, 6], fov: 60 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: false }}
      >
        {/* background color */}
        <color attach="background" args={["#050505"]} />

        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} />

        <Suspense fallback={null}>
          <FloatingGrid />
          <Particles />
        </Suspense>
      </Canvas>
    </div>
  );
}