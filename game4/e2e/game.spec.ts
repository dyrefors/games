import { test, expect } from '@playwright/test'
import { LEVELS } from '../src/constants/levels.ts'
import type { Move } from '../src/types/game.ts'
import { applyMove, initRound, moveTarget, parseSolution } from '../src/utils/gameLogic.ts'
import { isStuck } from '../src/utils/hints.ts'
import { toPosition, usefulMoves } from '../src/utils/solver.ts'
import { finishLevel, level, move, openLevel, setFinished, solveLevel, tapTube, withMotion } from './helpers.ts'

let errors: string[]
test.beforeEach(({ page }) => {
  errors = []
  page.on('pageerror', e => errors.push(e.message))
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) })
})
test.afterEach(() => expect(errors).toEqual([]))

// Every level is checked in the unit tests; here one of each sort is played for real
for (const id of [1, 12, 45, 65, 100]) {
  test(`level ${id} can be finished with three stars`, async ({ page }) => {
    if ([1, 45, 65].includes(id)) await withMotion(page)
    await openLevel(page, id)
    await solveLevel(page, id)
    await expect(page.getByTestId('result')).toHaveAttribute('data-stars', '3')
    await expect(page.locator('.ball[data-done="false"]')).toHaveCount(0)
  })
}

test('the first level explains itself', async ({ page }) => {
  await openLevel(page, 1)
  await expect(page.getByTestId('message')).toHaveText('Tap a tube to pick up the animal on top.')
  await expect(page.getByTestId('tube-btn')).toHaveCount(0)
  await tapTube(page, 0)
  await expect(page.getByTestId('tube-0')).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByTestId('message')).toHaveText('Now tap the same animal or an empty tube.')
})

test('animals hop through the air and land in their tube', async ({ page }) => {
  await withMotion(page)
  await openLevel(page, 1)
  const { from, to } = parseSolution(level(1).solution)[0]
  await move(page, from, to)
  const ball = page.locator(`.ball[data-tube="${to}"]`).last()
  expect(await ball.evaluate(e => e.getAnimations().length)).toBeGreaterThan(0)
  await expect.poll(() => ball.evaluate(e => e.getAnimations().length)).toBe(0)
  const [b, t] = [(await ball.boundingBox())!, (await page.getByTestId(`tube-${to}`).boundingBox())!]
  expect(b.x).toBeGreaterThan(t.x)
  expect(b.x + b.width).toBeLessThan(t.x + t.width)
  expect(b.y + b.height).toBeLessThan(t.y + t.height)
})

test('undo gives the move back', async ({ page }) => {
  await openLevel(page, 12)
  await expect(page.getByTestId('undo-btn')).toBeDisabled()
  const before = await page.getByTestId('tube-0').getAttribute('aria-label')
  const { from, to } = parseSolution(level(12).solution)[0]
  await move(page, from, to)
  await expect(page.getByTestId('moves')).toContainText('1 move')
  await page.getByTestId('undo-btn').click()
  await expect(page.getByTestId('moves')).toContainText('0 moves')
  await expect(page.getByTestId('tube-0')).toHaveAttribute('aria-label', before!)
})

test('following hints finishes the level', async ({ page }) => {
  await withMotion(page)
  await openLevel(page, 21)
  for (let i = 0; i < 40; i++) {
    if (await page.getByTestId('play-screen').getAttribute('data-status') === 'won') break
    await page.getByTestId('hint-btn').click()
    await expect(page.getByTestId('message')).toContainText('Move the')
    const [from, to] = await Promise.all(['from', 'to'].map(end =>
      page.locator(`.tube[data-hint="${end}"]`).getAttribute('data-testid')))
    // They wobble, so do not wait for them to stand still
    await page.getByTestId(from!).click({ force: true })
    await page.getByTestId(to!).click({ force: true })
  }
  await expect(page.getByTestId('result')).toHaveAttribute('data-stars', '3')
})

