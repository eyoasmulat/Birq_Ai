import { useEffect } from 'react'
import { motion, MotionConfig, useReducedMotion } from 'framer-motion'
import { ArrowRight, Check, Layers3 } from 'lucide-react'
import { plans } from '../data/content'
import { HeroGradient } from '../components/HeroGradient'

export function PricingPage({ embedded = false }: { embedded?: boolean }) {
  const reduced = useReducedMotion()
  useEffect(() => {
    if (embedded) return
    const previous = document.title
    document.title = 'Pricing | Birqai'
    return () => { document.title = previous }
  }, [embedded])
  return <MotionConfig reducedMotion="user">
      <div className={'pricing-page' + (embedded ? ' pricing-embedded' : '')}>
      <HeroGradient/>
      <div className="wrap">
        <motion.div className="pricing-intro" initial={reduced ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <span className="about-eyebrow">Birqai Pricing</span>
          <h1>Plans for every stage.</h1>
          <p>Choose a starting point for your organization. Compare workspace access, modules and support across the three plans.</p>
        </motion.div>
        <div className="pricing-grid">
          {plans.map((plan, index) => <motion.article key={plan.name} className={'pricing-card' + (plan.name === 'Normal' ? ' pricing-recommended' : '')}
            initial={reduced ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }} whileHover={reduced ? undefined : { y: -4, scale: 1.015 }} onPointerMove={event => { const bounds = event.currentTarget.getBoundingClientRect(); event.currentTarget.style.setProperty('--spot-x', `${event.clientX - bounds.left}px`); event.currentTarget.style.setProperty('--spot-y', `${event.clientY - bounds.top}px`) }} transition={{ duration: 0.35, delay: index * 0.08 }}>
            <div className="pricing-card-head"><span className="about-icon"><Layers3 size={23}/></span>
              {plan.name === 'Normal' && <span className="pricing-badge">Recommended</span>}
            </div>
            <h2>{plan.name}</h2><p className="pricing-audience">{plan.audience}</p>
            <div className="pricing-price">ETB {plan.price}</div>
            <p className="pricing-note">per month · sample price</p>
            <div className="pricing-users">{plan.users}</div>
            <ul>{plan.features.map(feature => <li key={feature}><Check size={18}/><span>{feature}</span></li>)}</ul>
            <a className={'btn ' + (plan.name === 'Normal' ? 'btn-primary' : 'btn-outline')} href={'/contact?plan=' + encodeURIComponent(plan.name)}>
              {plan.button} <ArrowRight size={17}/>
            </a>
          </motion.article>)}
        </div>
        <p className="pricing-disclaimer">Prices and limits are samples and are subject to Birqai confirmation.</p>
        <div className="pricing-help"><div><h2>Need help choosing?</h2><p>Tell us about your team and the work you want to manage.</p></div>
          <a href="/contact" className="btn btn-primary">Contact Us <ArrowRight size={18}/></a>
        </div>
      </div>
    </div>
  </MotionConfig>
}
