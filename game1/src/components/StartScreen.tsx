import { loadHighScores } from '../utils/highScores'
import { HighScoreList } from './HighScoreList'

interface StartScreenProps {
  onStart: () => void
}

export function StartScreen({ onStart }: StartScreenProps) {
  const scores = loadHighScores()

  return (
    <div className="overlay start-overlay" data-testid="start-screen">
      <div className="overlay-card start-card">
        <div className="overlay-icon">🧺</div>
        <h1>Basket Bliss</h1>
        <p className="start-subtitle">Catch healthy food, avoid the junk!</p>

        <div className="start-items">
          <div className="start-item-group">
            <span className="start-item-label">✅ Healthy (+10 pts)</span>
            <div className="start-item-emojis">🍎 🥦 🥕 🍇 🥑 🍓 🥗 💧</div>
          </div>
          <div className="start-item-group">
            <span className="start-item-label">❌ Junk (lose a life)</span>
            <div className="start-item-emojis">🍔 🍕 🍩 🍫 🧃 🍟</div>
          </div>
        </div>

        {scores.length > 0 && (
          <div className="hs-section hs-section--compact">
            <h3>🏆 Best Scores</h3>
            <HighScoreList scores={scores.slice(0, 5)} />
          </div>
        )}

        <p className="start-controls">🖥️ Arrow keys &nbsp;|&nbsp; 📱 Touch &amp; drag</p>

        <button className="btn btn-large" onClick={onStart} data-testid="start-btn">
          Start Game
        </button>
      </div>
    </div>
  )
}
