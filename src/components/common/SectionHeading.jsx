export default function SectionHeading({ kicker, title, subtitle, align = 'left' }) {
  return (
    <header className={`heading${align === 'center' ? ' heading-center' : ''}`}>
      {kicker ? <p className="kicker">{kicker}</p> : null}
      <h2>{title}</h2>
      {subtitle ? <p className="heading-lead">{subtitle}</p> : null}
    </header>
  )
}
