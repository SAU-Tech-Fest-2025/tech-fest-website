export type Event = {
  id: string;
  title: string;
  description: string;
  tag: string;
};

export const events: Event[] = [
  {
    id: "hackathon",
    title: "HackNova",
    tag: "Hackathon",
    description:
      "24-hour coding marathon where ideas turn into working tech.",
  },
  {
    id: "robotics",
    title: "RoboRumble",
    tag: "Robotics",
    description:
      "Battle bots, autonomous challenges, and mechanical madness.",
  },
  {
    id: "esports",
    title: "PixelArena",
    tag: "E-Sports",
    description:
      "Competitive gaming tournament with high-stakes energy.",
  },
  {
    id: "design",
    title: "UX Unleashed",
    tag: "Design",
    description:
      "UI/UX, creative thinking, and product design challenges.",
  },
];