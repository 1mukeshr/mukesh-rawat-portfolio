import { SiJavascript, SiMui, SiReact } from 'react-icons/si'
import { MdAutoAwesome, MdPalette, MdTerminal } from 'react-icons/md'
import BrandLogo from './common/BrandLogo'

const skills = [
  { label: 'React.js', icon: SiReact, tone: 'tone-react' },
  { label: 'JavaScript', icon: SiJavascript, tone: 'tone-js' },
  { label: 'Material UI', icon: SiMui, tone: 'tone-mui' },
  { label: 'UI/UX', icon: MdPalette, tone: 'tone-ui' },
  { label: 'Cursor', icon: MdTerminal, tone: 'tone-cursor' },
  { label: 'AI', icon: MdAutoAwesome, tone: 'tone-ai' },
]

export default function HeroVisual() {
  return (
    <div className="orbit-stage orbit-n-6" aria-hidden="true">
      <div className="orbit-glow" />
      <div className="orbit-ring" />
      <div className="orbit-ring-inner" />
      <div className="orbit-core">
        <BrandLogo className="brand-logo-core" stacked title="" />
        <span>5+ years</span>
      </div>
      <div className="orbit-spin">
        {skills.map((skill) => {
          const Icon = skill.icon
          return (
            <div className="orbit-item" key={skill.label}>
              <span className="orbit-chip">
                <span className={skill.tone}>
                  <Icon aria-hidden />
                </span>
                <span>{skill.label}</span>
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