test('the extra tube costs a star, works once, and restart gives it back', async ({ page }) => {
  await openLevel(page, 21)
  const tubes = level(21).tubes.length
  await expect(page.locator('.tube')).toHaveCount(tubes)
  await page.getByTestId('tube-btn').click()
  await expect(page.locator('.tube')).toHaveCount(tubes + 1)
  await expect(page.getByTestId('tube-btn')).toBeDisabled()

  await page.getByTestId('restart-btn').click()
  await expect(page.locator('.tube')).toHaveCount(tubes)
  await page.getByTestId('tube-btn').click()
  await finishLevel(page, 21)
  await expect(page.getByTestId('result')).toHaveAttribute('data-stars', '2')
  await expect(page.getByTestId('result')).toContainText('Finish without the extra tube')
})

test('too many moves cost a star', async ({ page }) => {
  await openLevel(page, 11)
  const target = moveTarget(level(11))
  // Whoever has a tube to itself can go to and fro between two empty tubes: allowed, but pointless
  const [{ from, to }] = parseSolution(level(11).solution)
  const [first, second] = [level(11).tubes.indexOf(''), level(11).tubes.lastIndexOf('')]
  expect(to).toBe(first)
  await move(page, from, first)
  for (let i = 0; i < target / 2; i++) {
    await move(page, first, second)
    await move(page, second, first)
  }
  await finishLevel(page, 11, 1)
  await expect(page.getByTestId('result')).toHaveAttribute('data-stars', '2')
  await expect(page.getByTestId('result')).toContainText(`Try for ${target}!`)
})

test('restart asks first when there is something to lose', async ({ page }) => {
  await openLevel(page, 12)
  for (const m of parseSolution(level(12).solution).slice(0, 4)) await move(page, m.from, m.to)
  await page.getByTestId('restart-btn').click()
  await expect(page.getByTestId('restart-btn')).toHaveText('Sure?')
  await expect(page.getByTestId('moves')).toContainText('4 moves')
  await page.getByTestId('restart-btn').click()
  await expect(page.getByTestId('moves')).toContainText('0 moves')
})

/** A way to play the level that ends with nothing left to do */
function wayToGetStuck(id: number): Move[] {
  const { height } = level(id)
  for (let attempt = 0; ; attempt++) {
    let { tubes } = initRound(level(id))
    const route: Move[] = []
    while (route.length < 40) {
      const moves = usefulMoves(toPosition(tubes, height), height)
      // Won by accident
      if (moves.length === 0) break
      const next = moves[(attempt * 7 + route.length * (attempt + 3)) % moves.length]
      route.push(next)
      tubes = applyMove(tubes, next, height)
      if (isStuck(tubes, height)) return route
    }
  }
}

test('says when the player is stuck, and a hint tells how far to go back', async ({ page }) => {
  await openLevel(page, 40)
  const message = page.getByTestId('message')
  for (const { from, to } of wayToGetStuck(40)) {
    await expect(message).not.toContainText('stuck')
    await move(page, from, to)
  }
  await expect(message).toHaveText('Oh no, stuck! Undo, add a tube or start again.')
  await page.getByTestId('hint-btn').click()
  await expect(message).toContainText('This will not work out. Undo')
  const steps = Number((await message.textContent())!.match(/Undo (\d+) times/)?.[1] ?? 1)
  for (let i = 0; i < steps; i++) await page.getByTestId('undo-btn').click()
  await page.getByTestId('hint-btn').click()
  await expect(message).toContainText('Move the')
})

test('hidden animals wake up on top and are not given away before', async ({ page }) => {
  await openLevel(page, 41)
  const hidden = page.locator('.face[data-mood="hidden"]')
  const count = (level(41).tubes.join('').match(/[A-Z]/g) ?? []).length
  await expect(hidden).toHaveCount(count)
  await expect(page.locator('.tube[aria-label*="hidden"]').first()).toBeVisible()
  await finishLevel(page, 41)
  await expect(hidden).toHaveCount(0)
})

test('a locked tube says when it opens, and then does', async ({ page }) => {
  await openLevel(page, 61)
  const lock = level(61).tubes.indexOf('#1')
  const tube = page.getByTestId(`tube-${lock}`)
  await tapTube(page, lock)
  await expect(page.getByTestId('message')).toHaveText('This tube opens after 1 more full tube.')
  await expect(tube).toHaveAttribute('data-locked', 'true')
  for (const m of parseSolution(level(61).solution)) {
    await move(page, m.from, m.to)
    if (await page.locator('.tube[data-done="true"]').count()) break
  }
  await expect(tube).toHaveAttribute('data-locked', 'false')
})

