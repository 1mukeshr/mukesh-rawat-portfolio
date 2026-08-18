import { MdAutoAwesome, MdCode, MdDevices, MdPalette, MdTrendingUp, MdWorkOutline } from 'react-icons/md'
import SectionHeading from './common/SectionHeading'
import { whyWork } from '../data/content'

const icons = [
  { icon: MdWorkOutline, tone: 'tone-ruby' },
  { icon: MdPalette, tone: 'tone-pink' },
  { icon: MdDevices, tone: 'tone-react' },
  { icon: MdAutoAwesome, tone: 'tone-ai' },
  { icon: MdTrendingUp, tone: 'tone-pink' },
  { icon: MdCode, tone: 'tone-html' },
]

export default function WhyWork() {
  return (
    <section className="section" id="why">
      <div className="section-inner">
        <SectionHeading
          kicker="08 — Approach"
          title="Why work with me"
          subtitle="A practical mix of UI craft, AI-assisted Cursor work, responsive delivery and frontend decisions that support real products."
        />
        <div className="why-grid">
          {whyWork.map((item, index) => {
            const meta = icons[index]
            const Icon = meta.icon
            return (
              <article className={`card card-hover why-card${index === 0 ? ' is-current' : ''}`} key={item.title}>
                <span className={`icon-well icon-well-md ${meta.tone}`}>
                  <Icon aria-hidden />
                </span>
                <div>
                  <em>0{index + 1}</em>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
