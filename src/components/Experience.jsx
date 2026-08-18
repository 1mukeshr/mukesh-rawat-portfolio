import SectionHeading from './common/SectionHeading'
import { experience } from '../data/experience'

function initials(company) {
  return company
    .replace('Pvt. Ltd.', '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()
}

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="section-inner">
        <SectionHeading
          kicker="03 — Career"
          title="Experience"
          subtitle="Frontend and UI roles, plus what was built at each company."
        />

        <div className="timeline">
          <div className="timeline-line" />
          <div className="timeline-list">
            {experience.map((item) => (
              <article className="timeline-item" key={item.id}>
                <span className={`timeline-mark${item.current ? ' is-current' : ''}`}>
                  <span className="brand-mark brand-fill timeline-badge">{initials(item.company)}</span>
                </span>
                <div className={`surface-card card-hover timeline-card${item.current ? ' is-current' : ''}`}>
                  <div className="timeline-head">
                    <h3>{item.company}</h3>
                    <p className="timeline-role">{item.role}</p>
                    {item.current ? <span className="chip chip-current">Current</span> : null}
                  </div>
                  <ul className="timeline-built">
                    {item.built.map((entry) => (
                      <li key={entry}>{entry}</li>
                    ))}
                  </ul>
                  <div className="chip-row">
                    {item.tags.map((tag) => (
                      <span className="chip" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
