import { useEffect } from 'react'
import { motion, MotionConfig, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { HeroGradient } from '../components/HeroGradient'

const reasons = [
  { title: 'One System', text: 'Departments share records across one workspace, reducing separate files and repeated typing.' },
  { title: 'Controlled Access', text: 'Roles and permissions help protect sensitive information and give people the access their work requires.' },
  { title: 'Clear History', text: 'Audit logs show what happened and who did it, supporting accountability and review.' },
  { title: 'Less Follow-Up', text: 'Automatic reminders and escalations keep deadlines and pending work in view.' },
  { title: 'Better Decisions', text: 'Reports bring work and business data together so managers can review progress and plan next steps.' },
  { title: 'Intelligent Assistance', text: 'AI tools help users find information, summarize reports, and understand business trends.' },
]

function Reason({ index, side }: { index: number; side: 'left' | 'right' }) {
  const reduced = useReducedMotion()
  const { title, text } = reasons[index]
  return <motion.article className={'why-reason why-reason-' + side}
    initial={reduced ? false : { opacity: 0, x: index < 3 ? -20 : 20 }}
    whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.15 }}
    whileHover={reduced ? undefined : { y: -4, scale: 1.015 }}
    onPointerMove={event => {
      const bounds = event.currentTarget.getBoundingClientRect()
      event.currentTarget.style.setProperty('--spot-x', `${event.clientX - bounds.left}px`)
      event.currentTarget.style.setProperty('--spot-y', `${event.clientY - bounds.top}px`)
    }}
    transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}>
    <div className="why-reason-copy"><h2>{title}</h2><p>{text}</p></div>
    <span className="why-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
  </motion.article>
}

export function WhyPage() {
  const reduced = useReducedMotion()
  useEffect(() => {
    const previous = document.title
    document.title = 'Why Choose Birqai | Birqai'
    return () => { document.title = previous }
  }, [])
  return <MotionConfig reducedMotion="user">
    <div className="why-page">
      <HeroGradient/>
      <div className="wrap">
                <motion.div className="why-intro" initial={reduced ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <span className="about-eyebrow">Why Choose Birqai</span>
          <h1><span className="text-[#26345b]">Connected work, </span><span className="text-gradient-brand">clearer results.</span></h1>
          <div className="hero-accent-strip" aria-hidden="true"><span /></div>
          <p>Birqai brings departments, processes, and information together so your people can move work forward with confidence.</p>
        </motion.div>
        <div className="why-orbit">
          <svg aria-hidden="true" className="why-connectors" viewBox="0 0 1200 620" preserveAspectRatio="none" fill="none">
            <defs><marker id="why-arrow" markerWidth="5" markerHeight="5" refX="4.5" refY="2.5" orient="auto"><path d="M0 0 5 2.5 0 5Z" fill="#26345b"/></marker></defs>
            <path d="M600 310C485 220 430 95 390 84" markerEnd="url(#why-arrow)"/>
            <path d="M600 310C485 280 430 280 390 300" markerEnd="url(#why-arrow)"/>
            <path d="M600 310C485 390 430 515 390 535" markerEnd="url(#why-arrow)"/>
            <path d="M600 310C715 220 770 95 810 84" markerEnd="url(#why-arrow)"/>
            <path d="M600 310C715 280 770 280 810 300" markerEnd="url(#why-arrow)"/>
            <path d="M600 310C715 390 770 515 810 535" markerEnd="url(#why-arrow)"/>
          </svg>
          <div className="why-column">{[0, 1, 2].map(index => <Reason key={index} index={index} side="left"/>)}</div>
          <div className="why-center" aria-hidden="true">
            <motion.span initial={reduced ? false : { scale: 0.92, opacity: 0.6 }} whileInView={{ scale: 1.2, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>?</motion.span>
          </div>
          <div className="why-column">{[3, 4, 5].map(index => <Reason key={index} index={index} side="right"/>)}</div>
        </div>
        <motion.section className="why-end" initial={reduced ? false : { opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div><h2>Bring your work together</h2><p>Give your teams one place to manage daily work, follow progress and share information.</p></div>
          <a className="btn btn-primary" href="/contact">Contact Us <ArrowRight size={18}/></a>
        </motion.section>
      </div>
    </div>
  </MotionConfig>
}
