import { characters } from '../content/nenContent.js'
import { NEN_BY_KEY } from '../data/nenTypes.js'
import { CONFIDENCE, SPRITE_STATUS, SPRITE_OK, mainReferences, uncertainReferences } from '../data/nenCharacters.js'
import { hasSprite } from '../data/characterSprites.js'
import CharacterSprite from './CharacterSprite.jsx'
import CharacterCard from './CharacterCard.jsx'

function ConfidenceTag({ value }) {
  const c = CONFIDENCE[value]
  return <span className={`conf conf--${value === 'confirmado-mangá' ? 'manga' : value === 'quadro-togashi' ? 'autor' : value === 'interpretacao-fa' ? 'fa' : 'incerto'}`}>{c.label}</span>
}

// Reference characters (text catalogue, with classification confidence) + the project's original figures.
export default function CharacterShowcase({ nenId, headingLevel = 3 }) {
  const t = NEN_BY_KEY[nenId]
  const main = mainReferences(nenId)
  const uncertain = uncertainReferences(nenId)
  const list = characters[nenId] ?? []
  const H = `h${headingLevel}`
  return (
    <div className="characters">
      <H className="sr-only">Personagens de referência</H>
      <ul className="ref-list">
        {main.map((c) => (
          <li key={c.id} className="ref-item">
            <div className="ref-head">
              <div className="ref-head-id">
                <CharacterSprite character={c} size="small" decorative />
                <strong className="ref-name">{c.name}</strong>
              </div>
              <ConfidenceTag value={c.confidence} />
            </div>
            <p className="ref-desc">{c.description}</p>
            <p className="ref-ability"><span className="meta-label">Habilidade:</span> {c.ability}</p>
            {c.affinity.secondary && (
              <p className="ref-ability"><span className="meta-label">Afinidade secundária:</span> {NEN_BY_KEY[c.affinity.secondary].namePt}</p>
            )}
            {c.specialCondition && <p className="ref-ability"><span className="meta-label">Condição especial:</span> {c.specialCondition}</p>}
            <p className="ref-src">{c.classificationSource}</p>
            <p className="ref-src">{hasSprite(c) ? SPRITE_OK : SPRITE_STATUS}</p>
          </li>
        ))}
      </ul>

      {uncertain.length > 0 && (
        <details className="ref-uncertain">
          <summary>Classificação incerta ({uncertain.length})</summary>
          <p className="muted small">Citados na obra, mas sem classificação verificada neste projeto. Não servem como referência para {t.namePt}.</p>
          <ul className="ref-list">
            {uncertain.map((c) => (
              <li key={c.id} className="ref-item">
                <div className="ref-head"><div className="ref-head-id"><CharacterSprite character={c} size="small" decorative /><strong className="ref-name">{c.name}</strong></div><ConfidenceTag value={c.confidence} /></div>
                <p className="ref-desc">{c.description}</p>
                <p className="ref-src">{c.classificationSource}</p>
                <p className="ref-src">{hasSprite(c) ? SPRITE_OK : SPRITE_STATUS}</p>
              </li>
            ))}
          </ul>
        </details>
      )}

      <dl className="legend" aria-label="Legenda dos níveis de confiança">
        {Object.entries(CONFIDENCE).map(([k, c]) => (
          <div key={k}><dt><ConfidenceTag value={k} /></dt><dd>{c.help}</dd></div>
        ))}
      </dl>

      <details className="ref-uncertain">
        <summary>Figuras originais do projeto (genéricas)</summary>
        <p className="muted small">
          Figuras originais, genéricas e provisórias da categoria. Não representam nenhum dos personagens listados acima.
        </p>
        {list.length === 0 ? <p className="muted">Em breve.</p> : (
          <ul className="char-list">{list.map((c) => <CharacterCard key={c.name} character={c} />)}</ul>
        )}
      </details>
    </div>
  )
}
