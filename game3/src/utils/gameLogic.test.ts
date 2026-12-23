import type { RoundState } from '../types/game.ts'
import { PICTURES } from '../constants/pictures.ts'
import { formatTime, initRound, rateRound, roundReducer, timeLimitMs } from './gameLogic.ts'

const picture = PICTURES.find(p => p.id === 'fish')!
const reduce = roundReducer(picture)
const start = initRound(60_000)

const paint = (state: RoundState, fieldId: string) => {
  const color = picture.fields.find(f => f.id === fieldId)!.color
  return reduce(reduce(state, { type: 'select', color }), { type: 'throw', fieldId })
}

describe('roundReducer', () => {
  it('ignores a throw without a color', () => {
    expect(reduce(start, { type: 'throw', fieldId: 'water' })).toBe(start)
  })

  it('holds the clock until the first throw', () => {
    expect(reduce(start, { type: 'tick', ms: 5000 }).timeLeftMs).toBe(60_000)
    expect(reduce(paint(start, 'water'), { type: 'tick', ms: 5000 }).timeLeftMs).toBe(55_000)
  })

  it('goes from flying to painted when the paint lands', () => {
    const thrown = paint(start, 'water')
    expect(thrown.filled.water).toBe('flying')
    expect(reduce(thrown, { type: 'land', fieldId: 'water' }).filled.water).toBe('painted')
  })

  it('counts a wrong color as a mistake and leaves the field empty', () => {
    const s = reduce(reduce(start, { type: 'select', color: 'pink' }), { type: 'throw', fieldId: 'water' })
    expect(s.mistakes).toBe(1)
    expect(s.filled).toEqual({})
  })

  it('ignores throws at finished fields', () => {
    const s = paint(start, 'water')
    expect(reduce(s, { type: 'throw', fieldId: 'water' })).toBe(s)
  })

  it('is won, with the clock stopped, when every field is hit', () => {
    const s = picture.fields.reduce((acc, f) => paint(acc, f.id), start)
    expect(s.status).toBe('won')
    expect(reduce(s, { type: 'tick', ms: 99_999 }).status).toBe('won')
  })

  it('ends at zero, but paint in the air still lands', () => {
    const over = reduce(paint(start, 'water'), { type: 'tick', ms: 60_001 })
    expect(over).toMatchObject({ status: 'timeup', timeLeftMs: 0 })
    expect(paint(over, 'sand')).toBe(over)
    expect(reduce(over, { type: 'land', fieldId: 'water' }).filled.water).toBe('painted')
  })
})

describe('rateRound', () => {
  const won: RoundState = { ...start, status: 'won' }
  it.each([
    [{ mistakes: 0, timeLeftMs: 20_000 }, 3],
    [{ mistakes: 1, timeLeftMs: 19_999 }, 2],
    [{ mistakes: 2, timeLeftMs: 1 }, 1],
  ])('%o gives %i stars', (patch, total) => {
    expect(rateRound({ ...won, ...patch }).total).toBe(total)
  })

  it('gives nothing when time runs out', () => {
    expect(rateRound({ ...start, status: 'timeup' }).total).toBe(0)
  })
})

it('gives more time for slower clocks', () => {
  expect(timeLimitMs(picture, 'slow')).toBeGreaterThan(timeLimitMs(picture, 'medium')!)
  expect(timeLimitMs(picture, 'medium')).toBeGreaterThan(timeLimitMs(picture, 'fast')!)
})

it('never runs out of time with the clock off, and gives no speed star', () => {
  const off = initRound(timeLimitMs(picture, 'off'))
  const started = paint(off, 'water')
  expect(reduce(started, { type: 'tick', ms: 9_999_999 })).toBe(started)
  const won = picture.fields.reduce((acc, f) => paint(acc, f.id), off)
  expect(rateRound(won)).toEqual({ finished: true, careful: true, speedy: false, total: 2 })
})

it('formats time, rounding up', () => {
  expect(formatTime(60_000)).toBe('1:00')
  expect(formatTime(8_100)).toBe('0:09')
  expect(formatTime(0)).toBe('0:00')
})
