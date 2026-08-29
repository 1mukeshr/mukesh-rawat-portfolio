import { Link } from 'react-router-dom'
import { FiArrowLeft, FiDownload, FiExternalLink } from 'react-icons/fi'
import { siteConfig } from '../data/config'

export default function Resume() {
  const file = siteConfig.resumeFile
  const fileName = siteConfig.resumeFileName

  return (
    <main className="resume-page" id="main">
      <div className="section-inner">
        <div className="resume-panel">
          <p className="kicker">Resume</p>
          <h1>{siteConfig.name}</h1>
          <p className="resume-role">{siteConfig.role}</p>
          <div className="resume-actions">
            <a className="btn btn-primary" href={file} target="_blank" rel="noreferrer">
              View resume
              <FiExternalLink />
            </a>
            <a className="btn btn-ghost" href={file} download={fileName}>
              <FiDownload />
              Download
            </a>
          </div>
          <Link className="resume-back" to="/">
            <FiArrowLeft />
            Back to portfolio
          </Link>
        </div>
      </div>
    </main>
  )
}
