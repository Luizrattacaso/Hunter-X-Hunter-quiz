// Pure helpers that turn a text grid + palette into pixels. No React here.

// List of filled cells: [{ x, y, color }]. '_' and null palette entries are transparent.
export function spriteRects(grid, palette) {
  const rects = []
  grid.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const color = palette[row[x]]
      if (color) rects.push({ x, y, color })
    }
  })
  return rects
}

// Draws the grid on a canvas at an integer scale. Hard pixels only.
export function renderPixelSprite(canvas, grid, palette, scale = 2) {
  if (!Number.isInteger(scale) || scale < 1) throw new Error('scale must be a positive integer')
  const ctx = canvas.getContext('2d')
  canvas.width = (grid[0]?.length ?? 0) * scale
  canvas.height = grid.length * scale
  ctx.imageSmoothingEnabled = false
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  for (const { x, y, color } of spriteRects(grid, palette)) {
    ctx.fillStyle = color
    ctx.fillRect(x * scale, y * scale, scale, scale)
  }
}
