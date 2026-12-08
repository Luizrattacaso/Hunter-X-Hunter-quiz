// One step of the analysis: number, prominent question, helper text, content.
import { useEffect, useRef } from 'react'

export default function QuestionCard({ number, total, title, hint, children, id, focusOnMount = false }) {
  const ref = useRef(null)
  useEffect(() => { if (focusOnMount) ref.current?.focus() }, [focusOnMount])
  return (
    <section className="qcard" aria-labelledby={`${id}-title`}>
      <p className="eyebrow">Etapa {number} de {total}</p>
      <h2 className="qcard-title" id={`${id}-title`} tabIndex={-1} ref={ref}>{title}</h2>
      {hint && <p className="qcard-hint">{hint}</p>}
      {children}
    </section>
  )
}
