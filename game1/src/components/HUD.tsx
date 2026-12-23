import { GAME_CONFIG } from '../constants/game'

interface HUDProps {
  score: number
  level: number
  lives: number
  healthyCount: number
}

export function HUD({ score, level, lives, healthyCount }: HUDProps) {
  const hearts = Array.from(
    { length: GAME_CONFIG.STARTING_LIVES },
    (_, i) => i < lives,
  )

  return (
    <div className="hud" data-testid="hud">
      <div className="hud-stats">
        <div className="hud-stat">
          <span className="hud-label">Score</span>
          <span className="hud-value" data-testid="score">
            {score}
          </span>
        </div>
        <div className="hud-stat">
          <span className="hud-label">Level</span>
          <span className="hud-value" data-testid="level">
            {level}
          </span>
        </div>
        <div className="hud-stat" data-testid="lives">
          {hearts.map((alive, i) => (
            <span key={i} className={`heart ${alive ? 'heart-alive' : 'heart-lost'}`}>
              ❤️
            </span>
          ))}
        </div>
      </div>
      <div className="hud-progress">
        <span className="hud-progress-label">
          🥗 {healthyCount}/{GAME_CONFIG.HEALTHY_PER_LEVEL}
        </span>
        <div className="hud-progress-track" data-testid="progress-bar">
          <div
            className="hud-progress-fill"
            style={{
              width: `${(healthyCount / GAME_CONFIG.HEALTHY_PER_LEVEL) * 100}%`,
            }}
          />
        </div>
      </div>
    </div>
  )
}
