export default function SectionHeading({ kicker, title, subtitle }) {
  return (
    <header className="heading">
      {kicker ? <p className="kicker">{kicker}</p> : null}
      <h2>{title}</h2>
      {subtitle ? <p className="heading-lead">{subtitle}</p> : null}
    </header>
  )
}
