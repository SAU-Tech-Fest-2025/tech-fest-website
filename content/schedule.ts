export type ScheduleItem = {
  time: string;
  title: string;
  description: string;
};

export const schedule: ScheduleItem[] = [
  {
    time: "09:00 AM",
    title: "Opening Ceremony",
    description: "Kickoff, keynote, and fest overview.",
  },
  {
    time: "10:30 AM",
    title: "Hackathon Begins",
    description: "24-hour coding marathon starts.",
  },
  {
    time: "01:00 PM",
    title: "Robotics Arena Opens",
    description: "Live bot challenges and demos.",
  },
  {
    time: "04:00 PM",
    title: "E-Sports Qualifiers",
    description: "Competitive gaming rounds begin.",
  },
  {
    time: "07:00 PM",
    title: "Cultural Night",
    description: "Music, performances, and fun.",
  },
];