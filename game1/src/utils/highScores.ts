export interface HighScoreEntry {
  name: string
  score: number
  level: number
  date: string
}

const STORAGE_KEY = 'basketBliss_scores'
export const MAX_SCORES = 10

export function loadHighScores(): HighScoreEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed as HighScoreEntry[]
  } catch {
    return []
  }
}

/**
 * Adds a score to the leaderboard.
 * Returns the 1-indexed rank if it made the top list, or -1 if it didn't qualify.
 */
export function addHighScore(score: number, level: number, name: string): number {
  const entries = loadHighScores()
  const entry: HighScoreEntry = {
    name: name.trim() || 'Anonymous',
    score,
    level,
    date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }),
  }

  const updated = [...entries, entry].sort((a, b) => b.score - a.score)
  const rank = updated.findIndex(e => e === entry) + 1 // object identity, 1-indexed
  const trimmed = updated.slice(0, MAX_SCORES)
  const madeList = trimmed.includes(entry) // object identity check

  if (madeList) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed))
    return rank
  }

  return -1
}

export function clearHighScores(): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([]))
}
