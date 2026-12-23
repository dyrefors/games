import { loadMuted, loadProgress, saveMuted, saveStars } from './storage.ts'

beforeEach(() => localStorage.clear())

it('keeps the best result', () => {
  const best = saveStars({}, 7, 3)
  expect(saveStars(best, 7, 1)).toBe(best)
  expect(loadProgress()).toEqual({ 7: 3 })
})

it.each(['not json', 'null', '[]', '{"1":99,"2":"x"}'])('survives broken data: %s', data => {
  localStorage.setItem('sleepover-stars', data)
  expect(loadProgress()).toEqual({})
})

it('remembers the sound choice', () => {
  expect(loadMuted()).toBe(false)
  saveMuted(true)
  expect(loadMuted()).toBe(true)
})
