import { describe, it, expect, beforeEach } from 'vitest'
import { loadHighScores, addHighScore, clearHighScores, MAX_SCORES } from './highScores'

beforeEach(() => {
  clearHighScores()
})

// ─── loadHighScores ────────────────────────────────────────────────

describe('loadHighScores', () => {
  it('returns empty array when storage is empty', () => {
    expect(loadHighScores()).toEqual([])
  })

  it('returns stored entries', () => {
    const entries = [{ name: 'Alice', score: 100, level: 2, date: '1 Jan' }]
    localStorage.setItem('basketBliss_scores', JSON.stringify(entries))
    expect(loadHighScores()).toEqual(entries)
  })

  it('returns empty array for invalid JSON', () => {
    localStorage.setItem('basketBliss_scores', '{bad json}')
    expect(loadHighScores()).toEqual([])
  })

  it('returns empty array for non-array JSON', () => {
    localStorage.setItem('basketBliss_scores', '"hello"')
    expect(loadHighScores()).toEqual([])
  })
})

// ─── addHighScore ──────────────────────────────────────────────────

describe('addHighScore', () => {
  it('adds first score and returns rank 1', () => {
    const rank = addHighScore(100, 2, 'Alice')
    expect(rank).toBe(1)
    expect(loadHighScores()).toHaveLength(1)
    expect(loadHighScores()[0].score).toBe(100)
    expect(loadHighScores()[0].name).toBe('Alice')
  })

  it('ranks a higher score above an existing lower score', () => {
    addHighScore(100, 1, 'Bob')
    const rank = addHighScore(200, 2, 'Carol')
    expect(rank).toBe(1)
    const scores = loadHighScores()
    expect(scores[0].score).toBe(200)
    expect(scores[1].score).toBe(100)
  })

  it('ranks a lower score below existing higher scores', () => {
    addHighScore(200, 2, 'Alice')
    const rank = addHighScore(100, 1, 'Bob')
    expect(rank).toBe(2)
    expect(loadHighScores()[1].score).toBe(100)
  })

  it('keeps only the top MAX_SCORES entries', () => {
    for (let i = 0; i < MAX_SCORES + 5; i++) {
      addHighScore((i + 1) * 10, 1, `Player${i}`)
    }
    expect(loadHighScores()).toHaveLength(MAX_SCORES)
  })

  it('returns -1 when score does not make the top list', () => {
    for (let i = MAX_SCORES; i >= 1; i--) {
      addHighScore(i * 100, 1, `Player${i}`)
    }
    // Lowest score on list is 100; new score 50 should not qualify
    const rank = addHighScore(50, 1, 'Loser')
    expect(rank).toBe(-1)
    expect(loadHighScores()).toHaveLength(MAX_SCORES)
  })

  it('allows a new score to displace the lowest when list is full', () => {
    for (let i = 1; i <= MAX_SCORES; i++) {
      addHighScore(i * 10, 1, `Player${i}`) // 10, 20, ..., 100
    }
    // Score of 55 should make the list (replaces 10)
    const rank = addHighScore(55, 2, 'Hero')
    expect(rank).toBeGreaterThan(0)
    expect(rank).toBeLessThanOrEqual(MAX_SCORES)
    const scores = loadHighScores()
    expect(scores.some(e => e.score === 55)).toBe(true)
    expect(scores.some(e => e.score === 10)).toBe(false)
  })

  it('persists the level alongside the score', () => {
    addHighScore(250, 5, 'Alice')
    expect(loadHighScores()[0].level).toBe(5)
  })

  it('records a date string', () => {
    addHighScore(100, 1, 'Alice')
    expect(loadHighScores()[0].date).toBeTruthy()
    expect(typeof loadHighScores()[0].date).toBe('string')
  })

  it('uses "Anonymous" when name is empty', () => {
    addHighScore(100, 1, '')
    expect(loadHighScores()[0].name).toBe('Anonymous')
  })

  it('trims whitespace from name', () => {
    addHighScore(100, 1, '  Robin  ')
    expect(loadHighScores()[0].name).toBe('Robin')
  })
})
