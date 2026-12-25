import { useEffect } from 'react'
import { motion, MotionConfig, useReducedMotion } from 'framer-motion'
import { ArrowRight, Database, Radar, ShieldCheck, Target, Workflow } from 'lucide-react'
import { HeroGradient } from '../components/HeroGradient'

const story = [
  { icon: Database, title: 'Connected Operations', text: 'Birqai brings finance, customer work, projects, people, inventory, procurement, and documents into one organized platform. Teams can follow requests and updates from shared records instead of repeating work across separate tools.' },
  { icon: Target, title: 'Mission & Vision', text: 'Our mission is to help organizations manage daily work with clarity through connected and dependable technology. Our vision is to become a trusted digital backbone for growing teams as their operations become more complex.' },
]

const principles = [
  { icon: Database, title: 'Single Source of Truth', text: 'Shared records help teams use consistent customer, finance, project, HR, and inventory information. Changes remain connected to the work they affect, giving people a clearer view of current details.' },
  { icon: ShieldCheck, title: 'Governance Built Into Work', text: 'Role-based access, clear approval paths, and recorded activity support responsible operations. Teams can control who sees information and who can approve or update it.' },
  { icon: Workflow, title: 'Local Reality, Enterprise Rigor', text: 'Workflows account for local calendars, currency, tax requirements, and practical business needs. Clear steps and permissions help organizations stay consistent as they grow.' },
  { icon: Radar, title: 'Actionable Intelligence', text: 'Reports and timely alerts help teams notice important work, understand progress, and decide what needs attention. Managers can review shared information and plan follow-up with more confidence.' },
]

export function AboutPage() {
  const reduced = useReducedMotion()
  useEffect(() => {
    const previous = document.title
    document.title = 'About Us | Birqai'
    return () => { document.title = previous }
  }, [])

  return <MotionConfig reducedMotion="user">
    <div className="about-page about-editorial-page">
      <HeroGradient />
      <main className="about-editorial-wrap">
        <section className="about-editorial-hero">
          <motion.div className="about-editorial-copy" initial={reduced ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55, ease: 'easeOut' }}>
      
            <h1>
              <span className="text-[#26345b]">Built by AIT Technology to Bring Clarity to </span>
              <motion.span
                className="text-gradient-brand inline-block"
                initial={reduced ? false : { opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: .65, delay: .18 }}
              >
                Complex Operations.
              </motion.span>
            </h1>
            <div className="hero-accent-strip hero-accent-strip-left" aria-hidden="true"><span /></div>
            <motion.p initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .5, delay: .28 }}>
              We engineer enterprise software designed for how modern organizations actually operate-uniting commercial growth, daily execution, people operations, physical inventory, and financial accounting in one disciplined platform. Birqai connects teams around shared information, clearer processes, and practical tools for managing work from start to finish.
            </motion.p>
            <motion.a className="about-editorial-cta" href="/features" whileHover={reduced ? undefined : { y: -2, scale: 1.01 }} whileTap={reduced ? undefined : { scale: .98 }}>
              Explore Operation ERP <ArrowRight size={16} />
            </motion.a>
          </motion.div>
          <motion.div aria-label="Birqai ERP laptop workspace" className="about-editorial-laptop" initial={reduced ? false : { opacity: 0, x: 18, scale: .96 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ duration: .6, delay: .12 }}>
            <img src="/about-erp-laptop-cutout.png" alt="Birqai ERP calendar workspace on a laptop" />
          </motion.div>
        </section>

        <section className="about-editorial-section" aria-labelledby="about-story-title">
          <h2 id="about-story-title">Our Story &amp; Purpose</h2>
          <p className="about-editorial-section-note">We focus on making everyday operations easier to understand, coordinate, and improve across an organization.</p>
          <div className="about-editorial-story-grid">
            {story.map(({ icon: Icon, title, text }, index) => <motion.article key={title} className="about-editorial-card about-story-card" initial={reduced ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .3 }} transition={{ duration: .4, delay: index * .08 }} whileHover={reduced ? undefined : { y: -4 }}>
              <span className="about-editorial-icon"><Icon size={25} /></span><div><h3>{title}</h3><p>{text}</p></div><span className="about-editorial-card-strip" />
            </motion.article>)}
          </div>
        </section>

        <section className="about-editorial-section about-principles-section" aria-labelledby="about-principles-title">
          <h2 id="about-principles-title">Our 4 Engineering Principles</h2>
          <p className="about-editorial-section-note">These principles guide how we shape features, permissions, workflows, and information across Birqai ERP.</p>
          <div className="about-editorial-principles-grid">
            {principles.map(({ icon: Icon, title, text }, index) => <motion.article key={title} className="about-editorial-card about-principle-card" initial={reduced ? false : { opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .4, delay: index * .06 }} whileHover={reduced ? undefined : { y: -4 }} onPointerMove={event => {
              const bounds = event.currentTarget.getBoundingClientRect()
              event.currentTarget.style.setProperty('--spot-x', `${event.clientX - bounds.left}px`)
              event.currentTarget.style.setProperty('--spot-y', `${event.clientY - bounds.top}px`)
            }}>
              <span className="about-editorial-icon"><Icon size={25} /></span><h3>{title}</h3><p>{text}</p><span className="about-editorial-card-strip" />
            </motion.article>)}
          </div>
        </section>

        <section className="about-editorial-industries" aria-labelledby="about-industries-title">
          <div><span className="about-editorial-kicker">Who we serve</span><h2 id="about-industries-title">Target Industries</h2><p className="about-industries-note">Birqai supports teams that coordinate customers, people, projects, and resources every day.</p></div>
          <div className="about-industry-list">
            {['Service & Consulting', 'BPO & Customer Support', 'Educational Institutions', 'Trading & Procurement'].map(label => <span key={label} className="about-industry-pill">{label}</span>)}
          </div>
        </section>

      </main>
    </div>
  </MotionConfig>
}
