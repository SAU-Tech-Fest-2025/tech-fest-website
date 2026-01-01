"use client";
import MagneticButton from "../../components/ui/MagneticButton";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Hero() {
  const { scrollY } = useScroll();

  // Parallax effects
  const titleY = useTransform(scrollY, [0, 300], [0, -80]);
  const subtitleY = useTransform(scrollY, [0, 300], [0, -40]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0.6]);

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      {/* Glow layer */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,255,0.12),transparent_60%)]" />

      <motion.div
        style={{ opacity }}
        className="relative z-10 text-center max-w-5xl"
      >
        {/* Title */}
        <motion.h1
          style={{ y: titleY }}
          className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight
                     bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500
                     bg-clip-text text-transparent
                     drop-shadow-[0_0_40px_rgba(0,255,255,0.35)]"
        >
          TechNova <span className="opacity-80">2026</span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          style={{ y: subtitleY }}
          className="mt-6 text-lg md:text-xl text-gray-300"
        >
          <span className="opacity-70">
            zindagi rahe ya na rahe,
          </span>{" "}
          <span className="text-cyan-400 font-medium">
            yeh fest mein diddy zarur rahega
          </span>
        </motion.p>

        {/* CTA */}
        <div className="mt-12 flex items-center justify-center gap-8">
<MagneticButton
  className="px-8 py-4 rounded-full border border-cyan-400/60
             text-cyan-300 backdrop-blur-md
             hover:bg-cyan-400 hover:text-black transition"
>
  Register Now
</MagneticButton>

          <a
            href="#"
            data-cursor="link"
            className="text-cyan-400 underline underline-offset-4"
          >
            View Events
          </a>
        </div>
      </motion.div>

      {/* Bottom fade */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black to-transparent" />
    </section>
  );
}