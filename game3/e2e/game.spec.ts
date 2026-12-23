import { test, expect } from '@playwright/test'
import { CATEGORIES, PICTURES } from '../src/constants/pictures.ts'
import { categoryOf, openPicture, paintAll, picture, startPicture, tapField } from './helpers.ts'

let errors: string[]
test.beforeEach(({ page }) => {
  errors = []
  page.on('pageerror', e => errors.push(e.message))
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) })
})
test.afterEach(() => expect(errors).toEqual([]))

for (const { id, name, fields, palette } of PICTURES) {
  test(`${name}: every marker is reachable and the picture can be finished`, async ({ page }) => {
    // The flight looks the same for every picture and has its own tests, so skip it here
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await openPicture(page, id)
    await expect(page.locator('.badge')).toHaveCount(fields.length)
    await expect(page.locator('.pot')).toHaveCount(palette.length)

    // Under each marker lies the field it speaks for
    const wrong = await page.evaluate(() => {
      const style = document.createElement('style')
      style.textContent = '.badge circle, .badge text { pointer-events: none }'
      const badges = [...document.querySelectorAll<SVGGElement>('.badge')].map(b => {
        const r = b.querySelector('circle')!.getBoundingClientRect()
        return { id: b.dataset.testid!.replace('badge-', ''), x: r.x + r.width / 2, y: r.y + r.height / 2 }
      })
      document.head.append(style)
      const bad = badges.filter(b =>
        document.elementFromPoint(b.x, b.y)?.closest<SVGGElement>('.field')?.dataset.field !== b.id)
      style.remove()
      return bad
    })
    expect(wrong).toEqual([])

    await paintAll(page, id)
    await expect(page.getByTestId('result')).toHaveAttribute('data-stars', '3')
    await expect(page.locator('.field[data-state="painted"]')).toHaveCount(fields.length)
  })
}

test('paint flies over the canvas before the field is filled', async ({ page }) => {
  await openPicture(page, 'fish')
  const inkOnCanvas = () => page.getByTestId('paint-canvas').evaluate((c: HTMLCanvasElement) =>
    c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data.some(v => v > 0))

  expect(await inkOnCanvas()).toBe(false)
  await page.getByTestId('color-orange').click()
  await tapField(page, 'body')
  await expect(page.getByTestId('field-body')).toHaveAttribute('data-state', 'flying')
  await expect.poll(inkOnCanvas, { intervals: [20] }).toBe(true)
  await expect(page.getByTestId('field-body')).toHaveAttribute('data-state', 'painted')
  await expect(page.getByTestId('badge-body')).toHaveCount(0)
  await expect.poll(inkOnCanvas).toBe(false)
})

test('wrong color slides off, explains itself and costs a star', async ({ page }) => {
  await openPicture(page, 'fish')
  await page.getByTestId('color-pink').click()
  for (const field of ['water', 'sand']) {
    await tapField(page, field)
    await expect(page.getByTestId('message')).toContainText('Oops!')
    await expect(page.getByTestId(`field-${field}`)).toHaveAttribute('data-state', 'empty')
  }
  await expect(page.getByTestId('message')).toHaveText('Oops! That one needs 3, yellow.')
  await paintAll(page, 'fish')
  await expect(page.getByTestId('result')).toHaveAttribute('data-stars', '2')
  await expect(page.getByTestId('result')).toContainText('2 wrong throws')
})

test('asks for a color when none is picked, and the clock waits', async ({ page }) => {
  await openPicture(page, 'fish')
  await tapField(page, 'water')
  await expect(page.getByTestId('message')).toHaveText('Pick a color first!')
  await expect(page.getByTestId('play-screen')).toHaveAttribute('data-status', 'ready')
  await expect(page.getByTestId('time-left')).toHaveText('1:00')
})

