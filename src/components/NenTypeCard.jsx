import { NEN_BY_KEY, formatRegistry } from '../data/nenTypes.js'
import { nenVars } from '../lib/nenStyle.js'
import NenTypeIcon from './NenTypeIcon.jsx'
import WaterDivination from './WaterDivination.jsx'

// Registry-style card for the encyclopedia: id, icon, name, main ability, water test motif, traits.
export default function NenTypeCard({ nenId }) {
  const t = NEN_BY_KEY[nenId]
  return (
    <article className="tcard" style={nenVars(nenId)}>
      <header className="tcard-head">
        <span className="tcard-reg">{formatRegistry(t.registry)}</span>
        <span className="tcard-kanji" aria-hidden="true">{t.kanji}</span>
      </header>
      <div className="tcard-id">
        <div className="icon-frame"><NenTypeIcon nenId={nenId} scale={2} decorative /></div>
        <div>
          <h3 className="tcard-name"><a className="tcard-link" href={`#/enciclopedia/${nenId}`}>{t.namePt}</a></h3>
          <p className="tcard-alt">{t.altPt} · {t.nameEn}</p>
        </div>
      </div>
      <p className="tcard-summary">{t.summary}</p>
      <dl className="tcard-data">
        <div><dt>Teste da água</dt><dd>{t.water.effect}</dd></div>
        <div><dt>Perfil segundo Hisoka</dt><dd>{t.personality.traits.join(' · ')}</dd></div>
      </dl>
      <div className="tcard-motif"><WaterDivination nenId={nenId} size="sm" showCaption={false} /></div>
      <span className="tcard-cta" aria-hidden="true">Abrir ficha →</span>
    </article>
  )
}
