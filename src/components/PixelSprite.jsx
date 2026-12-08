import { useEffect, useRef, useState } from 'react'
import { renderPixelSprite } from '../sprites/renderPixelSprite.js'

// Draws a sprite on a canvas; cycles frames (idle bob) when it has more than one.
export default function PixelSprite({ sprite, scale = 2, label, animate = true, className = '' }) {
  const ref = useRef(null)
  const [frame, setFrame] = useState(0)
  const count = sprite.frames.length

  useEffect(() => {
    if (!animate || count < 2) return undefined
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined
    const id = setInterval(() => setFrame((f) => (f + 1) % count), 500)
    return () => clearInterval(id)
  }, [animate, count])

  useEffect(() => {
    if (ref.current) renderPixelSprite(ref.current, sprite.frames[frame % count], sprite.palette, scale)
  }, [sprite, frame, scale, count])

  return (
    <canvas
      ref={ref}
      className={`pixel ${className}`.trim()}
      role={label ? 'img' : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
    />
  )
}
