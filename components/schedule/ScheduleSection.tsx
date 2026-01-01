"use client";

import TimelineItem from "./TimelineItem";
import { schedule } from "../../content/schedule";

export default function ScheduleSection() {
  return (
    <section
      id="schedule"
      className="relative py-32 px-6 max-w-4xl mx-auto"
    >
      {/* Header */}
      <div className="mb-16 text-center">
        <h2 className="text-4xl md:text-5xl font-bold
                       bg-gradient-to-r from-cyan-400 to-blue-400
                       bg-clip-text text-transparent">
          Schedule
        </h2>
        <p className="mt-4 text-gray-400">
          Plan your day. Don’t miss the moments.
        </p>
      </div>

      {/* Timeline */}
      <div className="space-y-12">
        {schedule.map((item, index) => (
          <TimelineItem
            key={index}
            time={item.time}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>
    </section>
  );
}