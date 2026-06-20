"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { features } from "../data/features"
import { useAchievements } from "../hooks/use-achievements"

export function InstalledFeatures() {
  const { unlock } = useAchievements()
  const [expanded, setExpanded] = useState<number | null>(null)

  useState(() => unlock("feature_explorer"))

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 mb-2">
        <span className="text-2xl">📦</span>
        <div>
          <h2 className="text-xl font-semibold text-zinc-800">Installed Features</h2>
          <p className="text-xs text-zinc-400 font-mono">{features.length} packages installed</p>
        </div>
      </div>

      <div className="space-y-2">
        {features.map((f, i) => (
          <motion.div
            key={f.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
            className="os-card overflow-hidden cursor-pointer"
            onClick={() => setExpanded(expanded === i ? null : i)}
          >
            <div className="flex items-center justify-between p-3">
              <div className="flex items-center gap-3">
                <span className="text-xl">{f.icon}</span>
                <div>
                  <div className="text-sm font-medium text-zinc-700">{f.name}</div>
                  <div className="text-xs text-zinc-400 font-mono">{f.version}</div>
                </div>
              </div>
              <motion.svg
                animate={{ rotate: expanded === i ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                className="text-zinc-300"
              >
                <path d="m6 9 6 6 6-6" />
              </motion.svg>
            </div>
            <AnimatePresence>
              {expanded === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="px-3 pb-3 pt-0">
                    <div className="text-xs text-zinc-500 leading-relaxed border-t border-zinc-100 pt-2">
                      {f.description}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
