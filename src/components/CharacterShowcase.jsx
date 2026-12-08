import { characters } from '../content/nenContent.js'
import { NEN_BY_KEY } from '../data/nenTypes.js'
import CharacterCard from './CharacterCard.jsx'

// Reference characters (names from the source material, text only) + the project's original figures.
export default function CharacterShowcase({ nenId, headingLevel = 3 }) {
  const t = NEN_BY_KEY[nenId]
  const list = characters[nenId] ?? []
  const H = `h${headingLevel}`
  return (
    <div className="characters">
      <H className="subhead">Personagens de referência</H>
      <ul className="ref-names">
        {t.references.map((n) => <li key={n}>{n}</li>)}
      </ul>
      <p className="muted small">
        Nomes citados apenas como referência da obra. Os sprites abaixo são figuras originais deste projeto
        e não representam esses personagens.
      </p>
      {list.length === 0 ? (
        <p className="muted">Em breve.</p>
      ) : (
        <ul className="char-list">
          {list.map((c) => <CharacterCard key={c.name} character={c} />)}
        </ul>
      )}
    </div>
  )
}
