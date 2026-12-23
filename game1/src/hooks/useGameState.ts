import { useState, useRef, useCallback, useEffect } from 'react'
import type { RefObject } from 'react'
import type { GameState, GamePhase } from '../types/game'
import {
  checkCollision,
  isOutOfBounds,
  spawnItem,
  getLevelFromTotal,
  getSpawnInterval,
  updateScore,
  clampPlayerX,
} from '../utils/gameLogic'
import { GAME_CONFIG, GAME_WIDTH } from '../constants/game'
import { useGameLoop } from './useGameLoop'
import { useInput } from './useInput'

const INITIAL_STATE: GameState = {
  phase: 'idle',
  score: 0,
  level: 1,
  lives: GAME_CONFIG.STARTING_LIVES,
  healthyCount: 0,
  totalHealthyCaught: 0,
  items: [],
  playerX: GAME_WIDTH / 2,
}

export function useGameState(containerRef: RefObject<HTMLDivElement | null>) {
  const { keysRef, touchXRef } = useInput(containerRef)

  // Dual-store pattern: ref for game logic reads, state for React rendering
  const stateRef = useRef<GameState>(INITIAL_STATE)
  const [renderState, setRenderState] = useState<GameState>(INITIAL_STATE)
  const lastSpawnRef = useRef<number>(0)

  const tick = useCallback(
    (deltaTime: number, timestamp: number) => {
      const prev = stateRef.current
      if (prev.phase !== 'playing') return

      // ── Player movement ──────────────────────────────────────────────────
      let playerX = prev.playerX
      if (touchXRef.current !== null) {
        playerX = touchXRef.current
      } else {
        const move = GAME_CONFIG.PLAYER_SPEED * deltaTime
        if (keysRef.current.has('ArrowLeft')) playerX -= move
        if (keysRef.current.has('ArrowRight')) playerX += move
      }
      playerX = clampPlayerX(playerX)

      // ── Spawn ─────────────────────────────────────────────────────────────
      let items = [...prev.items]
      if (timestamp - lastSpawnRef.current > getSpawnInterval(prev.level)) {
        items.push(spawnItem(prev.level))
        lastSpawnRef.current = timestamp
      }

      // ── Move items ────────────────────────────────────────────────────────
      items = items.map(item => ({ ...item, y: item.y + item.speed * deltaTime }))

      // ── Collision & out-of-bounds ────────────────────────────────────────
      const caught = items.filter(item => checkCollision(item, playerX))
      const remaining = items.filter(
        item => !checkCollision(item, playerX) && !isOutOfBounds(item),
      )

      // ── Apply effects ─────────────────────────────────────────────────────
      let score = prev.score
      let lives = prev.lives
      let totalHealthyCaught = prev.totalHealthyCaught

      for (const item of caught) {
        score = updateScore(score, item.type)
        if (item.type === 'healthy') totalHealthyCaught++
        else lives--
      }

      const newLevel = getLevelFromTotal(totalHealthyCaught)
      const healthyCount = totalHealthyCaught % GAME_CONFIG.HEALTHY_PER_LEVEL

      let phase: GamePhase = prev.phase
      if (lives <= 0) {
        phase = 'gameover'
        lives = 0
      } else if (newLevel > prev.level) {
        phase = 'levelup'
      }

      const next: GameState = {
        ...prev,
        phase,
        playerX,
        items: remaining,
        score,
        lives,
        totalHealthyCaught,
        healthyCount,
        level: newLevel,
      }

      stateRef.current = next
      setRenderState(next)
    },
    [keysRef, touchXRef],
  )

  // Auto-resume after level-up overlay
  useEffect(() => {
    if (renderState.phase !== 'levelup') return
    const timer = setTimeout(() => {
      const next: GameState = { ...stateRef.current, phase: 'playing', items: [] }
      stateRef.current = next
      setRenderState(next)
    }, GAME_CONFIG.LEVEL_UP_DISPLAY_MS)
    return () => clearTimeout(timer)
  }, [renderState.phase])

  const startGame = useCallback(() => {
    lastSpawnRef.current = 0
    const next = { ...INITIAL_STATE, phase: 'playing' as const }
    stateRef.current = next
    setRenderState(next)
  }, [])

  const restartGame = useCallback(() => {
    lastSpawnRef.current = 0
    stateRef.current = INITIAL_STATE
    setRenderState(INITIAL_STATE)
  }, [])

  useGameLoop(tick, renderState.phase === 'playing')

  return { state: renderState, startGame, restartGame }
}
