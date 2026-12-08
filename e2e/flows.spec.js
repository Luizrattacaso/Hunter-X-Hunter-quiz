import { test, expect, startTest } from './fixtures.js'

test.afterEach(async ({ external }) => { expect(external, 'no external requests').toEqual([]) })

test('1. landing → teste → resultado com porcentagens → hexágono → ficha', async ({ page, external }) => {
  await page.goto('/')
  await page.getByRole('link', { name: /iniciar|começar|fazer|análise|teste/i }).first().click()
  await expect(page).toHaveURL(/#\/teste/)
  await startTest(page)
  const fields = ['Energia', 'Mente', 'Natureza', 'Abordagem']
  const values = ['62', '71', '38', '55']
  for (const [i, f] of fields.entries()) await page.getByLabel(new RegExp(`^${f}`)).fill(values[i])
  await page.getByLabel(/^Identidade/).fill('70')
  await page.getByRole('button', { name: 'Ver resultado' }).click()
  await expect(page).toHaveURL(/#\/resultado\/INTJ-A\?d=62,71,38,55,70/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Materialização')
  await expect(page.getByRole('heading', { name: 'Perfil comportamental segundo a teoria de Hisoka' })).toBeVisible()
  const node = page.getByRole('radio', { name: /^Emissão/ })
  await node.click()
  await expect(node).toHaveAttribute('aria-checked', 'true')
  await expect(page.locator('.hex-panel-title')).toHaveText('Emissão')
  await page.getByRole('link', { name: 'Abrir ficha completa' }).click()
  await expect(page).toHaveURL(/#\/enciclopedia\/emissao/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Emissão')
  await expect(page.getByText('Interpretação de fãs').first()).toBeVisible()
  await expect(page.locator('.characters > .ref-list').getByText('Razor')).toHaveCount(0) // never a main reference
  await page.getByText('Classificação incerta').click()
  await expect(page.locator('.ref-uncertain').getByText('Razor')).toBeVisible()
})

test('2. porcentagem inválida (150) mostra erro, move o foco e não avança', async ({ page }) => {
  await startTest(page)
  const energia = page.getByLabel(/^Energia/)
  await energia.fill('150')
  await page.getByRole('button', { name: 'Ver resultado' }).click()
  await expect(page).toHaveURL(/#\/teste/)
  await expect(page.getByRole('alert')).toHaveText('O valor deve estar entre 0 e 100.')
  await expect(energia).toBeFocused()
  await expect(energia).toHaveAttribute('aria-invalid', 'true')
  const describedBy = await energia.getAttribute('aria-describedby')
  await expect(page.locator(`#${describedBy}`)).toHaveText('O valor deve estar entre 0 e 100.')
})

test('3. fluxo com "Pular" porcentagens', async ({ page }) => {
  await startTest(page, { type: 'ENFP', identity: null })
  await page.getByRole('button', { name: 'Pular' }).click()
  await expect(page).toHaveURL(/#\/resultado\/ENFP$/)
  await expect(page.getByText('Visualização padrão')).toBeVisible()
})

test('4. navegação completa somente por teclado', async ({ page }) => {
  await page.goto('/#/teste')
  // reach the type options: Tab until the first type button, then move with arrows and select with Enter/Space
  const intj = page.getByRole('button', { name: 'INTJ', exact: true })
  for (let i = 0; i < 30 && !(await intj.evaluate((el) => el === document.activeElement)); i++) await page.keyboard.press('Tab')
  await expect(intj).toBeFocused()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('button', { name: 'INTP', exact: true })).toBeFocused()
  await page.keyboard.press('ArrowLeft')
  await page.keyboard.press('Enter')
  await expect(intj).toHaveAttribute('aria-pressed', 'true')
  const cont = page.getByRole('button', { name: 'Continuar' })
  for (let i = 0; i < 40 && !(await cont.evaluate((el) => el === document.activeElement)); i++) await page.keyboard.press('Tab')
  await page.keyboard.press('Enter')
  await expect(page.getByRole('heading', { name: /Quais são as porcentagens/ })).toBeFocused()
  await expect(page.getByRole('status')).toContainText('Etapa 2 de 3')
  await page.keyboard.press('Tab')
  await page.keyboard.type('60')
  const skip = page.getByRole('button', { name: 'Pular' })
  for (let i = 0; i < 30 && !(await skip.evaluate((el) => el === document.activeElement)); i++) await page.keyboard.press('Tab')
  await page.keyboard.press('Space')
  await expect(page).toHaveURL(/#\/resultado\/INTJ$/)

  // hexagon: single tab stop, arrows move between adjacent categories, Space/Enter keep selection
  const nodes = page.getByRole('radio')
  const checked = page.locator('.hex [role=radio][aria-checked=true]')
  await expect(nodes).toHaveCount(6)
  await expect(page.locator('.hex [role=radio][tabindex="0"]')).toHaveCount(1)
  await checked.focus()
  const before = await checked.getAttribute('aria-label')
  await page.keyboard.press('ArrowRight')
  const after = await page.locator('.hex [role=radio][aria-checked=true]').getAttribute('aria-label')
  expect(after).not.toBe(before)
  expect(after).toMatch(/Selecionada/)
  await page.keyboard.press('ArrowLeft')
  await expect(page.locator('.hex [role=radio][aria-checked=true]')).toHaveAttribute('aria-label', before)
  await page.keyboard.press('Enter')
  await expect(page.locator('.hex [role=radio][aria-checked=true]')).toHaveCount(1)
  // focus indicator is visible on the focused node
  const outline = await page.evaluate(() => getComputedStyle(document.activeElement).outlineStyle)
  expect(outline).not.toBe('none')
})

test('5. URL compartilhada restaura o mesmo resultado após recarregar', async ({ page }) => {
  await page.goto('/#/resultado/ENFJ-T?d=62,71,,55,70')
  const title = await page.getByRole('heading', { level: 1 }).textContent()
  const meters = await page.locator('.meters').innerText()
  await page.reload()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(title)
  expect(await page.locator('.meters').innerText()).toBe(meters)
  expect(meters).toContain('62%')
  // opening the same URL in a fresh page (new "visitor") gives the same result
  const other = await page.context().newPage()
  await other.goto(page.url())
  await expect(other.getByRole('heading', { level: 1 })).toHaveText(title)
})

test('layout: sem rolagem horizontal e rótulos do hexágono não cortados', async ({ page }) => {
  await page.goto('/#/resultado/INFJ-A?d=62,71,38,55,70')
  await page.locator('.hex').scrollIntoViewIfNeeded()
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  expect(overflow).toBeLessThanOrEqual(0)
  const vw = page.viewportSize().width
  const labels = page.locator('.hex-node-label')
  for (let i = 0; i < await labels.count(); i++) {
    const box = await labels.nth(i).boundingBox()
    expect(box.x, `label ${i} left`).toBeGreaterThanOrEqual(0)
    expect(box.x + box.width, `label ${i} right`).toBeLessThanOrEqual(vw)
    const clipped = await labels.nth(i).evaluate((el) => el.scrollWidth > el.clientWidth + 1)
    expect(clipped).toBe(false)
  }
  for (const route of ['/#/', '/#/teste', '/#/enciclopedia', '/#/enciclopedia/conjuracao']) {
    await page.goto(route)
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), route).toBeLessThanOrEqual(0)
  }
})
