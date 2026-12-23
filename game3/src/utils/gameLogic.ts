import type { ColorId, Picture, RoundState, Speed } from '../types/game.ts'
import { CAREFUL_STAR_MISTAKES, FAST_STAR_SHARE, SPEEDS } from '../constants/game.ts'

export type RoundAction =
  | { type: 'select'; color: ColorId }
  | { type: 'throw'; fieldId: string }
  | { type: 'land'; fieldId: string }
  | { type: 'tick'; ms: number }

/** Null when the clock is off */
export function timeLimitMs(picture: Picture, speed: Speed): number | null {
  const { secondsPerField } = SPEEDS.find(s => s.id === speed)!
  if (secondsPerField === null) return null
  return Math.round(picture.fields.length * secondsPerField) * 1000
}

export function initRound(limitMs: number | null): RoundState {
  return {
    status: 'ready',
    selected: null,
    filled: {},
    mistakes: 0,
    limitMs,
    timeLeftMs: limitMs ?? 0,
  }
}

export const isOpen = (state: RoundState) =>
  state.status === 'ready' || state.status === 'playing'

export function isMatch(picture: Picture, fieldId: string, color: ColorId | null): boolean {
  return picture.fields.find(f => f.id === fieldId)?.color === color
}

/**
 * A throw counts the moment it leaves the hand, so a child is never beaten by
 * the clock while the paint is still in the air.
 */
export function roundReducer(picture: Picture) {
  return (state: RoundState, action: RoundAction): RoundState => {
    switch (action.type) {
      case 'select':
        return isOpen(state) ? { ...state, selected: action.color } : state

      case 'throw': {
        if (!isOpen(state) || !state.selected || state.filled[action.fieldId]) return state
        if (!isMatch(picture, action.fieldId, state.selected)) {
          return { ...state, status: 'playing', mistakes: state.mistakes + 1 }
        }
        const filled = { ...state.filled, [action.fieldId]: 'flying' as const }
        const done = picture.fields.every(f => filled[f.id])
        return { ...state, filled, status: done ? 'won' : 'playing' }
      }

      case 'land':
        if (state.filled[action.fieldId] !== 'flying') return state
        return { ...state, filled: { ...state.filled, [action.fieldId]: 'painted' } }

      case 'tick': {
        if (state.status !== 'playing' || state.limitMs === null) return state
        const timeLeftMs = Math.max(0, state.timeLeftMs - action.ms)
        return { ...state, timeLeftMs, status: timeLeftMs === 0 ? 'timeup' : 'playing' }
      }
    }
  }
}

export interface Stars {
  finished: boolean
  careful: boolean
  speedy: boolean
  total: number
}

export function rateRound(state: RoundState): Stars {
  const finished = state.status === 'won'
  const careful = finished && state.mistakes <= CAREFUL_STAR_MISTAKES
  const speedy = finished && state.limitMs !== null && state.timeLeftMs >= state.limitMs * FAST_STAR_SHARE
  return { finished, careful, speedy, total: +finished + +careful + +speedy }
}

export function formatTime(ms: number): string {
  const s = Math.ceil(ms / 1000)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}
