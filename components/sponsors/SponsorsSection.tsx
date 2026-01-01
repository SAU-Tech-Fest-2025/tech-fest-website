"use client";

import { sponsors } from "../../content/sponsors";

export default function SponsorsSection() {
  return (
    <section
      id="sponsors"
      className="relative py-24 px-6 max-w-6xl mx-auto"
    >
      <div className="mb-12 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-200">
          Sponsors
        </h2>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 items-center">
        {sponsors.map((name, idx) => (
          <div
            key={idx}
            className="h-20 flex items-center justify-center
                       rounded-xl border border-white/10
                       bg-white/5 text-gray-400
                       hover:text-cyan-400 hover:border-cyan-400/40
                       transition"
          >
            {name}
          </div>
        ))}
      </div>
    </section>
  );
}