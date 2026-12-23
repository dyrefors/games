import { loadProgress, loadSpeed, saveStars } from './storage.ts'

beforeEach(() => localStorage.clear())

it('keeps the best result', () => {
  const best = saveStars({}, 'fish', 3)
  expect(saveStars(best, 'fish', 1)).toBe(best)
  expect(loadProgress()).toEqual({ fish: 3 })
})

it.each(['not json', 'null', '[]', '{"fish":99,"dino":"x"}'])('survives broken data: %s', data => {
  localStorage.setItem('splat-stars', data)
  expect(loadProgress()).toEqual({})
})

it('falls back to medium speed', () => {
  localStorage.setItem('splat-speed', 'warp')
  expect(loadSpeed()).toBe('medium')
})
