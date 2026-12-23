import type { Move, RoundState, Tube } from '../types/game.ts'
import { play, solve, toPosition } from './solver.ts'
import type { Position } from './solver.ts'

export type Hint =
  | { type: 'move'; move: Move }
  /** This many moves back the level can be finished again */
  | { type: 'undo'; steps: number }

/** Finds a decent solution fast; the shortest one is not needed */
const WEIGHT = 2
const MAX_NODES = 20_000
/** Enough to see that a player is going around in circles, too few to notice more */
const STUCK_NODES = 60

const keyOf = (position: Position) => position.join('|')

/**
 * Remembers the solution it is leading the player along. Without that, two
 * hints in a row could belong to different solutions and go back and forth.
 */
export class HintGuide {
  private readonly height: number
  private route = new Map<string, Move>()

  constructor(start: Tube[], height: number, solution: Move[]) {
    this.height = height
    this.follow(toPosition(start, height), solution)
  }

  private follow(position: Position, moves: Move[]) {
    this.route.clear()
    for (const move of moves) {
      this.route.set(keyOf(position), move)
      position = play(position, move, this.height)
    }
  }

  private solve(tubes: Tube[]) {
    return solve(toPosition(tubes, this.height), this.height, MAX_NODES, WEIGHT)
  }

  next({ tubes, history }: RoundState): Hint | null {
    const position = toPosition(tubes, this.height)
    const known = this.route.get(keyOf(position))
    if (known) return { type: 'move', move: known }

    const result = this.solve(tubes)
    if (result.status === 'solved' && result.moves.length > 0) {
      this.follow(position, result.moves)
      return { type: 'move', move: result.moves[0] }
    }
    if (history.length === 0) return null

    // Everything before a board that can be finished can be finished too, so halve the search
    let good = 0
    let bad = history.length
    while (bad - good > 1) {
      const middle = (good + bad) >> 1
      if (this.solve(history[middle]).status === 'solved') good = middle
      else bad = middle
    }
    return { type: 'undo', steps: history.length - good }
  }
}

/** No moves left, or only a few that lead nowhere */
export const isStuck = (tubes: Tube[], height: number) =>
  solve(toPosition(tubes, height), height, STUCK_NODES).status === 'lost'
