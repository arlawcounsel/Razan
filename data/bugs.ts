export interface Bug {
  id: string
  title: string
  description: string
  severity: "critical" | "major" | "minor" | "cosmetic"
}

export const bugs: Bug[] = [
  {
    id: "BUG-001",
    title: "Inaccurate Sleep Reporting",
    description: "User claims 'I'm not tired.' System logs indicate user is running on 4 hours of sleep and sheer willpower. Discrepancy remains unresolved.",
    severity: "critical"
  },
  {
    id: "BUG-002",
    title: "Refrigerator Loop",
    description: "User opens refrigerator. Finds nothing appealing. Closes refrigerator. Opens refrigerator again 3 minutes later. Repeats indefinitely.",
    severity: "major"
  },
  {
    id: "BUG-003",
    title: "Binge Protocol Failure",
    description: "User states 'Just one more episode.' System registers critical failure. Next 6 hours unaccounted for.",
    severity: "critical"
  },
  {
    id: "BUG-004",
    title: "Notification Paradox",
    description: "User sees notification. Decides to 'reply later.' Later never arrives. Notification haunts user for 3-7 business days.",
    severity: "major"
  },
  {
    id: "BUG-005",
    title: "Phone Black Hole",
    description: "User picks up phone to check time. 45 minutes later, user has watched 12 TikToks, read 3 Wikipedia articles, and checked the weather for a city they don't live in.",
    severity: "critical"
  },
  {
    id: "BUG-006",
    title: "Temperature Conflict",
    description: "User is simultaneously too hot and too cold. Blanket is applied and removed in 20-minute cycles. System enters infinite loop.",
    severity: "major"
  },
  {
    id: "BUG-007",
    title: "Leftover Optimism Syndrome",
    description: "User genuinely believes 'this time I'll eat the leftovers.' Leftovers remain in fridge until they achieve sentience.",
    severity: "minor"
  },
  {
    id: "BUG-008",
    title: "Message Draft Overflow",
    description: "User types message. Deletes message. Types again. Deletes again. Sends 'k.' System unable to explain discrepancy.",
    severity: "major"
  },
  {
    id: "BUG-009",
    title: "Tabs Exceed Memory",
    description: "Current browser tab count exceeds system's ability to function. User refuses to close any. 'I need them.'",
    severity: "critical"
  },
  {
    id: "BUG-010",
    title: "Emotional Weather Mismatch",
    description: "User is fine. Then user is not fine. Then user is fine again. Atmospheric conditions unchanged. Root cause unknown.",
    severity: "major"
  },
  {
    id: "BUG-011",
    title: "Sock Singularity",
    description: "Laundry output produces odd number of socks. System cannot account for missing pairs. They have entered another dimension.",
    severity: "cosmetic"
  },
  {
    id: "BUG-012",
    title: "Route Optimization Error",
    description: "User takes longer route because 'this one has better vibes.' System unable to compute efficiency override.",
    severity: "minor"
  },
  {
    id: "BUG-013",
    title: "Caffeine Tolerance Overflow",
    description: "System reports: coffee has no effect. User drinks coffee anyway. This is purely ritualistic at this point.",
    severity: "minor"
  },
  {
    id: "BUG-014",
    title: "Memory Leak: Song Lyrics",
    description: "System randomly recalls lyrics from a song heard once in 2017. Cannot recall what was eaten for breakfast today.",
    severity: "major"
  },
  {
    id: "BUG-015",
    title: "Queue Disorder",
    description: "User has 5 YouTube tabs open, 3 Amazon tabs, and 1 Google Doc. All are 'going to watch/read/buy later.' None are.",
    severity: "major"
  },
  {
    id: "BUG-016",
    title: "Perfection Loop",
    description: "User starts organizing something small. 3 hours later, entire room is reorganized. Original task remains incomplete.",
    severity: "minor"
  },
  {
    id: "BUG-017",
    title: "Time Perception Drift",
    description: "'It's only 9 PM' - system clock reads 1:47 AM. User's internal clock is consistently 3-5 hours behind reality.",
    severity: "critical"
  },
  {
    id: "BUG-018",
    title: "Impulse Purchase Module",
    description: "User sees something online. User wants it. User buys it. 2 days later: 'Why did I buy this?' Module cannot be disabled.",
    severity: "major"
  },
  {
    id: "BUG-019",
    title: "Social Battery Calibration",
    description: "Battery level drops from 100% to 5% in under 2 hours of social interaction. Recovery time: 1-3 business days.",
    severity: "major"
  },
  {
    id: "BUG-020",
    title: "Groceries vs. Takeout Conflict",
    description: "User buys groceries with full intention to cook. Groceries rot. User orders takeout. Repeat every week.",
    severity: "minor"
  },
]
