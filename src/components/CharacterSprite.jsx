import PixelSprite from './PixelSprite.jsx'
import { getSprite } from '../sprites/index.js'

// 48x48 character sprite (integer scale). Shows a placeholder when the id is unknown.
export default function CharacterSprite({ spriteId, scale = 3, label }) {
  const sprite = getSprite(spriteId)
  if (!sprite) return <div className="char-missing" aria-hidden="true">?</div>
  return <PixelSprite sprite={sprite} scale={scale} label={label} className="char-sprite" />
}
