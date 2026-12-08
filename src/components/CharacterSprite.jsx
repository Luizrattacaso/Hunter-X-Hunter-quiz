import { spriteUrl } from '../data/characterSprites.js'

const initials = (name) => name.split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase()

/**
 * Pixel-art sprite of a catalogue character, or an elegant placeholder when there is none.
 * size: 'small' | 'medium' | 'large' (fixed box, image keeps its proportions).
 * decorative: hide from assistive tech when the name is already next to it.
 */
export default function CharacterSprite({ character, size = 'medium', active = false, decorative = false, className = '' }) {
  const url = spriteUrl(character.id)
  const cls = `csprite csprite--${size}${active ? ' is-active' : ''}${url ? '' : ' csprite--fallback'} ${className}`.trim()
  const a11y = decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': character.name }
  if (!url) return <span className={cls} {...a11y}><span className="csprite-initials">{initials(character.name)}</span></span>
  return (
    <span className={cls} {...a11y}>
      <img className="sprite" src={url} alt="" draggable="false" />
    </span>
  )
}
