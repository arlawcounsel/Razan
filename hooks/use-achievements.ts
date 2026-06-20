"use client"

import { useState, useEffect, useCallback } from "react"

const STORAGE_KEY = "razan-exe-achievements"

export interface AchievementState {
  id: string
  unlocked: boolean
  timestamp?: number
}

export function useAchievements() {
  const [achievements, setAchievements] = useState<Record<string, AchievementState>>({})

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        setAchievements(JSON.parse(stored))
      }
    } catch {}
  }, [])

  const unlock = useCallback((id: string) => {
    setAchievements(prev => {
      if (prev[id]?.unlocked) return prev
      const next = { ...prev, [id]: { id, unlocked: true, timestamp: Date.now() } }
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      } catch {}
      return next
    })
  }, [])

  const isUnlocked = useCallback((id: string) => {
    return !!achievements[id]?.unlocked
  }, [achievements])

  return { achievements, unlock, isUnlocked }
}
