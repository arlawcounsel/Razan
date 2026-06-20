"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useBoot } from "../hooks/use-boot"

interface BootSequenceProps {
  onComplete: () => void
}

export function BootSequence({ onComplete }: BootSequenceProps) {
  const { phase, bootMessageIndex, bootProgress, bootMessages, startBoot } = useBoot()

  useEffect(() => {
    if (phase === "hub") {
      setTimeout(onComplete, 400)
    }
  }, [phase, onComplete])

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center px-6">
      <AnimatePresence mode="wait">
        {phase === "loading" && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
            className="flex flex-col items-center gap-8 max-w-md w-full"
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 bg-[#FF8FB1] rounded-full animate-pulse" />
              <span className="text-xs text-zinc-500 font-mono tracking-widest">RAZAN.EXE</span>
            </div>

            <div className="space-y-3 w-full">
              {bootMessages.map((msg, i) => (
                <motion.div
                  key={msg}
                  initial={{ opacity: 0, x: -10 }}
                  animate={
                    i <= bootMessageIndex
                      ? { opacity: 1, x: 0 }
                      : { opacity: 0, x: -10 }
                  }
                  transition={{ duration: 0.3 }}
                  className="flex items-center gap-3"
                >
                  <span
                    className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-mono ${
                      i < bootMessageIndex
                        ? "bg-green-500/20 text-green-400"
                        : i === bootMessageIndex
                          ? "bg-[#FF8FB1]/20 text-[#FF8FB1]"
                          : "bg-zinc-800 text-zinc-600"
                    }`}
                  >
                    {i < bootMessageIndex ? "✓" : i === bootMessageIndex ? "→" : "○"}
                  </span>
                  <span
                    className={`font-mono text-sm ${
                      i <= bootMessageIndex ? "text-zinc-300" : "text-zinc-700"
                    }`}
                  >
                    {msg}
                    {i === bootMessageIndex && (
                      <span className="inline-block w-1.5 h-4 bg-[#FF8FB1] ml-1 animate-blink align-middle" />
                    )}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#FF8FB1] to-[#C8B6FF] rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${bootProgress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </motion.div>
        )}

        {phase === "boot-prompt" && (
          <motion.div
            key="prompt"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center gap-8 text-center"
          >
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                <p className="text-zinc-500 font-mono text-sm mb-6">
                  Warning: System complexity exceeds expectations.
                </p>
              </motion.div>
            </div>

            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              onClick={startBoot}
              className="group relative px-10 py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-medium text-lg tracking-wide transition-all duration-300 hover:bg-[#FF8FB1]/20 hover:border-[#FF8FB1]/30 hover:shadow-lg hover:shadow-[#FF8FB1]/10"
            >
              <span className="relative z-10">BOOT RAZAN.EXE</span>
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#FF8FB1]/0 via-[#FF8FB1]/5 to-[#C8B6FF]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
