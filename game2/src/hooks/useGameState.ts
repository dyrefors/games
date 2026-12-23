import { useState, useCallback } from 'react'
import type { GameState, AnimalType, BathStep } from '../types/game.ts'
import { isBathComplete, calcStars } from '../utils/gameLogic.ts'
import { useSounds } from './useSounds.ts'

const INITIAL_STATE: GameState = {
  phase: 'select',
  selectedAnimal: null,
  completedSteps: [],
  mistakes: 0,
  stars: 0,
}

export function useGameState() {
  const [state, setState] = useState<GameState>(INITIAL_STATE)
  const { playStep, playWin, playMistake } = useSounds()

  const selectAnimal = useCallback((animal: AnimalType) => {
    setState({
      phase: 'bathing',
      selectedAnimal: animal,
      completedSteps: [],
      mistakes: 0,
      stars: 0,
    })
  }, [])

  /** Called by BathScene when player taps a wrong tool. */
  const recordMistake = useCallback(() => {
    playMistake()
    setState(prev => ({ ...prev, mistakes: prev.mistakes + 1 }))
  }, [playMistake])

  /** Called by BathScene when a step has been fully applied to the animal. */
  const applyTool = useCallback((step: BathStep) => {
    setState(prev => {
      if (prev.phase !== 'bathing') return prev
      playStep(step)
      const completedSteps: BathStep[] = [...prev.completedSteps, step]
      if (isBathComplete(completedSteps)) {
        const stars = calcStars(prev.mistakes)
        playWin()
        return { ...prev, completedSteps, phase: 'result', stars }
      }
      return { ...prev, completedSteps }
    })
  }, [playStep, playWin])

  const restart = useCallback(() => {
    setState(INITIAL_STATE)
  }, [])

  return { state, selectAnimal, recordMistake, applyTool, restart }
}


