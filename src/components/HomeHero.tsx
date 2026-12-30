import { useEffect, useState } from 'react'
import { motion, MotionConfig, useReducedMotion } from 'framer-motion'
import { Link, routes } from '../router'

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
    const delay = !isDeleting && typedCount === phrase.length ? 1100 : isDeleting ? 38 : 72
    const timeout = window.setTimeout(() => {
      if (!isDeleting && typedCount === phrase.length) setIsDeleting(true)
      else if (isDeleting && typedCount === 0) {
        setHighlightIndex(current => (current + 1) % highlights.length)
        setIsDeleting(false)
      } else setTypedCount(current => current + (isDeleting ? -1 : 1))
    }, delay)
    return () => window.clearTimeout(timeout)
  }, [highlightIndex, isDeleting, reduced, typedCount])

  const currentHighlight = highlights[highlightIndex]
  const visibleHighlight = reduced ? currentHighlight : currentHighlight.slice(0, typedCount)

  return <MotionConfig reducedMotion="user">
    <section id="home" className="landing-hero relative isolate overflow-hidden bg-[#00008B] text-white">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <img src="/pages/home/hero/office.png" alt="" className="absolute inset-0 size-full object-cover object-center" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#00008bf5_0%,#00008be6_28%,#00008b9c_52%,#00008b4d_72%,#00008b1f_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,#00008b4d_0%,#00008b15_28%,transparent_48%)]" />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100svh-84px)] w-[min(100%-120px,1248px)] items-center justify-between gap-12 py-12 max-lg:w-[calc(100%-40px)] max-lg:gap-7 max-md:h-[calc(100svh-77px)] max-md:min-h-[calc(100svh-77px)] max-md:flex-col max-md:items-stretch max-md:justify-center max-md:gap-8 max-md:py-9">
        <motion.div
          className="w-full max-w-[600px] flex-1 max-md:flex-none"
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .45 }}
        >
          <h1 className="max-w-[6000px] font-heading text-[clamp(44px,4.4vw,62px)] font-extrabold leading-[1.12] tracking-[-0.04em]">
            Run your whole business from one ERP.
          </h1>
          <p className="mt-7 max-w-[560px] text-[clamp(17px,1.45vw,20px)] leading-[1.5] text-[#eef0ff]">
            Birqai ERP gives your team a clearer view of the business, cuts repetitive coordination and helps everyone make confident decisions as you grow.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link to={routes.contact} className="inline-flex min-h-[53px] items-center justify-center rounded-lg bg-white px-8 py-3 text-[15px] font-bold text-[#00008B] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#f0f2ff]">
              Get started
            </Link>
            <Link to={routes.features} className="inline-flex min-h-[53px] items-center justify-center rounded-lg border-2 border-[#b9c5ff] bg-[#00008B]/35 px-8 py-3 text-[15px] font-bold text-white transition hover:-translate-y-0.5 hover:bg-white/10">
              Explore features
            </Link>
          </div>
          <p className="mt-8 inline-flex min-h-8 flex-wrap items-center gap-x-3 gap-y-1 text-[15px] font-semibold text-[#e7ebff]" aria-label={`100% ${currentHighlight}`}>
            <span className="size-2.5 rounded-full bg-[#66e4c6] shadow-[0_0_16px_#66e4c699]" aria-hidden="true" />
            <span>100%</span>
            <span className="inline-grid min-w-[20ch] items-center font-bold text-[#8cebd8]" aria-live="off">
              <span className="invisible col-start-1 row-start-1" aria-hidden="true">Data-Driven Decisions</span>
              <motion.span className="col-start-1 row-start-1" aria-hidden="true">
                {visibleHighlight}<span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[.12em] animate-pulse bg-[#8cebd8]" />
              </motion.span>
            </span>
          </p>
        </motion.div>

        {/* <motion.aside
          aria-label="Launch offer"
          className="relative w-[clamp(280px,24vw,328px)] shrink-0 translate-x-1 translate-y-[40px] rounded-[14px] bg-white px-[30px] pt-[35px] pb-[35px] text-[#171d70] shadow-[0_24px_70px_#050a3c66] max-md:mx-auto max-md:w-[min(100%,328px)] max-md:translate-x-0 max-md:translate-y-0"
          initial={reduced ? false : { opacity: 0, y: 14, scale: .98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: .5, delay: .12 }}
        >
          <strong className="block text-xl font-extrabold">Launch offer</strong>
          <span className="mt-3 block font-heading text-[clamp(64px,5.7vw,80px)] font-extrabold leading-[.84] tracking-[-.07em]">20%</span>
          <span className="mt-1 block font-heading text-[clamp(64px,5.7vw,80px)] font-extrabold leading-[.86] tracking-[-.065em]">off</span>
          <p className="mt-3 text-[17px] leading-snug text-[#263371]">All plans for 3 months</p>
          <Link to={routes.pricing + '?offer=launch-20'} className="mt-3 inline-flex min-h-[30px] w-full items-center justify-center rounded-lg bg-[#171d70] px-4 py-1 text-[14px] font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#252e91]">
            Claim offer
          </Link>
        </motion.aside> */}
      </div>
    </section>
  </MotionConfig>
}
