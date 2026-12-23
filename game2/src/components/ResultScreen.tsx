import type { AnimalType } from '../types/game.ts'
import { Animal } from './Animal.tsx'

interface ResultScreenProps {
  animal: AnimalType
  stars: number
  onRestart: () => void
}

const SPARKLE_POSITIONS = [
  { top: '5%',  left: '15%' },
  { top: '10%', right: '12%' },
  { top: '55%', left: '5%' },
  { top: '60%', right: '8%' },
  { top: '30%', left: '2%' },
  { top: '25%', right: '2%' },
]

const STAR_MESSAGES: Record<number, string> = {
  3: 'Perfect wash! ✨',
  2: 'Great job! 🌟',
  1: 'Good try! 💪',
}

export function ResultScreen({ animal, stars, onRestart }: ResultScreenProps) {
  return (
    <div className="result-screen" data-testid="result-screen">
      <div className="result-title">Squeaky clean!</div>

      <div className="result-animal-wrap">
        {/* Sparkles */}
        <div className="result-sparkles">
          {SPARKLE_POSITIONS.map((pos, i) => (
            <div
              key={i}
              className="result-sparkle"
              style={{ ...pos, animationDelay: `${i * 0.1}s` }}
            >
              ✨
            </div>
          ))}
        </div>

        <Animal animal={animal} completedStepsCount={5} size={110} />
      </div>

      {/* Stars */}
      <div className="stars-row" aria-label={`${stars} star${stars !== 1 ? 's' : ''}`}>
        {[1, 2, 3].map(n => (
          <div
            key={n}
            className={`star ${n <= stars ? 'star--earned' : ''}`}
            style={{ animationDelay: `${(n - 1) * 0.2}s` }}
          >
            ⭐
          </div>
        ))}
      </div>

      <div className="result-subtitle">{STAR_MESSAGES[stars] ?? 'Well done!'}</div>

      <button
        className="btn btn-large"
        onClick={onRestart}
        data-testid="play-again-btn"
      >
        Wash another! 🐾
      </button>
    </div>
  )
}
