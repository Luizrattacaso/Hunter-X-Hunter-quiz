import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { contrast } from './contrast.js'

// Reads the real CSS tokens so the test fails when someone changes them.
const tokens = readFileSync(new URL('../styles/tokens.css', import.meta.url), 'utf8')
const css = readFileSync(new URL('../styles/components.css', import.meta.url), 'utf8')
const tok = (name) => new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})`).exec(tokens)?.[1]
const rule = (selector) => css.split('\n').join(' ').match(new RegExp(`${selector.replace(/[.:]/g, '\\$&')}[^{]*\\{[^}]*\\}`))?.[0] ?? ''

describe('WCAG contrast of shared tokens', () => {
  const bg = tok('bg'), bg2 = tok('bg-2'), surface = tok('surface')
  it('body and secondary text >= 4.5:1 on every surface', () => {
    for (const fg of ['text', 'text-2', 'text-3']) for (const s of [bg, bg2, surface, tok('surface-2')]) {
      expect(contrast(tok(fg), s), `${fg} on ${s}`).toBeGreaterThanOrEqual(4.5)
    }
  })
  it('feedback colours >= 4.5:1', () => {
    expect(contrast(tok('danger'), bg)).toBeGreaterThanOrEqual(4.5)
    expect(contrast(tok('ok'), bg)).toBeGreaterThanOrEqual(4.5)
  })
  it('control boundaries (inputs, options, buttons) >= 3:1 (WCAG 1.4.11)', () => {
    for (const s of [bg, bg2, surface]) expect(contrast(tok('border-ui'), s)).toBeGreaterThanOrEqual(3)
  })
  it('focus indicator >= 3:1 on every surface', () => {
    for (const s of [bg, bg2, surface]) expect(contrast(tok('focus'), s)).toBeGreaterThanOrEqual(3)
  })
})

describe('disabled states (buttons, inputs, options, labels)', () => {
  const fg = tok('disabled-fg'), bgDis = tok('disabled-bg')
  it('disabled text stays >= 4.5:1, so no WCAG 1.4.3 exemption is needed', () => {
    expect(contrast(fg, bgDis)).toBeGreaterThanOrEqual(4.5)
  })
  it('disabled boundary stays >= 3:1 against the page', () => {
    expect(contrast(tok('border-ui'), tok('bg'))).toBeGreaterThanOrEqual(3)
  })
  it('CSS styles disabled controls with the tokens, not with opacity', () => {
    for (const sel of ['.btn:disabled', '.input:disabled', '.option:disabled']) {
      const r = rule(sel)
      expect(r, sel).toContain('var(--disabled-fg)')
      expect(r, sel).toContain('var(--disabled-bg)')
      expect(r, sel).not.toMatch(/opacity/)
    }
  })
})
