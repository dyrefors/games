import { expect } from '@playwright/test'
import type { Page } from '@playwright/test'
import { CATEGORIES, PICTURES } from '../src/constants/pictures.ts'

export const picture = (id: string) => PICTURES.find(p => p.id === id)!

export const categoryOf = (id: string) => CATEGORIES.find(c => c.pictures.includes(picture(id)))!

/** From the start screen */
export async function startPicture(page: Page, id: string) {
  await page.getByTestId(`category-${categoryOf(id).id}`).click()
  await page.getByTestId(`card-${id}`).click()
}

export async function openPicture(page: Page, id: string) {
  await page.goto('/')
  await startPicture(page, id)
  await expect(page.getByTestId('play-screen')).toBeVisible()
}

/** Tap a field where its marker is, as a child would */
export const tapField = (page: Page, fieldId: string) =>
  page.getByTestId(`badge-${fieldId}`).click()

export async function paintAll(page: Page, id: string) {
  const { palette, fields } = picture(id)
  for (const color of palette) {
    await page.getByTestId(`color-${color}`).click()
    for (const f of fields.filter(f => f.color === color)) await tapField(page, f.id)
  }
}
