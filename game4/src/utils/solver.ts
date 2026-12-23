import type { Animal, Move, Tube } from '../types/game.ts'
import { LETTERS } from './gameLogic.ts'

/**
 * A board as short texts, in the same form as Level.tubes: one letter per
 * animal from bottom to top, capitals asleep, '#n' for a tube that is still locked.
 */
export type Position = string[]

export type SolveResult =
  | { status: 'solved'; moves: Move[] }
  /** Every position that can be reached was tried */
  | { status: 'lost' }
  /** Gave up before knowing */
  | { status: 'unknown' }

const LETTER_OF = Object.fromEntries(
  Object.entries(LETTERS).map(([letter, animal]) => [animal, letter]),
) as Record<Animal, string>

export function toPosition(tubes: Tube[], height: number): Position {
  const texts = tubes.map(({ balls, lock }) =>
    lock > 0 && balls.length === 0
      ? `#${lock}`
      : balls.map(b => (b.asleep ? LETTER_OF[b.animal].toUpperCase() : LETTER_OF[b.animal])).join(''))
  return openLocks(texts, height)
}

const isLocked = (tube: string) => tube[0] === '#'

function isDone(tube: string, height: number): boolean {
  if (tube.length !== height || isLocked(tube)) return false
  const first = tube[0].toLowerCase()
  for (let i = 1; i < tube.length; i++) if (tube[i].toLowerCase() !== first) return false
  return true
}

function openLocks(position: Position, height: number): Position {
  if (!position.some(isLocked)) return position
  const done = position.filter(t => isDone(t, height)).length
  return position.map(t => (isLocked(t) && Number(t.slice(1)) <= done ? '' : t))
}

/** Size of the awake matching group on top */
function groupSize(tube: string): number {
  const top = tube[tube.length - 1]
  let n = 1
  while (n < tube.length && tube[tube.length - 1 - n] === top) n++
  return n
}

/** Moves that can change something: no group that has a tube to itself goes to an empty one */
export function usefulMoves(position: Position, height: number): Move[] {
  const moves: Move[] = []
  const empty = position.indexOf('')
  for (let from = 0; from < position.length; from++) {
    const tube = position[from]
    if (tube === '' || isLocked(tube) || isDone(tube, height)) continue
    const top = tube[tube.length - 1]
    for (let to = 0; to < position.length; to++) {
      const target = position[to]
      if (to === from || target.length >= height) continue
      if (target !== '' && target[target.length - 1] === top) moves.push({ from, to })
    }
    if (empty >= 0 && groupSize(tube) < tube.length) moves.push({ from, to: empty })
  }
  return moves
}

export function play(position: Position, { from, to }: Move, height: number): Position {
  const next = position.slice()
  const source = position[from]
  const n = Math.min(groupSize(source), height - position[to].length)
  const cut = source.length - n
  next[from] = cut > 0 ? source.slice(0, cut - 1) + source[cut - 1].toLowerCase() : ''
  next[to] = position[to] + source.slice(cut)
  if (!isDone(next[to], height)) return next
  next[to] = next[to].toLowerCase()
  return openLocks(next, height)
}

export const isSolved = (position: Position, height: number) =>
  position.every(t => t === '' || isLocked(t) || isDone(t, height))

/** Groups in all tubes. A move takes away one at most, so this never guesses too high. */
export function countGroups(position: Position): number {
  let groups = 0
  for (const tube of position) {
    if (tube === '' || isLocked(tube)) continue
    const t = tube.toLowerCase()
    groups++
    for (let i = 1; i < t.length; i++) if (t[i] !== t[i - 1]) groups++
  }
  return groups
}

/** Same for boards that only differ in the order of the tubes */
const keyOf = (position: Position) => position.slice().sort().join('|')

interface Node {
  position: Position
  parent: Node | null
  move: Move | null
  depth: number
}

/**
 * Best-first search. With `weight` 1 the solution is the shortest there is;
 * a higher weight finds a decent one much sooner.
 */
export function solve(start: Position, height: number, maxNodes: number, weight = 1): SolveResult {
  const kinds = new Set(start.filter(t => !isLocked(t)).join('').toLowerCase()).size
  const cost = (n: Node) => Math.round(n.depth + weight * (countGroups(n.position) - kinds))

  const root: Node = { position: start, parent: null, move: null, depth: 0 }
  const depths = new Map([[keyOf(start), 0]])
  // One stack per cost; the latest goes first, which is usually the deepest
  const queue: Node[][] = []
  const push = (n: Node) => (queue[cost(n)] ??= []).push(n)
  push(root)

  let visited = 0
  for (let c = 0; c < queue.length; c++) {
    while (queue[c]?.length) {
      const node = queue[c].pop()!
      if (depths.get(keyOf(node.position))! < node.depth) continue
      if (isSolved(node.position, height)) {
        const moves: Move[] = []
        for (let n = node; n.parent; n = n.parent) moves.unshift(n.move!)
        return { status: 'solved', moves }
      }
      if (++visited > maxNodes) return { status: 'unknown' }

      const depth = node.depth + 1
      let cheapest = c
      for (const move of usefulMoves(node.position, height)) {
        const position = play(node.position, move, height)
        const key = keyOf(position)
        if ((depths.get(key) ?? Infinity) <= depth) continue
        depths.set(key, depth)
        const child = { position, parent: node, move, depth }
        push(child)
        cheapest = Math.min(cheapest, cost(child))
      }
      // A weight above 1 can make a child cheaper than its parent
      if (cheapest < c) c = cheapest
    }
  }
  return { status: 'lost' }
}
