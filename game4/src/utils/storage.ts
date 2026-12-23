import type { Progress } from '../types/game.ts'

const PROGRESS_KEY = 'sleepover-stars'
const MUTE_KEY = 'sleepover-muted'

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

/** Keeps the best result per level and returns the updated progress. */
export function saveStars(progress: Progress, levelId: number, stars: number): Progress {
  if (stars <= (progress[levelId] ?? 0)) return progress
  const next = { ...progress, [levelId]: stars }
  write(PROGRESS_KEY, JSON.stringify(next))
  return next
}

export const loadMuted = () => read(MUTE_KEY) === '1'
export const saveMuted = (muted: boolean) => write(MUTE_KEY, muted ? '1' : '0')
