import { describe, it, expect } from 'vitest'
import {
  checkCollision,
  isOutOfBounds,
  spawnItem,
  getLevelFromTotal,
  getSpawnInterval,
  updateScore,
  clampPlayerX,
} from './gameLogic'
import { GAME_CONFIG, GAME_HEIGHT, GAME_WIDTH } from '../constants/game'
import type { FallingItem } from '../types/game'

const baseItem: FallingItem = {
  id: 'test-1',
  emoji: '🍎',
  type: 'healthy',
  x: 240,
  y: 0,
  speed: 100,
}

// ─── checkCollision ────────────────────────────────────────────────────────

describe('checkCollision', () => {
  const basketTop = GAME_HEIGHT - GAME_CONFIG.BASKET_HEIGHT
  const playerX = 240

  it('detects a hit when item bottom overlaps basket top', () => {
    const item: FallingItem = {
      ...baseItem,
      x: playerX,
      y: basketTop - GAME_CONFIG.ITEM_HIT_SIZE + 1,
    }
    expect(checkCollision(item, playerX)).toBe(true)
  })

  it('misses when item is completely above the basket', () => {
    const item: FallingItem = {
      ...baseItem,
      x: playerX,
      y: 0,
    }
    expect(checkCollision(item, playerX)).toBe(false)
  })

  it('misses when item is to the far left of basket', () => {
    const item: FallingItem = {
      ...baseItem,
      x: 10,
      y: basketTop - GAME_CONFIG.ITEM_HIT_SIZE + 1,
    }
    expect(checkCollision(item, playerX)).toBe(false)
  })

  it('misses when item is to the far right of basket', () => {
    const item: FallingItem = {
      ...baseItem,
      x: 470,
      y: basketTop - GAME_CONFIG.ITEM_HIT_SIZE + 1,
    }
    expect(checkCollision(item, playerX)).toBe(false)
  })

  it('detects a hit when item is at basket edge (left)', () => {
    const basketLeft = playerX - GAME_CONFIG.BASKET_WIDTH / 2
    const item: FallingItem = {
      ...baseItem,
      x: basketLeft + 1,
      y: basketTop - GAME_CONFIG.ITEM_HIT_SIZE + 1,
    }
    expect(checkCollision(item, playerX)).toBe(true)
  })
})

// ─── isOutOfBounds ─────────────────────────────────────────────────────────

describe('isOutOfBounds', () => {
  it('returns true when item y exceeds game height', () => {
    expect(isOutOfBounds({ ...baseItem, y: GAME_HEIGHT + 1 })).toBe(true)
  })

  it('returns false when item y equals game height', () => {
    expect(isOutOfBounds({ ...baseItem, y: GAME_HEIGHT })).toBe(false)
  })

  it('returns false when item is within bounds', () => {
    expect(isOutOfBounds({ ...baseItem, y: 300 })).toBe(false)
  })
})

// ─── spawnItem ─────────────────────────────────────────────────────────────

describe('spawnItem', () => {
  it('returns a valid FallingItem shape', () => {
    const item = spawnItem(1)
    expect(item).toHaveProperty('id')
    expect(item).toHaveProperty('emoji')
    expect(['healthy', 'unhealthy']).toContain(item.type)
    expect(item.x).toBeGreaterThan(0)
    expect(item.x).toBeLessThan(GAME_WIDTH)
    expect(item.y).toBeLessThan(0)
  })

  it('spawns faster items at higher levels', () => {
    // Seed multiple spawns and verify higher level is consistently faster
    const speedsL1 = Array.from({ length: 5 }, () => spawnItem(1).speed)
    const speedsL3 = Array.from({ length: 5 }, () => spawnItem(3).speed)
    const avgL1 = speedsL1.reduce((a, b) => a + b) / speedsL1.length
    const avgL3 = speedsL3.reduce((a, b) => a + b) / speedsL3.length
    expect(avgL3).toBeGreaterThan(avgL1)
  })

  it('keeps x within game boundaries', () => {
    for (let i = 0; i < 20; i++) {
      const item = spawnItem(1)
      expect(item.x).toBeGreaterThanOrEqual(GAME_CONFIG.ITEM_HIT_SIZE)
      expect(item.x).toBeLessThanOrEqual(GAME_WIDTH - GAME_CONFIG.ITEM_HIT_SIZE)
    }
  })
})

// ─── getLevelFromTotal ─────────────────────────────────────────────────────

describe('getLevelFromTotal', () => {
  it('returns level 1 for 0 healthy caught', () => {
    expect(getLevelFromTotal(0)).toBe(1)
  })

  it('returns level 1 for 9 healthy caught', () => {
    expect(getLevelFromTotal(9)).toBe(1)
  })

  it('returns level 2 for exactly 10 healthy caught', () => {
    expect(getLevelFromTotal(10)).toBe(2)
  })

  it('returns level 3 for 20 healthy caught', () => {
    expect(getLevelFromTotal(20)).toBe(3)
  })

  it('returns level 4 for 30 healthy caught', () => {
    expect(getLevelFromTotal(30)).toBe(4)
  })
})

// ─── getSpawnInterval ──────────────────────────────────────────────────────

describe('getSpawnInterval', () => {
  it('returns BASE_SPAWN_INTERVAL at level 1', () => {
    expect(getSpawnInterval(1)).toBe(GAME_CONFIG.BASE_SPAWN_INTERVAL)
  })

  it('decreases with each successive level', () => {
    expect(getSpawnInterval(2)).toBeLessThan(getSpawnInterval(1))
    expect(getSpawnInterval(3)).toBeLessThan(getSpawnInterval(2))
    expect(getSpawnInterval(5)).toBeLessThan(getSpawnInterval(3))
  })
})

// ─── updateScore ───────────────────────────────────────────────────────────

describe('updateScore', () => {
  it('adds SCORE_PER_HEALTHY for a healthy item', () => {
    expect(updateScore(100, 'healthy')).toBe(100 + GAME_CONFIG.SCORE_PER_HEALTHY)
  })

  it('subtracts SCORE_PENALTY_UNHEALTHY for an unhealthy item', () => {
    expect(updateScore(100, 'unhealthy')).toBe(100 - GAME_CONFIG.SCORE_PENALTY_UNHEALTHY)
  })

  it('does not go below 0 when score is smaller than penalty', () => {
    expect(updateScore(3, 'unhealthy')).toBe(0)
    expect(updateScore(0, 'unhealthy')).toBe(0)
  })
})

// ─── clampPlayerX ──────────────────────────────────────────────────────────

describe('clampPlayerX', () => {
  const half = GAME_CONFIG.BASKET_WIDTH / 2

  it('clamps to minimum (left wall)', () => {
    expect(clampPlayerX(0)).toBe(half)
    expect(clampPlayerX(-100)).toBe(half)
  })

  it('clamps to maximum (right wall)', () => {
    expect(clampPlayerX(GAME_WIDTH)).toBe(GAME_WIDTH - half)
    expect(clampPlayerX(GAME_WIDTH + 100)).toBe(GAME_WIDTH - half)
  })

  it('passes through values within valid range', () => {
    expect(clampPlayerX(240)).toBe(240)
    expect(clampPlayerX(half)).toBe(half)
    expect(clampPlayerX(GAME_WIDTH - half)).toBe(GAME_WIDTH - half)
  })
})