test('the clock counts true seconds', async ({ page }) => {
  await page.clock.install()
  await openPicture(page, 'fish')
  await page.getByTestId('color-sky').click()
  await page.clock.pauseAt(Date.now() + 60_000)
  await expect(page.getByTestId('time-left')).toHaveText('1:00')
  await tapField(page, 'water')
  await page.clock.runFor(5_050)
  await expect(page.getByTestId('time-left')).toHaveText('0:55')
})

test('time runs out, then a retry starts fresh', async ({ page }) => {
  // Real timers, but the game's time runs five times as fast
  await page.addInitScript(() => {
    const now = performance.now.bind(performance)
    performance.now = () => now() * 5
  })
  await page.goto('/')
  await page.getByTestId('speed-fast').click()
  await startPicture(page, 'fish')
  await expect(page.getByTestId('time-left')).toHaveText('0:35')
  await page.getByTestId('color-sky').click()
  await tapField(page, 'water')
  await expect(page.getByTestId('timer')).toHaveAttribute('data-hurry', 'false')
  await expect(page.getByTestId('timer')).toHaveAttribute('data-hurry', 'true', { timeout: 15_000 })
  await expect(page.getByTestId('result')).toContainText('Time’s up!', { timeout: 10_000 })
  await expect(page.getByTestId('time-left')).toHaveText('0:00')
  await expect(page.getByTestId('result')).toContainText('You colored 1 of 10')

  await page.getByTestId('retry-btn').click()
  await expect(page.getByTestId('time-left')).toHaveText('0:35')
  await expect(page.locator('.field[data-state="empty"]')).toHaveCount(10)
})

test('the clock can be turned off', async ({ page }) => {
  // Time runs 100 times as fast: with a clock, the round would be over at once
  await page.addInitScript(() => {
    const now = performance.now.bind(performance)
    performance.now = () => now() * 100
  })
  await page.goto('/')
  await page.getByTestId('speed-off').click()
  await expect(page.locator('.card-time')).toHaveCount(0)
  await startPicture(page, 'fish')
  await expect(page.getByTestId('timer')).toHaveCount(0)
  await expect(page.getByRole('heading', { name: 'Fish' })).toBeVisible()
  await page.getByTestId('color-sky').click()
  await expect(page.getByTestId('message')).toHaveText('Now tap every 1!')
  await tapField(page, 'water')
  await expect(page.getByTestId('field-water')).toHaveAttribute('data-state', 'painted')
  await page.waitForTimeout(1500)
  await expect(page.getByTestId('play-screen')).toHaveAttribute('data-status', 'playing')

  for (const f of picture('fish').fields.filter(f => f.id !== 'water')) {
    await page.getByTestId(`color-${f.color}`).click()
    await tapField(page, f.id)
  }
  await expect(page.getByTestId('result')).toHaveAttribute('data-stars', '2')
  await expect(page.getByTestId('result')).toContainText('Turn on the clock to win this star')

  // The choice is remembered
  await page.reload()
  await expect(page.getByTestId('speed-off').getByRole('radio')).toBeChecked()
})

test('a finished picture is remembered and colors its title letter', async ({ page }) => {
  await openPicture(page, 'fish')
  await paintAll(page, 'fish')
  await page.getByTestId('all-btn').click()
  const check = async () => {
    await expect(page.getByTestId('tally')).toHaveText('1 of 100 pictures colored')
    await expect(page.getByTestId('card-fish')).toHaveAccessibleName(/3 of 3 stars/)
    await expect(page.locator('.title [data-painted="true"]')).toHaveCount(1)
  }
  await check()
  await page.reload()
  await check()
})

test('categories show their own pictures, 100 in all', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.category')).toHaveCount(CATEGORIES.length)
  let total = 0
  for (const { id, pictures } of CATEGORIES) {
    await page.getByTestId(`category-${id}`).click()
    await expect(page.getByTestId(`category-${id}`)).toHaveAttribute('aria-pressed', 'true')
    await expect(page.locator('.card')).toHaveCount(pictures.length)
    for (const p of pictures) await expect(page.getByTestId(`card-${p.id}`)).toBeVisible()
    total += pictures.length
  }
  expect(total).toBe(100)
  // The choice is remembered
  await page.reload()
  await expect(page.getByTestId(`category-${CATEGORIES.at(-1)!.id}`)).toHaveAttribute('aria-pressed', 'true')
})

