import { test, expect } from './fixtures.js'

test.afterEach(async ({ external }) => { expect(external).toEqual([]) })

test('sprites no hexágono: carregam, não deformam, não cobrem rótulos nem saem da tela', async ({ page }, info) => {
  await page.goto('/#/resultado/INTJ-A?d=62,71,38,55,70')
  await page.locator('.hex').scrollIntoViewIfNeeded()
  await page.waitForTimeout(400)
  const imgs = page.locator('.hex .hex-char img.sprite')
  await expect(imgs).toHaveCount(6)
  const vw = page.viewportSize().width
  const labelBoxes = await page.locator('.hex-node-label').evaluateAll((els) => els.map((e) => e.getBoundingClientRect().toJSON()))
  const boxes = []
  for (let i = 0; i < 6; i++) {
    const img = imgs.nth(i)
    const info = await img.evaluate((el) => ({ ok: el.complete && el.naturalWidth > 0, nw: el.naturalWidth, nh: el.naturalHeight, rendering: getComputedStyle(el).imageRendering, fit: getComputedStyle(el).objectFit }))
    expect(info.ok, `sprite ${i} loaded`).toBe(true)
    expect(info.fit).toBe('contain')
    expect(info.rendering).toMatch(/pixelated|crisp-edges/)
    const b = await img.boundingBox()
    boxes.push(b)
    expect(b.x, `sprite ${i} inside left`).toBeGreaterThanOrEqual(0)
    expect(b.x + b.width, `sprite ${i} inside right`).toBeLessThanOrEqual(vw)
    expect(b.height, `sprite ${i} legible`).toBeGreaterThanOrEqual(40)
    for (const l of labelBoxes) {
      const overlap = b.x < l.right && b.x + b.width > l.left && b.y < l.bottom && b.y + b.height > l.top
      expect(overlap, `sprite ${i} overlaps a category label`).toBe(false)
    }
  }
  for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) {
    const a = boxes[i], b = boxes[j]
    expect(a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y, `sprites ${i}/${j} overlap`).toBe(false)
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0)
  await page.locator('.hex').screenshot({ path: `e2e/screenshots/hexagono-sprites-${info.project.name}.png` })
})

test('interação: selecionar mostra o nome do personagem e chips com mini sprite no painel', async ({ page }) => {
  await page.goto('/#/resultado/INTJ-A')
  await page.getByRole('radio', { name: /^Reforço/ }).click()
  await page.mouse.move(0, 0)
  await expect(page.locator('.hex-node.is-active .hex-char-tag')).toHaveText('Gon Freecss')
  await expect(page.locator('.hex-node.is-active .hex-char-tag')).toHaveCSS('opacity', '0') // not persistent: would hide neighbour labels
  if (page.viewportSize().width >= 900) {
    await page.getByRole('radio', { name: /^Reforço/ }).hover()
    await expect(page.locator('.hex-node.is-active .hex-char-tag')).toHaveCSS('opacity', '1')
  }
  const chips = page.locator('.hex-panel .char-chip')
  await expect(chips.filter({ hasText: 'Gon Freecss' }).locator('img.sprite')).toHaveCount(1)
  await page.getByRole('radio', { name: /^Emissão/ }).click()
  await expect(chips.filter({ hasText: 'Leorio' }).locator('img.sprite')).toHaveCount(1) // PNG added later
  await page.getByRole('radio', { name: /^Reforço/ }).click()
  await expect(chips.filter({ hasText: 'Uvogin' }).locator('.csprite--fallback')).toHaveCount(1) // no PNG yet: fallback
  await page.getByRole('radio', { name: /^Reforço/ }).focus()
  expect(await page.getByRole('radio', { name: /^Reforço/ }).getAttribute('aria-label')).toContain('Personagem de referência: Gon Freecss')
})
