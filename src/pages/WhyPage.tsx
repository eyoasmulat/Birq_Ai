import { useEffect } from 'react'
import { motion, MotionConfig, useReducedMotion } from 'framer-motion'
import { ArrowRight, BarChart3, Bot, Clock3, Layers3, Bell, UsersRound } from 'lucide-react'

const reasons = [
  { icon: Layers3, title: 'One System', text: 'Departments share records across one workspace. HR, sales, projects, inventory and finance can work from connected information, reducing separate files and repeated typing.' },
  { icon: UsersRound, title: 'Controlled Access', text: 'Roles and permissions help protect sensitive information. Employees see what their work requires, and administrators manage who views or changes records.' },
  { icon: Clock3, title: 'Clear History', text: 'Audit logs show what happened and who did it. This supports accountability and makes changes or unusual activity easier to investigate.' },
  { icon: Bell, title: 'Less Follow-Up', text: 'Automatic reminders and escalations keep deadlines and pending work in view. Delayed items can reach the right person’s attention.' },
  { icon: BarChart3, title: 'Better Decisions', text: 'Reports bring work and business data into view. Managers can review progress, spot problems and plan next steps using recorded information.' },
  { icon: Bot, title: 'Intelligent Assistance', text: 'AI-powered tools help users find information, summarize reports and understand business trends, while people remain responsible for decisions.' },
]

function Reason({ index }: { index: number }) {
  const reduced = useReducedMotion()
  const { icon: Icon, title, text } = reasons[index]
  return <motion.article className="why-reason"
    initial={reduced ? false : { opacity: 0, x: index < 3 ? -20 : 20 }}
    whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}>
    <span className="why-icon"><Icon size={25}/></span>
    <h2><span>{String(index + 1).padStart(2, '0')}. </span>{title}</h2>
    <p>{text}</p>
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
      <div className="wrap">
        <motion.div className="why-intro" initial={reduced ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <span className="about-eyebrow">Why Choose Birqai</span>
          <h1>Connected work, from every angle.</h1>
          <p>Birqai brings your departments, processes and information together, so people can spend less time chasing updates and more time moving work forward.</p>
        </motion.div>
        <div className="why-orbit">
          <div className="why-column">{[0, 1, 2].map(index => <Reason key={index} index={index}/>)}</div>
          <div className="why-center" aria-hidden="true">
            <motion.span initial={reduced ? false : { scale: 0.92, opacity: 0.6 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>?</motion.span>
            <motion.img src="/birqai-person.png" alt="" initial={reduced ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}/>
          </div>
          <div className="why-column">{[3, 4, 5].map(index => <Reason key={index} index={index}/>)}</div>
        </div>
        <motion.section className="why-end" initial={reduced ? false : { opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div><h2>Bring your work together</h2><p>Give your teams one place to manage daily work, follow progress and share information.</p></div>
          <a className="btn btn-primary" href="/#contact">Contact Us <ArrowRight size={18}/></a>
        </motion.section>
      </div>
    </div>
  </MotionConfig>
}
