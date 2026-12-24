import { useEffect, useRef } from 'react'
import { motion, MotionConfig, useReducedMotion, useScroll } from 'framer-motion'
import { ArrowLeft, ArrowRight, Laptop } from 'lucide-react'
import { HeroGradient } from '../components/HeroGradient'

const steps = [
  { title: 'Set Up', summary: 'Add departments, employees, roles and permissions.', description: 'Create your organization’s structure in the system. Assign roles and permissions so each person can access the information their role allows.' },
  { title: 'Record', summary: 'Enter requests, tasks, customers and transactions.', description: 'Teams record their daily work in one place, reducing scattered files and the need to type the same information repeatedly.' },
  { title: 'Approve', summary: 'Send requests to the responsible people for review.', description: 'Reviewers check the details and make a decision. Each request follows a clear approval process with accountability along the way.' },
  { title: 'Track', summary: 'Follow progress, deadlines and stock levels.', description: 'Managers and teams monitor work as it moves forward, helping them spot delays or shortages early and take action.' },
  { title: 'Report', summary: 'View reports and export them as CSV files.', description: 'Review organizational performance, share updates and use reports to plan the next steps.' },
]

function TimelineStep({ index }: { index: number }) {
  const reduced = useReducedMotion()
  const step = steps[index]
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
      <p>{step.description}</p>
    </div>
    <div className="how-step-number" aria-hidden="true"><span>{number}</span></div>
    <motion.div className="how-step-image"
      initial={reduced ? false : { x: reverse ? -22 : 22, opacity: 0.65 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}>
      <img src="/how-it-works-dashboard.png" alt={'AIT ERP dashboard illustrating the ' + step.title + ' step'} loading={index === 0 ? 'eager' : 'lazy'} />
    </motion.div>
  </motion.li>
}

export function HowItWorksPage() {
  const timeline = useRef<HTMLOListElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: timeline, offset: ['start center', 'end center'] })
  useEffect(() => {
    const previous = document.title
    document.title = 'How It Works | Birqai'
    return () => { document.title = previous }
  }, [])

  return <MotionConfig reducedMotion="user">
    <div className="how-page">
      <HeroGradient/>
      <section className="how-intro">
        <motion.div className="wrap"
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <span className="about-eyebrow">How Birqai works</span>
          <h1>From setup to reporting.</h1>
          <p>Five connected steps bring your organization’s daily work into one place. Information is entered once and can be followed as work moves forward.</p>
        </motion.div>
      </section>
      <div className="wrap">
        <div className="how-timeline">
          <div className="how-timeline-line" aria-hidden="true">
            <motion.div style={{ scaleY: reduced ? 1 : scrollYProgress }}/>
          </div>
          <ol className="how-step-list" ref={timeline}>
          {steps.map((step, index) => <TimelineStep key={step.title} index={index}/>)}
          </ol>
        </div>
        <motion.section className="how-example"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}>
          <span className="about-icon"><Laptop size={25}/></span>
          <div><span className="about-eyebrow">In practice</span><h2>Following a laptop request</h2>
            <p>An employee requests a laptop. The responsible person approves it, procurement orders it, the warehouse receives it and the laptop is assigned to the employee. The request can be followed along the way.</p>
          </div>
        </motion.section>
        <div className="how-actions">
          <a href="/#home" className="btn"><ArrowLeft size={18}/> Back to Home</a>
          <a href="/#contact" className="btn btn-primary">Contact Us <ArrowRight size={18}/></a>
        </div>
      </div>
    </div>
  </MotionConfig>
}

