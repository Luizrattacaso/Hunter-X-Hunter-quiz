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
  it('registry is not empty', () => expect(entries.length).toBe(12))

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

describe('six category figures', () => {
  const figs = Object.entries(SPRITES).filter(([id]) => !id.startsWith('icon_'))
  const mask = (s) => s.frames[0].map((r) => [...r].map((ch) => (ch === '_' ? 0 : 1)))
  const diff = (a, b) => a.flat().reduce((n, v, i) => n + (v !== b.flat()[i] ? 1 : 0), 0)

  it('has exactly one figure per category', () => {
    expect(figs.map(([id]) => id.split('_')[0]).sort()).toEqual(['conjuracao', 'emissao', 'especializacao', 'manipulacao', 'reforco', 'transformacao'])
  })

  it('silhouettes differ pairwise by at least 10% of the figure area', () => {
    for (let i = 0; i < figs.length; i++) {
      for (let j = i + 1; j < figs.length; j++) {
        const [ia, a] = figs[i], [ib, b] = figs[j]
        const area = Math.max(mask(a).flat().filter(Boolean).length, mask(b).flat().filter(Boolean).length)
        expect(diff(mask(a), mask(b)) / area, `${ia} vs ${ib}`).toBeGreaterThan(0.1)
      }
    }
  })

  it.each(figs)('%s: 1px outline, three tones per colour, idle frame is the first shifted by 1px', (id, s) => {
    expect(s.palette.O).toBe('#1a1420')
    const grid = s.frames[0]
    // every filled non-outline pixel touching empty space on 4 sides is separated by an outline pixel
    grid.forEach((row, y) => [...row].forEach((ch, x) => {
      if (ch === '_' || ch === 'O') return
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const n = grid[y + dy]?.[x + dx]
        expect(n, `${id} ${x},${y}`).not.toBe('_')
        expect(n).toBeDefined()
      }
    }))
    for (const fam of ['SDL', 'HIJ', 'TUV', 'PQR', 'FGK']) {
      const present = [...fam].filter((k) => k in s.palette)
      expect(present.length === 0 || present.length === 3, `${id} ${fam}`).toBe(true)
    }
    expect(s.frames[1].slice(1)).toEqual(s.frames[0].slice(0, -1))
  })
})

describe('renderPixelSprite helpers', () => {
  it('counts filled cells for a known grid', () => {
    const rects = spriteRects(['AB_', '_A_', '__B'], { A: '#111111', B: '#222222', _: null })
    expect(rects).toHaveLength(4)
  })
})

describe('app output', () => {
  it('renders original figures as canvas and catalogue characters as PNG <img class="sprite">', () => {
    const html = renderToStaticMarkup(<ResultCard type="ENFJ" identity="T" profile={calculateProfile('ENFJ', 'T')} />)
    expect(html).toMatch(/<img class="sprite"/)
    expect(html).toContain('<canvas')
    expect(html).toContain('Figura original S1')
    expect(html).toContain('Perfil comportamental segundo a teoria de Hisoka')
  })
})

describe('result with 16Personalities percentages', () => {
  const profile = calculateProfile('INTJ', 'A')

  it('without percentages shows the default hexagon, no meters, and the same official type', () => {
    const html = renderToStaticMarkup(<ResultCard type="INTJ" identity="A" profile={profile} />)
    expect(html).toContain('Visualização padrão')
    expect(html).not.toContain('class="meters"')
    expect(html).toContain('<h1 class="result-title">Manipulação (Puro)</h1>')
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
