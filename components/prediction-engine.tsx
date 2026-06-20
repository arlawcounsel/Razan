"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { predictions } from "../data/predictions"
import { useAchievements } from "../hooks/use-achievements"

export function PredictionEngine() {
  const { unlock } = useAchievements()
  const [current, setCurrent] = useState<number | null>(null)
  const [generating, setGenerating] = useState(false)

  const generate = () => {
    setGenerating(true)
    unlock("prediction")
    setTimeout(() => {
      let idx: number
      do {
        idx = Math.floor(Math.random() * predictions.length)
      } while (idx === current && predictions.length > 1)
      setCurrent(idx)
      setGenerating(false)
    }, 600)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 mb-2">
        <span className="text-2xl">🔮</span>
        <div>
          <h2 className="text-xl font-semibold text-zinc-800">Prediction Engine</h2>
          <p className="text-xs text-zinc-400 font-mono">AI-powered future insights</p>
        </div>
      </div>

      <div className="os-window p-6 text-center space-y-4">
        <AnimatePresence mode="wait">
          {current !== null ? (
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-3"
            >
              <div className="text-xs font-mono text-zinc-400">
                Prediction #{predictions[current].id}
              </div>
              <p className="text-sm text-zinc-700 leading-relaxed">
                {predictions[current].text}
              </p>
              {predictions[current].confidence && (
                <div className="text-xs text-zinc-400 font-mono">
                  Confidence: {predictions[current].confidence}
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-sm text-zinc-400"
            >
              Press generate to receive a prediction
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={generate}
          disabled={generating}
          className="glass-button-primary text-sm px-6 py-2.5 disabled:opacity-50"
        >
          {generating ? (
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-white/60 rounded-full animate-pulse" />
              Generating...
            </span>
          ) : (
            "🔮 Generate Prediction"
          )}
        </button>
      </div>
    </div>
  )
}
