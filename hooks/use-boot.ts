"use client"

import { useState, useEffect, useCallback } from "react"

type Phase = "loading" | "boot-prompt" | "booting" | "hub"

const bootMessages = [
  "Initializing Razan.exe...",
  "Loading sarcasm engine...",
  "Loading problem-solving module...",
  "Loading overthinking framework...",
  "Loading sleep-deprivation package...",
  "Loading emotional damage recovery tools...",
]

export function useBoot() {
  const [phase, setPhase] = useState<Phase>("loading")
  const [bootMessageIndex, setBootMessageIndex] = useState(-1)
  const [bootProgress, setBootProgress] = useState(0)

  useEffect(() => {
    if (phase !== "loading") return
    let i = 0
    const interval = setInterval(() => {
      if (i < bootMessages.length) {
        setBootMessageIndex(i)
        setBootProgress(((i + 1) / bootMessages.length) * 100)
        i++
      } else {
        clearInterval(interval)
        setTimeout(() => {
          setPhase("boot-prompt")
        }, 800)
      }
    }, 500)
    return () => clearInterval(interval)
  }, [phase])

  const startBoot = useCallback(() => {
    setPhase("booting")
    setTimeout(() => {
      setPhase("hub")
    }, 1200)
  }, [])

  return { phase, bootMessageIndex, bootProgress, bootMessages, startBoot }
}
