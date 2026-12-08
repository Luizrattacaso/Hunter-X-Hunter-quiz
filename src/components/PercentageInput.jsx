import { DIMENSIONS } from '../lib/percentages.js'
import AnswerOption from './AnswerOption.jsx'

// Five percentage fields (one per 16Personalities dimension), labelled with the user's own pole.
// raw: string[] ; errors: (string|null)[] ; poles: (letter|null)[]
export default function PercentageInput({ inputRefs, raw, errors, poles, onChange, identityPole, onIdentityPole, identityKnown }) {
  return (
    <div className="pct-grid">
      {DIMENSIONS.map((d, i) => {
        const pole = poles[i]
        const isIdentity = d.key === 'identity'
        const needsPole = isIdentity && !identityKnown
        const label = pole ? d.poles[pole] : null
        const inputId = `pct-${d.key}`
        const errId = `${inputId}-err`
        return (
          <div className="pct-field" key={d.key}>
            <label className="field-label" htmlFor={inputId}>
              {d.title}
              <span className="pct-pole">{label ? ` · % ${label}` : ' · escolha o polo abaixo'}</span>
            </label>
            {needsPole && (
              <div className="pole-pick" role="group" aria-label="Polo de identidade">
                {Object.entries(d.poles).map(([letter, name]) => (
                  <AnswerOption key={letter} compact selected={identityPole === letter} onSelect={() => onIdentityPole(identityPole === letter ? null : letter)}>
                    {name}
                  </AnswerOption>
                ))}
              </div>
            )}
            <div className={`pct-box${errors[i] ? ' has-error' : ''}`}>
              <input
                id={inputId}
                ref={(el) => { if (inputRefs) inputRefs.current[i] = el }}
                className="input pct-input"
                type="text"
                inputMode="decimal"
                autoComplete="off"
                placeholder="Ex.: 62"
                value={raw[i] ?? ''}
                onChange={(e) => onChange(i, e.target.value)}
                aria-invalid={errors[i] ? 'true' : undefined}
                aria-describedby={errors[i] ? errId : undefined}
              />
              <span className="pct-suffix" aria-hidden="true">%</span>
            </div>
            <p className="field-error" id={errId} role={errors[i] ? 'alert' : undefined}>{errors[i] ?? ''}</p>
          </div>
        )
      })}
    </div>
  )
}
