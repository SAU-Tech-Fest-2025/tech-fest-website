
"use client";

import { motion, useScroll } from "framer-motion";
import { useEffect, useState } from "react";
import MagneticButton from "../../components/ui/MagneticButton";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const unsubscribe = scrollY.on("change", (y) => {
      setScrolled(y > 60);
    });
    return () => unsubscribe();
  }, [scrollY]);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 w-full z-40 px-8 py-4
        ${scrolled ? "bg-black/40 backdrop-blur-md border-b border-white/10" : ""}
      `}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo — LEFT */}
        <span
          data-cursor="link"
          className="font-semibold tracking-wide text-cyan-400 text-lg"
        >
          TechNova
        </span>

        {/* Center Links */}
        <div className="hidden md:flex items-center gap-8 text-sm text-gray-300">
          <a data-cursor="link" href="#events" className="hover:text-cyan-400">
            Hum Kon?
          </a>
          <a data-cursor="link" href="#schedule" className="hover:text-cyan-400">
            Events
          </a>
          <a data-cursor="link" href="#teams" className="hover:text-cyan-400">
            Team
          </a>
          <a data-cursor="link" href="#contact" className="hover:text-cyan-400">
            Contact
          </a>
        </div>

        {/* CTA — RIGHT */}
        <MagneticButton
          data-cursor="link"
          className="px-4 py-2 text-xs rounded-full
                     border border-cyan-400/60 text-cyan-300
                     hover:bg-cyan-400 hover:text-black transition"
        >
          Register
        </MagneticButton>
      </div>
    </motion.nav>
  );
}