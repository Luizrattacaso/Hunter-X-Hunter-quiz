# Sprites

All sprites are **original**, invented for this project, and defined as text grids in code. No `.png`/`.gif` files are used for characters or icons. Do not copy, trace or imitate existing anime/manga characters, fan art or sprite sheets.

## Grid format

Each file in `src/sprites/original/` exports:

```js
export const palette = { O: '#1a1420', S: '#f0c8a0', _: null }
export const frames = [
  [ '______OOOOOO______', /* ...rows of equal width... */ ],   // frame 1
  [ /* optional frame 2 (idle bob: same art shifted 1px down) */ ],
]
```

- One character = one string per row, one character per pixel.
- `_` is always transparent. Every other character must be a key in `palette`.
- All rows (in all frames) have the same length; all frames have the same height.
- Sizes: **32×32** for icons (`icon_*.js`), **48×48** for character cards.
- Display at integer scales only (icons 2×, characters 3×), `image-rendering: pixelated`.

## Palette rules

- At most **16 colors** per sprite (plus the shared UI palette in `src/sprites/palette.js`).
- 1px dark outline `#1a1420` (`O`).
- Three tones per main color: base, shade, highlight.
- Hard pixels only, no anti-aliasing.
- Silhouette first: it must read as a black shape at 32px. Head about 2:1 vs. body; idle animation bobs by 1px.

`validateSprite(frames, palette)` in `palette.js` checks these rules; the tests run it on every sprite.

## Add a new sprite

1. Create `src/sprites/original/my_sprite.js` exporting `palette` and `frames`. The file name (without `.js`) is its id. Files starting with `_` are helpers, not sprites.
2. Reference the id: for a character, add `{ name, note, original: true, sprite: 'my_sprite' }` under its type in `src/content/nenContent.js` (`characters`); for a type icon, set `icon` in `types`.
3. Run `npm test`.

## Replace a placeholder with a real design

The placeholder characters re-export one shared figure (`_figure_base.js`) and only differ in palette. To make a real design, open e.g. `reforco_r1.js`, delete the `export { frames } ...` line, write your own `export const frames = [...]`, and adjust the palette. Update the `name`/`note` in `nenContent.js` and drop `original: true` if you no longer want the tag.
