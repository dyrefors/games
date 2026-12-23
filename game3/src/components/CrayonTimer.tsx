import type { CSSProperties } from 'react'
import { FAST_STAR_SHARE, HURRY_MS } from '../constants/game.ts'
import { formatTime } from '../utils/gameLogic.ts'
import { StarIcon } from './Icons.tsx'

interface Props {
  timeLeftMs: number
  limitMs: number
  running: boolean
}

/** A crayon that gets used up. The star sits where the speed star is lost. */
export function CrayonTimer({ timeLeftMs, limitMs, running }: Props) {
  const share = timeLeftMs / limitMs
  return (
    <div
      className="timer"
      role="timer"
      aria-label={`${formatTime(timeLeftMs)} left`}
      data-testid="timer"
      data-hurry={running && timeLeftMs <= HURRY_MS}
      style={{ '--share': share, '--star': FAST_STAR_SHARE } as CSSProperties}
    >
      <div className="timer-track">
        <div className="crayon">
          <div className="crayon-body" />
          <svg className="crayon-tip" viewBox="0 0 30 36" preserveAspectRatio="none">
            <path d="M0 2 L9 2 L27 13 L27 23 L9 34 L0 34Z" />
          </svg>
        </div>
        <span className="timer-star"><StarIcon filled={share >= FAST_STAR_SHARE} /></span>
      </div>
      <span className="timer-digits" data-testid="time-left">{formatTime(timeLeftMs)}</span>
    </div>
  )
}
