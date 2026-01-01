"use client";

import { motion } from "framer-motion";

type Props = {
  time: string;
  title: string;
  description: string;
};

export default function TimelineItem({
  time,
  title,
  description,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="relative pl-10"
    >
      {/* Dot */}
      <span className="absolute left-0 top-1.5 w-3 h-3 rounded-full bg-cyan-400" />

      {/* Line */}
      <span className="absolute left-[5px] top-6 bottom-0 w-px bg-white/10" />

      <time className="text-xs text-cyan-400 tracking-widest">
        {time}
      </time>

      <h4 className="mt-1 text-lg font-semibold">
        {title}
      </h4>

      <p className="mt-1 text-sm text-gray-400">
        {description}
      </p>
    </motion.div>
  );
}