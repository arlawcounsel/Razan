"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { devNotes } from "../data/dev-notes"
import { useAchievements } from "../hooks/use-achievements"

interface Props {
  onBack: () => void
}

export function DeveloperNotes({ onBack }: Props) {
  const { unlock } = useAchievements()
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    unlock("dev_notes")
  }, [unlock])

  const note = devNotes[current]

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 mb-2">
        <span className="text-2xl">📝</span>
        <div>
          <h2 className="text-xl font-semibold text-zinc-800">Developer Notes</h2>
          <p className="text-xs text-zinc-400 font-mono">CLASSIFIED // Restricted Access</p>
        </div>
      </div>

      <div className="os-window p-4 min-h-[280px] flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex-1 flex flex-col justify-center"
          >
            <div className="text-xs font-mono text-[#FF8FB1] mb-3">{note.title}</div>
            <p className="text-sm text-zinc-600 leading-relaxed">{note.body}</p>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center justify-between mt-6 pt-3 border-t border-zinc-100">
          <button
            onClick={() => setCurrent(prev => (prev - 1 + devNotes.length) % devNotes.length)}
            className="text-xs text-zinc-400 hover:text-zinc-600 transition-colors"
          >
            ← Previous
          </button>
          <span className="text-[10px] text-zinc-300 font-mono">
            {current + 1} / {devNotes.length}
          </span>
          <button
            onClick={() => setCurrent(prev => (prev + 1) % devNotes.length)}
            className="text-xs text-zinc-400 hover:text-zinc-600 transition-colors"
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  )
}
