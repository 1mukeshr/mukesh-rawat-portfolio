import { MdAutoAwesome, MdCode, MdDevices, MdPalette, MdTrendingUp, MdWorkOutline } from 'react-icons/md'
import SectionHeading from './common/SectionHeading'
import { whyWork } from '../data/content'

const icons = [
  { icon: MdWorkOutline, tone: 'tone-ui' },
  { icon: MdPalette, tone: 'tone-ui' },
  { icon: MdDevices, tone: 'tone-react' },
  { icon: MdAutoAwesome, tone: 'tone-ai' },
  { icon: MdTrendingUp, tone: 'tone-speed' },
  { icon: MdCode, tone: 'tone-html' },
]

export default function WhyWork() {
  return (
    <section className="section" id="why">
      <div className="section-inner">
        <SectionHeading
          kicker="08 - Approach"
          title="Why work with me"
          subtitle="A practical mix of UI craft, AI-assisted Cursor work, responsive delivery and frontend decisions that support real products."
        />
        <div className="why-grid">
          {whyWork.map((item, index) => {
            const meta = icons[index]
            const Icon = meta.icon
            return (
              <article className="card card-hover why-card" key={item.title}>
                <span className={`icon-well ${meta.tone}`}>
                  <Icon aria-hidden />
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
