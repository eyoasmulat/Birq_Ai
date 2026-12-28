import { useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from 'react'
import { motion, MotionConfig, useReducedMotion } from 'framer-motion'
import { ArrowRight, Check, Layers3 } from 'lucide-react'
import { plans } from '../data/content'
import { HeroGradient } from '../components/HeroGradient'
import { Modal } from '../components/Modal'
import { Link, useDocumentTitle, useRoute } from '../router'
import { useMediaQuery } from '../hooks/useMediaQuery'

const planDescriptions: Record<string, string> = {
  Starter: 'A practical starting plan for small teams that want their core work together in one workspace. It includes dashboard access, HR tools, tasks, chat, basic reports, and email support for up to 10 users.',
  Normal: 'A broader plan for growing organizations that need customer management and connected project, inventory, and procurement workflows. It supports up to 50 users, standard reports with CSV export, and email and phone support.',
  VIP: 'A full plan for large organizations that need every module, including finance, along with all reports, unlimited users, priority support, and training.',
}

export function PricingPage({ embedded = false }: { embedded?: boolean }) {
  const reduced = useReducedMotion() ?? false
  const isMobileCarousel = useMediaQuery('(max-width: 900px)')
  const { search } = useRoute()
  const hasLaunchOffer = new URLSearchParams(search).get('offer') === 'launch-20'
  const [activePlanIndex, setActivePlanIndex] = useState(() => Math.max(0, plans.findIndex(plan => plan.name === 'Normal')))
  const [selectedPlanName, setSelectedPlanName] = useState<string | null>(null)
  const carouselTouchStart = useRef<{ x: number; y: number } | null>(null)
  const selectedPlan = plans.find(plan => plan.name === selectedPlanName)

  useEffect(() => {
    if (!embedded || reduced || isMobileCarousel || selectedPlanName) return
    const interval = window.setInterval(() => {
      setActivePlanIndex(index => (index + 1) % plans.length)
    }, 4000)
    return () => window.clearInterval(interval)
  }, [embedded, reduced, isMobileCarousel, selectedPlanName])

  function handleCarouselTouchStart(event: TouchEvent<HTMLDivElement>) {
    const touch = event.touches[0]
    carouselTouchStart.current = { x: touch.clientX, y: touch.clientY }
  }

  function handleCarouselTouchEnd(event: TouchEvent<HTMLDivElement>) {
    const start = carouselTouchStart.current
    const touch = event.changedTouches[0]
    carouselTouchStart.current = null
    if (!start || !touch) return

    const deltaX = touch.clientX - start.x
    const deltaY = touch.clientY - start.y
    if (Math.abs(deltaX) < 48 || Math.abs(deltaX) < Math.abs(deltaY) * 1.25) return
    setActivePlanIndex(index => (index + (deltaX < 0 ? 1 : -1) + plans.length) % plans.length)
  }

  function handleCarouselKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!embedded || event.target !== event.currentTarget) return
    if (event.key === 'ArrowRight') setActivePlanIndex(index => (index + 1) % plans.length)
    if (event.key === 'ArrowLeft') setActivePlanIndex(index => (index - 1 + plans.length) % plans.length)
  }

  useDocumentTitle(embedded ? undefined : 'Pricing | Birqai')
  return <MotionConfig reducedMotion="user">
    <div id={embedded ? 'pricing' : undefined} className={'pricing-page' + (embedded ? ' pricing-embedded' : '')}>
      <HeroGradient />
      <div className="wrap">
        <motion.div className="pricing-intro" initial={reduced ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>

          <h1>Plans for every stage.</h1>
          <p>Choose a starting point for your organization. Compare workspace access, modules and support across the three plans.</p>
          {hasLaunchOffer && <p className="mt-3 inline-flex rounded-full bg-[#00008B] px-4 py-1.5 text-sm font-semibold text-[#eee7f0]">Launch offer applied: 20% off all plans for 3 months</p>}
        </motion.div>

        <div
          className="pricing-grid"
          role={embedded ? 'region' : undefined}
          aria-label={embedded ? 'Pricing plans. Use the left and right arrow keys to browse.' : undefined}
          aria-roledescription={embedded ? 'carousel' : undefined}
          tabIndex={embedded ? 0 : undefined}
          onKeyDown={handleCarouselKeyDown}
          onTouchStart={embedded ? handleCarouselTouchStart : undefined}
          onTouchEnd={embedded ? handleCarouselTouchEnd : undefined}
          onTouchCancel={embedded ? () => { carouselTouchStart.current = null } : undefined}
        >
          {plans.map((plan, index) => {
            const relativePosition = (index - activePlanIndex + plans.length) % plans.length
            const carouselPosition = relativePosition === 0 ? 'center' : relativePosition === 1 ? 'right' : 'left'
            return (
              <motion.article
                key={plan.name}
                className={'pricing-card' + (plan.name === 'Normal' ? ' pricing-recommended' : '') + (embedded ? ` pricing-carousel-${carouselPosition} pricing-carousel-selectable` : '')}
                role={embedded ? 'group' : undefined}
                aria-label={embedded ? `Select the ${plan.name} plan in the carousel` : undefined}
                tabIndex={embedded ? 0 : undefined}
                onClick={() => { if (embedded) setActivePlanIndex(index) }}
                onKeyDown={event => {
                  if (!embedded || event.target !== event.currentTarget) return
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    setActivePlanIndex(index)
                  }
                }}
                initial={reduced ? false : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={reduced || embedded ? undefined : { y: -4, scale: 1.015 }}
                onPointerMove={event => {
                  const bounds = event.currentTarget.getBoundingClientRect()
                  event.currentTarget.style.setProperty('--spot-x', `${event.clientX - bounds.left}px`)
                  event.currentTarget.style.setProperty('--spot-y', `${event.clientY - bounds.top}px`)
                }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
              >
                <div className="pricing-card-head"><span className="about-icon"><Layers3 size={23} /></span>
                  {plan.name === 'Normal' && <span className="pricing-badge">Recommended</span>}
                </div>
                <h2>{plan.name}</h2><p className="pricing-audience">{plan.audience}</p>
                <div className="pricing-price">ETB {plan.price}</div>
                <p className="pricing-note">per month · sample price</p>
                <div className="pricing-users">{plan.users}</div>
                <ul>{plan.features.map(feature => <li key={feature}><Check size={18} /><span>{feature}</span></li>)}</ul>
                <button type="button" className="pricing-detail-button" aria-haspopup="dialog" onClick={() => setSelectedPlanName(plan.name)}>View plan details</button>
                <Link className={'btn ' + (plan.name === 'Normal' ? 'btn-primary' : 'btn-outline')} to={'/contact?plan=' + encodeURIComponent(plan.name) + (hasLaunchOffer ? '&offer=launch-20' : '')}>
                  {plan.button} <ArrowRight size={17} />
                </Link>
              </motion.article>
            )
          })}
        </div>
        {embedded && <div className="pricing-carousel-controls" role="group" aria-label="Pricing plan carousel controls">
          <div className="pricing-carousel-steps" role="group" aria-label="Choose the featured plan">
            {plans.map((plan, index) => <button
              key={plan.name}
              type="button"
              className={index === activePlanIndex ? 'is-active' : ''}
              aria-label={`Feature the ${plan.name} plan`}
              aria-pressed={index === activePlanIndex}
              onClick={() => setActivePlanIndex(index)}
            ><span aria-hidden="true" /></button>)}
          </div>
          <span className="pricing-carousel-status">Featured: {plans[activePlanIndex].name}</span>
        </div>}
      </div>
      {selectedPlan && <Modal title={selectedPlan.name + ' plan details'} onClose={() => setSelectedPlanName(null)}>
        <div className="pricing-modal-content mt-4">
          <p className="text-sm leading-6 text-[#52617a]">{planDescriptions[selectedPlan.name]}</p>
          <div className="pricing-modal-price mt-4 flex items-end justify-between gap-4 rounded-xl border border-[#00008B]/10 bg-[#f5f7fc] p-4">
            <span className="text-xs font-semibold uppercase tracking-wide text-[#52617a]">Sample monthly price</span>
            <strong className="font-heading text-2xl font-extrabold text-[#00008B]">ETB {selectedPlan.price}</strong>
          </div>
          <p className="mt-3 text-sm text-[#52617a]"><strong className="text-[#00008B]">Best for:</strong> {selectedPlan.audience} · {selectedPlan.users.toLowerCase()}</p>
          <h3 className="mt-5 font-heading text-sm font-extrabold text-[#00008B]">Included in this plan</h3>
          <ul className="mt-2 grid gap-2 text-sm text-[#52617a]">{selectedPlan.features.map(feature => <li key={feature} className="flex items-start gap-2"><Check size={16} className="mt-0.5 shrink-0 text-[#00008B]" />{feature}</li>)}</ul>
          <Link className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#00008B] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#155EEF]" to={'/contact?plan=' + encodeURIComponent(selectedPlan.name) + (hasLaunchOffer ? '&offer=launch-20' : '')}>
            Talk to us about {selectedPlan.name} <ArrowRight size={16} />
          </Link>
        </div>
      </Modal>}
    </div>
  </MotionConfig>
}
