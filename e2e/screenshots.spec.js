import { test, expect } from './fixtures.js'

// Visual review captures (one per main screen and viewport) written to e2e/screenshots/.
const SCREENS = {
  landing: '/#/',
  teste: '/#/teste',
  resultado: '/#/resultado/INTJ-A?d=62,71,38,55,70',
  enciclopedia: '/#/enciclopedia',
  ficha: '/#/enciclopedia/conjuracao',
  'ficha-emissao': '/#/enciclopedia/emissao',
}
for (const [name, url] of Object.entries(SCREENS)) {
  test(`captura ${name}`, async ({ page, external }, info) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto(url)
    await page.waitForTimeout(250)
    await page.screenshot({ path: `e2e/screenshots/${name}-${info.project.name}.png`, fullPage: true })
    expect(external).toEqual([])
  })
}
