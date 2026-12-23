import { useCallback } from 'react'
import type { BathStep } from '../types/game.ts'
import {
  playSplash,
  playSquirt,
  playScrub,
  playRinse2,
  playWoosh,
  playSuccess,
  playError,
} from '../utils/sounds.ts'

const STEP_SOUNDS: Record<BathStep, () => void> = {
  rinse:   playSplash,
  shampoo: playSquirt,
  scrub:   playScrub,
  rinse2:  playRinse2,
  dry:     playWoosh,
}

export function useSounds() {
  const playStep = useCallback((step: BathStep) => {
    STEP_SOUNDS[step]()
  }, [])

  const playWin = useCallback(() => {
    playSuccess()
  }, [])

  const playMistake = useCallback(() => {
    playError()
  }, [])

  return { playStep, playWin, playMistake }
}
