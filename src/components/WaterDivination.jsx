import { useId } from 'react'
import { NEN_BY_KEY } from '../data/nenTypes.js'
import { nenVars } from '../lib/nenStyle.js'

// Illustrative glass of water for the water divination test, one variant per category.
// It is an explanatory diagram, not a measurement. The leaf floats in every variant.
const GLASS = 'M26 20 L94 20 L86 128 Q85.5 136 78 136 L42 136 Q34.5 136 34 128 Z'
const BASE_WATER = '#5f8fb0'

function surfaceY(nenId) {
  return nenId === 'reforco' ? 42 : 68
}

function Variant({ nenId, id }) {
  const y = surfaceY(nenId)
  switch (nenId) {
    case 'reforco':
      return (
        <>
          <rect x="0" y={y} width="120" height="120" fill="var(--nen)" opacity=".55" />
          <line x1="22" x2="98" y1="68" y2="68" stroke="var(--text)" strokeWidth="1" strokeDasharray="3 3" opacity=".7" />
          <path className="wd-rise" d="M104 66 L104 46 M99 51 L104 46 L109 51" stroke="var(--nen-accent)" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        </>
      )
    case 'transformacao':
      return (
        <>
          <rect x="0" y={y} width="120" height="120" fill={BASE_WATER} opacity=".5" />
          <rect x="0" y={y} width="120" height="120" fill="var(--nen)" opacity=".35" />
          <path className="wd-wave" d="M30 92 q8 -8 16 0 t16 0 t16 0" stroke="var(--nen-accent)" strokeWidth="1.6" fill="none" />
          <path className="wd-wave wd-wave--b" d="M32 108 q8 -8 16 0 t16 0 t16 0" stroke="var(--nen-accent)" strokeWidth="1.2" fill="none" opacity=".7" />
        </>
      )
    case 'conjuracao':
      return (
        <>
          <rect x="0" y={y} width="120" height="120" fill={BASE_WATER} opacity=".5" />
          <g fill="var(--nen)" stroke="var(--bg)" strokeWidth=".6">
            <path d="M44 124 l5 -9 l6 9 z" />
            <path d="M62 126 l4 -7 l5 7 z" />
            <path d="M74 122 l4 -8 l5 8 z" />
            <rect className="wd-float" x="50" y="92" width="5" height="5" transform="rotate(20 52 94)" />
            <rect className="wd-float wd-float--b" x="70" y="100" width="4" height="4" transform="rotate(-15 72 102)" />
            <rect className="wd-float" x="42" y="108" width="3.5" height="3.5" />
          </g>
        </>
      )
    case 'emissao':
      return (
        <>
          <defs>
            <linearGradient id={`${id}-g`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--nen)" />
              <stop offset="1" stopColor={BASE_WATER} />
            </linearGradient>
          </defs>
          <rect x="0" y={y} width="120" height="120" fill={`url(#${id}-g)`} opacity=".7" />
        </>
      )
    case 'manipulacao':
      return (
        <>
          <rect x="0" y={y} width="120" height="120" fill={BASE_WATER} opacity=".5" />
          <path className="wd-orbit" d="M44 92 A18 10 0 0 1 80 92" stroke="var(--nen)" strokeWidth="1.6" fill="none" strokeDasharray="3 3" />
          <path d="M80 92 l-1 -6 M80 92 l-6 -2" stroke="var(--nen)" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        </>
      )
    default: // especializacao
      return (
        <>
          <rect x="0" y={y} width="120" height="120" fill={BASE_WATER} opacity=".5" />
          <rect x="0" y={y} width="120" height="120" fill="var(--nen)" opacity=".3" />
          <text x="60" y="112" textAnchor="middle" fontSize="30" fontWeight="700" fill="var(--nen-accent)" fontFamily="var(--font-display)">?</text>
        </>
      )
  }
}

export default function WaterDivination({ nenId, size = 'md', showCaption = true }) {
  const t = NEN_BY_KEY[nenId]
  const id = useId().replace(/:/g, '')
  const y = surfaceY(nenId)
  const desc = `Copo de água ilustrativo. Resultado de ${t.namePt}: ${t.water.effect}`
  const leafX = nenId === 'manipulacao' ? 64 : 56

  return (
    <figure className={`wd wd--${size}`} style={nenVars(nenId)}>
      <svg viewBox="0 0 120 150" role="img" aria-label={desc}>
        <defs>
          <clipPath id={`${id}-c`}><path d={GLASS} /></clipPath>
        </defs>
        <g clipPath={`url(#${id}-c)`}>
          <Variant nenId={nenId} id={id} />
        </g>
        {/* leaf */}
        <g transform={`translate(${leafX} ${y - 4})`}>
          <g className={nenId === 'manipulacao' ? 'wd-leaf wd-leaf--move' : 'wd-leaf'}>
            <path d="M0 4 Q8 -8 20 0 Q10 10 0 4 Z" fill="#6bbf6b" stroke="#1a1420" strokeWidth="1" strokeLinejoin="round" />
            <path d="M2 4 L16 0" stroke="#1a1420" strokeWidth=".8" />
          </g>
        </g>
        <path d={GLASS} fill="rgba(255,255,255,.06)" stroke="var(--text-2)" strokeWidth="2" strokeLinejoin="round" />
        <line x1="30" x2="90" y1="20" y2="20" stroke="var(--text-2)" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      {showCaption && <figcaption className="wd-caption">{t.water.effect}</figcaption>}
    </figure>
  )
}
