import { useEffect, useReducer, useRef, useState } from 'react'
import type { Level, Move, Tube } from '../types/game.ts'
import type { Hint } from '../utils/hints.ts'
import { ANIMALS } from '../constants/animals.ts'
import { HOP_MS, HOP_STEP_MS } from '../constants/game.ts'
import {
  applyMove, countDone, hasExtraTube, initRound, locksLeft, movable, moveTarget, parseSolution, rateRound,
  roundReducer,
} from '../utils/gameLogic.ts'
import { HintGuide, isStuck } from '../utils/hints.ts'
import {
  playHint, playHop, playLift, playNope, playPutBack, playTubeDone, playUndo, playUnlock, playWake, playWin,
} from '../utils/sounds.ts'
import { HomeButton, SoundButton, StarIcon, ToolIcon } from './Icons.tsx'
import { ResultPanel } from './ResultPanel.tsx'
import { TubeRack } from './TubeRack.tsx'

interface Props {
  level: Level
  isLast: boolean
  muted: boolean
  onToggleMuted: () => void
  onWin: (levelId: number, stars: number) => void
  onHome: () => void
  onRetry: () => void
  onNext: () => void
}

/** Let the last ones land and fall asleep before the result shows */
const RESULT_DELAY_MS = 1500
const CONFIRM_MS = 3000

/** Shown until the first move */
const INTROS: Record<number, string> = {
  1: 'Tap a tube to pick up the animal on top.',
  2: 'Fill a tube with the same animal, and they fall asleep.',
  3: 'Changed your mind? Undo is always free.',
  21: 'New! If you get stuck, you can add an extra tube. It costs one star.',
  41: 'New! Some are hiding in the dark. They show up when they are on top.',
  61: 'New! The locked tube opens when another tube is full.',
}

function describeMove(tubes: Tube[], { from, to }: Move): string {
  const { name } = ANIMALS[tubes[from].balls.at(-1)!.animal]
  return `Move the ${name} to the ${tubes[to].balls.length > 0 ? `other ${name}` : 'glowing empty tube'}.`
}

