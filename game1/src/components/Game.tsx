import { useRef, useEffect, useState } from 'react'
import { Player } from './Player'
import { FallingItem } from './FallingItem'
import { HUD } from './HUD'
import { LevelUpOverlay } from './LevelUpOverlay'
import { GameOverScreen } from './GameOverScreen'
import { StartScreen } from './StartScreen'
import { useGameState } from '../hooks/useGameState'
import { GAME_WIDTH, GAME_HEIGHT } from '../constants/game'

export function Game() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)
  const { state, startGame, restartGame } = useGameState(containerRef)

  useEffect(() => {
    const updateScale = () => {
      setScale(
        Math.min(window.innerWidth / GAME_WIDTH, window.innerHeight / GAME_HEIGHT, 1),
      )
    }
    updateScale()
    window.addEventListener('resize', updateScale)
    return () => window.removeEventListener('resize', updateScale)
  }, [])

  const isPlaying = state.phase === 'playing' || state.phase === 'levelup'

  return (
    <div className="game-wrapper">
      <div
        className="game-field"
        ref={containerRef}
        data-testid="game-field"
        style={{
          width: GAME_WIDTH,
          height: GAME_HEIGHT,
          transform: `scale(${scale})`,
          transformOrigin: 'top center',
        }}
      >
        {/* Clouds decoration */}
        <div className="cloud cloud-1" />
        <div className="cloud cloud-2" />
        <div className="cloud cloud-3" />

        {/* Falling items */}
        {state.items.map(item => (
          <FallingItem key={item.id} item={item} />
        ))}

        {/* Player — visible during gameplay */}
        {state.phase !== 'idle' && <Player x={state.playerX} />}

        {/* HUD — visible during gameplay and after game over */}
        {state.phase !== 'idle' && (
          <HUD
            score={state.score}
            level={state.level}
            lives={state.lives}
            healthyCount={state.healthyCount}
          />
        )}

        {/* Ground strip */}
        {isPlaying && <div className="ground" />}

        {/* Overlays */}
        {state.phase === 'idle' && <StartScreen onStart={startGame} />}
        {state.phase === 'levelup' && <LevelUpOverlay level={state.level} />}
        {state.phase === 'gameover' && (
          <GameOverScreen
            score={state.score}
            level={state.level}
            onRestart={restartGame}
          />
        )}
      </div>
    </div>
  )
}
