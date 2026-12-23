import { Fragment, memo, useId, useMemo } from 'react'
import type { CSSProperties, KeyboardEvent, PointerEvent } from 'react'
import type { Field, Picture, Point, RoundState } from '../types/game.ts'
import { COLORS, HIT_RADIUS, VIEW_BOX } from '../constants/game.ts'
import { splatPath } from '../utils/splat.ts'
import { CutOutline, InkDetails } from './InkDetails.tsx'

/** Where a throw hit, in stencil units, and how far the paint has to spread */
export interface Hit extends Point {
  reach: number
}

interface Props {
  picture: Picture
  filled: RoundState['filled']
  hits: Record<string, Hit>
  /** Field whose marker should jump after a wrong throw */
  hintId: string | null
  /** `at` is in window coordinates, or null for keyboard throws */
  onThrow: (field: Field, at: Point | null) => void
}

export const Stencil = memo(function Stencil({ picture, filled, hits, hintId, onThrow }: Props) {
  const uid = useId()
  const splats = useMemo(
    () => Object.fromEntries(picture.fields.map(f => [f.id, splatPath(f.id)])),
    [picture],
  )

  const pointerHandler = (field: Field) => (e: PointerEvent) => {
    if (e.button !== 0) return
    onThrow(field, { x: e.clientX, y: e.clientY })
  }
  const keyHandler = (field: Field) => (e: KeyboardEvent) => {
    if (e.key !== 'Enter' && e.key !== ' ') return
    e.preventDefault()
    if (!e.repeat) onThrow(field, null)
  }

  return (
    <svg
      className="stencil"
      data-testid="stencil"
      viewBox={VIEW_BOX}
      role="group"
      aria-label={`${picture.name} to color in`}
    >
      <defs>
        {picture.fields.map(f => (
          <clipPath key={f.id} id={`${uid}-${f.id}`}><path d={f.d} /></clipPath>
        ))}
      </defs>

      {picture.fields.map(f => {
        const color = COLORS[f.color]
        const number = picture.palette.indexOf(f.color) + 1
        const painted = filled[f.id] === 'painted'
        const hit = hits[f.id]
        return (
          <Fragment key={f.id}>
            <g
              className="field"
              role="button"
              tabIndex={painted ? -1 : 0}
              aria-disabled={painted}
              aria-label={painted ? `${f.label}, painted ${color.name}` : `${f.label}, needs ${number}, ${color.name}`}
              data-testid={`field-${f.id}`}
              data-field={f.id}
              data-state={filled[f.id] ?? 'empty'}
              clipPath={f.clipTo && `url(#${uid}-${f.clipTo})`}
              onPointerDown={pointerHandler(f)}
              onKeyDown={keyHandler(f)}
            >
              <path d={f.d} fill="#fff" />
              {painted && hit && (
                <g clipPath={`url(#${uid}-${f.id})`} className="paint">
                  <g transform={`translate(${hit.x} ${hit.y})`}>
                    <path
                      className="spread"
                      d={splats[f.id]}
                      fill={color.hex}
                      style={{ '--hit': HIT_RADIUS, '--full': hit.reach } as CSSProperties}
                    />
                    <path className="splat-mark" d={splats[f.id]} transform={`scale(${HIT_RADIUS})`} />
                  </g>
                </g>
              )}
              <path className="outline" d={f.d} fill="none" />
            </g>
            <CutOutline picture={picture} field={f} />
          </Fragment>
        )
      })}

      <InkDetails details={picture.details} />

      {picture.fields.filter(f => filled[f.id] !== 'painted').map(f => {
        const color = COLORS[f.color]
        const [x, y] = f.badge
        return (
          <g
            key={f.id}
            className="badge"
            data-testid={`badge-${f.id}`}
            data-hint={hintId === f.id}
            aria-hidden="true"
            transform={`translate(${x} ${y})`}
            onPointerDown={pointerHandler(f)}
          >
            <g className="badge-inner">
              <circle r="21" fill={color.hex} />
              <text fill={color.ink} dy="0.36em">{picture.palette.indexOf(f.color) + 1}</text>
            </g>
          </g>
        )
      })}
    </svg>
  )
})