export function PlayScreen({ level, isLast, muted, onToggleMuted, onWin, onHome, onRetry, onNext }: Props) {
  const [state, dispatch] = useReducer(roundReducer, level, initRound)
  const [guide] = useState(() => new HintGuide(state.tubes, level.height, parseSolution(level.solution)))
  const [hint, setHint] = useState<Hint | null>(null)
  const [note, setNote] = useState<string | null>(null)
  const [nope, setNope] = useState<{ tube: number; key: number } | null>(null)
  const [stuck, setStuck] = useState(false)
  const [confirming, setConfirming] = useState(false)
  const [showResult, setShowResult] = useState(false)
  const confirmTimer = useRef(0)

  const { tubes, height, selected, history, status } = state
  const target = moveTarget(level)
  const moves = history.length
  const won = status === 'won'
  const canAddTube = hasExtraTube(level) && !state.extraTubeUsed

  const clearHelp = () => {
    setHint(null)
    setNote(null)
    setNope(null)
  }

  const tap = (tube: number) => {
    if (won) return
    clearHelp()
    dispatch({ type: 'tap', tube })

    if (selected === tube) return playPutBack()
    const move = selected === null ? null : { from: selected, to: tube }
    const count = move ? movable(tubes, move, height) : 0
    if (move && count > 0) {
      const next = applyMove(tubes, move, height)
      const landed = (HOP_MS + (count - 1) * HOP_STEP_MS) / 1000
      playHop(count, (HOP_MS * 0.8) / 1000, HOP_STEP_MS / 1000)
      if (tubes[move.from].balls.some((b, i) => b.asleep && next[move.from].balls[i]?.asleep === false)) playWake(0.2)
      if (countDone(next, height) > countDone(tubes, height)) {
        playTubeDone(landed)
        if (next.some((_, i) => locksLeft(tubes, i, height) > 0 && locksLeft(next, i, height) === 0)) {
          playUnlock(landed + 0.5)
        }
      }
      setStuck(isStuck(next, height))
      return
    }

    const locks = locksLeft(tubes, tube, height)
    if (locks > 0) setNote(`This tube opens after ${locks} more full ${locks === 1 ? 'tube' : 'tubes'}.`)
    const lifts = roundReducer({ ...state, selected: null }, { type: 'tap', tube }).selected === tube
    if (lifts) playLift()
    if (move || !lifts) {
      if (!lifts) playNope()
      setNope(n => ({ tube, key: (n?.key ?? 0) + 1 }))
    }
  }

  const undo = () => {
    clearHelp()
    setStuck(false)
    playUndo()
    dispatch({ type: 'undo' })
  }

  const addTube = () => {
    clearHelp()
    setStuck(false)
    playUnlock(0)
    dispatch({ type: 'addTube' })
  }

  const showHint = () => {
    clearHelp()
    // Put back what is lifted, so the hint can be followed as shown
    if (selected !== null) dispatch({ type: 'tap', tube: selected })
    playHint()
    setHint(guide.next(state))
  }

  const restart = () => {
    if (moves < 3 || confirming) return onRetry()
    setConfirming(true)
    clearTimeout(confirmTimer.current)
    confirmTimer.current = window.setTimeout(() => setConfirming(false), CONFIRM_MS)
  }
  useEffect(() => () => clearTimeout(confirmTimer.current), [])

  const stars = rateRound(state, target)
  const { total } = stars
  useEffect(() => {
    if (!won) return
    onWin(level.id, total)
    const sound = setTimeout(playWin, RESULT_DELAY_MS - 300)
    const panel = setTimeout(() => setShowResult(true), RESULT_DELAY_MS)
    return () => {
      clearTimeout(sound)
      clearTimeout(panel)
    }
  }, [won, total, level.id, onWin])

  const helpers = canAddTube ? 'Undo, add a tube or start again.' : 'Undo or start again.'
  const message = won ? ''
    : note
    ?? (hint?.type === 'move' ? describeMove(tubes, hint.move)
      : hint?.type === 'undo' ? `This will not work out. ${hint.steps === 1 ? 'Undo once.' : `Undo ${hint.steps} times${canAddTube ? ' or add a tube' : ''}.`}`
      : stuck ? `Oh no, stuck! ${helpers}`
      : level.id === 1 && selected !== null ? 'Now tap the same animal or an empty tube.'
      : moves === 0 ? INTROS[level.id] ?? ''
      : '')

  return (
    <main className="play" data-testid="play-screen" data-status={status}>
      <header className="play-head">
        <HomeButton onClick={onHome} />
        <div className="play-title">
          <h1>Level {level.id}</h1>
          <p className="moves" data-testid="moves" data-over={moves > target}>
            {moves} {moves === 1 ? 'move' : 'moves'}
            <span className="moves-target"><StarIcon filled={moves <= target} /> up to {target}</span>
          </p>
        </div>
        <SoundButton muted={muted} onToggle={onToggleMuted} />
      </header>

      <TubeRack
        tubes={tubes}
        height={height}
        selected={selected}
        hint={hint?.type === 'move' ? hint.move : null}
        nope={nope}
        onTap={tap}
      />

      <p className="message" role="status" data-testid="message">{message}</p>

      <div className="tools">
        <button type="button" className="tool" data-testid="undo-btn" data-pulse={stuck || hint?.type === 'undo'} disabled={moves === 0 || won} onClick={undo}>
          <ToolIcon name="undo" /> Undo
        </button>
        <button type="button" className="tool" data-testid="hint-btn" disabled={won} onClick={showHint}>
          <ToolIcon name="hint" /> Hint
        </button>
        {hasExtraTube(level) && (
          <button type="button" className="tool" data-testid="tube-btn" data-pulse={stuck && canAddTube} disabled={!canAddTube || won} aria-label="Add a tube, costs one star" onClick={addTube}>
            <ToolIcon name="tube" /> <span className="tool-label">Tube <span className="cost">−1 <StarIcon filled /></span></span>
          </button>
        )}
        <button type="button" className="tool" data-testid="restart-btn" disabled={moves === 0 && !state.extraTubeUsed || won} onClick={restart}>
          <ToolIcon name="restart" /> {confirming ? 'Sure?' : 'Restart'}
        </button>
      </div>

      {showResult && (
        <ResultPanel
          stars={stars}
          moves={moves}
          target={target}
          isLast={isLast}
          onRetry={onRetry}
          onNext={onNext}
          onHome={onHome}
        />
      )}
    </main>
  )
}
