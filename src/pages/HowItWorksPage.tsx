import { useRef } from 'react'
import { motion, MotionConfig, useReducedMotion, useScroll } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { HeroGradient } from '../components/HeroGradient'
import { steps } from '../data/content'
import { Link, routes, useDocumentTitle } from '../router'

const stepScreens = [
  { src: '/pages/how-it-works/screens/step-1-dashboard.png', label: 'dashboard overview' },
  { src: '/pages/how-it-works/screens/step-2-calendar.png', label: 'calendar schedule' },
  { src: '/pages/how-it-works/screens/step-3-tasks.png', label: 'tasks and deadlines' },
  { src: '/pages/how-it-works/screens/step-4-weekly-plan.png', label: 'weekly plan commitments' },
  { src: '/pages/how-it-works/screens/step-5-weekly-report.png', label: 'weekly planning overview' },
]

function TimelineStep({ index }: { index: number }) {
  const reduced = useReducedMotion()
  const step = steps[index]
  const screen = stepScreens[index]
  const number = String(index + 1).padStart(2, '0')
  const reverse = index % 2 === 1
  return <motion.li className={'how-step' + (reverse ? ' how-step-reverse' : '')}
    initial={reduced ? false : { opacity: 0, y: 34 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.18 }}
    transition={{ duration: 0.65, ease: 'easeOut' }}>
    <div className="how-step-copy">
      <span className="how-step-label">Step {number}</span>
      <h2>{step.title}</h2>
      <p className="how-step-summary">{step.summary}</p>
      <p>{step.detail}</p>
    </div>
    <div className="how-step-number" aria-hidden="true"><span>{number}</span></div>
    <motion.div className="how-step-image"
      initial={reduced ? false : { x: reverse ? -22 : 22, opacity: 0.65 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}>
      <div className="how-laptop">
        <img className="how-laptop-screen" src={screen.src} alt={`Birqai ${screen.label} screen for the ${step.title} step`} loading={index === 0 ? 'eager' : 'lazy'} width={1920} height={866} />
        <img className="how-laptop-frame" src="/pages/how-it-works/device/laptop-frame.png" alt="" aria-hidden="true" loading={index === 0 ? 'eager' : 'lazy'} width={1180} height={680} />
      </div>
    </motion.div>
  </motion.li>
}

export function HowItWorksPage() {
  const timeline = useRef<HTMLOListElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: timeline, offset: ['start center', 'end center'] })
  useDocumentTitle('How It Works | Birqai')

  return <MotionConfig reducedMotion="user">
    <div className="how-page">
      <HeroGradient />
      <section className="how-intro">
        <motion.div className="wrap"
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <span className="about-eyebrow">How Birqai works</span>
          <h1>From setup to reporting.</h1>

        </motion.div>
      </section>
      <div className="wrap">
        <div className="how-timeline">
          <div className="how-timeline-line" aria-hidden="true">
            <motion.div style={{ scaleY: reduced ? 1 : scrollYProgress }} />
          </div>
          <ol className="how-step-list" ref={timeline}>
            {steps.map((step, index) => <TimelineStep key={step.title} index={index} />)}
          </ol>
        </div>
        <div className="how-actions">
          <Link to="/#home" className="btn"><ArrowLeft size={18} /> Back to Home</Link>
          <Link to={routes.contact} className="btn btn-primary">Contact Us <ArrowRight size={18} /></Link>
        </div>
      </div>
    </div>
  </MotionConfig>
}

