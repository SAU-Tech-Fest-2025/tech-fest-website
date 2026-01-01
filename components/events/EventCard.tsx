"use client";

import { motion } from "framer-motion";
import Magnetic from "../../components/ui/Magnetic";

type Props = {
  title: string;
  description: string;
  tag: string;
};

export default function EventCard({ title, description, tag }: Props) {
  return (
    <Magnetic>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="group relative p-6 rounded-2xl
                   border border-white/10
                   bg-white/5 backdrop-blur-md
                   hover:border-cyan-400/40
                   transition"
      >
        {/* Glow */}
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100
                        bg-[radial-gradient(circle_at_top,rgba(0,255,255,0.15),transparent_60%)]
                        transition" />

        <span className="relative z-10 text-xs text-cyan-400 uppercase tracking-widest">
          {tag}
        </span>

        <h3 className="relative z-10 mt-3 text-xl font-semibold">
          {title}
        </h3>

        <p className="relative z-10 mt-2 text-sm text-gray-300">
          {description}
        </p>
      </motion.div>
    </Magnetic>
  );
}