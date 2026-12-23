import type { Progress, Speed } from '../types/game.ts'
import { SPEEDS } from '../constants/game.ts'

const PROGRESS_KEY = 'splat-stars'
const SPEED_KEY = 'splat-speed'
const CATEGORY_KEY = 'splat-category'
const MUTE_KEY = 'splat-muted'

/** Storage can be blocked or full; the game must go on without it. */
function read(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Not saved, and that is fine
  }
}

export function loadProgress(): Progress {
  try {
    const data: unknown = JSON.parse(read(PROGRESS_KEY) ?? '{}')
    if (typeof data !== 'object' || data === null) return {}
    return Object.fromEntries(
      Object.entries(data).filter(([, n]) => n === 1 || n === 2 || n === 3),
    )
  } catch {
    return {}
  }
}

/** Keeps the best result per picture and returns the updated progress. */
export function saveStars(progress: Progress, pictureId: string, stars: number): Progress {
  if (stars <= (progress[pictureId] ?? 0)) return progress
  const next = { ...progress, [pictureId]: stars }
  write(PROGRESS_KEY, JSON.stringify(next))
  return next
}

export function loadSpeed(): Speed {
  const saved = read(SPEED_KEY)
  return SPEEDS.find(s => s.id === saved)?.id ?? 'medium'
}

export const saveSpeed = (speed: Speed) => write(SPEED_KEY, speed)
/** The id may be from an older version; the caller checks that it exists. */
export const loadCategory = () => read(CATEGORY_KEY)
export const saveCategory = (id: string) => write(CATEGORY_KEY, id)
export const loadMuted = () => read(MUTE_KEY) === '1'
export const saveMuted = (muted: boolean) => write(MUTE_KEY, muted ? '1' : '0')
