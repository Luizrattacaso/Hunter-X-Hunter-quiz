// Registry: every file in ./original (except those starting with "_") is a sprite,
// addressed by its file name without ".js" (e.g. "reforco_r1").
const modules = import.meta.glob('./original/[!_]*.js', { eager: true })

export const SPRITES = Object.fromEntries(
  Object.entries(modules).map(([path, m]) => [path.replace('./original/', '').replace('.js', ''), m])
)

export const getSprite = (id) => SPRITES[id] ?? null
