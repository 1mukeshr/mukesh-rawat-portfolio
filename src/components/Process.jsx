import {
  FiActivity,
  FiCode,
  FiLayers,
  FiLink,
  FiMessageCircle,
  FiPenTool,
  FiUploadCloud,
} from 'react-icons/fi'
import SectionHeading from './common/SectionHeading'
import { processSteps } from '../data/content'

const steps = [
  { ...processSteps[0], icon: FiMessageCircle, tone: 'tone-ui' },
  { ...processSteps[1], icon: FiLayers, tone: 'tone-react' },
  { ...processSteps[2], icon: FiPenTool, tone: 'tone-ui' },
  { ...processSteps[3], icon: FiCode, tone: 'tone-html' },
  { ...processSteps[4], icon: FiLink, tone: 'tone-postman' },
  { ...processSteps[5], icon: FiActivity, tone: 'tone-speed' },
  { ...processSteps[6], icon: FiUploadCloud, tone: 'tone-ai' },
]

export default function Process() {
  return (
    <section className="section" id="process">
      <div className="section-inner">
        <SectionHeading
          kicker="09 - Method"
          title="How I Build"
          subtitle="A clear path from requirements to a production-ready frontend."
        />

        <ol className="process-track">
          {steps.map((step) => {
            const Icon = step.icon
            return (
              <li className="process-step" key={step.id}>
                <span className="process-rail">
                  <span className={`icon-well ${step.tone}`}>
                    <Icon aria-hidden />
                  </span>
                </span>
                <div className="process-copy">
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
