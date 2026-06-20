"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { errorLogs } from "../data/errors"

export function ErrorLogs() {
  const [selected, setSelected] = useState<number | null>(null)

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 mb-2">
        <span className="text-2xl">⚠️</span>
        <div>
          <h2 className="text-xl font-semibold text-zinc-800">Error Logs</h2>
          <p className="text-xs text-zinc-400 font-mono">System has encountered {errorLogs.length} errors</p>
        </div>
      </div>

      <div className="space-y-2">
        {errorLogs.map((err, i) => (
          <motion.div
            key={err.code}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.03 }}
            className="os-card overflow-hidden cursor-pointer"
            onClick={() => setSelected(selected === i ? null : i)}
          >
            <div className="p-3">
              <div className="flex items-start gap-3">
                <span className="text-xs font-mono font-bold text-red-400 shrink-0 mt-0.5">
                  {err.code}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium text-zinc-700">{err.title}</div>
                  <AnimatePresence>
                    {selected === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="text-xs text-zinc-500 leading-relaxed mt-1.5 border-t border-zinc-100 pt-1.5">
                          {err.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                <motion.svg
                  animate={{ rotate: selected === i ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  width="14" height="14" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                  className="text-zinc-300 shrink-0 mt-1"
                >
                  <path d="m6 9 6 6 6-6" />
                </motion.svg>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
