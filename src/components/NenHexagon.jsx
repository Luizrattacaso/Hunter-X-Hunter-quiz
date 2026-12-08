import { useMemo, useRef, useState } from 'react'
import { NEN_TYPES, NEN_BY_KEY, formatRegistry } from '../data/nenTypes.js'
import { nenVars } from '../lib/nenStyle.js'
import NenTypeIcon from './NenTypeIcon.jsx'
import CharacterSprite from './CharacterSprite.jsx'
import { hasSprite } from '../data/characterSprites.js'
import { leadCharacter, mainReferences, CONFIDENCE } from '../data/nenCharacters.js'
import { formatPct } from '../lib/affinity.js'

// Geometry in a 100 x 110 box; HTML nodes are positioned with the same coordinates in %.
const W = 100
const H = 110
const CX = 50
const CY = 52
const R = 30 // leaves room outside the ring for the character sprites
const SPRITE_SIDE = ['top', 'right', 'right', 'bottom', 'left', 'left']
const angleOf = (i) => ((-90 + 60 * i) * Math.PI) / 180
const vertex = (i, r = R) => [CX + r * Math.cos(angleOf(i)), CY + r * Math.sin(angleOf(i))]
const pts = (list) => list.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' ')

const ROLE_TEXT = {
  primary: 'Predominante',
  secondary: 'Inclinação do seu perfil',
  neighbor: 'Vizinha da predominante',
  distant: 'Afastada do seu perfil',
  latent: 'Latente (0%)',
}
const roleText = (role) => ROLE_TEXT[role] ?? ''

// Original Nen emblem: ring, small hexagon and six ticks (animated slowly via CSS).
function NenSymbol() {
  return (
    <g className="hex-symbol">
      <circle cx={CX} cy={CY} r="13" />
      <polygon points={pts(NEN_TYPES.map((_, i) => vertex(i, 5.5)))} />
      <circle cx={CX} cy={CY} r="1.4" className="hex-symbol-core" />
      {NEN_TYPES.map((_, i) => {
        const [x1, y1] = vertex(i, 7.5)
        const [x2, y2] = vertex(i, 10.5)
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />
      })}
    </g>
  )
}

/**
 * Interactive affinity hexagon.
 * visuals: output of computeAffinityVisuals (size/glow/intensity per category).
 * focusId: category highlighted by default (the result's primary, or the page's category).
 * Hover (mouse) previews, click/tap/keyboard selects. Others dim slightly.
 */
