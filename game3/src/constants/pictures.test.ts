import { SIZE } from './game.ts'
import { CATEGORIES, PICTURES } from './pictures.ts'

it('has 100 different pictures in 8 categories', () => {
  expect(CATEGORIES).toHaveLength(8)
  expect(new Set(PICTURES.map(p => p.id)).size).toBe(100)
  expect(new Set(PICTURES.map(p => p.name)).size).toBe(100)
  CATEGORIES.forEach(c => expect(c.pictures.map(p => p.id)).toContain(c.cover))
})

describe.each(PICTURES)('$name', ({ fields, palette }) => {
  it('has enough to color, but not too much', () => {
    expect(fields.length).toBeGreaterThanOrEqual(8)
    expect(fields.length).toBeLessThanOrEqual(20)
  })

  it('has unique field ids and valid cut references', () => {
    const ids = fields.map(f => f.id)
    expect(new Set(ids).size).toBe(ids.length)
    fields.forEach(f => f.clipTo && expect(ids).toContain(f.clipTo))
  })

  it('has a palette that is exactly the colors in use', () => {
    expect([...palette].sort()).toEqual([...new Set(fields.map(f => f.color))].sort())
    expect(palette.length).toBeLessThanOrEqual(7)
  })

  it('keeps markers on the sheet', () => {
    fields.flatMap(f => f.badge).forEach(n => {
      expect(n).toBeGreaterThan(20)
      expect(n).toBeLessThan(SIZE - 20)
    })
  })
})
