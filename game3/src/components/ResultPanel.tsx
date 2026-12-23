import type { Picture, RoundState } from '../types/game.ts'
import { rateRound } from '../utils/gameLogic.ts'
import { StarIcon } from './Icons.tsx'

interface Props {
  picture: Picture
  state: RoundState
  onRetry: () => void
  onNext: () => void
  onHome: () => void
}

export function ResultPanel({ picture, state, onRetry, onNext, onHome }: Props) {
  const stars = rateRound(state)
  const won = stars.finished
  const speedText = stars.speedy ? 'Super fast'
    : state.limitMs === null ? 'Turn on the clock to win this star'
    : 'Beat the star on the clock'
  const count = Object.keys(state.filled).length

  return (
    <section className="result" data-testid="result" data-stars={stars.total} aria-live="polite">
      <h2>{won ? 'You did it!' : 'Time’s up!'}</h2>
      {won ? (
        <ul className="result-stars" aria-label={`${stars.total} of 3 stars`}>
          <li><StarIcon filled /> All colored in</li>
          <li><StarIcon filled={stars.careful} /> {stars.careful ? 'Good aim' : `${state.mistakes} wrong throws`}</li>
          <li><StarIcon filled={stars.speedy} /> {speedText}</li>
        </ul>
      ) : (
        <p>You colored {count} of {picture.fields.length}. Try again, pick a slower clock, or turn it off.</p>
      )}
      <div className="result-actions">
        {won && <button type="button" className="btn btn-main" data-testid="next-btn" onClick={onNext}>Next picture</button>}
        <button type="button" className={`btn ${won ? '' : 'btn-main'}`} data-testid="retry-btn" onClick={onRetry}>
          {won ? 'Play again' : 'Try again'}
        </button>
        <button type="button" className="btn" data-testid="all-btn" onClick={onHome}>All pictures</button>
      </div>
    </section>
  )
}
