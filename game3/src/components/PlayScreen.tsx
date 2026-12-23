import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react'
import type { ColorId, Field, Picture, Point, Speed } from '../types/game.ts'
import { COLORS, HIT_RADIUS, HURRY_MS, SIZE } from '../constants/game.ts'
import { initRound, isMatch, isOpen, rateRound, roundReducer, timeLimitMs } from '../utils/gameLogic.ts'
import { playPick, playSplat, playThrow, playTick, playTimeUp, playWin, playWrong } from '../utils/sounds.ts'
import { SOLID_RADIUS } from '../utils/splat.ts'
import { CrayonTimer } from './CrayonTimer.tsx'
import { HomeButton, SoundButton } from './Icons.tsx'
import { PaintCanvas } from './PaintCanvas.tsx'
import type { PaintCanvasHandle } from './PaintCanvas.tsx'
import { PaintPicker } from './PaintPicker.tsx'
import { ResultPanel } from './ResultPanel.tsx'
import { Stencil } from './Stencil.tsx'
import type { Hit } from './Stencil.tsx'

interface Props {
  picture: Picture
  speed: Speed
  muted: boolean
  onToggleMuted: () => void
  onWin: (pictureId: string, stars: number) => void
  onHome: () => void
  onRetry: () => void
  onNext: () => void
}

interface Hint {
  fieldId: string | null
  color: ColorId | 'all'
  text: string
}

const TICK_MS = 100
const HINT_MS = 1600
/** Let the last paint land and be admired before the result shows */
const RESULT_DELAY_MS = 1500

