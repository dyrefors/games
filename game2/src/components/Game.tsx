import { useEffect, useState } from 'react'
import { useGameState } from '../hooks/useGameState.ts'
import { SelectScreen } from './SelectScreen.tsx'
import { BathScene } from './BathScene.tsx'
import { ResultScreen } from './ResultScreen.tsx'
import { GAME_WIDTH, GAME_HEIGHT } from '../constants/game.ts'

export function Game() {
  const { state, selectAnimal, recordMistake, applyTool, restart } = useGameState()
  const [scale, setScale] = useState(1)

  useEffect(() => {
    const updateScale = () => {
      setScale(
        Math.min(window.innerWidth / GAME_WIDTH, window.innerHeight / GAME_HEIGHT, 1),
      )
    }
    updateScale()
    window.addEventListener('resize', updateScale)
    return () => window.removeEventListener('resize', updateScale)
  }, [])

  return (
    <div className="game-wrapper">
      <div
        className="game-field"
        data-testid="game-field"
        style={{
          width: GAME_WIDTH,
          height: GAME_HEIGHT,
          transform: `scale(${scale})`,
          transformOrigin: 'top center',
        }}
      >
        {state.phase === 'select' && (
          <SelectScreen onSelect={selectAnimal} />
        )}
        {state.phase === 'bathing' && state.selectedAnimal && (
          <BathScene
            animal={state.selectedAnimal}
            completedSteps={state.completedSteps}
            mistakes={state.mistakes}
            onMistake={recordMistake}
            onApplyTool={applyTool}
          />
        )}
        {state.phase === 'result' && state.selectedAnimal && (
          <ResultScreen
            animal={state.selectedAnimal}
            stars={state.stars}
            onRestart={restart}
          />
        )}
      </div>
    </div>
  )
}
