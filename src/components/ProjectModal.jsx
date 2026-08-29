import { useEffect } from 'react'
import { FaGithub } from 'react-icons/fa'
import { FiArrowUpRight, FiX } from 'react-icons/fi'

export default function ProjectModal({ project, open, onClose }) {
  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.classList.add('is-locked')
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.classList.remove('is-locked')
    }
  }, [open, onClose])

  if (!project || !open) return null

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="project-dialog-title">
      <button className="modal-backdrop" type="button" aria-label="Close project details" onClick={onClose} />
      <div className="card modal-panel">
        <div className="modal-media">
          <img src={project.image} alt={`${project.name} screenshot`} />
          <button className="modal-close" type="button" aria-label="Close project details" onClick={onClose}>
            <FiX />
          </button>
        </div>
        <div className="modal-body">
          <p className="project-cat">{project.category}</p>
          <h3 id="project-dialog-title">{project.name}</h3>
          <p>{project.description}</p>
          <div className="chip-row">
            {project.tech.map((item) => (
              <span className="chip" key={item}>
                {item}
              </span>
            ))}
          </div>
          <strong>Key features</strong>
          <ul className="feature-list">
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <div className="modal-links">
            {project.url ? (
              <a className="btn btn-primary" href={project.url} target="_blank" rel="noreferrer">
                Vercel
                <FiArrowUpRight />
              </a>
            ) : null}
            {project.github ? (
              <a className="btn btn-ghost" href={project.github} target="_blank" rel="noreferrer">
                <FaGithub />
                GitHub
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  )
}
