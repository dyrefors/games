import { useState } from 'react'
import { addHighScore, loadHighScores } from '../utils/highScores'
import { HighScoreList } from './HighScoreList'

interface GameOverScreenProps {
  score: number
  level: number
  onRestart: () => void
}

export function GameOverScreen({ score, level, onRestart }: GameOverScreenProps) {
  const [name, setName] = useState('')
  const [rank, setRank] = useState<number | null>(null)
  const scores = rank !== null ? loadHighScores() : null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const r = addHighScore(score, level, name)
    setRank(r)
  }

  const isNewRecord = rank !== null && rank > 0

  return (
    <div className="overlay" data-testid="game-over-screen">
      <div className="overlay-card overlay-card--tall">
        <div className="overlay-icon">💔</div>
        <h2>Game Over</h2>

        <p>
          Score: <strong>{score}</strong> &nbsp;·&nbsp; Level: <strong>{level}</strong>
        </p>

        {rank === null ? (
          <form className="hs-name-form" onSubmit={handleSubmit}>
            <label htmlFor="player-name" className="hs-name-label">
              Enter your name
            </label>
            <input
              id="player-name"
              className="hs-name-input"
              type="text"
              maxLength={20}
              placeholder="Your name"
              value={name}
              onChange={e => setName(e.target.value)}
              autoFocus
              data-testid="player-name-input"
            />
            <button type="submit" className="btn" data-testid="save-score-btn">
              Save Score
            </button>
          </form>
        ) : (
          <>
            {isNewRecord && (
              <div className="hs-new-badge" data-testid="new-record-badge">
                🎉 #{rank} on the leaderboard!
              </div>
            )}

            <div className="hs-section">
              <h3>🏆 High Scores</h3>
              <HighScoreList scores={scores!} highlightRank={isNewRecord ? rank : undefined} />
            </div>

            <button className="btn" onClick={onRestart} data-testid="restart-btn">
              Play Again
            </button>
          </>
        )}
      </div>
    </div>
  )
}
