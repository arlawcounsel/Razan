"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { useAchievements } from "../hooks/use-achievements"

export function FinalScreen() {
  const { unlock } = useAchievements()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    unlock("heart_thief")
    unlock("certified_builder")
    const timer = setTimeout(() => setVisible(true), 300)
    return () => clearTimeout(timer)
  }, [unlock])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
      className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center px-6"
    >
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="max-w-md text-center space-y-8"
        >
          <p className="text-zinc-300 text-sm leading-relaxed md:text-base">
            There are billions of websites on the internet.
          </p>
          <p className="text-zinc-300 text-sm leading-relaxed md:text-base">
            This one only needed one user.
          </p>
          <div className="pt-4">
            <span className="text-[#FF8FB1] text-2xl">❤️</span>
          </div>
          <div className="pt-8 space-y-2">
            <p className="text-zinc-500 text-xs font-mono tracking-wider">Session complete.</p>
            <p className="text-zinc-400 text-sm font-mono tracking-wider">Goodnight, Razan.</p>
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}
