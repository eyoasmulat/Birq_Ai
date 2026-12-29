import { ArrowRight, Gift } from 'lucide-react'
import { motion, MotionConfig, useReducedMotion } from 'framer-motion'
import { Link, routes } from '../router'

export function HomeHero() {
  const reduced = useReducedMotion()

  return <MotionConfig reducedMotion="user">
    <section id="home" className="landing-hero relative isolate overflow-hidden bg-[#10145d] text-white">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <img src="/home-hero-office.png" alt="" className="absolute inset-0 size-full object-cover object-center" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#10145df2_0%,#10145ddd_38%,#10145d9c_69%,#10145d80_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,#10145d88_0%,transparent_43%)]" />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100svh-77px)] w-[min(100%-64px,1440px)] items-center justify-between gap-12 py-12 max-lg:w-[calc(100%-40px)] max-lg:gap-7 max-md:min-h-[calc(100svh-68px)] max-md:flex-col max-md:items-stretch max-md:justify-center max-md:gap-8 max-md:py-9">
        <motion.div
          className="w-full max-w-[760px] flex-1"
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .45 }}
        >
          <h1 className="max-w-[11ch] font-heading text-[clamp(44px,5.2vw,76px)] font-extrabold leading-[1.04] tracking-[-0.045em]">
            Run your whole business from one ERP.
          </h1>
          <p className="mt-6 max-w-[740px] text-[clamp(17px,1.75vw,24px)] leading-[1.55] text-[#eef0ff]">
            Birqai ERP gives your team a clearer view of the business, cuts repetitive coordination and helps everyone make confident decisions as you grow.
          </p>
          <div className="mt-7 flex flex-wrap gap-4">
            <Link to={routes.contact} className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl bg-white px-7 py-3 text-base font-bold text-[#10145d] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#f0f2ff]">
              Get started <ArrowRight size={18} />
            </Link>
            <Link to={routes.features} className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl border-2 border-[#b9c5ff] bg-[#10145d]/35 px-7 py-3 text-base font-bold text-white transition hover:-translate-y-0.5 hover:bg-white/10">
              Explore features <ArrowRight size={18} />
            </Link>
          </div>
          <p className="mt-7 inline-flex items-center gap-3 text-lg font-semibold text-[#e7ebff]">
            <span className="size-3 rounded-full bg-[#66e4c6] shadow-[0_0_16px_#66e4c699]" aria-hidden="true" />
            100% connected
          </p>
        </motion.div>

        <motion.aside
          aria-label="Launch offer"
          className="relative w-[clamp(270px,25vw,370px)] shrink-0 rounded-[26px] bg-white px-8 py-8 text-[#171d70] shadow-[0_24px_70px_#050a3c66] max-md:mx-auto max-md:w-[min(100%,370px)]"
          initial={reduced ? false : { opacity: 0, y: 14, scale: .98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: .5, delay: .12 }}
        >
          <span className="absolute -top-5 right-7 grid size-11 place-items-center rounded-full bg-[#66e4c6] text-[#10145d] shadow-md"><Gift size={21} /></span>
          <strong className="block text-xl font-extrabold">Launch offer</strong>
          <span className="mt-5 block font-heading text-[clamp(76px,8vw,108px)] font-extrabold leading-[.82] tracking-[-.07em]">20%</span>
          <span className="mt-2 block font-heading text-[clamp(66px,7vw,92px)] font-extrabold leading-[.9] tracking-[-.065em]">off</span>
          <p className="mt-5 text-lg leading-snug text-[#263371]">All plans for 3 months</p>
          <Link to={routes.pricing + '?offer=launch-20'} className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-[#171d70] px-5 py-3 text-base font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#252e91]">
            Claim offer <ArrowRight className="ml-2" size={17} />
          </Link>
        </motion.aside>
      </div>
    </section>
  </MotionConfig>
}
