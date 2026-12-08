import { test, expect } from './fixtures.js'

test.afterEach(async ({ external }) => { expect(external).toEqual([]) })

test('prefers-reduced-motion: nenhuma animação em andamento e estado final visível', async ({ page }, info) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#/resultado/INTJ-A?d=62,71,38,55,70')
  await page.waitForTimeout(300)
  const running = await page.evaluate(() => document.getAnimations()
    .filter((a) => a.playState === 'running' && a.effect?.getComputedTiming().iterations === Infinity)
    .map((a) => a.animationName || a.id))
  expect(running, 'infinite animations still running').toEqual([])
  // elements animated with fade-up/grow end fully visible
  const hidden = await page.evaluate(() => [...document.querySelectorAll('.reveal, .meter-fill')].filter((el) => +getComputedStyle(el).opacity < 1).length)
  expect(hidden).toBe(0)
  await page.screenshot({ path: `e2e/screenshots/reduced-motion-${info.project.name}.png`, fullPage: true })
})
