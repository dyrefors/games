import { describe, it, expect } from 'vitest'
import {
  getNextStep,
  isCorrectStep,
  isBathComplete,
  calcDirtLevel,
  calcStars,
} from './gameLogic.ts'
import { BATH_STEPS } from '../constants/game.ts'
import type { BathStep } from '../types/game.ts'

describe('getNextStep', () => {
  it('returns the first step when nothing is completed', () => {
    expect(getNextStep([])).toBe('rinse')
  })

  it('returns the next step in sequence', () => {
    expect(getNextStep(['rinse'])).toBe('shampoo')
    expect(getNextStep(['rinse', 'shampoo'])).toBe('scrub')
    expect(getNextStep(['rinse', 'shampoo', 'scrub'])).toBe('rinse2')
    expect(getNextStep(['rinse', 'shampoo', 'scrub', 'rinse2'])).toBe('dry')
  })

  it('returns null when all steps are completed', () => {
    expect(getNextStep([...BATH_STEPS])).toBeNull()
  })
})

describe('isCorrectStep', () => {
  it('returns true for the correct next step', () => {
    expect(isCorrectStep([], 'rinse')).toBe(true)
    expect(isCorrectStep(['rinse'], 'shampoo')).toBe(true)
  })

  it('returns false for wrong steps', () => {
    expect(isCorrectStep([], 'shampoo')).toBe(false)
    expect(isCorrectStep([], 'dry')).toBe(false)
    expect(isCorrectStep(['rinse'], 'rinse')).toBe(false)
    expect(isCorrectStep(['rinse'], 'dry')).toBe(false)
  })

  it('returns false when bath is already complete', () => {
    const allSteps: BathStep[] = [...BATH_STEPS]
    expect(isCorrectStep(allSteps, 'dry')).toBe(false)
  })
})

describe('isBathComplete', () => {
  it('returns false when steps are incomplete', () => {
    expect(isBathComplete([])).toBe(false)
    expect(isBathComplete(['rinse', 'shampoo'])).toBe(false)
  })

  it('returns true when all steps are done', () => {
    expect(isBathComplete([...BATH_STEPS])).toBe(true)
  })
})

describe('calcDirtLevel', () => {
  it('returns 100 at start', () => {
    expect(calcDirtLevel([])).toBe(100)
  })

  it('decreases evenly with each step', () => {
    const total = BATH_STEPS.length  // 5
    expect(calcDirtLevel(['rinse'])).toBe(Math.round(((total - 1) / total) * 100))
    expect(calcDirtLevel(['rinse', 'shampoo'])).toBe(Math.round(((total - 2) / total) * 100))
    expect(calcDirtLevel(['rinse', 'shampoo', 'scrub'])).toBe(Math.round(((total - 3) / total) * 100))
    expect(calcDirtLevel(['rinse', 'shampoo', 'scrub', 'rinse2'])).toBe(Math.round(((total - 4) / total) * 100))
  })

  it('returns 0 when all steps are complete', () => {
    expect(calcDirtLevel([...BATH_STEPS])).toBe(0)
  })
})

describe('calcStars', () => {
  it('returns 3 stars for 0 mistakes', () => {
    expect(calcStars(0)).toBe(3)
  })

  it('returns 2 stars for 1 mistake', () => {
    expect(calcStars(1)).toBe(2)
  })

  it('returns 1 star for 2 or more mistakes', () => {
    expect(calcStars(2)).toBe(1)
    expect(calcStars(5)).toBe(1)
    expect(calcStars(10)).toBe(1)
  })
})
