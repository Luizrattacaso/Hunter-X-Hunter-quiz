import PixelSprite from './PixelSprite.jsx'
import { getSprite } from '../sprites/index.js'
import { types } from '../content/nenContent.js'
import { NEN_BY_KEY } from '../data/nenTypes.js'

// 32x32 pixel icon of a category (integer scale only). Falls back to the kanji.
// `decorative` hides it from assistive tech when the name is already next to it.
export default function NenTypeIcon({ nenId, scale = 2, decorative = false, className = '' }) {
  const info = types[nenId]
  const sprite = info && getSprite(info.icon)
  if (!sprite) {
    return <span className={`kanji ${className}`} aria-hidden="true">{NEN_BY_KEY[nenId]?.kanji}</span>
  }
  return (
    <PixelSprite
      sprite={sprite}
      scale={scale}
      animate={false}
      className={className}
      label={decorative ? undefined : `Ícone de ${info.label}`}
    />
  )
}
