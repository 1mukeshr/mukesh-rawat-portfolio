import {
  MdAutoAwesome,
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

const groups = [
  { id: 'product', label: 'Product UI', ids: ['website', 'webapp', 'mobile', 'uiux'] },
  { id: 'platforms', label: 'Platforms', ids: ['ecommerce', 'crm', 'lms', 'dashboard'] },
  { id: 'delivery', label: 'Delivery', ids: ['api', 'revamp', 'ai', 'performance', 'seo'] },
]

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="section-inner">
        <SectionHeading
          kicker="05 - Services"
          title="Services"
          subtitle="Frontend delivery for websites, web apps, mobile UI, AI-assisted Cursor workflows and business platforms."
        />

        <div className="service-board">
          {groups.map((group) => (
            <div className="service-group" key={group.id}>
              <p className="service-group-label">{group.label}</p>
              <div className="service-grid">
                {group.ids.map((id) => {
                  const service = services.find((item) => item.id === id)
                  if (!service) return null

                  const Icon = icons[service.icon]
                  const tone = iconTone[service.icon] || 'tone-ui'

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
          ))}
        </div>
      </div>
    </section>
  )
}