test('three levels are open, and progress is remembered', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.level')).toHaveCount(LEVELS.length)
  await expect(page.locator('.level:enabled')).toHaveCount(3)
  await page.getByTestId('level-2').click()
  await finishLevel(page, 2)
  await page.getByTestId('next-btn').click()
  await expect(page.getByRole('heading', { name: 'Level 3' })).toBeVisible()
  await page.getByTestId('home-btn').click()

  const check = async () => {
    await expect(page.locator('.level:enabled')).toHaveCount(4)
    await expect(page.getByTestId('level-2')).toHaveAccessibleName('Level 2, 3 of 3 stars')
    await expect(page.getByTestId('level-5')).toHaveAccessibleName('Level 5, not open yet')
    await expect(page.getByTestId('tally')).toHaveText('3 of 300')
  }
  await check()
  await page.reload()
  await check()
})

test('a finished chapter lights up, and the path opens at the next level', async ({ page }) => {
  await setFinished(page, 73)
  await page.goto('/')
  await expect(page.locator('.chapter[data-lit="true"]')).toHaveCount(7)
  await expect(page.getByTestId('level-74')).toBeInViewport({ ratio: 1 })
})

test('the last level has no next one', async ({ page }) => {
  await openLevel(page, 100)
  await finishLevel(page, 100)
  await expect(page.getByTestId('result')).toContainText('You did the very last one!')
  await expect(page.getByTestId('next-btn')).toHaveCount(0)
  await page.getByTestId('all-btn').click()
  await expect(page.locator('.chapter[data-lit="true"]')).toHaveCount(10)
})

test('works with the keyboard alone', async ({ page }) => {
  await page.goto('/')
  await page.getByTestId('level-1').focus()
  await page.keyboard.press('Enter')
  for (const { from, to } of parseSolution(level(1).solution)) {
    for (const tube of [from, to]) {
      await page.getByTestId(`tube-${tube}`).focus()
      await page.keyboard.press('Enter')
    }
  }
  // The dialog takes the focus
  await expect(page.getByTestId('next-btn')).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('heading', { name: 'Level 2' })).toBeVisible()
})

test('remembers the sound choice', async ({ page }) => {
  await openLevel(page, 1)
  await page.getByTestId('sound-btn').click()
  await finishLevel(page, 1)
  await expect(page.getByTestId('result')).toHaveAttribute('data-stars', '3')
  await page.reload()
  await expect(page.getByTestId('sound-btn')).toHaveAttribute('aria-pressed', 'false')
})

for (const [label, width, height] of [
  ['phone upright', 390, 844], ['phone sideways', 844, 390], ['tablet', 1024, 768], ['small phone', 320, 568],
] as const) {
  test(`fits on a ${label}`, async ({ page }) => {
    await page.setViewportSize({ width, height })
    await setFinished(page, 98)
    await page.goto('/')
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)

    // The most tubes there can be
    await page.getByTestId('level-99').click()
    await page.getByTestId('tube-btn').click()
    await expect(page.locator('.tube')).toHaveCount(level(99).tubes.length + 1)
    const boxes = await page.locator('.tube').evaluateAll(els => els.map(e => {
      const { left, right, top, bottom } = e.getBoundingClientRect()
      return { left, right, top, bottom }
    }))
    boxes.forEach((a, i) => {
      expect(a.right - a.left).toBeGreaterThanOrEqual(44)
      expect(a.left).toBeGreaterThanOrEqual(-1)
      expect(a.right).toBeLessThanOrEqual(width + 1)
      for (const b of boxes.slice(i + 1)) {
        const apart = a.right <= b.left + 1 || b.right <= a.left + 1 || a.bottom <= b.top + 1 || b.bottom <= a.top + 1
        expect(apart).toBe(true)
      }
    })
    for (const id of ['undo-btn', 'hint-btn', 'tube-btn', 'restart-btn', 'home-btn', 'sound-btn']) {
      await expect(page.getByTestId(id)).toBeInViewport({ ratio: 1 })
    }
    await finishLevel(page, 99)
    await expect(page.getByTestId('next-btn')).toBeInViewport({ ratio: 1 })
    await expect(page.getByTestId('all-btn')).toBeInViewport({ ratio: 1 })
  })
}
