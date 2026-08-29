import { useEffect } from 'react'

export function useSectionReveal() {
  useEffect(() => {
    const nodes = [...document.querySelectorAll('main .section, .site-footer')]
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    nodes.forEach((node) => node.classList.add('reveal'))

    if (reduced) {
      nodes.forEach((node) => node.classList.add('is-in'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-in')
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -10% 0px' },
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])
}
