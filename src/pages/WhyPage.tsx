import { useEffect } from 'react'
import { motion, MotionConfig, useReducedMotion } from 'framer-motion'
import { ArrowRight, BrainCircuit, Check, Code2, Eye, Layers3, ShieldCheck, Sparkles } from 'lucide-react'
import { SiInertia, SiLaravel, SiMysql, SiReact, SiTypescript } from 'react-icons/si'
import { HeroGradient } from '../components/HeroGradient'
import { modules } from '../data/content'

const reasons = [
  { title: 'All-in-One Business Management', text: 'Connect HR, finance, CRM, inventory, procurement and daily operations in one shared workspace.' },
  { title: 'Intelligent Automation', text: 'Coordinate approvals, notifications, reminders and task hand-offs with configurable workflows.' },
  { title: 'AI-Powered Business Insights', text: 'Use AI-assisted analysis, information discovery and reporting to support informed decisions.' },
  { title: 'Advanced Security & Access Control', text: 'Use role permissions, approvals and activity tracking to keep business information controlled.' },
  { title: 'Real-Time Business Visibility', text: 'Bring reports and operational updates together for a clearer view of organizational activity.' },
  { title: 'Flexible & Scalable Platform', text: 'Configure departments, roles and workflows to fit different teams and changing requirements.' },
]

const moduleCards = [
  { source: 'Human resources', title: 'Human Resources & Employee Management' },
  { source: 'Finance', title: 'Finance & Accounting' },
  { source: 'CRM', title: 'Customer Relationship Management' },
  { source: 'Inventory', title: 'Inventory Management' },
  { source: 'Procurement', title: 'Procurement Management' },
  { source: 'Operations', title: 'Projects & Daily Operations' },
  { source: 'Chat', title: 'Team Chat & Meetings' },
  { source: 'Reports', title: 'Reports & Business Analytics' },
  { source: 'Documents', title: 'Document Management' },
]

const aiCapabilities = [
  'AI-powered business insights',
  'Intelligent data analysis',
  'Automated workflow assistance',
  'Smart information discovery',
  'Decision-support capabilities',
]

const securityCapabilities = [
  'Role-based access control',
  'Department-level permissions',
  'Digital approval workflows',
  'Activity and audit tracking',
  'Controlled document access',
]

const reportingCapabilities = [
  'Interactive dashboards',
  'Financial and department reports',
  'Inventory and procurement insights',
  'Audit and executive reporting',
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
      <HeroGradient />
      <div className="wrap">
        {/* <motion.div className="why-intro" initial={reduced ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <span className="about-eyebrow">Why Choose Birqai</span>
          <h1><span className="text-[#00008B]">Everything Your Business Needs. </span><span className="text-gradient-brand">One Intelligent ERP Platform.</span></h1>

          <div className="hero-accent-strip" aria-hidden="true"><span /></div>

        </motion.div> */}
        <motion.div className="why-benefits-intro" initial={reduced ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .4 }}>
          <span>WHY BUSINESSES CHOOSE BIRQAI</span>
          <h2>One connected platform for better control.</h2>
          <p>Discover how Birqai simplifies business management, connects departments and helps organizations maintain control of their operations.</p>
        </motion.div>
        <div className="why-orbit">
          <div className="why-column">{[0, 1, 2].map(index => <Reason key={index} index={index} side="left" />)}</div>
          <div className="why-center" aria-hidden="true">
            <motion.span initial={reduced ? false : { scale: 0.92, opacity: 0.6 }} whileInView={{ scale: 1.2, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>?</motion.span>
          </div>
          <div className="why-column">{[3, 4, 5].map(index => <Reason key={index} index={index} side="right" />)}</div>
        </div>
        <motion.section className="why-added-section why-modules-section" aria-labelledby="why-modules-title" initial={reduced ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ duration: .5 }}>
          <div className="why-added-heading">
            <span className="why-section-kicker"><Layers3 size={14} /> ONE CONNECTED BUSINESS PLATFORM</span>
            <h2 id="why-modules-title">Every Department. One Connected System.</h2>
            <p>Birqai connects essential departments so teams can coordinate work, share relevant information and manage organizational processes in one place.</p>
          </div>
          <div className="why-module-grid">
            {moduleCards.map(({ source, title }, index) => {
              const module = modules.find(item => item.name === source)
              if (!module) return null
              const Icon = module.icon
              return <motion.article key={source} className="why-module-card" initial={reduced ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .35, delay: (index % 3) * .06 }} whileHover={reduced ? undefined : { y: -4 }}>
                <span className="why-module-icon"><Icon size={19} /></span>
                <span className="why-module-copy"><strong>{title}</strong><span>{module.text}</span></span>
                <span className="why-module-index">{String(index + 1).padStart(2, '0')}</span>
              </motion.article>
            })}
          </div>
        </motion.section>

        <motion.section className="why-added-section why-ai-section" aria-labelledby="why-ai-title" initial={reduced ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .5 }}>
          <div className="why-ai-copy">
            <span className="why-ai-kicker"><Sparkles size={14} /> AI & INNOVATION</span>
            <h2 id="why-ai-title">Smarter Business Management with AI</h2>
            <p>Bring intelligence into everyday work. Birqai’s AI integration can help teams analyze information, discover business knowledge and review useful insights to support informed decisions.</p>
            <a href="/features" className="why-ai-link">Explore AI features <ArrowRight size={16} /></a>
          </div>
          <div className="why-ai-capabilities" aria-label="AI capabilities">
            <div className="why-ai-core"><BrainCircuit size={32} /><span>AI-assisted workspace</span></div>
            {aiCapabilities.map((item, index) => <motion.div key={item} className="why-ai-capability" initial={reduced ? false : { opacity: 0, x: 12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: .3, delay: .1 + index * .06 }}>
              <span><Check size={13} /></span>{item}
            </motion.div>)}
          </div>
        </motion.section>

        <div className="why-control-grid">
          <motion.section className="why-detail-panel why-security-panel" aria-labelledby="why-security-title" initial={reduced ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .45 }}>
            <span className="why-detail-icon"><ShieldCheck size={20} /></span>
            <span className="why-section-kicker">SECURITY & INTERNAL CONTROL</span>
            <h2 id="why-security-title">Your Business. Your Data. Your Control.</h2>
            <p>Set access by role and department, define responsibilities, monitor activity and use structured approvals across the organization.</p>
            <ul>{securityCapabilities.map(item => <li key={item}><Check size={14} />{item}</li>)}</ul>
          </motion.section>
          <motion.section className="why-detail-panel why-reporting-panel" aria-labelledby="why-reporting-title" initial={reduced ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .45, delay: .08 }}>
            <span className="why-detail-icon"><Eye size={20} /></span>
            <span className="why-section-kicker">BUSINESS INTELLIGENCE & REPORTING</span>
            <h2 id="why-reporting-title">Turn Business Data into Meaningful Insights.</h2>
            <p>Use centralized reports, visual dashboards and operational summaries to review activity and performance across the organization.</p>
            <ul>{reportingCapabilities.map(item => <li key={item}><Check size={14} />{item}</li>)}</ul>
          </motion.section>
        </div>


        <motion.section className="why-end" initial={reduced ? false : { opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div><h2>Ready to Move Your Business Forward?</h2><p>Bring your business operations together, improve visibility and create more connected workflows with Birqai.</p></div>
          <div className="why-cta-actions"><a className="btn btn-primary" href="/contact">Request a Demo <ArrowRight size={18} /></a><a className="btn btn-outline" href="/contact">Contact Our Team</a></div>
        </motion.section>
      </div>
    </div>
  </MotionConfig>
}
