import { LEVELS } from '../constants/levels.ts'
import type { RoundState } from '../types/game.ts'
import { applyMove, initRound, movable, parseSolution, roundReducer } from './gameLogic.ts'
import { HintGuide, isStuck } from './hints.ts'
import { isSolved, play, solve, toPosition, usefulMoves } from './solver.ts'

const tap = (s: RoundState, from: number, to: number) =>
  roundReducer(roundReducer(s, { type: 'tap', tube: from }), { type: 'tap', tube: to })

/** Same numbers every run */
function randomFrom(seed: number) {
  let a = seed
  return () => (a = (a * 48271) % 2147483647) / 2147483647
}

describe('solve', () => {
  it('finds the shortest solution', () => {
    const result = solve(['ppf', 'ffp', ''], 3, 1000)
    expect(result.status === 'solved' && result.moves).toHaveLength(3)
  })

  it('knows when a board is lost', () => {
    expect(solve(['pfpf', 'fpfp'], 4, 1000).status).toBe('lost')
    expect(solve(['pfpf', 'fpfp', '#1'], 4, 1000).status).toBe('lost')
  })

  it('does not call a board lost when it gives up', () => {
    const big = LEVELS.at(-1)!
    expect(solve(big.tubes, big.height, 5).status).toBe('unknown')
  })

  it('plays by the same rules as the game', () => {
    const random = randomFrom(7)
    for (const level of LEVELS) {
      let { tubes } = initRound(level)
      for (let i = 0; i < 40; i++) {
        const position = toPosition(tubes, level.height)
        const moves = usefulMoves(position, level.height)
        if (moves.length === 0) break
        const move = moves[Math.floor(random() * moves.length)]
        expect(movable(tubes, move, level.height)).toBeGreaterThan(0)
        tubes = applyMove(tubes, move, level.height)
        expect(toPosition(tubes, level.height)).toEqual(play(position, move, level.height))
      }
    }
  })
})

describe('hints', () => {
  it('always lead to the end, also after random moves, and come fast', () => {
    const random = randomFrom(11)
    let slowest = 0
    for (const level of LEVELS) {
      let state = initRound(level)
      const guide = new HintGuide(state.tubes, level.height, parseSolution(level.solution))
      const detour = Math.floor(random() * 30)
      for (let i = 0; i < detour && state.status === 'playing'; i++) {
        const moves = usefulMoves(toPosition(state.tubes, level.height), level.height)
        if (moves.length === 0) break
        const { from, to } = moves[Math.floor(random() * moves.length)]
        state = tap(state, from, to)
      }
      for (let i = 0; i < 120 && state.status === 'playing'; i++) {
        const before = performance.now()
        const hint = guide.next(state)
        slowest = Math.max(slowest, performance.now() - before)
        if (hint?.type === 'undo') {
          for (let n = 0; n < hint.steps; n++) state = roundReducer(state, { type: 'undo' })
        } else if (hint) {
          state = tap(state, hint.move.from, hint.move.to)
        }
      }
      expect(state.status, `level ${level.id}`).toBe('won')
    }
    console.log(`slowest hint: ${Math.round(slowest)} ms`)
    expect(slowest).toBeLessThan(1500)
  }, 60_000)

  it('suggest undo on a lost board', () => {
    const level = { id: 1, height: 3, tubes: ['pfp', 'fpf', ''], solution: '' }
    let state = initRound(level)
    const guide = new HintGuide(state.tubes, 3, [])
    expect(guide.next(state)).toMatchObject({ type: 'move' })
    state = { ...state, tubes: initRound({ ...level, tubes: ['pfp', 'fpf'] }).tubes, history: [state.tubes] }
    expect(guide.next(state)).toEqual({ type: 'undo', steps: 1 })
  })
})

it('sees that a player is stuck, but does not cry wolf', () => {
  const tubes = (texts: string[]) => initRound({ id: 1, height: 4, tubes: texts, solution: '' }).tubes
  expect(isStuck(tubes(['pfpf', 'fpfp']), 4)).toBe(true)
  expect(isStuck(tubes(['pfpf', 'fpfp', '', '']), 4)).toBe(false)
  for (const level of LEVELS) expect(isStuck(initRound(level).tubes, level.height)).toBe(false)
})

it('solved boards are solved', () => {
  expect(isSolved(['pppp', '', '#1'], 4)).toBe(true)
  expect(isSolved(['ppp', 'p'], 4)).toBe(false)
})
