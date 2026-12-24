import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export function HomeCtaSection() {
  const reduced = useReducedMotion()
  return <section aria-labelledby="home-cta-title" className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_78%_42%,rgba(238,231,240,.12),transparent_40%),linear-gradient(135deg,#202d53,#26345b_55%,#202d53)] px-4 py-14 text-[#eee7f0] sm:px-8 lg:py-20">
    <svg aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 h-full w-full" viewBox="0 0 1600 800" preserveAspectRatio="none" fill="none">
      <path className="hero-wave" d="M-80 160C210 55 365 160 565 220S935 295 1115 180 1430 55 1680 150" stroke="#eee7f0" strokeOpacity=".12" strokeWidth="4"/>
      <path className="hero-wave hero-wave-four" d="M-80 680C180 590 385 645 570 700S930 760 1120 650 1435 555 1680 635" stroke="#eee7f0" strokeOpacity=".1" strokeWidth="3"/>
    </svg>
    <div className="relative z-10 mx-auto grid max-w-[1320px] items-center gap-8 lg:grid-cols-[.95fr_1.05fr] lg:gap-10">
      <motion.div initial={reduced ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .35 }} transition={{ duration: .45 }}>
        <span className="inline-flex rounded-full border border-[#eee7f0]/25 bg-[#eee7f0]/[.07] px-4 py-1.5 text-xs font-semibold tracking-[.14em]">READY TO GET STARTED</span>
        <h2 id="home-cta-title" className="mt-5 max-w-2xl font-heading text-[clamp(34px,4.2vw,54px)] font-bold leading-[1.08] tracking-[-.045em]">Ready to simplify your business operations?</h2>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-[#eee7f0]/80 sm:text-lg">Bring your teams, workflows, and business insights together in one connected AIT ERP workspace.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="/features" className="inline-flex items-center gap-2 rounded-full bg-[#eee7f0] px-5 py-3 font-semibold text-[#26345b] shadow-[0_10px_26px_#11182f50] transition hover:-translate-y-0.5 hover:shadow-[0_15px_34px_#11182f70]">Explore Features <ArrowRight size={17}/></a>
          <a href="/contact" className="inline-flex items-center gap-2 rounded-full border border-[#eee7f0]/55 bg-[#26345b]/35 px-5 py-3 font-semibold text-[#eee7f0] transition hover:bg-[#eee7f0]/10">Contact Our Team <ArrowRight size={17}/></a>
        </div>
      </motion.div>
      <motion.div className="relative mx-auto w-full max-w-[720px]" initial={reduced ? false : { opacity: 0, x: 18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .5, delay: .08 }}>
        <div aria-hidden="true" className="absolute inset-[18%_8%_8%] rounded-full bg-[#eee7f0]/10 blur-3xl"/>
        <img src="/birqai-dashboard-laptop.png" alt="AIT ERP dashboard displayed on a laptop" className="relative block w-full object-contain drop-shadow-[0_20px_35px_#11182f88]"/>
      </motion.div>
    </div>
  </section>
}
