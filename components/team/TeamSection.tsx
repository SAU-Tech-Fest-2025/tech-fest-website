"use client";

import TeamCard from "./TeamCard";
import { team } from "../../content/team";

export default function TeamSection() {
  return (
    <section
      id="teams"
      className="relative py-32 px-6 max-w-6xl mx-auto"
    >
      <div className="mb-16 text-center">
        <h2 className="text-4xl md:text-5xl font-bold
                       bg-gradient-to-r from-cyan-400 to-blue-400
                       bg-clip-text text-transparent">
          Team
        </h2>
        <p className="mt-4 text-gray-400">
          The people who make TechNova possible.
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {team.map((member, idx) => (
          <TeamCard
            key={idx}
            name={member.name}
            role={member.role}
            image={member.image}
          />
        ))}
      </div>
    </section>
  );
}