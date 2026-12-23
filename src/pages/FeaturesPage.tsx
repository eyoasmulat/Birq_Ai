import { useEffect } from 'react'
import { motion, MotionConfig, useReducedMotion } from 'framer-motion'
import { ArrowRight, BarChart3, Bot, CheckCircle2, Database, GitBranch, UsersRound, Workflow, Zap } from 'lucide-react'

const features = [
  { icon: Bot, title: 'AI-Powered Capabilities', description: 'Intelligent assistance helps employees find information, summarize reports and understand business trends. Teams can spend less time gathering routine information and more time making informed decisions.' },
  { icon: Workflow, title: 'Integrated Workflows', description: 'Related activities connect across departments through a structured process. A request can move from the team that starts it to the people responsible for the next action, keeping everyone aware of its progress.' },
  { icon: UsersRound, title: 'Role-Based Access', description: 'Permissions determine which modules, pages and actions are available to each user. Employees see the tools and information relevant to their responsibilities.' },
  { icon: BarChart3, title: 'Reports and Analytics', description: 'Review business activity through reports that bring information together across the organization. Managers can compare results, spot changes and share findings with their teams.' },
  { icon: Database, title: 'Centralized Information', description: 'Business records are organized in one place for authorized users. Teams can refer to shared information while working across departments, reducing the need for separate copies.' },
  { icon: CheckCircle2, title: 'Approval Management', description: 'Requests that need authorization are sent to the responsible reviewers. Teams can follow the status of a request and see where a decision is still needed.' },
  { icon: Zap, title: 'Process Automation', description: 'Automated workflows and background tasks reduce repeated manual work. Routine activities can move forward consistently, giving teams more time for work that needs their attention.' },
]

function FeatureCard({ index }: { index: number }) {
  const reduced = useReducedMotion()
  const { icon: Icon, title, description } = features[index]
  return <motion.article className="core-card"
    initial={reduced ? false : { opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: 0.5, delay: (index % 3) * 0.07 }}>
    <div className="core-card-top">
      <span className="core-icon"><Icon size={29} strokeWidth={1.7}/></span>
    </div>
    <h3><span className="core-title-number">{String(index + 1).padStart(2, '0')}. </span>{title}</h3>
    <p>{description}</p>
  </motion.article>
}

export function FeaturesPage() {
  const reduced = useReducedMotion()
  useEffect(() => {
    const previous = document.title
    document.title = 'Features | Birqai'
    return () => { document.title = previous }
  }, [])
  return <MotionConfig reducedMotion="user">
    <div className="features-page">
      <section className="core-hero">
        <div className="core-hex" aria-hidden="true"><span/><span/><span/></div>
        <motion.div className="wrap core-hero-copy" initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <span className="core-kicker">Birqai ERP</span>
          <h1>Features</h1>
          <p>Birqai brings your organization’s work together, with shared capabilities across the system and dedicated modules for each department.</p>
          <a href="#core-features" className="core-hero-link">Explore core features <ArrowRight size={18}/></a>
        </motion.div>
      </section>
      <section id="core-features" className="core-section">
        <div className="wrap">
          <div className="core-heading"><span className="core-kicker">Connected capabilities</span><h2>Core system features</h2>
            <p>Explore the capabilities that help teams work together across Birqai.</p>
          </div>
          <div className="core-grid">{features.map((feature, index) => <FeatureCard key={feature.title} index={index}/>)}</div>
          <div className="core-actions">
            <a href="/#features" className="btn btn-primary"><GitBranch size={18}/> Explore department modules</a>
            <a href="/#contact" className="btn">Contact Us <ArrowRight size={18}/></a>
          </div>
        </div>
      </section>
    </div>
  </MotionConfig>
}
