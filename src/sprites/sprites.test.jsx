import { describe, it, expect } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { SPRITES } from './index.js'
import { validateSprite } from './palette.js'
import { spriteRects } from './renderPixelSprite.js'
import { characters, types } from '../content/nenContent.js'
import ResultCard from '../components/ResultCard.jsx'
import { calculateProfile } from '../lib/scoring.js'

describe('sprite grids', () => {
  const entries = Object.entries(SPRITES)
  it('registry is not empty', () => expect(entries.length).toBe(18))

  it.each(entries)('%s: equal row lengths, only palette keys, <=16 colors', (id, s) => {
    expect(validateSprite(s.frames, s.palette)).toEqual([])
  })

  it('sizes: icons 32x32, characters 48x48', () => {
    for (const [id, s] of entries) {
      const size = id.startsWith('icon_') ? 32 : 48
      for (const f of s.frames) { expect(f.length).toBe(size); expect(f[0].length).toBe(size) }
    }
  })

  it('every sprite id used in content exists', () => {
    const ids = [...Object.values(characters).flat().map((c) => c.sprite), ...Object.values(types).map((t) => t.icon)]
    for (const id of ids) expect(SPRITES[id], id).toBeDefined()
  })
})

describe('renderPixelSprite helpers', () => {
  it('counts filled cells for a known grid', () => {
    const rects = spriteRects(['AB_', '_A_', '__B'], { A: '#111111', B: '#222222', _: null })
    expect(rects).toHaveLength(4)
  })
})

describe('app output', () => {
  it('renders characters as canvas, never <img>', () => {
    const html = renderToStaticMarkup(<ResultCard type="ENFJ" identity="T" profile={calculateProfile('ENFJ', 'T')} />)
    expect(html).not.toMatch(/<img/i)
    expect(html).toContain('<canvas')
    expect(html).toContain('Figura original S1')
  })
})

describe('result with 16Personalities percentages', () => {
  const profile = calculateProfile('INTJ', 'A')

  it('without percentages shows the default hexagon, no meters, and the same official type', () => {
    const html = renderToStaticMarkup(<ResultCard type="INTJ" identity="A" profile={profile} />)
    expect(html).toContain('Visualização padrão')
    expect(html).not.toContain('class="meters"')
    expect(html).toContain('<h1 class="result-title">Materialização</h1>')
  })

  it('with percentages shows only the provided values and keeps the official type', () => {
    const plain = renderToStaticMarkup(<ResultCard type="INTJ" identity="A" profile={profile} />)
    const html = renderToStaticMarkup(<ResultCard type="INTJ" identity="A" profile={profile} values={[62, 71, null, 55, 70]} />)
    expect(html).toContain('class="meters"')
    expect(html).toContain('62%')
    expect(html).toContain('Introvertido')
    expect(html).toContain('Intuitivo')
    expect(html).not.toContain('Pensativo')
    const title = (h) => /<h1 class="result-title">([^<]+)</.exec(h)[1]
    expect(title(html)).toBe(title(plain))
  })
})
