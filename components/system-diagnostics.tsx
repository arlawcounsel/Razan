"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { diagnostics } from "../data/diagnostics"
import { useAchievements } from "../hooks/use-achievements"

export function SystemDiagnostics() {
  const { unlock } = useAchievements()
  const [visible, setVisible] = useState<number[]>([])
  const [scanning, setScanning] = useState(true)

  useEffect(() => {
    unlock("overthinker")
    const timer = setTimeout(() => setScanning(false), 800)
    return () => clearTimeout(timer)
  }, [unlock])

  useEffect(() => {
    if (scanning) return
    const iv = setInterval(() => {
      setVisible(prev => {
        if (prev.length >= diagnostics.length) {
          clearInterval(iv)
          return prev
        }
        return [...prev, prev.length]
      })
    }, 200)
    return () => clearInterval(iv)
  }, [scanning])

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 mb-2">
        <span className="text-2xl">🖥️</span>
        <div>
          <h2 className="text-xl font-semibold text-zinc-800">System Diagnostics</h2>
          <p className="text-xs text-zinc-400 font-mono">Running system scan...</p>
        </div>
      </div>

      <div className="os-window p-4 space-y-1">
        {scanning && (
          <div className="flex items-center gap-3 py-8 justify-center">
            <div className="w-2 h-2 bg-[#FF8FB1] rounded-full animate-pulse" />
            <span className="text-sm text-zinc-400 font-mono">Scanning system...</span>
          </div>
        )}

        <AnimatePresence>
          {!scanning &&
            diagnostics.map((d, i) => (
              <motion.div
                key={d.label}
                initial={{ opacity: 0, x: -10 }}
                animate={visible.includes(i) ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.3 }}
                className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-white/30 transition-colors"
              >
                <span className="text-sm text-zinc-500">{d.label}</span>
                <span className={`text-sm font-mono font-medium ${d.color}`}>{d.value}</span>
              </motion.div>
            ))}
        </AnimatePresence>

        {!scanning && visible.length >= diagnostics.length && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-4 pt-3 border-t border-zinc-100 text-center"
          >
            <span className="text-xs text-green-500 font-mono">✓ Diagnostic complete</span>
          </motion.div>
        )}
      </div>
    </div>
  )
}
