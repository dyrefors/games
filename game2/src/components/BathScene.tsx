import { useState, useCallback, useRef } from 'react'
import type { AnimalType, BathStep } from '../types/game.ts'
import { BATH_STEPS, STEP_CLICKS_REQUIRED } from '../constants/game.ts'
import { getNextStep } from '../utils/gameLogic.ts'
import { Animal } from './Animal.tsx'
import { Bathtub } from './Bathtub.tsx'
import { ToolBar } from './ToolBar.tsx'

interface BathSceneProps {
  animal: AnimalType
  completedSteps: BathStep[]
  mistakes: number
  onMistake: () => void
  onApplyTool: (step: BathStep) => void
}

export function BathScene({ animal, completedSteps, mistakes, onMistake, onApplyTool }: BathSceneProps) {
  const [activeTool, setActiveTool] = useState<BathStep | null>(null)
  const [progress, setProgress] = useState(0)

  // Refs to avoid stale closures in the interaction handler
  const activeToolRef = useRef<BathStep | null>(null)
  const interactionCountRef = useRef(0)  // integer count — no floating-point drift
  activeToolRef.current = activeTool

  const nextStep = getNextStep(completedSteps)
  const showBubbles = completedSteps.includes('shampoo') && !completedSteps.includes('rinse2')
  const waterState: 'normal' | 'rinsing' | 'soapy' =
    activeTool === 'rinse' || activeTool === 'rinse2' ? 'rinsing'
    : showBubbles ? 'soapy'
    : 'normal'

  const handleToolSelect = useCallback((step: BathStep) => {
    // BathScene validates locally — avoids async setState return-value issues
    if (step === getNextStep(completedSteps)) {
      setActiveTool(step)
      setProgress(0)
      activeToolRef.current = step
      interactionCountRef.current = 0
    } else {
      onMistake()
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [completedSteps, onMistake])

  // Stable interaction handler using refs — integer count avoids floating-point drift
  const handleAnimalInteract = useCallback(() => {
    const tool = activeToolRef.current
    if (!tool) return
    const required = STEP_CLICKS_REQUIRED[tool]
    const count = interactionCountRef.current + 1
    interactionCountRef.current = count
    const next = Math.min(count / required, 1)
    setProgress(next)
    if (count >= required) {
      activeToolRef.current = null
      interactionCountRef.current = 0
      setActiveTool(null)
      setProgress(0)
      onApplyTool(tool)
    }
  }, [onApplyTool])

  const hintText = activeTool
    ? `Rub the ${animal}! 🖐️`
    : nextStep
    ? 'Pick the right tool 👇'
    : '✨ All done!'

  return (
    <div
      className="bath-scene"
      data-testid="bath-scene"
      data-active-tool={activeTool ?? ''}
      data-completed-count={completedSteps.length}
    >
      {/* Step progress dots */}
      <div className="step-progress">
        {BATH_STEPS.map((step, i) => {
          const isDone = completedSteps.includes(step)
          const isActiveStep = step === activeTool
          const isNext = step === nextStep && !activeTool
          return (
            <div
              key={step}
              className={`step-dot ${isDone ? 'step-dot--done' : isActiveStep ? 'step-dot--active' : isNext ? 'step-dot--next' : ''}`}
              aria-label={`Step ${i + 1}`}
            />
          )
        })}
      </div>

      {/* Bathtub + animal */}
      <div style={{ position: 'relative' }}>
        <Bathtub waterState={waterState} showBubbles={showBubbles} />

        {/* Application progress ring */}
        {activeTool && (
          <div className="progress-ring-wrap">
            <svg className="progress-ring" viewBox="0 0 120 120">
              <circle className="progress-ring-bg" cx="60" cy="60" r="52" />
              <circle
                className="progress-ring-fill"
                cx="60" cy="60" r="52"
                strokeDasharray={`${2 * Math.PI * 52}`}
                strokeDashoffset={`${2 * Math.PI * 52 * (1 - progress)}`}
              />
            </svg>
          </div>
        )}

        <div
          className="animal-in-tub"
          data-testid="animal-in-tub"
          onClick={activeTool ? handleAnimalInteract : undefined}
          onPointerMove={activeTool ? (e) => { if (e.buttons === 1) handleAnimalInteract() } : undefined}
          style={{ cursor: activeTool ? 'crosshair' : 'default' }}
        >
          <Animal
            animal={animal}
            completedStepsCount={completedSteps.length}
            size={100}
            activeTool={activeTool}
          />
        </div>
      </div>

      {/* Hint */}
      <div className="bath-hint">{hintText}</div>

      {/* Mistakes */}
      {mistakes > 0 && (
        <div className="mistakes-row" aria-label={`${mistakes} mistake${mistakes > 1 ? 's' : ''}`}>
          {Array.from({ length: mistakes }).map((_, i) => (
            <div key={i} className="mistake-dot" />
          ))}
        </div>
      )}

      {/* Tool bar */}
      <ToolBar
        completedSteps={completedSteps}
        activeTool={activeTool}
        onSelect={handleToolSelect}
      />
    </div>
  )
}
