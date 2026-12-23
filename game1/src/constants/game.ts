export const HEALTHY_ITEMS = ['🍎', '🥦', '🥕', '🍇', '🥑', '🍓', '🥗', '💧'] as const
export const UNHEALTHY_ITEMS = ['🍔', '🍕', '🍩', '🍫', '🧃', '🍟'] as const

/** Logical game field dimensions (px) — CSS scales this to fit the viewport */
export const GAME_WIDTH = 480
export const GAME_HEIGHT = 600

export const GAME_CONFIG = {
  STARTING_LIVES: 5,
  HEALTHY_PER_LEVEL: 10,
  SCORE_PER_HEALTHY: 10,
  SCORE_PENALTY_UNHEALTHY: 5,
  BASE_FALL_SPEED: 150,            // px/s at level 1
  SPEED_MULTIPLIER: 1.2,           // per level
  BASE_SPAWN_INTERVAL: 1500,       // ms between spawns at level 1
  SPAWN_INTERVAL_MULTIPLIER: 0.85, // per level (gets faster)
  PLAYER_SPEED: 350,               // px/s via keyboard
  BASKET_WIDTH: 80,                // px
  BASKET_HEIGHT: 54,               // px (collision zone)
  ITEM_HIT_SIZE: 36,               // collision box px
  ITEM_FONT_SIZE: 32,              // emoji font size px
  LEVEL_UP_DISPLAY_MS: 2000,       // ms to show level-up overlay
} as const
