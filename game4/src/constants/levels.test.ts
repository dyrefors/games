import {
  hasLocks, hasSleepers, initRound, isDone, moveTarget, parseSolution, rateRound, roundReducer,
} from '../utils/gameLogic.ts'
import { LEVELS } from './levels.ts'

it('has 100 levels, numbered from 1', () => {
  expect(LEVELS.map(l => l.id)).toEqual(Array.from({ length: 100 }, (_, i) => i + 1))
})

it('brings in sleepers at 41 and locks at 61', () => {
  expect(LEVELS.find(hasSleepers)!.id).toBe(41)
  expect(LEVELS.find(hasLocks)!.id).toBe(61)
})

it.each(LEVELS)('level $id is a fair board that can be won with three stars', level => {
  const start = initRound(level)
  const counts: Record<string, number> = {}
  for (const ball of start.tubes.flatMap(t => t.balls)) counts[ball.animal] = (counts[ball.animal] ?? 0) + 1
  for (const count of Object.values(counts)) expect(count).toBe(level.height)

  for (const tube of start.tubes) {
    expect(isDone(tube, level.height)).toBe(false)
    // Sleepers lie below everyone who is awake
    const firstAwake = tube.balls.findIndex(b => !b.asleep)
    if (tube.balls.length) expect(tube.balls.slice(firstAwake).every(b => !b.asleep)).toBe(true)
  }

  let state = start
  for (const { from, to } of parseSolution(level.solution)) {
    state = roundReducer(roundReducer(state, { type: 'tap', tube: from }), { type: 'tap', tube: to })
  }
  expect(state.status).toBe('won')
  expect(state.history).toHaveLength(level.solution.length / 2)
  expect(rateRound(state, moveTarget(level)).total).toBe(3)
})
