import { expect } from '@playwright/test'
import type { Page } from '@playwright/test'
import { LEVELS } from '../src/constants/levels.ts'
import { parseSolution } from '../src/utils/gameLogic.ts'

export const level = (id: number) => LEVELS[id - 1]

/** Starts with the levels before this one finished */
export async function openLevel(page: Page, id: number) {
  await setFinished(page, id - 1)
  await page.goto('/')
  await page.getByTestId(`level-${id}`).click()
  await expect(page.getByTestId('play-screen')).toBeVisible()
}

/** Only when nothing is saved yet, so progress made in the test survives a reload */
export const setFinished = (page: Page, count: number) =>
  page.addInitScript(n => {
    if (localStorage.getItem('sleepover-stars')) return
    const stars = Object.fromEntries(Array.from({ length: n }, (_, i) => [i + 1, 3]))
    localStorage.setItem('sleepover-stars', JSON.stringify(stars))
  }, count)

export const withMotion = (page: Page) => page.emulateMedia({ reducedMotion: 'no-preference' })

export const tapTube = (page: Page, index: number) => page.getByTestId(`tube-${index}`).click()

export async function move(page: Page, from: number, to: number) {
  await tapTube(page, from)
  await tapTube(page, to)
}

/** Clicks through the solution at once, for tests about what comes after */
export async function finishLevel(page: Page, id: number, from = 0) {
  const taps = parseSolution(level(id).solution).slice(from).flatMap(m => [m.from, m.to])
  await page.evaluate(async indexes => {
    for (const i of indexes) {
      document.querySelector<HTMLElement>(`[data-testid="tube-${i}"]`)!.click()
      await new Promise(resolve => setTimeout(resolve))
    }
  }, taps)
}

export async function solveLevel(page: Page, id: number, from = 0) {
  for (const m of parseSolution(level(id).solution).slice(from)) await move(page, m.from, m.to)
}
