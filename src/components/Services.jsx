import {
  MdAutoFixHigh,
  MdGroups,
  MdHub,
  MdLanguage,
  MdPalette,
  MdPhoneIphone,
  MdSchool,
  MdSpaceDashboard,
  MdSpeed,
  MdStorefront,
  MdTravelExplore,
  MdWeb,
  MdAutoAwesome,
} from 'react-icons/md'
import SectionHeading from './common/SectionHeading'
import { services } from '../data/services'
import { iconTone } from '../lib/tones'

const icons = {
  MdLanguage,
  MdWeb,
  MdPhoneIphone,
  MdPalette,
  MdStorefront,
  MdGroups,
  MdSchool,
  MdSpaceDashboard,
  MdHub,
  MdAutoFixHigh,
  MdSpeed,
  MdTravelExplore,
  MdAutoAwesome,
}

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="section-inner">
        <SectionHeading
          kicker="05 — Services"
          title="Services"
          subtitle="Frontend delivery for websites, web apps, mobile UI, AI-assisted Cursor workflows and business platforms."
        />
        <div className="card-grid-3">
          {services.map((service) => {
            const Icon = icons[service.icon]
            const tone = iconTone[service.icon] || 'tone-ruby'

            return (
              <article className="card card-hover service-card" key={service.id}>
                <span className={`icon-well ${tone}`}>
                  <Icon aria-hidden />
                </span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
