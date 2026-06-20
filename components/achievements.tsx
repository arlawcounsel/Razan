"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { useAchievements } from "../hooks/use-achievements"
import { achievements } from "../data/achievements"

interface Props {
  onFinal: () => void
}

export function Achievements({ onFinal }: Props) {
  const { achievements: state, unlock, isUnlocked } = useAchievements()
  const [allUnlocked, setAllUnlocked] = useState(false)

  useEffect(() => {
    unlock("booted")
  }, [unlock])

  useEffect(() => {
    const all = achievements.every(a => isUnlocked(a.id))
    setAllUnlocked(all)
  }, [state, isUnlocked])

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 mb-2">
        <span className="text-2xl">🏆</span>
        <div>
          <h2 className="text-xl font-semibold text-zinc-800">Achievements</h2>
          <p className="text-xs text-zinc-400 font-mono">
            {achievements.filter(a => isUnlocked(a.id)).length} / {achievements.length} unlocked
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {achievements.map((ach, i) => {
          const unlocked = isUnlocked(ach.id)
          return (
            <motion.div
              key={ach.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className={`os-card p-3 text-center transition-all duration-500 ${
                unlocked ? "opacity-100" : "opacity-30 grayscale"
              }`}
            >
              <motion.span
                className="text-2xl block mb-1"
                animate={unlocked ? { scale: [1, 1.2, 1] } : {}}
                transition={{ duration: 0.5 }}
              >
                {ach.icon}
              </motion.span>
              <div className="text-xs font-medium text-zinc-700 leading-tight">{ach.title}</div>
              <div className="text-[10px] text-zinc-400 mt-0.5">{ach.description}</div>
            </motion.div>
          )
        })}
      </div>

      <div className="flex justify-center pt-2">
        <button onClick={onFinal} className="glass-button-primary text-sm px-6 py-2.5">
          Complete Session
        </button>
      </div>
    </div>
  )
}
