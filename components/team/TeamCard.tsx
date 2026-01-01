"use client";

import { motion } from "framer-motion";
import Image from "next/image";

type Props = {
  name: string;
  role: string;
  image: string;
};

export default function TeamCard({ name, role, image }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="p-6 rounded-2xl bg-white/5 border border-white/10
                 backdrop-blur-md text-center
                 hover:border-cyan-400/40 transition"
    >
      {/* Avatar */}
      <div className="mx-auto mb-4 h-20 w-20 rounded-full overflow-hidden
                      ring-2 ring-cyan-400/40">
        <Image
          src={image}
          alt={name}
          width={80}
          height={80}
          className="object-cover"
        />
      </div>

      <h4 className="font-semibold">{name}</h4>
      <p className="mt-1 text-sm text-gray-400">{role}</p>
    </motion.div>
  );
}