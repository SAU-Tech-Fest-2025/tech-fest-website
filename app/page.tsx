import Hero from "../components/hero/Hero";
import EventsSection from "../components/events/EventsSection";
import ScheduleSection from "../components/schedule/ScheduleSection";
import TeamSection from "../components/team/TeamSection";
import SponsorsSection from "../components/sponsors/SponsorsSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <EventsSection />
      <ScheduleSection />
      <TeamSection />
      <SponsorsSection />
    </>
  );
}