import { test, expect } from '@playwright/test'

test.describe('Game startup', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('shows game title on start screen', async ({ page }) => {
    await expect(page.getByText('Basket Bliss')).toBeVisible()
  })

  test('shows start button', async ({ page }) => {
    await expect(page.getByTestId('start-btn')).toBeVisible()
  })

  test('shows healthy and unhealthy item lists', async ({ page }) => {
    await expect(page.getByText('✅ Healthy (+10 pts)')).toBeVisible()
    await expect(page.getByText('❌ Junk (lose a life)')).toBeVisible()
  })

  test('transitions to gameplay when start is clicked', async ({ page }) => {
    await page.getByTestId('start-btn').click()
    await expect(page.getByTestId('hud')).toBeVisible()
    await expect(page.getByTestId('player')).toBeVisible()
    // Start screen should be gone
    await expect(page.getByTestId('start-screen')).not.toBeVisible()
  })
})

test.describe('Gameplay - player movement', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.getByTestId('start-btn').click()
    // Wait for game field to be ready
    await expect(page.getByTestId('player')).toBeVisible()
  })

  test('player moves right on ArrowRight key', async ({ page }) => {
    const playerBefore = await page
      .getByTestId('player')
      .evaluate(el => parseInt((el as HTMLElement).style.left || '0'))

    await page.keyboard.down('ArrowRight')
    await page.waitForTimeout(300)
    await page.keyboard.up('ArrowRight')

    const playerAfter = await page
      .getByTestId('player')
      .evaluate(el => parseInt((el as HTMLElement).style.left || '0'))

    expect(playerAfter).toBeGreaterThan(playerBefore)
  })

  test('player moves left on ArrowLeft key', async ({ page }) => {
    // First move right so there is room to move left
    await page.keyboard.down('ArrowRight')
    await page.waitForTimeout(400)
    await page.keyboard.up('ArrowRight')

    const playerBefore = await page
      .getByTestId('player')
      .evaluate(el => parseInt((el as HTMLElement).style.left || '0'))

    await page.keyboard.down('ArrowLeft')
    await page.waitForTimeout(300)
    await page.keyboard.up('ArrowLeft')

    const playerAfter = await page
      .getByTestId('player')
      .evaluate(el => parseInt((el as HTMLElement).style.left || '0'))

    expect(playerAfter).toBeLessThan(playerBefore)
  })
})
