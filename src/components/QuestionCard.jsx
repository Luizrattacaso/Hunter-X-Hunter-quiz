// One step of the analysis: number, prominent question, helper text, content.
export default function QuestionCard({ number, total, title, hint, children, id }) {
  return (
    <section className="qcard" aria-labelledby={`${id}-title`}>
      <p className="eyebrow">Etapa {number} de {total}</p>
      <h2 className="qcard-title" id={`${id}-title`}>{title}</h2>
      {hint && <p className="qcard-hint">{hint}</p>}
      {children}
    </section>
  )
}
