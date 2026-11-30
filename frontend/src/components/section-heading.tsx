interface SectionHeadingProps {
  id: string
  label: string
  title: string
}

export function SectionHeading({ id, label, title }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <p className="section-eyebrow">{label}</p>
      <h2 id={id}>{title}</h2>
    </div>
  )
}
