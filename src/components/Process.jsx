import {
  MdChatBubbleOutline,
  MdCode,
  MdHub,
  MdMap,
  MdPalette,
  MdRocketLaunch,
  MdSpeed,
} from 'react-icons/md'
import SectionHeading from './common/SectionHeading'
import { processSteps } from '../data/content'

const steps = [
  { ...processSteps[0], icon: MdChatBubbleOutline },
  { ...processSteps[1], icon: MdMap },
  { ...processSteps[2], icon: MdPalette },
  { ...processSteps[3], icon: MdCode },
  { ...processSteps[4], icon: MdHub },
  { ...processSteps[5], icon: MdSpeed },
  { ...processSteps[6], icon: MdRocketLaunch },
]

export default function Process() {
  return (
    <section className="section" id="process">
      <div className="section-inner">
        <SectionHeading
          kicker="09 — Method"
          title="How I Build"
          subtitle="A clear path from requirements to a production-ready frontend."
        />

        <div className="process-row">
          <div className="process-row-line" />
          <div className="process-steps">
            {steps.map((step) => {
              const Icon = step.icon
              return (
                <article className="process-step" key={step.id}>
                  <span className="brand-mark brand-fill process-dot">
                    <Icon aria-hidden />
                  </span>
                  <em>{step.id}</em>
                  <strong>{step.title}</strong>
                  <p>{step.text}</p>
                </article>
              )
            })}
          </div>
        </div>

        <div className="process-stack">
          <div className="process-stack-line" />
          {steps.map((step) => {
            const Icon = step.icon
            return (
              <article className="process-mobile" key={step.id}>
                <span className="brand-mark brand-fill process-dot">
                  <Icon aria-hidden />
                </span>
                <div className="card card-hover process-mobile-card">
                  <em>{step.id}</em>
                  <strong>{step.title}</strong>
                  <p>{step.text}</p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
