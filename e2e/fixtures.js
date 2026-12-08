import { test as base, expect } from '@playwright/test'

// Every request that is not the local preview server is aborted and recorded; tests assert none happened.
export const test = base.extend({
  external: async ({ context }, use) => {
    const blocked = []
    await context.route(/^(?!http:\/\/127\.0\.0\.1:4173)/, (route) => {
      const url = route.request().url()
      if (url.startsWith('data:') || url.startsWith('blob:') || url.startsWith('about:')) return route.continue()
      blocked.push(url)
      return route.abort()
    })
    await use(blocked)
  },
})
export { expect }

export async function startTest(page, { type = 'INTJ', identity = 'A' } = {}) {
  await page.goto('/#/teste')
  await page.getByRole('button', { name: type, exact: true }).click()
  if (identity) await page.getByRole('button', { name: new RegExp(`^-${identity}`) }).click()
  await page.getByRole('button', { name: 'Continuar' }).click()
}
