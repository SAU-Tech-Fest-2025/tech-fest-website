"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type CursorMode = "default" | "link";

export default function Cursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [mode, setMode] = useState<CursorMode>("default");

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target?.dataset?.cursor === "link") {
        setMode("link");
      }
    };

    const handleOut = () => setMode("default");

    document.addEventListener("mousemove", move);
    document.addEventListener("mouseover", handleOver);
    document.addEventListener("mouseout", handleOut);

    return () => {
      document.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", handleOver);
      document.removeEventListener("mouseout", handleOut);
    };
  }, []);

  return (
    <>
      {/* Inner Dot */}
      <motion.div
        className="fixed top-0 left-0 z-[10000] pointer-events-none rounded-full bg-cyan-400"
        animate={{
          x: position.x - (mode === "link" ? 6 : 4),
          y: position.y - (mode === "link" ? 6 : 4),
          width: mode === "link" ? 12 : 8,
          height: mode === "link" ? 12 : 8,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      />

      {/* Outer Ring */}
      <motion.div
        className="fixed top-0 left-0 z-[9999] pointer-events-none rounded-full border border-cyan-400/40"
        animate={{
          x: position.x - (mode === "link" ? 24 : 16),
          y: position.y - (mode === "link" ? 24 : 16),
          width: mode === "link" ? 48 : 32,
          height: mode === "link" ? 48 : 32,
          opacity: mode === "link" ? 0.3 : 1,
        }}
        transition={{ type: "spring", stiffness: 120, damping: 20 }}
      />
    </>
  );
}