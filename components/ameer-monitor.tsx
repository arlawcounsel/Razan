"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ameerComplaints, ameerResponses } from "../data/ameer"
import { useAchievements } from "../hooks/use-achievements"

export function AmeerMonitor() {
  const { unlock } = useAchievements()
  const [scanning, setScanning] = useState(true)
  const [diagnosticResult, setDiagnosticResult] = useState<string | null>(null)
  const [complaintResult, setComplaintResult] = useState<string | null>(null)

  useEffect(() => {
    unlock("ameer_monitor")
    const timer = setTimeout(() => {
      setScanning(false)
      setDiagnosticResult("Current Status: Annoying")
    }, 1500)
    return () => clearTimeout(timer)
  }, [unlock])

  const runDiagnostic = () => {
    setDiagnosticResult(ameerResponses[Math.floor(Math.random() * ameerResponses.length)])
  }

  const fileComplaint = () => {
    setComplaintResult(ameerComplaints[Math.floor(Math.random() * ameerComplaints.length)])
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 mb-2">
        <span className="text-2xl">👺</span>
        <div>
          <h2 className="text-xl font-semibold text-zinc-800">Ameer Monitoring Service</h2>
          <p className="text-xs text-zinc-400 font-mono">Dedicated surveillance subsystem</p>
        </div>
      </div>

      <div className="os-window p-4 space-y-4">
        <div className="flex items-center gap-3">
          <div className={`w-2 h-2 rounded-full ${scanning ? "bg-yellow-400 animate-pulse" : "bg-green-400"}`} />
          <span className="text-sm text-zinc-500 font-mono">
            {scanning ? "Monitoring Ameer..." : "Monitoring active"}
          </span>
        </div>

        <AnimatePresence mode="wait">
          {scanning ? (
            <motion.div
              key="scanning"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2 py-4 justify-center"
            >
              <div className="flex gap-1">
                {[0, 1, 2].map(i => (
                  <div
                    key={i}
                    className="w-2 h-2 bg-[#FF8FB1] rounded-full"
                    style={{ animation: `pulse 1s ease ${i * 0.2}s infinite` }}
                  />
                ))}
              </div>
              <span className="text-xs text-zinc-400 ml-2">Analyzing...</span>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3"
            >
              <div className="text-center py-3 bg-white/30 rounded-xl">
                <p className="text-sm font-mono text-zinc-600">
                  {diagnosticResult}
                </p>
              </div>

              <div className="flex gap-2">
                <button onClick={runDiagnostic} className="glass-button text-xs flex-1 py-2">
                  Run Diagnostic
                </button>
                <button onClick={fileComplaint} className="glass-button text-xs flex-1 py-2">
                  Generate Complaint
                </button>
                <button className="glass-button text-xs flex-1 py-2 line-through opacity-50 cursor-not-allowed">
                  Emergency Mute
                </button>
              </div>

              <AnimatePresence>
                {complaintResult && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center py-3 bg-red-50/50 rounded-xl"
                  >
                    <p className="text-xs text-zinc-600 leading-relaxed">{complaintResult}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
