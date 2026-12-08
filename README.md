# Nen Test (water analysis)

A Hunter x Hunter–inspired quiz: paste a 16Personalities result link (or pick a type manually) and see the matching Nen type with a domain hexagon. Runs entirely in the browser — no backend, no external calls. The app only reads the *text* of the pasted URL.

## Run

```bash
npm install
npm run dev      # development server
npm run build    # static output in dist/
npm test         # Vitest unit tests
npm run test:e2e # Playwright (builds, serves locally, 375/768/1440 px, no external requests)
```

## Deploy to Vercel

1. Push the project to a Git repository and import it in Vercel (or run `npx vercel`).
2. Framework preset: **Vite**. Build command: `vite build` (`npm run build`). Output directory: `dist`.

## Estrutura (redesign)

- Rotas por hash (sem dependência): `#/`, `#/teste`, `#/resultado/ENFJ-T?d=62,71,38,55,70`, `#/enciclopedia[/chave]` (`src/lib/router.js`).
- `src/data/nenTypes.js`: fonte única das 6 categorias (conteúdo, cores, registro).
- `src/lib/percentages.js`: dimensões do 16Personalities, validação (0–100) e serialização.
- `src/lib/affinity.js`: único módulo "dimensão → influência visual" (pesos em `DIMENSION_WEIGHTS`, proposta ajustável). As porcentagens só mudam a apresentação; o tipo oficial vem sempre de `scoring.js`.
- Leitura automática do link: **não implementada** (o 16Personalities não libera CORS para o navegador e o app não tem backend; scraping violaria os termos). Entrada manual apenas.
- Tokens: `src/styles/tokens.css`.

## Where to adjust things

- **MBTI → Nen matrix:** `src/data/mbtiMatrix.js` (working proposal, plus the `FALLBACK` map).
- **Scoring weights (60 per row, ±10 trait bonus):** `src/lib/scoring.js`.
- **Characters and type icons:** `src/content/nenContent.js` (original placeholders; see `README-sprites.md`). Empty lists show "Coming soon".
- **Nen type names/order:** `src/data/nenTypes.js` (order = hexagon vertex order).

## Open points

1. **Conjuration:** the matrix row originally labelled "Materialization" is stored under `conjuracao` to match `nenTypes.js`. Please confirm that is the intended mapping.
2. **INFP** is in no matrix row; it uses a fallback (→ Emission) and the result shows a warning.
3. **Characters** are original placeholder figures with a shared placeholder sprite, to be replaced with real designs.

## Catálogo de personagens e sprites

- `src/data/nenCharacters.js`: catálogo em texto, com `confidence` (confirmado-mangá, quadro-togashi, interpretacao-fa, incerto) e fonte. Personagens `incerto` nunca são referência principal.
- Sprites: um por categoria (`src/sprites/original/*_?1.js`), gerados por `scripts/gen_sprites.py` e mantidos como grades de texto.
- Capturas de revisão: `e2e/screenshots/` (geradas por `npm run test:e2e`).
