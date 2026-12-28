import { useEffect } from 'react'
import { motion, MotionConfig, useReducedMotion } from 'framer-motion'
import {
  ArrowRight, BrainCircuit, Building2, Cloud, Database, GraduationCap,
  Headphones, Layers3, Lightbulb, Link2, Monitor, Network, ShieldCheck,
  Sparkles, Target,
} from 'lucide-react'
import { HeroGradient } from '../components/HeroGradient'

const values = [
  { icon: Lightbulb, title: 'Innovation', text: 'We keep exploring modern technology to improve how businesses work.' },
  { icon: ShieldCheck, title: 'Reliability', text: 'We build with care for security, quality, and consistency.' },
  { icon: Headphones, title: 'Customer Support', text: 'We listen to real challenges and help teams succeed.' },
  { icon: Sparkles, title: 'Usability', text: 'We design software that makes everyday work easier.' },
]

const engineeringCapabilities = [
  { icon: Monitor, label: 'Modern web applications' },
  { icon: Cloud, label: 'Cloud-ready architecture' },
  { icon: Link2, label: 'API integration' },
  { icon: Database, label: 'Data management and reporting' },
  { icon: BrainCircuit, label: 'Artificial intelligence integration' },
  { icon: Network, label: 'Responsive, user-centered interfaces' },
]

const audiences = [
  { icon: Building2, title: 'Growing Businesses', text: 'Coordinate activity and manage growth with a clearer view of daily work.' },
  { icon: Layers3, title: 'Established Enterprises', text: 'Bring complex processes and teams into a clearer shared view.' },
  { icon: Headphones, title: 'Service Organizations', text: 'Coordinate employees, customers, and service delivery.' },
  { icon: GraduationCap, title: 'Technology Companies', text: 'Organize people, projects, and internal operations in one place.' },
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
              <span className="text-[#00008B]">Built by AIT Technology to Bring Clarity to </span>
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

        <section className="about-reference-section about-reference-who" aria-labelledby="about-who-title">
          <div className="about-reference-intro-grid">
            <div className="about-reference-who-copy">
              <span className="about-reference-eyebrow">About AIT Technology</span>
              <h2 id="about-who-title">Who we are</h2>
              <p>AIT Technology is a technology company committed to helping businesses transform how they operate through thoughtful software.</p>
              <p>We combine modern software engineering, business process understanding, and user-centered design to build practical, reliable, and adaptable systems.</p>
            </div>
            <div className="about-reference-purpose">
              <article className="about-reference-purpose-card is-dark">
                <span className="about-reference-purpose-icon"><Target size={21} /></span>
                <div><h3>Our Mission</h3><p>Deliver accessible, reliable, and innovative solutions that simplify operations and empower organizations to achieve more.</p></div>
              </article>
              <article className="about-reference-purpose-card">
                <span className="about-reference-purpose-icon"><Network size={21} /></span>
                <div><h3>Our Vision</h3><p>Become a trusted technology partner for smarter, connected, and future-ready business management.</p></div>
              </article>
            </div>
          </div>
          <div className="about-reference-values-grid">
            {values.map(({ icon: Icon, title, text }, index) => <motion.article key={title} className="about-reference-value-card" initial={reduced ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .32, delay: index * .05 }} whileHover={reduced ? undefined : { y: -4 }}>
              <span className="about-reference-card-icon"><Icon size={21} /></span><h3>{title}</h3><p>{text}</p>
            </motion.article>)}
          </div>
        </section>

        <section className="about-reference-engineering" aria-labelledby="about-engineering-title">
          <div className="about-reference-engineering-copy"><span className="about-reference-eyebrow">How we build</span><h2 id="about-engineering-title">Building with modern technology</h2><p>Our engineering practices keep solutions maintainable, adaptable, and easy to use.</p></div>
          <ul className="about-reference-engineering-list">{engineeringCapabilities.map(({ icon: Icon, label }) => <li key={label}><span className="about-reference-engineering-icon"><Icon size={17} /></span>{label}</li>)}</ul>
        </section>

        <section className="about-reference-section" aria-labelledby="about-audiences-title">
          <div className="about-reference-section-heading"><span className="about-reference-eyebrow">Who we serve</span><h2 id="about-audiences-title">Built for organizations moving forward</h2></div>
          <div className="about-reference-audience-grid">
            {audiences.map(({ icon: Icon, title, text }, index) => <motion.article key={title} className="about-reference-audience-card" initial={reduced ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .32, delay: index * .05 }} whileHover={reduced ? undefined : { y: -4 }}>
              <span className="about-reference-card-icon"><Icon size={21} /></span><h3>{title}</h3><p>{text}</p>
            </motion.article>)}
          </div>
        </section>

      </main>
    </div>
  </MotionConfig>
}
