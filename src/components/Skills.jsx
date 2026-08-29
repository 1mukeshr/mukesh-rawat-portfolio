import { useMemo, useState } from 'react'
import {
  SiAndroid,
  SiBootstrap,
  SiCss,
  SiDrupal,
  SiFlutter,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJquery,
  SiJson,
  SiLess,
  SiMongodb,
  SiMui,
  SiMysql,
  SiPhp,
  SiPostman,
  SiReact,
  SiSass,
  SiWordpress,
} from 'react-icons/si'
import { MdAutoAwesome, MdDevices, MdImage, MdSpeed, MdTerminal, MdTravelExplore } from 'react-icons/md'
import SectionHeading from './common/SectionHeading'
import { skillCategories } from '../data/skills'
import { iconTone } from '../lib/tones'

const tabIcons = {
  frontend: { icon: SiReact, tone: 'tone-react' },
  development: { icon: SiGit, tone: 'tone-git' },
  ai: { icon: MdAutoAwesome, tone: 'tone-ai' },
  cms: { icon: SiWordpress, tone: 'tone-wp' },
  performance: { icon: MdSpeed, tone: 'tone-speed' },
  mobile: { icon: SiFlutter, tone: 'tone-flutter' },
  backend: { icon: SiMysql, tone: 'tone-mysql' },
}

const iconMap = {
  SiHtml5,
  SiCss,
  SiSass,
  SiLess,
  SiJavascript,
  SiReact,
  SiMui,
  SiBootstrap,
  SiJquery,
  SiPostman,
  SiJson,
  SiGit,
  SiGithub,
  SiWordpress,
  SiDrupal,
  SiPhp,
  SiFlutter,
  SiAndroid,
  SiMysql,
  SiMongodb,
  MdDevices,
  MdSpeed,
  MdImage,
  MdTravelExplore,
  MdAutoAwesome,
  MdTerminal,
}

export default function Skills() {
  const [active, setActive] = useState(skillCategories[0].id)
  const group = useMemo(
    () => skillCategories.find((category) => category.id === active) || skillCategories[0],
    [active],
  )

  return (
    <section className="section" id="skills">
      <div className="section-inner">
        <SectionHeading
          kicker="02 - Stack"
          title="Skills"
          subtitle="A practical frontend toolkit spanning UI implementation, AI and Cursor workflows, CMS work, performance and mobile interfaces."
        />

        <div className="skills-board">
          <div className="skill-tabs" role="tablist" aria-label="Skill categories">
            {skillCategories.map((category) => {
              const selected = category.id === active
              const tab = tabIcons[category.id]
              const TabIcon = tab?.icon

              return (
                <button
                  key={category.id}
                  id={`skill-tab-${category.id}`}
                  className={`skill-tab${selected ? ' is-active' : ''}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="skills-panel"
                  onClick={() => setActive(category.id)}
                >
                  <span className="skill-tab-label">
                    {TabIcon ? (
                      <span className={selected ? undefined : tab.tone}>
                        <TabIcon aria-hidden />
                      </span>
                    ) : null}
                    {category.label}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="skills-grid" id="skills-panel" role="tabpanel" aria-labelledby={`skill-tab-${group.id}`}>
            {group.items.map((item) => {
              const Icon = iconMap[item.icon] || SiJavascript
              return (
                <article className="card card-hover skill-tile" key={item.name}>
                  <span className={`skill-tile-icon ${iconTone[item.icon] || 'tone-js'}`}>
                    <Icon aria-hidden />
                  </span>
                  <span>{item.name}</span>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
