import { useEffect, type ReactNode } from 'react'
import { motion, MotionConfig, useReducedMotion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Eye, HeartHandshake, Layers3, LifeBuoy, LockKeyhole, Target, Users } from 'lucide-react'
import { HeroGradient } from '../components/HeroGradient'

const values = [
  { icon: Layers3, title: 'Simplicity', text: 'Everyday tasks should be easy to learn and complete.' },
  { icon: LockKeyhole, title: 'Security', text: 'People should see only the information their role allows.' },
  { icon: CheckCircle2, title: 'Accountability', text: 'Important actions and decisions should be traceable.' },
  { icon: LifeBuoy, title: 'Support', text: 'Users should get help when they need it.' },
]

function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const reduced = useReducedMotion()
  const isCard = className.includes('about-card')
  return <motion.div className={className}
    initial={reduced ? false : { opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    whileHover={isCard && !reduced ? { y: -6, scale: 1.015 } : undefined}
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: 0.5, delay, ease: 'easeOut' }}>
    {children}
  </motion.div>
}

export function AboutPage() {
  const reduced = useReducedMotion()
  useEffect(() => {
    const previous = document.title
    document.title = 'About Us | Birqai'
    return () => { document.title = previous }
  }, [])

  return <MotionConfig reducedMotion="user">
    <div className="about-page">
      <HeroGradient/>
      <section className="about-hero">
        <div className="wrap about-hero-content">
          <motion.div className="about-hero-copy"
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}>
            <span className="about-eyebrow">About Birqai</span>
            <h1>One workspace for the way you work.</h1>
            <p>Birqai brings an organization’s daily work into one place, connecting human resources, customer relations, projects, inventory, procurement, finance and documents so teams can work from shared, accurate information.</p>
          </motion.div>
        </div>
      </section>

      <section className="wrap about-section about-story">
        <Reveal>
          <span className="about-eyebrow">Why Birqai</span>
          <h2>From scattered records to shared work</h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p>Many organizations keep records in separate spreadsheets, paper files and chat messages. Information becomes hard to find, approvals slow down and work gets repeated. Birqai brings these steps into clear processes, so requests can be recorded, reviewed and followed from start to finish.</p>
        </Reveal>
      </section>

      <section className="wrap about-section about-pair" aria-label="Mission and vision">
        {([
          [Target, 'Our Mission', 'Help organizations work more efficiently through simple, connected and secure technology.'],
          [Eye, 'Our Vision', 'Become a trusted management platform for growing organizations in Ethiopia and beyond.'],
        ] as const).map(([Icon, title, text], i) => <Reveal key={title} delay={i * 0.08} className="about-card">
          <span className="about-icon"><Icon size={25}/></span>
          <h3>{title}</h3><p>{text}</p>
        </Reveal>)}
      </section>

      <section className="about-values">
        <div className="wrap about-section">
          <Reveal><span className="about-eyebrow">What guides us</span><h2>Our Values</h2></Reveal>
          <div className="about-values-grid">
            {values.map(({ icon: Icon, title, text }, i) => <Reveal key={title} delay={i * 0.06} className="about-card">
              <span className="about-icon"><Icon size={23}/></span>
              <h3>{title}</h3><p>{text}</p>
            </Reveal>)}
          </div>
        </div>
      </section>

      <section className="wrap about-section about-pair">
        <Reveal className="about-card">
          <span className="about-icon"><Users size={25}/></span>
          <h3>Who We Serve</h3>
          <p>Birqai is designed for organizations managing staff, customers, projects and resources across departments. Managers gain a clearer view of progress, while employees have one place to manage their work and requests.</p>
        </Reveal>
        <Reveal className="about-card" delay={0.08}>
          <span className="about-icon"><HeartHandshake size={25}/></span>
          <h3>Our Commitment</h3>
          <p>We keep improving the system around how people actually work, so it stays useful as their organizations grow.</p>
        </Reveal>
      </section>
      <div className="wrap about-end">
        <a className="btn btn-primary" href="/#contact">Contact Us <ArrowRight size={18}/></a>
      </div>
    </div>
  </MotionConfig>
}
