import type { CSSProperties } from 'react'
import type { Category, ColorId, Picture, Progress, Speed } from '../types/game.ts'
import { COLORS, SPEEDS } from '../constants/game.ts'
import { CATEGORIES, PICTURES } from '../constants/pictures.ts'
import { formatTime, timeLimitMs } from '../utils/gameLogic.ts'
import { SoundButton, StarIcon } from './Icons.tsx'
import { Thumbnail } from './Thumbnail.tsx'

interface Props {
  category: Category
  progress: Progress
  speed: Speed
  muted: boolean
  onCategory: (category: Category) => void
  onSpeed: (speed: Speed) => void
  onToggleMuted: () => void
  onStart: (picture: Picture) => void
}

/** Each of the first finished pictures paints the next letter */
const TITLE: [string, ColorId][] = [
  ['S', 'pink'], ['p', 'orange'], ['l', 'yellow'], ['a', 'green'], ['t', 'sky'], ['!', 'red'],
]

const countFinished = (pictures: Picture[], progress: Progress) =>
  pictures.filter(p => progress[p.id]).length

export function StartScreen({
  category, progress, speed, muted, onCategory, onSpeed, onToggleMuted, onStart,
}: Props) {
  const finished = countFinished(PICTURES, progress)

  return (
    <main className="start" data-testid="start-screen">
      <header className="start-head">
        <h1 className="title" aria-label="Splat!">
          {TITLE.map(([letter, color], i) => (
            <span
              key={letter}
              aria-hidden="true"
              data-painted={i < finished}
              style={{ '--paint': COLORS[color].hex, '--i': i } as CSSProperties}
            >
              {letter}
            </span>
          ))}
        </h1>
        <SoundButton muted={muted} onToggle={onToggleMuted} />
      </header>

      <fieldset className="speeds">
        <legend>How fast is the clock?</legend>
        {SPEEDS.map(s => (
          <label key={s.id} className="speed" data-testid={`speed-${s.id}`}>
            <input
              type="radio"
              name="speed"
              value={s.id}
              checked={speed === s.id}
              onChange={() => onSpeed(s.id)}
            />
            <span className="speed-face" aria-hidden="true">{s.emoji}</span>
            <span>{s.label}</span>
          </label>
        ))}
      </fieldset>

      <p className="tally" data-testid="tally">
        {finished === 0
          ? `${PICTURES.length} pictures to color`
          : `${finished} of ${PICTURES.length} pictures colored`}
      </p>

      <nav className="categories" aria-label="Categories">
        {CATEGORIES.map(c => {
          const done = countFinished(c.pictures, progress)
          return (
            <button
              key={c.id}
              type="button"
              className="category"
              data-testid={`category-${c.id}`}
              aria-pressed={c === category}
              aria-label={`${c.name}, ${done} of ${c.pictures.length} colored`}
              onClick={() => onCategory(c)}
            >
              <Thumbnail picture={c.pictures.find(p => p.id === c.cover)!} colored={done > 0} />
              <span>{c.name}</span>
              <span className="category-count">{done}/{c.pictures.length}</span>
            </button>
          )
        })}
      </nav>

      <ul className="gallery">
        {category.pictures.map(picture => {
          const stars = progress[picture.id] ?? 0
          const limit = timeLimitMs(picture, speed)
          const time = limit === null ? null : formatTime(limit)
          return (
            <li key={picture.id}>
              <button
                type="button"
                className="card"
                data-testid={`card-${picture.id}`}
                aria-label={`${picture.name}, ${time ?? 'no clock'}, ${stars} of 3 stars`}
                onClick={() => onStart(picture)}
              >
                <Thumbnail picture={picture} colored={stars > 0} />
                <span className="card-foot">
                  <span className="card-name">{picture.name}</span>
                  <span className="card-stars">
                    {[1, 2, 3].map(n => <StarIcon key={n} filled={n <= stars} />)}
                  </span>
                  {time && <span className="card-time">{time}</span>}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </main>
  )
}
