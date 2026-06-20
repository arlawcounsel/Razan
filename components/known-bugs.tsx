"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { bugs } from "../data/bugs"
import { useAchievements } from "../hooks/use-achievements"

const severityColors: Record<string, string> = {
  critical: "bg-red-100 text-red-600 border-red-200",
  major: "bg-orange-100 text-orange-600 border-orange-200",
  minor: "bg-yellow-100 text-yellow-600 border-yellow-200",
  cosmetic: "bg-zinc-100 text-zinc-500 border-zinc-200",
}

export function KnownBugs() {
  const { unlock } = useAchievements()
  const [expanded, setExpanded] = useState<string | null>(null)

  useEffect(() => {
    unlock("found_bugs")
  }, [unlock])

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 mb-2">
        <span className="text-2xl">🐛</span>
        <div>
          <h2 className="text-xl font-semibold text-zinc-800">Known Bugs</h2>
          <p className="text-xs text-zinc-400 font-mono">{bugs.length} unresolved issues</p>
        </div>
      </div>

      <div className="space-y-2">
        {bugs.map((bug, i) => (
          <motion.div
            key={bug.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.025 }}
            className="os-card overflow-hidden cursor-pointer"
            onClick={() => setExpanded(expanded === bug.id ? null : bug.id)}
          >
            <div className="flex items-center justify-between p-3">
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <span className={`text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded border ${severityColors[bug.severity]}`}>
                  {bug.id}
                </span>
                <span className="text-sm text-zinc-700 truncate">{bug.title}</span>
              </div>
              <motion.svg
                animate={{ rotate: expanded === bug.id ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                width="14" height="14" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                className="text-zinc-300 shrink-0 ml-2"
              >
                <path d="m6 9 6 6 6-6" />
              </motion.svg>
            </div>
            {expanded === bug.id && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="px-3 pb-3 pt-0">
                  <p className="text-xs text-zinc-500 leading-relaxed border-t border-zinc-100 pt-2">
                    {bug.description}
                  </p>
                </div>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  )
}
