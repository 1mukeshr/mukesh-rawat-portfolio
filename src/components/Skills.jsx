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
  const count = group.items.length
  const dense = count > 7 ? ' orbit-dense' : ''

  return (
    <section className="section" id="skills">
      <div className="section-inner">
        <SectionHeading
          align="center"
          kicker="02 — Stack"
          title="Skills"
          subtitle="A practical frontend toolkit spanning UI implementation, AI and Cursor workflows, CMS work, performance and mobile interfaces."
        />

        <div className="skills-layout">
          <div className="skill-tabs">
            {skillCategories.map((category) => {
              const selected = category.id === active
              const tab = tabIcons[category.id]
              const TabIcon = tab?.icon

              return (
                <button
                  key={category.id}
                  className={`skill-tab${selected ? ' is-active' : ''}`}
                  type="button"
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
                  <em>{String(category.items.length).padStart(2, '0')}</em>
                </button>
              )
            })}
          </div>

          <div className={`orbit-stage skills-orbit orbit-n-${count}${dense}`}>
            <div className="orbit-glow" />
            <div className="orbit-ring" />
            <div className="orbit-ring-inner" />
            <div className="orbit-core">
              <strong>{group.label}</strong>
              <span>{group.items.length} skills</span>
            </div>
            <div className="orbit-spin">
              {group.items.map((item) => {
                const Icon = iconMap[item.icon] || SiJavascript
                return (
                  <div className="orbit-item" key={item.name}>
                    <span className="orbit-chip">
                      <span className={iconTone[item.icon] || 'tone-js'}>
                        <Icon aria-hidden />
                      </span>
                      <span>{item.name}</span>
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
