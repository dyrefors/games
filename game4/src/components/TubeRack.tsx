import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import type { Move, Tube } from '../types/game.ts'
import { ANIMALS } from '../constants/animals.ts'
import { HOP_MS, HOP_STEP_MS } from '../constants/game.ts'
import { isDone, locksLeft, topGroup } from '../utils/gameLogic.ts'
import { ballSpot, layoutRack } from '../utils/rackLayout.ts'
import { AnimalFace } from './AnimalFace.tsx'

interface Props {
  tubes: Tube[]
  height: number
  selected: number | null
  hint: Move | null
  /** The tube that just refused a tap; a new `key` wobbles it again */
  nope: { tube: number; key: number } | null
  onTap: (tube: number) => void
}

interface Spot {
  tube: number
  slot: number
  x: number
  y: number
}

function describe(tube: Tube, height: number, locks: number): string {
  if (locks > 0) return `locked, opens after ${locks} more full ${locks === 1 ? 'tube' : 'tubes'}`
  if (tube.balls.length === 0) return 'empty'
  if (isDone(tube, height)) return `full, only ${ANIMALS[tube.balls[0].animal].name}, asleep`
  const names = tube.balls.map(b => (b.asleep ? 'hidden' : ANIMALS[b.animal].name)).reverse()
  return `${names.join(', ')}, from the top`
}

const isStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const place = (x: number, y: number) => `translate(${x}px, ${y}px)`

export function TubeRack({ tubes, height, selected, hint, nope, onTap }: Props) {
  const rackRef = useRef<HTMLDivElement>(null)
  const ballRefs = useRef(new Map<number, HTMLElement>())
  const lastSpots = useRef(new Map<number, Spot>())
  const [size, setSize] = useState({ width: 0, height: 0 })

  useLayoutEffect(() => {
    const rack = rackRef.current!
    const measure = () => setSize({ width: rack.clientWidth, height: rack.clientHeight })
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(rack)
    return () => observer.disconnect()
  }, [])

  const layout = useMemo(
    () => layoutRack(tubes.length, height, size.width, size.height),
    [tubes.length, height, size],
  )

  const lifted = new Set(selected === null ? [] : topGroup(tubes[selected]).map(b => b.id))
  const balls = tubes
    .flatMap((tube, t) => tube.balls.map((ball, slot) => ({
      ball, tube: t, slot, done: isDone(tube, height), ...ballSpot(layout, t, slot),
    })))
    // A fixed order, so that moving never re-creates an element
    .sort((a, b) => a.ball.id - b.ball.id)

  // Animals that changed tube hop there. The board itself is already up to date.
  useLayoutEffect(() => {
    const before = lastSpots.current
    const now = new Map<number, Spot>()
    tubes.forEach((tube, t) => tube.balls.forEach((ball, slot) => {
      now.set(ball.id, { tube: t, slot, ...ballSpot(layout, t, slot) })
    }))
    lastSpots.current = now
    if (isStill()) return

    const movers = [...now].filter(([id, spot]) => before.has(id) && before.get(id)!.tube !== spot.tube)
    // The highest one goes first
    movers.sort(([a], [b]) => before.get(b)!.slot - before.get(a)!.slot)
    movers.forEach(([id, to], i) => {
      const el = ballRefs.current.get(id)
      if (!el) return
      const from = before.get(id)!
      let start = { x: from.x, y: from.y }
      const running = el.getAnimations()
      if (running.length > 0) {
        // Still in the air from the last move: go on from there
        const matrix = new DOMMatrix(getComputedStyle(el).transform)
        start = { x: matrix.e, y: matrix.f }
        running.forEach(a => a.cancel())
      }
      const rimFrom = layout.tubes[from.tube].y - layout.ball * 0.8
      const rimTo = layout.tubes[to.tube].y - layout.ball * 0.8
      const peak = Math.max(0, Math.min(rimFrom, rimTo) - layout.ball * 0.25)
      el.animate([
        { transform: place(start.x, start.y), zIndex: 3, easing: 'ease-out' },
        { transform: place(start.x, Math.min(start.y, rimFrom)), zIndex: 3, offset: 0.28 },
        { transform: place((start.x + to.x) / 2, peak), zIndex: 3, offset: 0.5 },
        { transform: place(to.x, rimTo), zIndex: 3, offset: 0.7, easing: 'ease-in' },
        { transform: place(to.x, to.y), zIndex: 3 },
      ], { duration: HOP_MS, delay: i * HOP_STEP_MS, fill: 'backwards' })
    })
  }, [tubes, layout])

  return (
    <div
      ref={rackRef}
      className="rack"
      style={{ '--ball': `${layout.ball}px`, '--hop': `${HOP_MS}ms` } as CSSProperties}
    >
      {tubes.map((tube, i) => {
        const locks = locksLeft(tubes, i, height)
        const { x, y } = layout.tubes[i]
        const hinted = hint?.from === i ? 'from' : hint?.to === i ? 'to' : undefined
        return (
          <button
            key={i}
            type="button"
            className="tube"
            data-testid={`tube-${i}`}
            data-done={isDone(tube, height)}
            data-locked={locks > 0}
            data-hint={hinted}
            aria-pressed={selected === i}
            aria-label={`Tube ${i + 1}: ${describe(tube, height, locks)}`}
            style={{
              left: x - (layout.cellWidth - layout.tubeWidth) / 2,
              top: y - layout.headroom,
              width: layout.cellWidth,
              height: layout.tubeHeight + layout.headroom,
            }}
            onClick={() => onTap(i)}
          >
            <span
              key={nope?.tube === i ? nope.key : 0}
              className={`glass ${nope?.tube === i ? 'is-nope' : ''}`}
              style={{ width: layout.tubeWidth, height: layout.tubeHeight }}
            >
              {locks > 0 && (
                <span className="lock">
                  <svg viewBox="0 0 24 28" aria-hidden="true">
                    <path d="M6.5 13 V8.5 C6.5 1.5 17.5 1.5 17.5 8.5 V13" />
                    <rect x="2" y="12" width="20" height="15" rx="4" />
                  </svg>
                  <span>{locks}</span>
                </span>
              )}
            </span>
          </button>
        )
      })}

      {balls.map(({ ball, tube, slot, done, x, y }) => (
        <span
          key={ball.id}
          ref={el => {
            if (el) ballRefs.current.set(ball.id, el)
            else ballRefs.current.delete(ball.id)
          }}
          className="ball"
          data-testid="ball"
          data-tube={tube}
          data-slot={slot}
          data-lifted={lifted.has(ball.id)}
          data-done={done}
          style={{ transform: place(x, y) }}
        >
          <span className="ball-body" key={ball.asleep ? 'hidden' : 'seen'} style={{ '--slot': slot } as CSSProperties}>
            <AnimalFace animal={ball.animal} mood={ball.asleep ? 'hidden' : done ? 'sleeping' : 'awake'} />
          </span>
        </span>
      ))}
    </div>
  )
}
