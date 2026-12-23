/** Takes the pictures on the landing page from the built games: `npm run build`, `npm run preview`, then this. */
import { createRequire } from 'node:module'
import { join } from 'node:path'

const { chromium } = createRequire(join(import.meta.dirname, '../../game4/package.json'))('@playwright/test')
const { LEVELS } = await import('../../game4/src/constants/levels.ts')
const { PICTURES } = await import('../../game3/src/constants/pictures.ts')
const images = join(import.meta.dirname, '..', 'src', 'images')
const browser = await chromium.launch()

async function take(slug, viewport, act, clip) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 960 / clip.width })
  // The same luck every time
  await page.addInitScript(() => { let n = 5; Math.random = () => (n = (n * 48271) % 2147483647) / 2147483647 })
  await page.goto(`http://localhost:5170/${slug}/`)
  await act(page)
  await page.screenshot({ path: join(images, `${slug}.jpg`), type: 'jpeg', quality: 82, clip })
  await page.close()
}

const id = name => `[data-testid="${name}"]`

await Promise.all([
  take('basket-bliss', { width: 480, height: 600 }, async page => {
    await page.click(id('start-btn'))
    // Until something tasty is about to land next to the girl
    await page.waitForFunction(() => [...document.querySelectorAll('.falling-item--healthy')].some(e => {
      const { x, y } = e.getBoundingClientRect()
      return y > 420 && y < 470 && (x > 70 && x < 170 || x > 290 && x < 390)
    }), null, { timeout: 25_000 })
  }, { x: 30, y: 180, width: 420, height: 420 }),

  take('bubble-bath', { width: 480, height: 600 }, async page => {
    await page.click(id('animal-card-pig'))
    for (const [tool, count] of [['rinse', 5], ['shampoo', 4]]) {
      await page.click(id(`tool-${tool}`))
      for (let i = 0; i < count; i++) await page.locator(id('animal-in-tub')).click({ force: true })
    }
    await page.waitForTimeout(900)
  }, { x: 75, y: 75, width: 330, height: 330 }),

  take('splat', { width: 800, height: 640 }, async page => {
    const picture = PICTURES.find(p => p.id === 'castle')
    await page.click(id('speed-off'))
    await page.click(id('category-places')).catch(() => {})
    await page.click(id('card-castle'))
    for (const color of picture.palette.slice(0, 5)) {
      await page.click(id(`color-${color}`))
      for (const f of picture.fields.filter(f => f.color === color)) await page.click(id(`badge-${f.id}`))
    }
    await page.waitForTimeout(1500)
  }, { x: 95, y: 88, width: 480, height: 480 }),

  take('sleepover', { width: 400, height: 640 }, async page => {
    await page.evaluate(() => localStorage.setItem('sleepover-stars',
      JSON.stringify(Object.fromEntries(Array.from({ length: 30 }, (_, i) => [i + 1, 3])))))
    await page.reload()
    await page.click(id('level-31'))
    for (const tube of LEVELS[30].solution.slice(0, 20)) await page.click(id(`tube-${parseInt(tube, 36)}`))
    await page.waitForTimeout(1500)
  }, { x: 0, y: 68, width: 400, height: 400 }),
])
await browser.close()
