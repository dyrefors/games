import { useState, useEffect } from 'react'
import type { BathStep } from '../types/game.ts'
import { STEP_CONFIG } from '../constants/game.ts'
import { getNextStep } from '../utils/gameLogic.ts'

interface ToolBarProps {
  completedSteps: BathStep[]
  activeTool: BathStep | null
  onSelect: (step: BathStep) => void
}

export function ToolBar({ completedSteps, activeTool, onSelect }: ToolBarProps) {
  const nextStep = getNextStep(completedSteps)
  const [wrongStep, setWrongStep] = useState<BathStep | null>(null)

  const handleTap = (step: BathStep) => {
    if (completedSteps.includes(step) || activeTool !== null) return
    if (step !== nextStep) {
      setWrongStep(step)
    }
    onSelect(step)
  }

  useEffect(() => {
    if (wrongStep === null) return
    const t = setTimeout(() => setWrongStep(null), 400)
    return () => clearTimeout(t)
  }, [wrongStep])

  return (
    <div className="toolbar" data-testid="toolbar">
      {STEP_CONFIG.map(cfg => {
        const isDone = completedSteps.includes(cfg.step)
        const isActive = cfg.step === activeTool
        const isNext = cfg.step === nextStep && activeTool === null
        const isWrong = cfg.step === wrongStep

        let btnClass = 'tool-btn'
        if (isDone)        btnClass += ' tool-btn--done'
        else if (isActive) btnClass += ' tool-btn--active'
        else if (isNext)   btnClass += ' tool-btn--next'
        if (isWrong)       btnClass += ' tool-btn--wrong'

        return (
          <button
            key={cfg.step}
            className={btnClass}
            onClick={() => handleTap(cfg.step)}
            disabled={isDone}
            title={cfg.description}
            data-testid={`tool-${cfg.step}`}
          >
            <span className="tool-btn-emoji">{cfg.emoji}</span>
            {cfg.label}
          </button>
        )
      })}
    </div>
  )
}
