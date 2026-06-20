export interface Diagnostic {
  label: string
  value: string
  color: string
}

export const diagnostics: Diagnostic[] = [
  { label: "Humor", value: "98%", color: "text-green-400" },
  { label: "Patience", value: "Variable", color: "text-yellow-400" },
  { label: "Sleep Schedule", value: "Corrupted", color: "text-red-400" },
  { label: "Energy", value: "Depends", color: "text-yellow-400" },
  { label: "Chaos Level", value: "Moderate", color: "text-yellow-400" },
  { label: "Notification Response Time", value: "Unpredictable", color: "text-yellow-400" },
  { label: "Overthinking", value: "Enabled", color: "text-red-400" },
  { label: "Battery", value: "Somehow still alive", color: "text-green-400" },
  { label: "Caffeine Dependency", value: "Critical", color: "text-red-400" },
  { label: "Emotional Intelligence", value: "99%", color: "text-green-400" },
  { label: "Decision Fatigue", value: "High", color: "text-red-400" },
  { label: "Sarcasm Output", value: "Fluctuating", color: "text-yellow-400" },
  { label: "Read Receipt Policy", value: "Complicated", color: "text-yellow-400" },
  { label: "Dance Moves", value: "Classified", color: "text-purple-400" },
  { label: "Problem Solving", value: "Active", color: "text-green-400" },
  { label: "Leftover Takeout Status", value: "Probably still there", color: "text-yellow-400" },
  { label: "Commitment to Plans", value: "Optimistic", color: "text-yellow-400" },
  { label: "Current Brain Temperature", value: "Overheating", color: "text-red-400" },
  { label: "Ability to Focus", value: "Negotiable", color: "text-yellow-400" },
  { label: "Random Thought Frequency", value: "Extreme", color: "text-red-400" },
]