export function PlayScreen({
  picture, speed, muted, onToggleMuted, onWin, onHome, onRetry, onNext,
}: Props) {
  const reducer = useMemo(() => roundReducer(picture), [picture])
  const [state, dispatch] = useReducer(reducer, timeLimitMs(picture, speed), initRound)
  const [hits, setHits] = useState<Record<string, Hit>>({})
  const [hint, setHint] = useState<Hint | null>(null)
  const [showResult, setShowResult] = useState(false)

  const sheetRef = useRef<HTMLDivElement>(null)
  const pickerRef = useRef<HTMLDivElement>(null)
  const paintRef = useRef<PaintCanvasHandle>(null)
  const hintTimer = useRef(0)
  /** Fields with paint on its way; blocks double taps */
  const inFlight = useRef(new Set<string>())

  const { status, selected, filled } = state
  const open = isOpen(state)
  const ticking = status === 'playing' && state.limitMs !== null

  const showHint = useCallback((next: Hint) => {
    clearTimeout(hintTimer.current)
    setHint(next)
    hintTimer.current = window.setTimeout(() => setHint(null), HINT_MS)
  }, [])
  useEffect(() => () => clearTimeout(hintTimer.current), [])

  const select = useCallback((color: ColorId) => {
    const index = picture.palette.indexOf(color)
    if (index < 0 || !open) return
    playPick(index)
    setHint(null)
    dispatch({ type: 'select', color })
  }, [open, picture])

  const throwAt = useCallback((field: Field, at: Point | null) => {
    if (!open || filled[field.id] || inFlight.current.has(field.id)) return
    if (!selected) {
      showHint({ fieldId: null, color: 'all', text: 'Pick a color first!' })
      return
    }

    const svg = sheetRef.current?.querySelector<SVGSVGElement>('.stencil')
    const shape = svg?.querySelector<SVGGElement>(`[data-field="${field.id}"]`)
    const matrix = svg?.getScreenCTM()
    if (!svg || !shape || !matrix) return

    const [badgeX, badgeY] = field.badge
    const target = at ?? new DOMPoint(badgeX, badgeY).matrixTransform(matrix)
    const local = new DOMPoint(target.x, target.y).matrixTransform(matrix.inverse())
    const pot = pickerRef.current?.querySelector(`[data-color="${selected}"]`)?.getBoundingClientRect()
    const from = pot
      ? { x: pot.x + pot.width / 2, y: pot.y + pot.height / 2 }
      : { x: window.innerWidth, y: window.innerHeight / 2 }
    const match = isMatch(picture, field.id, selected)

    inFlight.current.add(field.id)
    dispatch({ type: 'throw', fieldId: field.id })
    playThrow()

    paintRef.current?.throwPaint({
      from,
      to: { x: target.x, y: target.y },
      color: COLORS[selected].hex,
      radius: HIT_RADIUS * matrix.a,
      seed: field.id,
      sticks: match,
      onLand: () => {
        inFlight.current.delete(field.id)
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          sheetRef.current?.animate(
            [{ transform: 'none' }, { transform: 'translate(-5px, 2px) rotate(-.4deg)' }, { transform: 'none' }],
            { duration: 170, easing: 'ease-out' },
          )
        }
        if (match) {
          playSplat()
          const box = shape.getBBox()
          const dx = Math.max(local.x - box.x, box.x + box.width - local.x)
          const dy = Math.max(local.y - box.y, box.y + box.height - local.y)
          const reach = Math.min(Math.hypot(dx, dy), SIZE * 1.5) / SOLID_RADIUS
          setHits(h => ({ ...h, [field.id]: { x: local.x, y: local.y, reach } }))
          dispatch({ type: 'land', fieldId: field.id })
        } else {
          playWrong()
          const number = picture.palette.indexOf(field.color) + 1
          showHint({
            fieldId: field.id,
            color: field.color,
            text: `Oops! That one needs ${number}, ${COLORS[field.color].name}.`,
          })
        }
      },
    })
  }, [filled, open, picture, selected, showHint])

  // The clock. It stands still while the game is in a hidden tab.
  useEffect(() => {
    if (!ticking) return
    let last = performance.now()
    const id = setInterval(() => {
      const now = performance.now()
      if (!document.hidden) dispatch({ type: 'tick', ms: Math.min(now - last, TICK_MS * 5) })
      last = now
    }, TICK_MS)
    return () => clearInterval(id)
  }, [ticking])

  const secondsLeft = Math.ceil(state.timeLeftMs / 1000)
  useEffect(() => {
    if (ticking && secondsLeft * 1000 < HURRY_MS) playTick()
  }, [ticking, secondsLeft])

  // End of the round
  const stars = rateRound(state).total
  const allLanded = Object.values(filled).every(f => f === 'painted')
  useEffect(() => {
    if (open || !allLanded) return
    const won = status === 'won'
    if (won) {
      onWin(picture.id, stars)
      playWin()
      paintRef.current?.celebrate(picture.palette.map(id => COLORS[id].hex))
    } else {
      playTimeUp()
    }
    const id = setTimeout(() => setShowResult(true), won ? RESULT_DELAY_MS : 700)
    return () => clearTimeout(id)
  }, [open, allLanded, status, stars, picture, onWin])

  // Number keys pick colors
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      const color = picture.palette[Number(e.key) - 1]
      if (color && !e.repeat) select(color)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [picture, select])

  const message = hint?.text
    ?? (status === 'ready'
      ? selected
        ? `Now tap every ${picture.palette.indexOf(selected) + 1}${state.limitMs === null ? '!' : '. The clock starts when you throw!'}`
        : 'Pick a color, then tap its number on the picture.'
      : '')

  return (
    <main className="play" data-testid="play-screen" data-status={status} data-result={showResult}>
      <header className="play-head">
        <HomeButton onClick={onHome} />
        {state.limitMs === null
          ? <h1 className="play-name">{picture.name}</h1>
          : <CrayonTimer timeLeftMs={state.timeLeftMs} limitMs={state.limitMs} running={ticking} />}
        <SoundButton muted={muted} onToggle={onToggleMuted} />
      </header>

      <div className="stage">
        <div ref={sheetRef} className="sheet">
          <Stencil
            picture={picture}
            filled={filled}
            hits={hits}
            hintId={hint?.fieldId ?? null}
            onThrow={throwAt}
          />
        </div>
      </div>
      <p className="message" role="status" data-testid="message">{message}</p>

      <aside className="side">
        {showResult ? (
          <ResultPanel picture={picture} state={state} onRetry={onRetry} onNext={onNext} onHome={onHome} />
        ) : (
          <PaintPicker
            ref={pickerRef}
            picture={picture}
            selected={selected}
            filled={filled}
            hint={hint?.color ?? null}
            onSelect={select}
          />
        )}
      </aside>

      <PaintCanvas ref={paintRef} />
    </main>
  )
}
