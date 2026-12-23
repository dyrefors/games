import type { CSSProperties, Ref } from 'react'
import type { ColorId, Picture, RoundState } from '../types/game.ts'
import { COLORS } from '../constants/game.ts'
import { splatPath } from '../utils/splat.ts'

interface Props {
  ref: Ref<HTMLDivElement>
  picture: Picture
  selected: ColorId | null
  filled: RoundState['filled']
  /** Color that should wave after a wrong throw; 'all' when none is picked yet */
  hint: ColorId | 'all' | null
  onSelect: (color: ColorId) => void
}

const SHAPES = Array.from({ length: 10 }, (_, i) => splatPath(`pot-${i}`))

export function PaintPicker({ ref, picture, selected, filled, hint, onSelect }: Props) {
  return (
    <div ref={ref} className="picker" role="group" aria-label="Colors" data-testid="picker">
      {picture.palette.map((id, i) => {
        const color = COLORS[id]
        const left = picture.fields.filter(f => f.color === id && !filled[f.id]).length
        return (
          <button
            key={id}
            type="button"
            className="pot"
            data-testid={`color-${id}`}
            data-color={id}
            data-hint={hint === 'all' || hint === id}
            data-done={left === 0}
            aria-pressed={selected === id}
            aria-label={`${i + 1}, ${color.name}, ${left ? `${left} left` : 'done'}`}
            style={{ '--paint': color.hex, '--ink-on': color.ink } as CSSProperties}
            onClick={() => onSelect(id)}
          >
            <svg viewBox="-1.12 -1.12 2.24 2.24" aria-hidden="true">
              <path d={SHAPES[i]} />
            </svg>
            <span>{left ? i + 1 : '✓'}</span>
          </button>
        )
      })}
    </div>
  )
}
