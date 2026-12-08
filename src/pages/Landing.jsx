import { useMemo } from 'react'
import { NEN_BY_REGISTRY } from '../data/nenTypes.js'
import { nenVars } from '../lib/nenStyle.js'
import { computeAffinityVisuals, showcaseProfile } from '../lib/affinity.js'
import AuraEffect from '../components/AuraEffect.jsx'
import NenHexagon from '../components/NenHexagon.jsx'
import NenTypeIcon from '../components/NenTypeIcon.jsx'

const STEPS = [
  ['01', 'Cole seu resultado', 'Link do 16Personalities ou o tipo escolhido manualmente.'],
  ['02', 'Refine (opcional)', 'Informe as porcentagens de cada dimensão para personalizar a análise.'],
  ['03', 'Receba a classificação', 'Sua categoria de Nen, o teste da água e as afinidades próximas.'],
]

export default function Landing() {
  const visuals = useMemo(() => computeAffinityVisuals(showcaseProfile()), [])
  return (
    <>
      <section className="hero">
        <AuraEffect strength={0.8} />
        <div className="hero-copy">
          <p className="eyebrow">Sistema de classificação · Nen</p>
          <h1 className="hero-title">Qual é a sua afinidade&nbsp;Nen?</h1>
          <p className="hero-lead">
            Transforme o seu resultado do <a href="https://www.16personalities.com/free-personality-test" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'inherit' }}>16Personalities</a> em uma avaliação de afinidade: uma das seis categorias do Nen,
            com o teste da água, o perfil comportamental segundo a teoria de Hisoka e o hexágono de afinidades.
          </p>
          <div className="btn-row">
            <a className="btn btn--primary btn--lg" href="#/teste">Iniciar análise</a>
            <a className="btn btn--lg" href="#/enciclopedia">Explorar a enciclopédia</a>
          </div>
        </div>
        <div className="hero-visual">
          <NenHexagon visuals={visuals} showPanel={false} ariaLabel="Hexágono com as seis categorias de Nen: Reforço, Transformação, Materialização, Especialização, Manipulação e Emissão." />
        </div>
      </section>

      <section className="section" aria-labelledby="how">
        <h2 className="section-title" id="how">Como funciona</h2>
        <ol className="steps">
          {STEPS.map(([n, t, d]) => (
            <li key={n} className="step"><span className="step-n">{n}</span><h3>{t}</h3><p className="muted">{d}</p></li>
          ))}
        </ol>
      </section>

      <section className="section" aria-labelledby="six">
        <h2 className="section-title" id="six">As seis categorias</h2>
        <ul className="strip">
          {NEN_BY_REGISTRY.map((t) => (
            <li key={t.key} style={nenVars(t.key)}>
              <a className="strip-item" href={`#/enciclopedia/${t.key}`}>
                <NenTypeIcon nenId={t.key} scale={2} decorative />
                <span>{t.namePt}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
