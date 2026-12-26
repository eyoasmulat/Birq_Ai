import { ArrowRight, Check, Gift } from 'lucide-react'
import { motion, MotionConfig, useReducedMotion } from 'framer-motion'
import { navigationSurface } from '../styles/appearance'

const highlights = ['Connected departments', 'Shared workspace', 'Clear reporting']

export function HomeHero() {
  const reduced = useReducedMotion()
  return <MotionConfig reducedMotion="user">
    <section id="home" className={'landing-hero relative z-20 isolate overflow-visible text-[#eee7f0] ' + navigationSurface}>
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <img src="/home-hero-office.png" alt="" className="absolute inset-0 size-full object-cover object-center" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#00008Bbf_0%,#00008B99_38%,#00008B57_67%,#00008B24_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,#00008B40_0%,transparent_38%)]" />
      </div>
      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-116px)] w-[calc(100%-64px)] max-w-[1440px] items-center pb-36 pt-10 max-md:w-[calc(100%-32px)] max-md:flex-col max-md:items-stretch max-md:justify-center max-md:gap-7 max-md:pb-8">
        <motion.div className="max-w-[600px]" initial={reduced ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45 }}>
          <h1 className="max-w-[13ch] font-heading text-[clamp(32px,3.8vw,56px)] font-extrabold leading-[1.18] tracking-[-0.04em]">
            The All-in-One ERP Software to Drive <span className="block text-[#b9b9e5]">Your Enterprise</span>
          </h1>
          <p className="mt-5 max-w-xl text-[clamp(15px,1.3vw,19px)] leading-relaxed text-[#eee7f0]/85">Optimize your operations, centralize your data, and make better decisions with one connected ERP workspace.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-[#344f91] px-5 py-3 font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#4564ad]">Request a Demo <ArrowRight size={16} /></a>
            <a href="/features" className="inline-flex items-center gap-2 rounded-xl border border-[#eee7f0]/45 bg-[#00008B]/45 px-5 py-3 font-semibold text-[#eee7f0] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#eee7f0]/15">Explore Features <ArrowRight size={16} /></a>
          </div>
          <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#eee7f0]/85">
            {highlights.map(item => <li key={item} className="flex items-center gap-1.5"><Check size={14} className="text-[#b9b9e5]" />{item}</li>)}
          </ul>
        </motion.div>
        <motion.aside aria-label="Launch offer" className="absolute right-[2%] top-[38%] w-[clamp(190px,18vw,230px)] rounded-2xl border border-[#00008B]/10 bg-[#f8f7fb] px-5 pb-5 pt-8 text-center text-[#00008B] shadow-[0_18px_48px_#11182f55] max-md:static max-md:mx-auto max-md:w-[min(100%,250px)]" initial={reduced ? false : { opacity: 0, y: 12, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: .5, delay: .16 }}>
          <span className="absolute -top-6 left-1/2 grid size-12 -translate-x-1/2 place-items-center rounded-full border-4 border-[#f8f7fb] bg-[#737fc0] text-[#f8f7fb] shadow-[0_8px_20px_#00008B45]"><Gift size={23}/></span>
          <strong className="block text-lg font-bold">Launch Offer</strong>
          <span className="mt-1 block text-[38px] font-extrabold leading-tight tracking-tight">-20%</span>
          <span className="block text-sm">on all plans for 3 months</span>
          <a href="/pricing?offer=launch-20" className="mt-4 inline-flex min-h-10 w-full items-center justify-center rounded-lg bg-[#344f91] px-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#4564ad]">Claim Offer</a>
        </motion.aside>
      </div>
    </section>
  </MotionConfig>
}
