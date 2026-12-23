import type { Animal, Ball, Level, Move, Progress, RoundState, Tube } from '../types/game.ts'
import {
  EXTRA_TUBE_FROM, OPEN_LEVELS, TARGET_MIN_EXTRA, TARGET_SLACK, TARGET_SLACK_ASLEEP,
} from '../constants/game.ts'

export const LETTERS: Record<string, Animal> = {
  p: 'pig', f: 'frog', c: 'chick', x: 'fox', a: 'cat', b: 'bear', k: 'koala', u: 'bunny', n: 'penguin',
}

export type RoundAction =
  | { type: 'tap'; tube: number }
  | { type: 'undo' }
  | { type: 'addTube' }

export function parseTubes(texts: string[]): Tube[] {
  let id = 0
  return texts.map(text => {
    if (text.startsWith('#')) return { balls: [], lock: Number(text.slice(1)) }
    const balls = [...text].map(letter => ({
      id: id++,
      animal: LETTERS[letter.toLowerCase()],
      asleep: letter !== letter.toLowerCase(),
    }))
    return { balls, lock: 0 }
  })
}

export const parseSolution = (solution: string): Move[] =>
  (solution.match(/../g) ?? []).map(([from, to]) => ({ from: parseInt(from, 36), to: parseInt(to, 36) }))

export const hasSleepers = (level: Level) => level.tubes.some(t => /[A-Z]/.test(t))
export const hasLocks = (level: Level) => level.tubes.some(t => t.startsWith('#'))
export const hasExtraTube = (level: Level) => level.id >= EXTRA_TUBE_FROM

/** Most moves that still give the third star */
export function moveTarget(level: Level): number {
  const best = level.solution.length / 2
  const slack = hasSleepers(level) ? TARGET_SLACK_ASLEEP : TARGET_SLACK
  return best + Math.max(TARGET_MIN_EXTRA, Math.round(best * slack))
}

export function initRound(level: Level): RoundState {
  return {
    status: 'playing',
    height: level.height,
    tubes: parseTubes(level.tubes),
    history: [],
    selected: null,
    extraTubeUsed: false,
  }
}

export const isDone = (tube: Tube, height: number) =>
  tube.balls.length === height && tube.balls.every(b => b.animal === tube.balls[0].animal)

export const countDone = (tubes: Tube[], height: number) => tubes.filter(t => isDone(t, height)).length

/** How many more tubes must be done before this one opens */
export const locksLeft = (tubes: Tube[], index: number, height: number) =>
  Math.max(0, tubes[index].lock - countDone(tubes, height))

/** The matching awake animals on top, which move together */
export function topGroup({ balls }: Tube): Ball[] {
  const top = balls.at(-1)
  let start = balls.length
  while (start > 0 && balls[start - 1].animal === top!.animal && !balls[start - 1].asleep) start--
  return balls.slice(start)
}

const canLift = (tubes: Tube[], index: number, height: number) =>
  tubes[index].balls.length > 0 && !isDone(tubes[index], height)

/** Number of animals that would move; 0 when the move is not allowed */
export function movable(tubes: Tube[], { from, to }: Move, height: number): number {
  if (from === to || !canLift(tubes, from, height) || locksLeft(tubes, to, height) > 0) return 0
  const target = tubes[to].balls
  const group = topGroup(tubes[from])
  if (target.length > 0 && target.at(-1)!.animal !== group[0].animal) return 0
  return Math.min(group.length, height - target.length)
}

const wake = (ball: Ball): Ball => (ball.asleep ? { ...ball, asleep: false } : ball)

/** The board after a move that is allowed */
export function applyMove(tubes: Tube[], move: Move, height: number): Tube[] {
  const count = movable(tubes, move, height)
  const source = tubes[move.from].balls
  const cut = source.length - count
  const next = tubes.map((tube, i) => {
    if (i === move.from) {
      return { ...tube, balls: source.slice(0, cut).map((b, k) => (k === cut - 1 ? wake(b) : b)) }
    }
    // The first to hop is the one on top
    if (i === move.to) return { ...tube, balls: [...tube.balls, ...source.slice(cut).reverse()] }
    return tube
  })
  // Whoever is hidden in a done tube is known now
  return next.map(t => (isDone(t, height) ? { ...t, balls: t.balls.map(wake) } : t))
}

/** Goes back to an earlier board, but nobody falls asleep again */
function restore(earlier: Tube[], current: Tube[]): Tube[] {
  const awake = new Set(current.flatMap(t => t.balls.filter(b => !b.asleep).map(b => b.id)))
  return earlier.map(t => ({ ...t, balls: t.balls.map(b => (awake.has(b.id) ? wake(b) : b)) }))
}

export function roundReducer(state: RoundState, action: RoundAction): RoundState {
  if (state.status === 'won') return state
  const { tubes, height, selected, history } = state

  switch (action.type) {
    case 'tap': {
      const { tube } = action
      if (selected === tube) return { ...state, selected: null }
      if (selected !== null && movable(tubes, { from: selected, to: tube }, height) > 0) {
        const next = applyMove(tubes, { from: selected, to: tube }, height)
        const won = next.every(t => t.balls.length === 0 || isDone(t, height))
        return {
          ...state,
          tubes: next,
          history: [...history, tubes],
          selected: null,
          status: won ? 'won' : 'playing',
        }
      }
      return canLift(tubes, tube, height) ? { ...state, selected: tube } : state
    }

    case 'undo': {
      const earlier = history.at(-1)
      if (!earlier) return state
      return { ...state, tubes: restore(earlier, tubes), history: history.slice(0, -1), selected: null }
    }

    case 'addTube': {
      if (state.extraTubeUsed) return state
      const extend = (board: Tube[]): Tube[] => [...board, { balls: [], lock: 0 }]
      // Also in the history, so undo keeps the tube
      return { ...state, tubes: extend(tubes), history: history.map(extend), extraTubeUsed: true }
    }
  }
}

export interface Stars {
  finished: boolean
  noExtraTube: boolean
  fewMoves: boolean
  total: number
}

export function rateRound(state: RoundState, target: number): Stars {
  const finished = state.status === 'won'
  const noExtraTube = finished && !state.extraTubeUsed
  const fewMoves = finished && state.history.length <= target
  return { finished, noExtraTube, fewMoves, total: +finished + +noExtraTube + +fewMoves }
}

/** Finished levels, and the first few that are not */
export function openLevelIds(levels: Level[], progress: Progress): Set<number> {
  const unfinished = levels.filter(l => !progress[l.id]).slice(0, OPEN_LEVELS)
  return new Set([...levels.filter(l => progress[l.id]), ...unfinished].map(l => l.id))
}
