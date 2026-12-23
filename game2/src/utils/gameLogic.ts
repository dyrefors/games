import type { BathStep } from '../types/game.ts'
import { BATH_STEPS, STAR_THRESHOLDS } from '../constants/game.ts'

/** Returns the next expected step given already-completed steps. Null when bath is finished. */
export function getNextStep(completedSteps: BathStep[]): BathStep | null {
  return BATH_STEPS[completedSteps.length] ?? null
}

/** Returns true when the tapped step is the correct next step. */
export function isCorrectStep(completedSteps: BathStep[], tapped: BathStep): boolean {
  return getNextStep(completedSteps) === tapped
}

/** Returns true when all bath steps have been completed. */
export function isBathComplete(completedSteps: BathStep[]): boolean {
  return completedSteps.length >= BATH_STEPS.length
}

/**
 * Returns a dirt level from 0 (sparkling clean) to 100 (very dirty).
 * Decreases with each completed step.
 */
export function calcDirtLevel(completedSteps: BathStep[]): number {
  const total = BATH_STEPS.length
  const done = Math.min(completedSteps.length, total)
  return Math.round(((total - done) / total) * 100)
}

/**
 * Returns 1–3 stars based on number of mistakes made.
 * 3 stars = perfect, 2 stars = 1 mistake, 1 star = 2+ mistakes.
 */
export function calcStars(mistakes: number): 1 | 2 | 3 {
  if (mistakes <= STAR_THRESHOLDS.THREE_STARS) return 3
  if (mistakes <= STAR_THRESHOLDS.TWO_STARS) return 2
  return 1
}
