"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Particles } from "./particles"
import { BootSequence } from "./boot-sequence"
import { SystemDiagnostics } from "./system-diagnostics"
import { InstalledFeatures } from "./installed-features"
import { KnownBugs } from "./known-bugs"
import { ErrorLogs } from "./error-logs"
import { PredictionEngine } from "./prediction-engine"
import { AmeerMonitor } from "./ameer-monitor"
import { Achievements } from "./achievements"
import { DeveloperNotes } from "./developer-notes"
import { FinalScreen } from "./final-screen"

type ModuleType =
  | null
  | "diagnostics"
  | "features"
  | "bugs"
  | "errors"
  | "predictions"
  | "ameer"
  | "achievements"
  | "notes"

const modules = [
  { id: "diagnostics" as const, icon: "🖥️", title: "System Diagnostics", desc: "Health check" },
  { id: "features" as const, icon: "📦", title: "Installed Features", desc: "Software packages" },
  { id: "bugs" as const, icon: "🐛", title: "Known Bugs", desc: "System issues" },
  { id: "errors" as const, icon: "⚠️", title: "Error Logs", desc: "System errors" },
  { id: "predictions" as const, icon: "🔮", title: "Prediction Engine", desc: "AI forecasts" },
  { id: "ameer" as const, icon: "👺", title: "Ameer Monitor", desc: "Surveillance" },
  { id: "achievements" as const, icon: "🏆", title: "Achievements", desc: "Unlockables" },
  { id: "notes" as const, icon: "📝", title: "Dev Notes", desc: "Classified" },
]

export function MainApp() {
  const [booted, setBooted] = useState(false)
  const [activeModule, setActiveModule] = useState<ModuleType>(null)
  const [showFinal, setShowFinal] = useState(false)
  const [logoClicks, setLogoClicks] = useState(0)
  const [showEasterEgg, setShowEasterEgg] = useState<string | null>(null)

  useEffect(() => {
    if (logoClicks >= 7) {
      setActiveModule("notes")
      setLogoClicks(0)
    }
  }, [logoClicks])

  const handleModuleClick = (id: ModuleType) => {
    setActiveModule(id)
  }

  const handleBack = () => {
    setActiveModule(null)
  }

  if (!booted) {
    return <BootSequence onComplete={() => setBooted(true)} />
  }

  if (showFinal) {
    return <FinalScreen />
  }

  return (
    <div className="relative min-h-screen bg-[#FFF8F5] overflow-hidden">
      <Particles />

      <AnimatePresence mode="wait">
        {activeModule ? (
          <ModuleView
            key={activeModule}
            module={activeModule}
            onBack={handleBack}
            onFinal={() => setShowFinal(true)}
          />
        ) : (
          <HubView
            key="hub"
            logoClicks={logoClicks}
            onLogoClicks={setLogoClicks}
            onModuleClick={handleModuleClick}
            onFinal={() => setShowFinal(true)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

function HubView({
  logoClicks,
  onLogoClicks,
  onModuleClick,
  onFinal,
}: {
  logoClicks: number
  onLogoClicks: (n: number) => void
  onModuleClick: (id: ModuleType) => void
  onFinal: () => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      className="relative z-10 min-h-screen flex flex-col items-center px-4 py-8 md:py-12"
    >
      <div className="max-w-lg w-full mx-auto flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <h1
              className="text-3xl font-bold tracking-tight cursor-pointer select-none"
              onClick={() => onLogoClicks(logoClicks + 1)}
              style={{ color: "#FF8FB1" }}
            >
              RAZAN.EXE
            </h1>
            <div className="flex items-center gap-3 mt-1 text-xs font-mono text-zinc-400">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                ONLINE
              </span>
              <span>v2026.1</span>
              <span>Stable Release</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs font-mono text-zinc-400">System Health</div>
            <div className="text-sm font-medium text-zinc-600">Mostly Functional</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {modules.map((mod, i) => (
            <motion.button
              key={mod.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
              onClick={() => onModuleClick(mod.id)}
              className="os-card p-4 text-left cursor-pointer group"
            >
              <span className="text-2xl block mb-1">{mod.icon}</span>
              <div className="font-medium text-sm text-zinc-700 group-hover:text-[#FF8FB1] transition-colors">
                {mod.title}
              </div>
              <div className="text-xs text-zinc-400 mt-0.5">{mod.desc}</div>
            </motion.button>
          ))}
        </div>

        <div className="flex justify-center mt-4">
          <div
            onClick={onFinal}
            className="glass-button text-xs text-zinc-400 px-5 py-2 cursor-pointer hover:text-zinc-600 transition-colors"
          >
            Shut Down
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function ModuleView({
  module,
  onBack,
  onFinal,
}: {
  module: ModuleType
  onBack: () => void
  onFinal: () => void
}) {
  const renderModule = () => {
    switch (module) {
      case "diagnostics":
        return <SystemDiagnostics />
      case "features":
        return <InstalledFeatures />
      case "bugs":
        return <KnownBugs />
      case "errors":
        return <ErrorLogs />
      case "predictions":
        return <PredictionEngine />
      case "ameer":
        return <AmeerMonitor />
      case "achievements":
        return <Achievements onFinal={onFinal} />
      case "notes":
        return <DeveloperNotes onBack={onBack} />
      default:
        return null
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30, transition: { duration: 0.15 } }}
      className="relative z-10 min-h-screen flex flex-col px-4 py-8 md:py-12"
    >
      <div className="max-w-lg w-full mx-auto flex-1 flex flex-col">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-sm text-zinc-400 hover:text-zinc-600 transition-colors mb-6 w-fit"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5" /><path d="M12 19l-7-7 7-7" />
          </svg>
          Back to Hub
        </button>

        <div className="flex-1">
          {renderModule()}
        </div>
      </div>
    </motion.div>
  )
}
