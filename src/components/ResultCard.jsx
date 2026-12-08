import { NEN_BY_KEY, formatRegistry } from '../data/nenTypes.js'
import { nenVars } from '../lib/nenStyle.js'
import { computeAffinityVisuals, formatPct } from '../lib/affinity.js'
import { polesFor, hasAnyValue } from '../lib/percentages.js'
import AuraEffect from './AuraEffect.jsx'
import NenHexagon from './NenHexagon.jsx'
import NenTypeIcon from './NenTypeIcon.jsx'
import NenTypeBadge from './NenTypeBadge.jsx'
import WaterDivination from './WaterDivination.jsx'
import DimensionMeters from './DimensionMeters.jsx'
import { PROFILE_TITLE } from '../content/nenContent.js'
import CharacterShowcase from './CharacterShowcase.jsx'

// "Official" affinity assessment. The Nen type comes ONLY from `profile` (calculateProfile);
// `values` (16Personalities percentages) only shape the hexagon and the order of nearby affinities.
export default function ResultCard({ type, identity, profile, values = null, identityPole = null }) {
  const label = identity ? `${type}-${identity}` : type
  const primary = NEN_BY_KEY[profile.primary]
  const secondaryKey = profile.affinityProfile?.secondary ?? null // only shown when not a pure type
  const secondary = secondaryKey ? NEN_BY_KEY[secondaryKey] : null
  const poles = polesFor(type, identity, identityPole)
  const provided = hasAnyValue(values)
  const visuals = computeAffinityVisuals(profile, provided)
  const ariaLabel = `Hexágono de afinidades Nen de ${label}. ${profile.label}.${profile.hasLatentSpecialization ? ' Especialização latente.' : ''}`

  return (
    <article className="result" style={nenVars(primary.key)}>
      <section className="result-hero">
        <AuraEffect nenId={primary.key} />
        <span className="result-kanji" aria-hidden="true">{primary.kanji}</span>
        <div className="result-hero-body">
          <p className="eyebrow reveal" style={{ '--d': '0ms' }}>Avaliação de afinidade Nen · {formatRegistry(primary.registry)} · Resultado {label}</p>
          <div className="result-id reveal" style={{ '--d': '80ms' }}>
            <div className="icon-frame icon-frame--lg"><NenTypeIcon nenId={primary.key} scale={3} decorative /></div>
            <div>
              <p className="result-kicker">Categoria predominante</p>
              <h1 className="result-title">{profile.label}</h1>
              {profile.hasLatentSpecialization && (
                <p className="latent-badge" role="note">Especialização latente: potencial para despertar, sem eficiência nesta categoria.</p>
              )}
              <p className="result-alt">{primary.altPt} · {primary.nameEn}</p>
            </div>
          </div>
          <p className="result-lead reveal" style={{ '--d': '160ms' }}>{primary.ability}</p>
          <div className="chip-row reveal" style={{ '--d': '220ms' }}>
            {primary.personality.traits.map((tr) => <span className="trait" key={tr}>{tr}</span>)}
          </div>
          {secondary && (
            <p className="result-second reveal" style={{ '--d': '280ms' }}>
              Afinidade secundária: <NenTypeBadge nenId={secondary.key} /> <span className="muted">({formatPct(profile.percentages[secondary.key])})</span>
            </p>
          )}
        </div>
      </section>

      <section className="panel" aria-labelledby="hex-title">
        <div className="panel-head">
          <h2 className="panel-title" id="hex-title">Hexágono de afinidades</h2>
          <p className="muted">
            {visuals.active
              ? 'Tamanho, brilho e conexões dos nós refletem a composição informada da sua personalidade. O tipo oficial não muda.'
              : 'Visualização padrão. Informe as porcentagens do 16Personalities para personalizar o hexágono.'}
          </p>
        </div>
        <NenHexagon visuals={visuals} focusId={primary.key} ariaLabel={ariaLabel} />
      </section>

      <div className="grid-2">
        <section className="panel" aria-labelledby="near-title">
          <h2 className="panel-title" id="near-title">Afinidades próximas</h2>
          <ol className="nearby">
            {visuals.nearby.map((n, i) => {
              const t = NEN_BY_KEY[n.id]
              return (
                <li key={n.id} style={nenVars(n.id)}>
                  <span className="nearby-pos">{i + 1}º</span>
                  <a className="nearby-name" href={`#/enciclopedia/${n.id}`}>{t.namePt}</a>
                  <span className="nearby-pct">{formatPct(n.official)}</span>
                  <div className="nearby-bar" aria-hidden="true"><div style={{ width: `${n.official}%` }} /></div>
                </li>
              )
            })}
          </ol>
          {visuals.active && <p className="muted small">A ordem considera as porcentagens informadas; os valores são a afinidade oficial.</p>}
        </section>

        <section className="panel" aria-labelledby="dim-title">
          <h2 className="panel-title" id="dim-title">Sua composição no 16Personalities</h2>
          {provided ? (
            <DimensionMeters values={values} poles={poles} />
          ) : (
            <p className="muted">Você não informou as porcentagens. <a className="link-inline" href="#/teste">Informar agora</a> para personalizar o hexágono.</p>
          )}
        </section>
      </div>

      <div className="grid-2">
        <section className="panel" aria-labelledby="wd-title">
          <h2 className="panel-title" id="wd-title">Teste da água</h2>
          <div className="wd-row">
            <WaterDivination nenId={primary.key} size="md" showCaption={false} />
            <div>
              <p className="wd-effect">{primary.water.effect}</p>
              <p className="muted">{primary.water.meaning}</p>
            </div>
          </div>
        </section>
        <section className="panel" aria-labelledby="bh-title">
          <h2 className="panel-title" id="bh-title">{PROFILE_TITLE}</h2>
          <p>{primary.personality.text}</p>
          <p className="muted">{primary.characteristics}</p>
        </section>
      </div>

      <section className="panel" aria-labelledby="ch-title">
        <h2 className="panel-title" id="ch-title">Personagens</h2>
        <CharacterShowcase nenId={primary.key} headingLevel={3} />
      </section>

      <section className="cta-band">
        <div>
          <h2 className="panel-title">Conheça a fundo {primary.namePt}</h2>
          <p className="muted">Veja a ficha completa: aplicações, teste da água, perfil segundo Hisoka e afinidades.</p>
        </div>
        <div className="btn-row">
          <a className="btn btn--primary" href={`#/enciclopedia/${primary.key}`}>Abrir ficha de {primary.namePt}</a>
          <a className="btn" href="#/teste">Refazer análise</a>
        </div>
      </section>
    </article>
  )
}
