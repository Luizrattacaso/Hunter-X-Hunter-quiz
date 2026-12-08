import { NEN_BY_KEY, NEN_BY_REGISTRY, formatRegistry } from '../data/nenTypes.js'
import { nenVars } from '../lib/nenStyle.js'
import { computeAffinityVisuals, structuralProfile, adjacentKeys } from '../lib/affinity.js'
import AuraEffect from './AuraEffect.jsx'
import NenHexagon from './NenHexagon.jsx'
import NenTypeIcon from './NenTypeIcon.jsx'
import NenTypeBadge from './NenTypeBadge.jsx'
import WaterDivination from './WaterDivination.jsx'
import { PROFILE_TITLE } from '../content/nenContent.js'
import CharacterShowcase from './CharacterShowcase.jsx'

// Encyclopedia entry for one category.
export default function NenTypeDetail({ nenId }) {
  const t = NEN_BY_KEY[nenId]
  const visuals = computeAffinityVisuals(structuralProfile(nenId))
  const adj = adjacentKeys(nenId).map((k) => NEN_BY_KEY[k])
  const idx = NEN_BY_REGISTRY.findIndex((x) => x.key === nenId)
  const prev = NEN_BY_REGISTRY[(idx + 5) % 6]
  const next = NEN_BY_REGISTRY[(idx + 1) % 6]

  return (
    <article className="entry" style={nenVars(nenId)}>
      <section className="result-hero">
        <AuraEffect nenId={nenId} />
        <span className="result-kanji" aria-hidden="true">{t.kanji}</span>
        <div className="result-hero-body">
          <p className="eyebrow">Enciclopédia do Nen · Identificação</p>
          <div className="result-id">
            <div className="icon-frame icon-frame--lg"><NenTypeIcon nenId={nenId} scale={3} decorative /></div>
            <div>
              <p className="result-kicker">{formatRegistry(t.registry)}</p>
              <h1 className="result-title">{t.namePt}</h1>
              <p className="result-alt">{t.altPt} · {t.nameEn}</p>
            </div>
          </div>
          <p className="result-lead">{t.summary}</p>
        </div>
      </section>

      <section className="panel" aria-labelledby="d-desc">
        <h2 className="panel-title" id="d-desc">Descrição</h2>
        <div className="grid-2 grid-2--tight">
          <div>
            <h3 className="subhead">O que é</h3>
            <p>{t.ability}</p>
            <h3 className="subhead">Como funciona</h3>
            <p>{t.howItWorks}</p>
            <p className="muted">{t.characteristics}</p>
          </div>
          <div>
            <h3 className="subhead">Principais aplicações</h3>
            <ul className="bullets">{t.applications.map((a) => <li key={a}>{a}</li>)}</ul>
            <h3 className="subhead">Exemplo de uso</h3>
            <p>{t.examples}</p>
          </div>
        </div>
      </section>

      <div className="grid-2">
        <section className="panel" aria-labelledby="d-water">
          <h2 className="panel-title" id="d-water">Teste da água</h2>
          <div className="wd-row">
            <WaterDivination nenId={nenId} size="md" showCaption={false} />
            <div>
              <p className="wd-effect">{t.water.effect}</p>
              <p className="muted">{t.water.meaning}</p>
            </div>
          </div>
          <p className="muted small">Ilustração explicativa: um copo com uma folha sobre a água, sobre o qual o usuário emite aura.</p>
        </section>
        <section className="panel" aria-labelledby="d-prof">
          <h2 className="panel-title" id="d-prof">{PROFILE_TITLE}</h2>
          <div className="chip-row">{t.personality.traits.map((tr) => <span className="trait" key={tr}>{tr}</span>)}</div>
          <p>{t.personality.text}</p>
        </section>
      </div>

      <section className="panel" aria-labelledby="d-char">
        <h2 className="panel-title" id="d-char">Personagens</h2>
        <CharacterShowcase nenId={nenId} headingLevel={3} />
      </section>

      <section className="panel" aria-labelledby="d-aff">
        <h2 className="panel-title" id="d-aff">Afinidades</h2>
        <p className="muted">
          No hexágono, {t.namePt} fica entre {adj[0].namePt} e {adj[1].namePt}, suas categorias adjacentes.
          Quanto mais perto no diagrama, maior a proximidade entre as categorias.
        </p>
        <div className="chip-row">
          {adj.map((a) => (<a key={a.key} className="adj" style={nenVars(a.key)} href={`#/enciclopedia/${a.key}`}><NenTypeBadge nenId={a.key} /> adjacente</a>))}
        </div>
        <NenHexagon
          visuals={visuals}
          focusId={nenId}
          ariaLabel={`Hexágono de afinidades com ${t.namePt} em destaque, entre ${adj[0].namePt} e ${adj[1].namePt}.`}
          panelNote="A intensidade dos nós mostra proximidade no diagrama, não uma pontuação."
        />
      </section>

      <nav className="entry-nav" aria-label="Navegar entre fichas">
        <a href={`#/enciclopedia/${prev.key}`} style={nenVars(prev.key)}><span className="muted small">← Anterior</span><strong>{prev.namePt}</strong></a>
        <a className="entry-nav-all" href="#/enciclopedia">Todas as categorias</a>
        <a href={`#/enciclopedia/${next.key}`} style={nenVars(next.key)}><span className="muted small">Próxima →</span><strong>{next.namePt}</strong></a>
      </nav>
    </article>
  )
}
