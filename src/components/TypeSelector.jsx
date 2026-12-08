import { MBTI_TYPES } from '../data/mbtiMatrix.js'
import AnswerOption from './AnswerOption.jsx'

export default function TypeSelector({ type, identity, onType, onIdentity }) {
  return (
    <div className="field">
      <h3 className="field-label" id="manual-title">Ou escolha o tipo manualmente</h3>
      <div className="type-grid" role="group" aria-labelledby="manual-title">
        {MBTI_TYPES.map((t) => (
          <AnswerOption key={t} compact selected={type === t} onSelect={() => onType(t)}>{t}</AnswerOption>
        ))}
      </div>
      <div className="trait-row" role="group" aria-label="Identidade (opcional)">
        {[['A', '-A · Assertivo'], ['T', '-T · Turbulento']].map(([v, label]) => (
          <AnswerOption key={v} compact selected={identity === v} onSelect={() => onIdentity(identity === v ? null : v)}>
            {label}
          </AnswerOption>
        ))}
      </div>
    </div>
  )
}
