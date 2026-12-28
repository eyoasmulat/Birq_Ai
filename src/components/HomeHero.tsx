import { ArrowRight, Gift } from 'lucide-react'
import { useEffect, useState } from 'react'
import { motion, MotionConfig, useReducedMotion } from 'framer-motion'
import { Link } from '../router'

const highlights = [
  'Connected Operations',
  'Business Visibility',
  'Smarter Workflows',
  'Data-Driven Decisions',
  'Enterprise Control',
]

export function HomeHero() {
  const reduced = useReducedMotion()
  const [highlightIndex, setHighlightIndex] = useState(0)
  const [typedCount, setTypedCount] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    if (reduced) return
    const phrase = highlights[highlightIndex]
    let delay = isDeleting ? 38 : 72

    if (!isDeleting && typedCount === phrase.length) delay = 1100

    const timeout = window.setTimeout(() => {
      if (!isDeleting && typedCount === phrase.length) {
        setIsDeleting(true)
      } else if (isDeleting && typedCount === 0) {
        setHighlightIndex(current => (current + 1) % highlights.length)
        setIsDeleting(false)
      } else {
        setTypedCount(current => current + (isDeleting ? -1 : 1))
      }
    }, delay)

    return () => window.clearTimeout(timeout)
  }, [highlightIndex, isDeleting, reduced, typedCount])

  const currentHighlight = highlights[highlightIndex]
  const visibleHighlight = reduced ? currentHighlight : currentHighlight.slice(0, typedCount)

  return <MotionConfig reducedMotion="user">
    <section id="home" className="landing-hero site-grid-surface relative z-20 isolate overflow-visible text-[#eee7f0]">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <img src="/home-hero-office.png" alt="" className="absolute inset-0 size-full object-cover object-center" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#00008Bbf_0%,#00008B99_38%,#00008B57_67%,#00008B24_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,#00008B40_0%,transparent_38%)]" />
      </div>
      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-77px)] w-[calc(100%-64px)] max-w-[1440px] items-center py-10 max-lg:w-[calc(100%-32px)] max-lg:flex-col max-lg:items-stretch max-lg:justify-center max-lg:gap-7 max-lg:py-8">
        <motion.div className="max-w-[600px]" initial={reduced ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45 }}>

          <h1 className="max-w-[17ch] font-heading text-[clamp(32px,3.8vw,56px)] font-extrabold leading-[1.12] tracking-[-0.04em]">
            The All-in-One ERP Software to Drive Your Enterprise Forward.
          </h1>

          <p className="mt-5 flex min-h-12 flex-wrap items-center gap-x-2 text-white" aria-label={`100% ${currentHighlight}`}>
            <span className="shrink-0 text-3xl font-extrabold leading-none tracking-tight sm:text-4xl">100%</span>
            <span className="inline-grid min-w-[18ch] items-center text-lg font-semibold sm:min-w-[22ch] sm:text-2xl" aria-live="off">
              <span className="invisible col-start-1 row-start-1" aria-hidden="true">Data-Driven Decisions</span>
              <motion.span
                className="col-start-1 row-start-1 bg-gradient-to-r from-[#74e5ce] via-[#a7f0d7] to-[#88caff] bg-clip-text text-transparent drop-shadow-[0_2px_10px_#38d7b655]"
                aria-hidden="true"
              >
                {visibleHighlight}<span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[.12em] animate-pulse bg-[#8cebd8]" />
              </motion.span>
            </span>
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-[#344f91] px-5 py-3 font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#4564ad]">Get Started <ArrowRight size={16} /></a>
            <a href="/features" className="inline-flex items-center gap-2 rounded-xl border border-[#eee7f0]/45 bg-[#00008B]/45 px-5 py-3 font-semibold text-[#eee7f0] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#eee7f0]/15">Explore Features <ArrowRight size={16} /></a>
          </div>
        </motion.div>
        <motion.aside aria-label="Launch offer" className="absolute right-[2%] top-[38%] w-[clamp(190px,18vw,230px)] rounded-2xl border border-[#00008B]/10 bg-[#f8f7fb] px-5 pb-5 pt-8 text-center text-[#00008B] shadow-[0_18px_48px_#11182f55] max-lg:static max-lg:mx-auto max-lg:w-[min(100%,250px)]" initial={reduced ? false : { opacity: 0, y: 12, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: .5, delay: .16 }}>
          <span className="absolute -top-6 left-1/2 grid size-12 -translate-x-1/2 place-items-center rounded-full border-4 border-[#f8f7fb] bg-[#737fc0] text-[#f8f7fb] shadow-[0_8px_20px_#00008B45]"><Gift size={23} /></span>
          <strong className="block text-lg font-bold">Launch Offer</strong>
          <span className="mt-1 block text-[38px] font-extrabold leading-tight tracking-tight">-20%</span>
          <span className="block text-sm">on all plans for 3 months</span>
          <Link to="/?offer=launch-20#pricing" className="mt-4 inline-flex min-h-10 w-full items-center justify-center rounded-lg bg-[#344f91] px-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#4564ad]">Claim Offer</Link>
        </motion.aside>
      </div>
    </section>
  </MotionConfig>
}
