import { useState } from 'react'
import { FiArrowUpRight, FiSend } from 'react-icons/fi'
import { siteConfig } from '../data/config'
import { projectTypes } from '../data/content'
import { contactLinks } from '../data/socials'

const initial = {
  name: '',
  email: '',
  phone: '',
  projectType: '',
  message: '',
}

export default function Contact() {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const update = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
    setErrors((prev) => ({ ...prev, [field]: '' }))
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Name is required'
    if (!form.email.trim()) next.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email'
    if (!form.message.trim()) next.message = 'Message is required'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = (event) => {
    event.preventDefault()
    if (!validate()) return

    const subject = encodeURIComponent(`${form.projectType || 'Project'} enquiry from ${form.name}`)
    const body = encodeURIComponent(
      `${form.message}\n\nName: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone || '—'}\nProject type: ${form.projectType || '—'}`,
    )
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`
    setSubmitted(true)
    setForm(initial)
  }

  const emailLink = contactLinks.find((item) => item.label === 'Email')
  const whatsappLink = contactLinks.find((item) => item.label === 'WhatsApp')

  return (
    <section className="section contact-section" id="contact">
      <div className="section-inner">
        <div className="contact-board">
          <aside className="contact-intro">
            <p className="kicker">10 — Contact</p>
            <p className="contact-available">
              <span className="dot-live" />
              {siteConfig.availability}
            </p>
            <h2>Let’s work together</h2>
            <p className="contact-lead">
              Share a few details about the role or project. Email, WhatsApp or the form all reach
              me directly.
            </p>

            <div className="contact-quick">
              {emailLink ? (
                <a className="btn btn-primary" href={emailLink.href}>
                  Email me
                  <FiArrowUpRight />
                </a>
              ) : null}
              {whatsappLink ? (
                <a
                  className="btn btn-ghost"
                  href={whatsappLink.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp
                  <FiArrowUpRight />
                </a>
              ) : null}
            </div>

            <div className="contact-channels">
              {contactLinks.map((item) => {
                const Icon = item.icon
                const external = item.href.startsWith('http')

                return (
                  <a
                    className="contact-item"
                    key={item.label}
                    href={item.href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noreferrer' : undefined}
                  >
                    <span className={`icon-well ${item.tone}`}>
                      <Icon aria-hidden />
                    </span>
                    <span className="contact-item-copy">
                      <small>{item.label}</small>
                      <strong>{item.value}</strong>
                    </span>
                    <FiArrowUpRight className="contact-item-go" aria-hidden />
                  </a>
                )
              })}
            </div>
          </aside>

          <form className="contact-form" onSubmit={onSubmit} noValidate>
            <header className="contact-form-head">
              <h3>Send a message</h3>
              <p>Your email app will open with this note ready to send.</p>
            </header>

            <div className="contact-fields">
              <div className="contact-fields-pair">
                <label className={`field${errors.name ? ' field-error' : ''}`}>
                  <span className="field-label">
                    Name <em>*</em>
                  </span>
                  <input
                    className="field-control"
                    name="name"
                    value={form.name}
                    onChange={update('name')}
                    autoComplete="name"
                    placeholder="Your name"
                    required
                  />
                  {errors.name ? <span className="field-hint">{errors.name}</span> : null}
                </label>
                <label className={`field${errors.email ? ' field-error' : ''}`}>
                  <span className="field-label">
                    Email <em>*</em>
                  </span>
                  <input
                    className="field-control"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={update('email')}
                    autoComplete="email"
                    placeholder="name@email.com"
                    required
                  />
                  {errors.email ? <span className="field-hint">{errors.email}</span> : null}
                </label>
              </div>

              <div className="contact-fields-pair">
                <label className="field">
                  <span className="field-label">Phone</span>
                  <input
                    className="field-control"
                    name="phone"
                    value={form.phone}
                    onChange={update('phone')}
                    autoComplete="tel"
                    placeholder="Optional"
                  />
                </label>
                <label className="field">
                  <span className="field-label">Project type</span>
                  <select
                    className="field-control"
                    name="projectType"
                    value={form.projectType}
                    onChange={update('projectType')}
                  >
                    <option value="">Select a type</option>
                    {projectTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className={`field${errors.message ? ' field-error' : ''}`}>
                <span className="field-label">
                  Message <em>*</em>
                </span>
                <textarea
                  className="field-control"
                  name="message"
                  value={form.message}
                  onChange={update('message')}
                  rows={5}
                  placeholder="Role, timeline or a short project note"
                  required
                />
                {errors.message ? <span className="field-hint">{errors.message}</span> : null}
              </label>
            </div>

            <div className="contact-form-foot">
              <button className="btn btn-primary btn-lg" type="submit">
                Send message
                <FiSend />
              </button>
              {submitted ? (
                <p className="alert" role="status">
                  Thanks — your email client should open with the message ready to send.
                </p>
              ) : (
                <p className="contact-form-note">Required fields are marked with *</p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
