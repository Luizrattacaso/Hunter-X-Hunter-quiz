// Shared UI palette + palette rules. Sprite palettes live next to each grid.
export const OUTLINE = '#1a1420'
export const UI_PALETTE = {
  ink: OUTLINE,
  paper: '#101114',
  card: '#20232A',
  accent: '#f2f2f0',
  accentShade: '#a3a7b0',
  accentHighlight: '#ffffff',
}
export const MAX_COLORS = 16

// Checks a sprite: equal row lengths, only palette keys, max 16 colors.
// Returns a list of error strings (empty = valid).
export function validateSprite(frames, palette) {
  const errors = []
  const width = frames[0]?.[0]?.length
  const colors = Object.values(palette).filter(Boolean)
  if (new Set(colors).size > MAX_COLORS) errors.push(`more than ${MAX_COLORS} colors`)
  frames.forEach((grid, f) => {
    grid.forEach((row, y) => {
      if (row.length !== width) errors.push(`frame ${f} row ${y}: length ${row.length} != ${width}`)
      for (const ch of row) if (ch !== '_' && !(ch in palette)) errors.push(`frame ${f} row ${y}: unknown key "${ch}"`)
    })
    if (grid.length !== frames[0].length) errors.push(`frame ${f}: height differs from frame 0`)
  })
  return errors
}
