import { useEffect, useRef } from 'react'
import type { Stars } from '../utils/gameLogic.ts'
import { StarIcon } from './Icons.tsx'

interface Props {
  stars: Stars
  moves: number
  target: number
  isLast: boolean
  onRetry: () => void
  onNext: () => void
  onHome: () => void
}

export function ResultPanel({ stars, moves, target, isLast, onRetry, onNext, onHome }: Props) {
  const mainRef = useRef<HTMLButtonElement>(null)
  useEffect(() => mainRef.current?.focus({ preventScroll: true }), [])

  return (
    <div className="result-backdrop">
      <section className="result" role="dialog" aria-labelledby="result-title" data-testid="result" data-stars={stars.total}>
        <h2 id="result-title">{isLast ? 'You did the very last one!' : 'Sweet dreams!'}</h2>
        <ul className="result-stars" aria-label={`${stars.total} of 3 stars`}>
          <li><StarIcon filled /> Everyone is asleep</li>
          <li><StarIcon filled={stars.noExtraTube} /> {stars.noExtraTube ? 'No extra tube' : 'Finish without the extra tube'}</li>
          <li>
            <StarIcon filled={stars.fewMoves} />
            {stars.fewMoves ? `Only ${moves} moves` : `${moves} moves. Try for ${target}!`}
          </li>
        </ul>
        <div className="result-actions">
          {!isLast && <button ref={mainRef} type="button" className="btn btn-main" data-testid="next-btn" onClick={onNext}>Next level</button>}
          <button type="button" className="btn" data-testid="retry-btn" onClick={onRetry}>Play again</button>
          <button ref={isLast ? mainRef : undefined} type="button" className={`btn ${isLast ? 'btn-main' : ''}`} data-testid="all-btn" onClick={onHome}>All levels</button>
        </div>
      </section>
    </div>
  )
}