test('after the last picture of a category comes its first', async ({ page }) => {
  const { pictures } = CATEGORIES[0]
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await openPicture(page, pictures.at(-1)!.id)
  await paintAll(page, pictures.at(-1)!.id)
  await page.getByTestId('next-btn').click()
  await expect(page.getByTestId('stencil')).toHaveAccessibleName(`${pictures[0].name} to color in`)
})

test('next picture, speed and sound choices', async ({ page }) => {
  await page.goto('/')
  await page.getByTestId('speed-slow').click()
  await page.getByTestId('sound-btn').click()
  await startPicture(page, 'fish')
  await expect(page.getByTestId('time-left')).toHaveText('1:40')
  await expect(page.getByTestId('sound-btn')).toHaveAttribute('aria-pressed', 'false')
  await paintAll(page, 'fish')
  await page.getByTestId('next-btn').click()
  const { pictures } = categoryOf('fish')
  const next = pictures[pictures.indexOf(picture('fish')) + 1]
  await expect(page.getByTestId('stencil')).toHaveAccessibleName(`${next.name} to color in`)
  await page.reload()
  await expect(page.getByTestId('speed-slow').getByRole('radio')).toBeChecked()
  await expect(page.getByTestId('sound-btn')).toHaveAttribute('aria-pressed', 'false')
})

test('works with the keyboard alone', async ({ page }) => {
  await openPicture(page, 'fish')
  for (const f of picture('fish').fields) {
    await page.keyboard.press(String(picture('fish').palette.indexOf(f.color) + 1))
    await page.getByTestId(`field-${f.id}`).focus()
    await page.keyboard.press('Enter')
  }
  await expect(page.getByTestId('result')).toHaveAttribute('data-stars', '3')
})

test('reduced motion skips the flight but still paints', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await openPicture(page, 'fish')
  await paintAll(page, 'fish')
  await expect(page.getByTestId('result')).toHaveAttribute('data-stars', '3')
})

for (const [label, width, height] of [
  ['phone upright', 390, 844], ['phone sideways', 844, 390], ['tablet', 1024, 768], ['small phone', 320, 568],
] as const) {
  test(`fits on a ${label}, with the picker to the right`, async ({ page }) => {
    await page.setViewportSize({ width, height })
    await openPicture(page, 'castle')
    const sheet = (await page.locator('.sheet').boundingBox())!
    const pots = await page.locator('.pot').evaluateAll(els => els.map(e => {
      const r = e.getBoundingClientRect()
      return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, width: r.width }
    }))
    for (const pot of pots) {
      expect(pot.left).toBeGreaterThanOrEqual(sheet.x + sheet.width)
      expect(pot.right).toBeLessThanOrEqual(width + 1)
      expect(pot.top).toBeGreaterThanOrEqual(-1)
      expect(pot.bottom).toBeLessThanOrEqual(height + 1)
      expect(pot.width).toBeGreaterThanOrEqual(44)
    }
    // The drawing fills its frame exactly (5px border)
    const stencil = (await page.getByTestId('stencil').boundingBox())!
    expect(Math.abs(stencil.y - sheet.y - 5)).toBeLessThan(1)
    expect(Math.abs(stencil.height - sheet.height + 10)).toBeLessThan(1)

    await paintAll(page, 'castle')
    expect(await page.getByTestId('play-screen').evaluate(e => e.scrollTop)).toBe(0)
    await expect(page.getByTestId('next-btn')).toBeInViewport({ ratio: 1 })
    await expect(page.getByTestId('all-btn')).toBeInViewport({ ratio: 1 })
  })
}
