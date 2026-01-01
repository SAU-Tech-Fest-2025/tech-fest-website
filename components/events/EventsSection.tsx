"use client";

import EventCard from "./EventCard";
import { events } from "../../content/events";

export default function EventsSection() {
  return (
    <section
      id="events"
      className="relative py-32 px-6 max-w-7xl mx-auto"
    >
      {/* Section Header */}
      <div className="mb-16 text-center">
        <h2 className="text-4xl md:text-5xl font-bold
                       bg-gradient-to-r from-cyan-400 to-blue-400
                       bg-clip-text text-transparent">
          Events
        </h2>
        <p className="mt-4 text-gray-400">
          Where technology, creativity, and competition collide.
        </p>
      </div>

      {/* Grid */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <EventCard
            key={event.id}
            title={event.title}
            description={event.description}
            tag={event.tag}
          />
        ))}
      </div>
    </section>
  );
}