import type { Level, RoundState } from '../types/game.ts'
import {
  initRound, locksLeft, movable, moveTarget, openLevelIds, parseSolution, rateRound, roundReducer,
} from './gameLogic.ts'
import { toPosition } from './solver.ts'

const level = (tubes: string[], patch: Partial<Level> = {}): Level =>
  ({ id: 1, height: 4, tubes, solution: '010203', ...patch })
const start = (...tubes: string[]) => initRound(level(tubes))
const move = (s: RoundState, from: number, to: number) =>
  roundReducer(roundReducer(s, { type: 'tap', tube: from }), { type: 'tap', tube: to })
const undo = (s: RoundState) => roundReducer(s, { type: 'undo' })
const board = (s: RoundState) => toPosition(s.tubes, s.height)

describe('moving', () => {
  it('lifts, puts back and switches', () => {
    const s = roundReducer(start('pf', 'fp', ''), { type: 'tap', tube: 0 })
    expect(s.selected).toBe(0)
    expect(roundReducer(s, { type: 'tap', tube: 0 }).selected).toBe(null)
    const switched = roundReducer(s, { type: 'tap', tube: 1 })
    expect(switched.selected).toBe(1)
    expect(switched.history).toHaveLength(0)
  })

  it('does not lift from an empty tube', () => {
    const s = start('pf', '')
    expect(roundReducer(s, { type: 'tap', tube: 1 })).toBe(s)
  })

  it('moves matching animals together, as one move', () => {
    const s = move(start('pff', 'f', ''), 0, 1)
    expect(board(s)).toEqual(['p', 'fff', ''])
    expect(s.history).toHaveLength(1)
  })

  it('moves only those that fit', () => {
    expect(board(move(start('pff', 'pcf'), 0, 1))).toEqual(['pf', 'pcff'])
  })

  it('keeps the animals, the top one hopping first', () => {
    const s = start('pff', 'f')
    const [, second, top] = s.tubes[0].balls
    expect(move(s, 0, 1).tubes[1].balls.slice(1)).toEqual([top, second])
  })

  it('leaves done tubes alone', () => {
    const s = start('pppp', 'fc', '')
    expect(roundReducer(s, { type: 'tap', tube: 0 }).selected).toBe(null)
    expect(movable(s.tubes, { from: 0, to: 2 }, 4)).toBe(0)
  })

  it('is won when every tube is done or empty, and then stands still', () => {
    const s = move(start('ppp', 'p', 'ffff'), 1, 0)
    expect(s.status).toBe('won')
    expect(undo(s)).toBe(s)
  })
})

describe('undo and the extra tube', () => {
  it('gives the move back', () => {
    const s = start('pf', 'f')
    expect(undo(s)).toBe(s)
    const back = undo(move(s, 0, 1))
    expect(board(back)).toEqual(['pf', 'f'])
    expect(back.history).toHaveLength(0)
  })

  it('adds one tube, once, and keeps it after undo', () => {
    const s = roundReducer(move(start('pf', 'f'), 0, 1), { type: 'addTube' })
    expect(board(s)).toEqual(['p', 'ff', ''])
    expect(roundReducer(s, { type: 'addTube' })).toBe(s)
    expect(board(undo(s))).toEqual(['pf', 'f', ''])
    expect(undo(s).extraTubeUsed).toBe(true)
  })
})

describe('sleeping animals', () => {
  it('wake up on top and stay awake after undo', () => {
    const s = move(start('CPf', 'f'), 0, 1)
    expect(board(s)).toEqual(['Cp', 'ff'])
    expect(board(undo(s))).toEqual(['Cpf', 'f'])
  })

  it('do not move along with the one above', () => {
    expect(board(move(start('cPp', ''), 0, 1))).toEqual(['cp', 'p'])
  })

  it('are revealed when their tube is done', () => {
    expect(board(move(start('PPp', 'cp'), 1, 0))).toEqual(['pppp', 'c'])
  })
})

describe('locked tubes', () => {
  it('open when enough tubes are done, and close again on undo', () => {
    const s = start('ppp', 'cfp', 'fc', '#1', '#2')
    expect(movable(s.tubes, { from: 1, to: 3 }, 4)).toBe(0)
    const opened = move(s, 1, 0)
    expect(locksLeft(opened.tubes, 3, 4)).toBe(0)
    expect(locksLeft(opened.tubes, 4, 4)).toBe(1)
    expect(movable(opened.tubes, { from: 1, to: 3 }, 4)).toBe(1)
    expect(movable(undo(opened).tubes, { from: 1, to: 3 }, 4)).toBe(0)
  })
})

describe('stars', () => {
  const won = (moves: number, extraTubeUsed: boolean): RoundState =>
    ({ ...start(''), status: 'won', history: Array(moves).fill([]), extraTubeUsed })
  it.each([[5, false, 3], [6, false, 2], [5, true, 2], [6, true, 1]])(
    '%i of 5 moves, extra tube %s: %i', (moves, extra, total) => {
      expect(rateRound(won(moves, extra), 5).total).toBe(total)
    })

  it('gives none before the end', () => {
    expect(rateRound(start('pf'), 5).total).toBe(0)
  })

  it('gives more room on levels with sleepers', () => {
    const solution = '01'.repeat(20)
    expect(moveTarget(level(['pf'], { solution }))).toBe(26)
    expect(moveTarget(level(['Pf'], { solution }))).toBe(30)
    expect(moveTarget(level(['pf']))).toBe(5)
  })
})

it('opens the first three unfinished levels', () => {
  const levels = [1, 2, 3, 4, 5, 6, 7].map(id => level([], { id }))
  expect([...openLevelIds(levels, {})]).toEqual([1, 2, 3])
  expect([...openLevelIds(levels, { 1: 3, 3: 1 })].sort()).toEqual([1, 2, 3, 4, 5])
})

it('reads solutions', () => {
  expect(parseSolution('0a1b')).toEqual([{ from: 0, to: 10 }, { from: 1, to: 11 }])
})
