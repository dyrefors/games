export type ItemType = 'healthy' | 'unhealthy'
export type GamePhase = 'idle' | 'playing' | 'levelup' | 'gameover'

export interface FallingItem {
  id: string
  emoji: string
  type: ItemType
  x: number      // px from left of game field
  y: number      // px from top of game field
  speed: number  // px per second
}

export interface GameState {
  phase: GamePhase
  score: number
  level: number
  lives: number
  healthyCount: number        // progress within current level (0 to HEALTHY_PER_LEVEL-1)
  totalHealthyCaught: number
  items: FallingItem[]
  playerX: number             // px from left of game field (basket center)
}
