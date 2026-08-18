import { siteConfig } from '../../data/config'

export default function BrandLogo({ className = '', title = siteConfig.name, stacked = false }) {
  const decorative = !title
  const [first, ...rest] = siteConfig.name.split(' ')
  const last = rest.join(' ')

  return (
    <span
      className={`brand-logo${stacked ? ' is-stack' : ''}${className ? ` ${className}` : ''}`}
      aria-hidden={decorative || undefined}
    >
      <span className="brand-logo-first">{first}</span>
      <span className="brand-logo-last">{last}</span>
    </span>
  )
}
