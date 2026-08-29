import SectionHeading from './common/SectionHeading'
import { experience } from '../data/experience'

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="section-inner">
        <SectionHeading
          kicker="03 - Career"
          title="Experience"
          subtitle="Frontend and UI roles across companies."
        />

        <ol className="career-track">
          {experience.map((item) => (
            <li className={`career-step${item.current ? ' is-current' : ''}`} key={item.id}>
              <span className="career-rail">
                <img className="career-logo" src={item.logo} alt={`${item.company} logo`} width="48" height="48" />
              </span>
              <div className="career-copy">
                <div className="career-head">
                  <h3>{item.company}</h3>
                  {item.current ? <span className="chip chip-current">Current</span> : null}
                </div>
                <p className="career-role">{item.role}</p>
                <p className="career-summary">{item.summary}</p>
                <div className="chip-row">
                  {item.tags.map((tag) => (
                    <span className="chip" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
