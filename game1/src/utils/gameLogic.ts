import {
  GAME_CONFIG,
  GAME_WIDTH,
  GAME_HEIGHT,
  HEALTHY_ITEMS,
  UNHEALTHY_ITEMS,
} from '../constants/game'
import type { FallingItem, ItemType } from '../types/game'

export function checkCollision(item: FallingItem, playerX: number): boolean {
  const itemLeft = item.x - GAME_CONFIG.ITEM_HIT_SIZE / 2
  const itemRight = item.x + GAME_CONFIG.ITEM_HIT_SIZE / 2
  const itemBottom = item.y + GAME_CONFIG.ITEM_HIT_SIZE

  const basketLeft = playerX - GAME_CONFIG.BASKET_WIDTH / 2
  const basketRight = playerX + GAME_CONFIG.BASKET_WIDTH / 2
  const basketTop = GAME_HEIGHT - GAME_CONFIG.BASKET_HEIGHT

  return (
    itemBottom >= basketTop &&
    itemLeft < basketRight &&
    itemRight > basketLeft
  )
}

export function isOutOfBounds(item: FallingItem): boolean {
  return item.y > GAME_HEIGHT
}

export function spawnItem(level: number): FallingItem {
  const isHealthy = Math.random() < 0.55
  const pool = isHealthy ? [...HEALTHY_ITEMS] : [...UNHEALTHY_ITEMS]
  const emoji = pool[Math.floor(Math.random() * pool.length)]
  const speed =
    GAME_CONFIG.BASE_FALL_SPEED * Math.pow(GAME_CONFIG.SPEED_MULTIPLIER, level - 1)
  const margin = GAME_CONFIG.ITEM_HIT_SIZE

  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    emoji,
    type: isHealthy ? 'healthy' : 'unhealthy',
    x: margin + Math.random() * (GAME_WIDTH - margin * 2),
    y: -GAME_CONFIG.ITEM_FONT_SIZE,
    speed,
  }
}

export function getLevelFromTotal(totalHealthyCaught: number): number {
  return Math.floor(totalHealthyCaught / GAME_CONFIG.HEALTHY_PER_LEVEL) + 1
}

export function getSpawnInterval(level: number): number {
  return (
    GAME_CONFIG.BASE_SPAWN_INTERVAL *
    Math.pow(GAME_CONFIG.SPAWN_INTERVAL_MULTIPLIER, level - 1)
  )
}

export function updateScore(score: number, type: ItemType): number {
  if (type === 'healthy') return score + GAME_CONFIG.SCORE_PER_HEALTHY
  return Math.max(0, score - GAME_CONFIG.SCORE_PENALTY_UNHEALTHY)
}

export function clampPlayerX(x: number): number {
  const half = GAME_CONFIG.BASKET_WIDTH / 2
  return Math.max(half, Math.min(GAME_WIDTH - half, x))
}
