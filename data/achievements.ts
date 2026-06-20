export interface Achievement {
  id: string
  icon: string
  title: string
  description: string
}

export const achievements: Achievement[] = [
  {
    id: "booted",
    icon: "🏆",
    title: "Booted Razan.exe",
    description: "Successfully launched the system"
  },
  {
    id: "found_bugs",
    icon: "🐛",
    title: "Debugger",
    description: "Explored the Known Bugs section"
  },
  {
    id: "ameer_monitor",
    icon: "👺",
    title: "Ameer Investigator",
    description: "Opened the Ameer Monitoring Service"
  },
  {
    id: "dev_notes",
    icon: "📝",
    title: "Developer Whisperer",
    description: "Accessed the Developer Notes"
  },
  {
    id: "prediction",
    icon: "🔮",
    title: "Fortune Seeker",
    description: "Generated a prediction"
  },
  {
    id: "overthinker",
    icon: "🧠",
    title: "Professional Overthinker",
    description: "Viewed System Diagnostics"
  },
  {
    id: "certified_builder",
    icon: "🏗️",
    title: "Certified Builder",
    description: "Completed the full experience"
  },
  {
    id: "easter_egg_hunter",
    icon: "🥚",
    title: "Easter Egg Hunter",
    description: "Found a hidden secret"
  },
  {
    id: "feature_explorer",
    icon: "🔍",
    title: "Feature Explorer",
    description: "Checked out Installed Features"
  },
  {
    id: "heart_thief",
    icon: "💖",
    title: "Heart Thief",
    description: "Completed the journey"
  },
]
