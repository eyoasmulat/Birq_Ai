import { motion, MotionConfig, useReducedMotion } from 'framer-motion'
import {
  ArrowRight, BrainCircuit, Building2, Check, Cloud, Database, GraduationCap,
  Headphones, Layers3, Link2, Monitor, Network,
} from 'lucide-react'
import { HeroGradient } from '../components/HeroGradient'
import { linkProps, routes, useDocumentTitle } from '../router'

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
  useDocumentTitle('About Us | Birqai')

  return <MotionConfig reducedMotion="user">
    <div className="about-page about-editorial-page">
      <HeroGradient />
      <div className="about-editorial-wrap">
        <section className="about-editorial-hero">
          <motion.div className="about-editorial-copy" initial={reduced ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55, ease: 'easeOut' }}>

            <h1>
              <span className="text-[#00008B]">Built by AIT Technology to Bring Clarity to </span>
              <span className="text-[#00008B]">
                Complex Operations.
              </span>
            </h1>
            <div className="hero-accent-strip hero-accent-strip-left" aria-hidden="true"><span /></div>
            <motion.p initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .5, delay: .28 }}>
              We engineer enterprise software designed for how modern organizations actually operate — uniting commercial growth, daily execution, people operations, physical inventory, and financial accounting in one disciplined platform. Birqai connects teams around shared information, clearer processes, and practical tools for managing work from start to finish.
            </motion.p>
            <motion.a className="about-editorial-cta" {...linkProps(routes.features)} whileHover={reduced ? undefined : { y: -2, scale: 1.01 }} whileTap={reduced ? undefined : { scale: .98 }}>
              Explore Operation ERP <ArrowRight size={16} />
            </motion.a>
          </motion.div>
          <motion.div aria-label="Birqai ERP tablet workspace" className="about-editorial-device" initial={reduced ? false : { opacity: 0, x: 18, scale: .96 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ duration: .6, delay: .12 }}>
            <img src="/pages/about/hero/tablet.png" alt="Tablet mockup displaying the BIRQAI ERP calendar workspace" width={864} height={1152} />
          </motion.div>
        </section>

        <section className="about-reference-section about-reference-who" aria-labelledby="about-who-title">
          <div className="about-reference-who-intro">
            <motion.div className="about-reference-who-copy" initial={reduced ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .45 }}>
              <span className="about-reference-eyebrow">About AIT Technology</span>
              <h2 id="about-who-title">Who we are</h2>
              <p>AIT Technology is a technology company committed to helping businesses modernize their operations through innovative software solutions and digital transformation.

                We combine software engineering expertise, business process understanding, and user-centered design to develop practical, reliable, and adaptable technology solutions that address real organizational challenges.

                As part of our commitment to improving business operations, we developed BIRQAI ERP, an integrated enterprise resource planning platform designed to help organizations manage their departments, resources, information, and daily activities through one centralized system.

                Our focus is to simplify complex business processes, reduce manual operations, improve collaboration, and provide organizations with better control and visibility over their business activities.</p>

            </motion.div>
            <motion.figure className="about-reference-who-visual" initial={reduced ? false : { opacity: 0, x: 18, scale: .98 }} whileInView={{ opacity: 1, x: 0, scale: 1 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .55, delay: .08 }}>
              <img src="/pages/about/who-we-are/phone.png" alt="Phone mockup showing the AIT ERP sign-in screen" width={864} height={1145} loading="lazy" />
            </motion.figure>
          </div>
          <div className="about-reference-principles" role="group" aria-label="Our mission, core values, and vision">
            <motion.article className="about-reference-principle" initial={reduced ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .35 }}>
              <span className="about-reference-principle-check"><Check aria-hidden="true" size={32} strokeWidth={3} /></span>
              <div><h3>Mission</h3><p>To empower organizations with innovative, reliable, and integrated technology solutions that simplify business operations, improve productivity, and support sustainable organizational growth.</p></div>
            </motion.article>
            <motion.article className="about-reference-principle" initial={reduced ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .35, delay: .06 }}>
              <span className="about-reference-principle-check"><Check aria-hidden="true" size={32} strokeWidth={3} /></span>
              <div><h3>Core Values</h3><p>We bring these values to our work by exploring useful technology, building secure and dependable systems, listening to our customers, and designing software that makes everyday work easier.</p></div>
            </motion.article>
            <motion.article className="about-reference-principle" initial={reduced ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .35, delay: .12 }}>
              <span className="about-reference-principle-check"><Check aria-hidden="true" size={32} strokeWidth={3} /></span>
              <div><h3>Vision</h3><p>To become a trusted technology partner by delivering intelligent and adaptable digital solutions that transform how organizations operate, collaborate, and achieve their business goals.</p></div>
            </motion.article>
          </div>
        </section>

        <motion.section className="about-reference-engineering" aria-labelledby="about-engineering-title" initial={reduced ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .45 }}>
          <div className="about-reference-engineering-copy"><span className="about-reference-eyebrow">How we build</span><h2 id="about-engineering-title">Building with modern technology</h2><p>Our engineering practices keep solutions maintainable, adaptable, and easy to use.</p></div>
          <ul className="about-reference-engineering-list">{engineeringCapabilities.map(({ icon: Icon, label }) => <li key={label}><span className="about-reference-engineering-icon"><Icon size={17} /></span>{label}</li>)}</ul>
        </motion.section>

        <motion.section className="about-reference-section about-reference-audiences" aria-labelledby="about-audiences-title" initial={reduced ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .45 }}>
          <div className="about-reference-section-heading"><span className="about-reference-eyebrow">Who we serve</span><h2 id="about-audiences-title">Built for organizations moving forward</h2></div>
          <div className="about-reference-audience-list">
            {audiences.map(({ icon: Icon, title, text }, index) => <motion.article key={title} className="about-reference-audience-item" initial={reduced ? false : { opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .32, delay: index * .05 }}>
              <Icon aria-hidden="true" className="about-reference-audience-icon" size={22} /><div><h3>{title}</h3><p>{text}</p></div>
            </motion.article>)}
          </div>
        </motion.section>

      </div>
    </div>
  </MotionConfig>
}
