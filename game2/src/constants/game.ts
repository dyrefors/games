import type { AnimalType, BathStep } from '../types/game.ts'

/** Logical game field dimensions — CSS scales to fit viewport */
export const GAME_WIDTH = 480
export const GAME_HEIGHT = 600

/** Ordered bath steps the player must complete */
export const BATH_STEPS: BathStep[] = ['rinse', 'shampoo', 'scrub', 'rinse2', 'dry']

export interface AnimalConfig {
  type: AnimalType
  label: string
  emoji: string
}

export const ANIMALS: AnimalConfig[] = [
  { type: 'dog',     label: 'Dog',     emoji: '🐶' },
  { type: 'cat',     label: 'Cat',     emoji: '🐱' },
  { type: 'rabbit',  label: 'Rabbit',  emoji: '🐰' },
  { type: 'duck',    label: 'Duck',    emoji: '🐥' },
  { type: 'hamster', label: 'Hamster', emoji: '🐹' },
  { type: 'pig',     label: 'Pig',     emoji: '🐷' },
]

export interface StepConfig {
  step: BathStep
  label: string
  emoji: string
  description: string
}

export const STEP_CONFIG: StepConfig[] = [
  { step: 'rinse',   label: 'Rinse',    emoji: '🚿', description: 'Wet the animal' },
  { step: 'shampoo', label: 'Shampoo',  emoji: '🧴', description: 'Apply shampoo' },
  { step: 'scrub',   label: 'Scrub',    emoji: '🪥', description: 'Scrub it in' },
  { step: 'rinse2',  label: 'Rinse',    emoji: '🚿', description: 'Rinse off soap' },
  { step: 'dry',     label: 'Dry',      emoji: '💨', description: 'Dry off' },
]

/** Mistake thresholds for star rating */
export const STAR_THRESHOLDS = {
  THREE_STARS: 0,   // 0 mistakes → 3 stars
  TWO_STARS: 1,     // 1 mistake  → 2 stars
  // 2+ mistakes    → 1 star
} as const

/** How many pointer-interaction units needed to complete each step (progress += 1/required per event) */
export const STEP_CLICKS_REQUIRED: Record<BathStep, number> = {
  rinse:   5,
  shampoo: 4,
  scrub:   7,
  rinse2:  5,
  dry:     4,
}

export interface StainConfig {
  id: number
  cx: number       // center x as % of animal container width
  cy: number       // center y as % of animal container height
  rx: number       // x radius as % of width
  ry: number       // y radius as % of height
  rotation: number // degrees
  color: string
  removeAtStep: number  // stain fades when completedSteps.length >= this
}

/** 12 individual dirt stains. Each fades out at a specific step count. */
export const STAIN_CONFIGS: StainConfig[] = [
  // Loose surface mud — washed off after rinse (step 1)
  { id: 0,  cx: 28, cy: 22, rx: 14, ry: 9,  rotation: -20, color: 'rgba(100,55,10,0.70)', removeAtStep: 1 },
  { id: 1,  cx: 68, cy: 32, rx: 10, ry: 7,  rotation:  30, color: 'rgba(120,65,15,0.65)', removeAtStep: 1 },
  { id: 2,  cx: 50, cy: 72, rx: 12, ry: 8,  rotation: -10, color: 'rgba(90,48,8,0.72)',   removeAtStep: 1 },
  // Deep embedded dirt — scrubbed away (step 3)
  { id: 3,  cx: 18, cy: 48, rx: 9,  ry: 7,  rotation:  15, color: 'rgba(80,40,5,0.78)',   removeAtStep: 3 },
  { id: 4,  cx: 72, cy: 58, rx: 11, ry: 8,  rotation: -25, color: 'rgba(110,58,12,0.72)', removeAtStep: 3 },
  { id: 5,  cx: 42, cy: 40, rx: 8,  ry: 6,  rotation:  40, color: 'rgba(95,50,8,0.68)',   removeAtStep: 3 },
  { id: 6,  cx: 80, cy: 20, rx: 10, ry: 7,  rotation: -15, color: 'rgba(105,55,10,0.62)', removeAtStep: 3 },
  // Residual stains — rinsed away in second rinse (step 4)
  { id: 7,  cx: 35, cy: 62, rx: 7,  ry: 5,  rotation:  20, color: 'rgba(70,35,5,0.62)',   removeAtStep: 4 },
  { id: 8,  cx: 62, cy: 78, rx: 9,  ry: 6,  rotation: -30, color: 'rgba(85,43,7,0.58)',   removeAtStep: 4 },
  { id: 9,  cx: 20, cy: 76, rx: 8,  ry: 6,  rotation:  10, color: 'rgba(75,38,6,0.62)',   removeAtStep: 4 },
  { id: 10, cx: 58, cy: 18, rx: 7,  ry: 5,  rotation: -45, color: 'rgba(100,52,9,0.58)',  removeAtStep: 4 },
  { id: 11, cx: 45, cy: 83, rx: 10, ry: 7,  rotation:  25, color: 'rgba(88,44,8,0.65)',   removeAtStep: 4 },
]
