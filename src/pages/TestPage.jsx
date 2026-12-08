import { useMemo, useRef, useState, useEffect } from 'react'
import UrlInput from '../components/UrlInput.jsx'
import TypeSelector from '../components/TypeSelector.jsx'
import ProgressIndicator from '../components/ProgressIndicator.jsx'
import QuestionCard from '../components/QuestionCard.jsx'
import PercentageInput from '../components/PercentageInput.jsx'
import { parseMbti } from '../lib/parseMbti.js'
import { polesFor, validateAll, hasAnyValue, encodeValues } from '../lib/percentages.js'
import { go } from '../lib/router.js'

const STEPS = ['Resultado', 'Dimensões', 'Análise']

// Guided input flow. Selection logic (link wins over manual choice, editing the trait turns a link
// into a manual choice) is the original App logic, unchanged.
export default function TestPage() {
  const [step, setStep] = useState(0)
  const [url, setUrl] = useState('')
  const [manualType, setManualType] = useState(null)
  const [manualIdentity, setManualIdentity] = useState(null)
  const [raw, setRaw] = useState(['', '', '', '', ''])
  const [identityPole, setIdentityPole] = useState(null)
  const [errors, setErrors] = useState([null, null, null, null, null])
  const inputRefs = useRef([])
  const [focusErr, setFocusErr] = useState(false)

  // After a failed validation, move focus to the first invalid field (its message is tied via aria-describedby).
  useEffect(() => {
    if (!focusErr) return
    inputRefs.current[errors.findIndex(Boolean)]?.focus()
    setFocusErr(false)
  }, [focusErr, errors])

  const parsed = useMemo(() => (url.trim() ? parseMbti(url) : null), [url])
  const source = parsed ? 'url' : manualType ? 'manual' : null
  const type = parsed ? parsed.type : manualType
  const identity = parsed ? parsed.identity : manualIdentity
  const poles = polesFor(type, identity, identityPole)

  const handleUrl = (value) => {
    setUrl(value)
    if (parseMbti(value)) {
      setManualType(null)
      setManualIdentity(null)
    }
  }
  const handleType = (t) => { setUrl(''); setManualType(t) }
  const handleIdentity = (id) => {
    if (source === 'url') {
      setManualType(parsed.type)
      setUrl('')
    }
    setManualIdentity(id)
  }

  const handleField = (i, value) => {
    setRaw((r) => r.map((x, k) => (k === i ? value : x)))
    setErrors((e) => e.map((x, k) => (k === i ? null : x)))
  }

  const finish = (skip) => {
    const label = identity ? `${type}-${identity}` : type
    let hash = `#/resultado/${label}`
    if (!skip) {
      const result = validateAll(raw)
      if (!result.valid) { setErrors(result.errors); setFocusErr(true); return }
      if (hasAnyValue(result.values)) {
        const params = new URLSearchParams({ d: encodeValues(result.values) })
        if (!identity && identityPole) params.set('ip', identityPole)
        hash += `?${params.toString().replace(/%2C/gi, ',')}`
      }
    }
    go(hash)
  }

  const label = type ? (identity ? `${type}-${identity}` : type) : null

  return (
    <div className="test">
      <ProgressIndicator steps={STEPS} current={step} />
      <div className="step-view" key={step}>
        {step === 0 && (
          <QuestionCard id="q1" number={1} total={2} title="Qual é o seu resultado no 16Personalities?" hint="Cole o link do resultado ou escolha o tipo manualmente.">
            <UrlInput value={url} onChange={handleUrl} parsed={parsed} />
            <TypeSelector type={source === 'manual' ? manualType : null} identity={source === 'url' ? null : manualIdentity} onType={handleType} onIdentity={handleIdentity} />
            <div className="btn-row btn-row--end">
              <a className="btn btn--ghost" href="#/">Cancelar</a>
              <button type="button" className="btn btn--primary" disabled={!type} onClick={() => setStep(1)}>Continuar</button>
            </div>
          </QuestionCard>
        )}
        {step === 1 && (
          <QuestionCard
            id="q2" number={2} total={2} focusOnMount
            title={`Quais são as porcentagens do seu ${label}?`}
            hint="Opcional. Digite o valor exibido no seu resultado para cada dimensão. Elas personalizam o hexágono, mas não mudam a categoria de Nen."
          >
            <PercentageInput
              inputRefs={inputRefs} raw={raw} errors={errors} poles={poles} onChange={handleField}
              identityKnown={!!identity} identityPole={identityPole} onIdentityPole={setIdentityPole}
            />
            <p className="muted small">Campos em branco usam o padrão: nenhuma influência na visualização.</p>
            <div className="btn-row btn-row--between">
              <button type="button" className="btn btn--ghost" onClick={() => setStep(0)}>Voltar</button>
              <div className="btn-row">
                <button type="button" className="btn" onClick={() => finish(true)}>Pular</button>
                <button type="button" className="btn btn--primary" onClick={() => finish(false)}>Ver resultado</button>
              </div>
            </div>
          </QuestionCard>
        )}
      </div>
    </div>
  )
}
