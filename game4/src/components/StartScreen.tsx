import { useEffect, useRef } from 'react'
import type { CSSProperties } from 'react'
import type { Level, Progress } from '../types/game.ts'
import { CHAPTERS } from '../constants/chapters.ts'
import type { Chapter } from '../constants/chapters.ts'
import { CHAPTER_SIZE } from '../constants/game.ts'
import { LEVELS } from '../constants/levels.ts'
import { openLevelIds } from '../utils/gameLogic.ts'
import { AnimalFace } from './AnimalFace.tsx'
import { SoundButton, StarIcon } from './Icons.tsx'

interface Props {
  progress: Progress
  /** Scrolls to this level instead of the next one */
  lastPlayed: number | null
  muted: boolean
  onToggleMuted: () => void
  onStart: (level: Level) => void
}

function Constellation({ stars, lines, lit }: Chapter & { lit: boolean }) {
  return (
    <svg className="constellation" viewBox="0 0 100 60" data-lit={lit} aria-hidden="true">
      {lines.map(([a, b]) => (
        <line key={`${a}-${b}`} x1={stars[a][0]} y1={stars[a][1]} x2={stars[b][0]} y2={stars[b][1]} />
      ))}
      {stars.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2.6" />)}
    </svg>
  )
}

export function StartScreen({ progress, lastPlayed, muted, onToggleMuted, onStart }: Props) {
  const open = openLevelIds(LEVELS, progress)
  const next = LEVELS.find(l => !progress[l.id])?.id
  const starCount = Object.values(progress).reduce((sum, n) => sum + n, 0)

  const focusRef = useRef<HTMLButtonElement>(null)
  const focusId = lastPlayed && progress[lastPlayed] ? next ?? lastPlayed : lastPlayed ?? next
  useEffect(() => {
    // The first levels are in view anyway, together with the title
    if (focusId && focusId > CHAPTER_SIZE / 2) focusRef.current?.scrollIntoView({ block: 'center' })
  }, [focusId])

  return (
    <main className="start" data-testid="start-screen">
      <header className="start-head">
        <h1 className="title">Sleepover!</h1>
        <SoundButton muted={muted} onToggle={onToggleMuted} />
        <p className="intro">Help the animals find their friends, so everyone can fall asleep.</p>
        <p className="tally" data-testid="tally">
          <StarIcon filled /> {starCount} of {LEVELS.length * 3}
        </p>
      </header>

      {CHAPTERS.map((chapter, c) => {
        const levels = LEVELS.slice(c * CHAPTER_SIZE, (c + 1) * CHAPTER_SIZE)
        const lit = levels.every(l => progress[l.id])
        return (
          <section key={chapter.name} className="chapter" aria-labelledby={`chapter-${c}`} data-testid={`chapter-${c + 1}`} data-lit={lit}>
            <div className="chapter-head">
              <Constellation {...chapter} lit={lit} />
              <h2 id={`chapter-${c}`}>{chapter.name}</h2>
            </div>
            <ol className="path">
              {levels.map((level, i) => {
                const stars = progress[level.id] ?? 0
                const isOpen = open.has(level.id)
                // Two rows of five, there and back again
                const column = i < 5 ? i : 9 - i
                return (
                  <li
                    key={level.id}
                    className="stop"
                    data-edge={i === 4 ? 'turn' : i === 9 ? 'end' : undefined}
                    data-back={i >= 5}
                    style={{ gridColumn: column + 1, gridRow: i < 5 ? 1 : 2, '--dip': Math.sin((column / 4) * Math.PI) } as CSSProperties}
                  >
                    <button
                      ref={level.id === focusId ? focusRef : undefined}
                      type="button"
                      className="level"
                      data-testid={`level-${level.id}`}
                      data-done={stars > 0}
                      data-next={level.id === next}
                      disabled={!isOpen}
                      aria-label={`Level ${level.id}, ${isOpen ? `${stars} of 3 stars` : 'not open yet'}`}
                      onClick={() => onStart(level)}
                    >
                      {level.id === next && <span className="guest"><AnimalFace animal="chick" mood="awake" /></span>}
                      {level.id}
                    </button>
                    <span className="level-stars" aria-hidden="true">
                      {isOpen && [1, 2, 3].map(n => <StarIcon key={n} filled={n <= stars} />)}
                    </span>
                  </li>
                )
              })}
            </ol>
          </section>
        )
      })}
    </main>
  )
}