export default function NenHexagon({ visuals, focusId = null, showPanel = true, ariaLabel, panelNote, showCharacters = true }) {
  const [selected, setSelected] = useState(null)
  const nodeRefs = useRef({})
  const [hovered, setHovered] = useState(null)
  const active = hovered ?? selected ?? focusId
  const activeType = active ? NEN_BY_KEY[active] : null
  const activeItem = active ? visuals.byId[active] : null

  const outline = useMemo(() => NEN_TYPES.map((_, i) => vertex(i)), [])
  const inner = useMemo(() => NEN_TYPES.map((_, i) => vertex(i, R * 0.5)), [])
  const dataPts = NEN_TYPES.map((t, i) => vertex(i, R * visuals.byId[t.key].intensity))
  const primaryColor = visuals.primary ? NEN_BY_KEY[visuals.primary].color : '#a3a7b0'

  // Roving tabindex: a single tab stop (the selected node, else the default focus, else the first).
  const tabStop = selected ?? focusId ?? NEN_TYPES[0].key
  const moveTo = (index) => {
    const key = NEN_TYPES[(index + NEN_TYPES.length) % NEN_TYPES.length].key
    setSelected(key)
    nodeRefs.current[key]?.focus()
  }
  // Arrows walk the ring (adjacent categories); Home/End jump to the ends.
  const onKeyDown = (e, i) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
    if (step) { e.preventDefault(); moveTo(i + step) }
    else if (e.key === 'Home') { e.preventDefault(); moveTo(0) }
    else if (e.key === 'End') { e.preventDefault(); moveTo(NEN_TYPES.length - 1) }
  }

  const leads = useMemo(() => Object.fromEntries(NEN_TYPES.map((t) => [t.key, leadCharacter(t.key, hasSprite)])), [])

  const edges = []
  NEN_TYPES.forEach((a, i) => {
    const j = (i + 1) % NEN_TYPES.length
    edges.push([a.key, NEN_TYPES[j].key, i, j])
  })

  return (
    <div className="hex-wrap">
      <div className="hex" style={active ? nenVars(active) : undefined} role="radiogroup" aria-label="Categorias de Nen. Use as setas para navegar entre categorias adjacentes.">
        <svg className="hex-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel} preserveAspectRatio="xMidYMid meet">
          <polygon className="hex-outline" points={pts(outline)} />
          <polygon className="hex-inner" points={pts(inner)} />
          {outline.map(([x, y], i) => <line key={i} className="hex-spoke" x1={CX} y1={CY} x2={x} y2={y} />)}

          {/* neighbour links, thicker where both categories are strong */}
          {edges.map(([a, b, i, j]) => {
            const s = visuals.link(a, b)
            const on = active && (a === active || b === active)
            return (
              <line
                key={a + b}
                className={`hex-link${on ? ' is-on' : ''}`}
                x1={outline[i][0]} y1={outline[i][1]} x2={outline[j][0]} y2={outline[j][1]}
                style={{ strokeWidth: 0.4 + s * 1.2, opacity: on ? 1 : 0.35 + s * 0.35 }}
              />
            )
          })}
          {/* links from the active category to every other one */}
          {active && NEN_TYPES.map((t, i) => {
            if (t.key === active) return null
            const ai = NEN_TYPES.findIndex((x) => x.key === active)
            const s = visuals.link(active, t.key)
            return (
              <line
                key={t.key}
                className="hex-link is-on is-ray"
                x1={outline[ai][0]} y1={outline[ai][1]} x2={outline[i][0]} y2={outline[i][1]}
                style={{ strokeWidth: 0.25 + s * 1.1, opacity: 0.2 + s * 0.6 }}
              />
            )
          })}

          <polygon className="hex-data" points={pts(dataPts)} style={{ fill: primaryColor, stroke: primaryColor }} />
          <NenSymbol />
        </svg>

        {NEN_TYPES.map((t, i) => {
          const item = visuals.byId[t.key]
          const [x, y] = vertex(i)
          const isActive = active === t.key
          const dim = active && !isActive
          const isSelected = (selected ?? focusId) === t.key
          const lead = showCharacters ? leads[t.key] : null
          const label = `${t.namePt}: afinidade ${formatPct(item.official)}, ${roleText(item.role)}${lead ? `. Personagem de referência: ${lead.name}` : ''}`
          return (
            <button
              key={t.key}
              type="button"
              className={`hex-node${isActive ? ' is-active' : ''}${dim ? ' is-dim' : ''}${item.isPrimary ? ' is-primary' : ''}`}
              style={{
                ...nenVars(t.key),
                left: `${(x / W) * 100}%`,
                top: `${(y / H) * 100}%`,
                width: `${item.size}%`,
                '--glow': item.glow,
              }}
              ref={(el) => { nodeRefs.current[t.key] = el }}
              role="radio"
              aria-checked={isSelected}
              tabIndex={t.key === tabStop ? 0 : -1}
              aria-label={`${label}${isSelected ? '. Selecionada' : ''}`}
              onKeyDown={(e) => onKeyDown(e, i)}
              onPointerEnter={(e) => { if (e.pointerType === 'mouse') setHovered(t.key) }}
              onPointerLeave={(e) => { if (e.pointerType === 'mouse') setHovered(null) }}
              onClick={() => setSelected(t.key)}
            >
              <NenTypeIcon nenId={t.key} scale={2} decorative className="hex-icon" />
              {lead && (
                <span className={`hex-char hex-char--${SPRITE_SIDE[i]}`} aria-hidden="true">
                  <CharacterSprite character={lead} size="hex" active={isActive} decorative />
                  <span className="hex-char-tag">{lead.name}</span>
                </span>
              )}
              <span className="hex-node-label" aria-hidden="true">{isSelected && <span className="hex-check">✓</span>}{t.namePt}</span>
            </button>
          )
        })}
      </div>

      {showPanel && (
        <aside className="hex-panel" style={activeType ? nenVars(active) : undefined} aria-live="polite">
          {activeType ? (
            <>
              <p className="eyebrow">{formatRegistry(activeType.registry)} · {activeType.altPt}</p>
              <h3 className="hex-panel-title">{activeType.namePt}</h3>
              <p className="hex-panel-text">{activeType.summary}</p>
              <ul className="hex-panel-meta">
                <li>
                  <span className="meta-label">Afinidade</span>
                  <strong>{formatPct(activeItem.official)}</strong>
                </li>
                {visuals.active && (
                  <li>
                    <span className="meta-label">No seu perfil</span>
                    <strong>{roleText(activeItem.role)}</strong>
                  </li>
                )}
                {activeItem.isPrimary && <li><span className="meta-label">Posição</span><strong>Categoria predominante</strong></li>}
              </ul>
              {showCharacters && (
                <div className="hex-panel-chars">
                  <span className="meta-label">Personagens exemplares</span>
                  <ul className="char-chips">
                    {mainReferences(activeType.key).map((c) => (
                      <li key={c.id} className="char-chip" title={`${CONFIDENCE[c.confidence].label}`}>
                        <CharacterSprite character={c} size="chip" decorative />
                        <span className="char-chip-name">{c.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <a className="link-arrow" href={`#/enciclopedia/${activeType.key}`}>Abrir ficha completa</a>
            </>
          ) : (
            <p className="hex-panel-text">Toque ou passe o cursor sobre uma categoria para ver o resumo e as conexões.</p>
          )}
          {panelNote && <p className="muted small hex-panel-note">{panelNote}</p>}
        </aside>
      )}
    </div>
  )
}
