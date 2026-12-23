import { test, expect } from '@playwright/test'

// Exact click counts per step (must match STEP_CLICKS_REQUIRED in constants/game.ts)
const STEP_CLICKS: Record<string, number> = {
  'tool-rinse': 5,
  'tool-shampoo': 4,
  'tool-scrub': 7,
  'tool-rinse2': 5,
  'tool-dry': 4,
}

/** Helper: select a tool then click the animal exactly enough times to complete the step.
 *  Uses data-active-tool attribute to reliably detect React state commits. */
async function applyTool(page: Parameters<typeof test>[1] extends (args: { page: infer P }) => unknown ? P : never, toolId: string) {
  const scene = page.getByTestId('bath-scene')
  await page.getByTestId(toolId).click()
  // Wait for React to commit activeTool state (data-active-tool attribute updates)
  const step = toolId.replace('tool-', '')
  await expect(scene).toHaveAttribute('data-active-tool', step, { timeout: 3000 })
  const clicks = STEP_CLICKS[toolId] ?? 8
  for (let i = 0; i < clicks; i++) {
    await page.getByTestId('animal-in-tub').click({ force: true })
  }
  // Wait for activeTool to clear (step completed).
  // On the last step the game transitions to result-screen and bath-scene leaves the DOM — that's fine.
  await expect(scene).toHaveAttribute('data-active-tool', '', { timeout: 5000 }).catch(() => {})
}

test('full bath flow — dog, perfect run, 3 stars, restart', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByTestId('select-screen')).toBeVisible()
  await expect(page.getByText('Bubble Bath!')).toBeVisible()

  await page.getByTestId('animal-card-dog').click()
  await expect(page.getByTestId('bath-scene')).toBeVisible()
  await expect(page.getByTestId('toolbar')).toBeVisible()

  // Complete all 5 steps in order, applying each to the animal
  await applyTool(page, 'tool-rinse')
  await applyTool(page, 'tool-shampoo')
  await applyTool(page, 'tool-scrub')
  await applyTool(page, 'tool-rinse2')
  await applyTool(page, 'tool-dry')

  await expect(page.getByTestId('result-screen')).toBeVisible()
  await expect(page.getByText('Squeaky clean!')).toBeVisible()
  await expect(page.getByLabel('3 stars')).toBeVisible()

  await page.getByTestId('play-again-btn').click()
  await expect(page.getByTestId('select-screen')).toBeVisible()
})

test('wrong tool tap — counts mistake and shows on result', async ({ page }) => {
  await page.goto('/')

  await page.getByTestId('animal-card-cat').click()
  await expect(page.getByTestId('bath-scene')).toBeVisible()

  // Tap wrong tool first (shampoo before rinse) — should count as mistake, not activate
  await page.getByTestId('tool-shampoo').click()

  // Complete in correct order
  await applyTool(page, 'tool-rinse')
  await applyTool(page, 'tool-shampoo')
  await applyTool(page, 'tool-scrub')
  await applyTool(page, 'tool-rinse2')
  await applyTool(page, 'tool-dry')

  await expect(page.getByTestId('result-screen')).toBeVisible()
  await expect(page.getByLabel('2 stars')).toBeVisible()
})

test('all 6 animals are visible on select screen', async ({ page }) => {
  await page.goto('/')
  const animals = ['dog', 'cat', 'rabbit', 'duck', 'hamster', 'pig']
  for (const animal of animals) {
    await expect(page.getByTestId(`animal-card-${animal}`)).toBeVisible()
  }
})

