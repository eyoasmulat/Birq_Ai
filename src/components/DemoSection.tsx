import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Send } from 'lucide-react'
import { HeroGradient } from './HeroGradient'

export function DemoSection() {
  const reduced = useReducedMotion()
  return <section aria-labelledby="demo-title" className="relative isolate overflow-hidden border-y border-[#00008B]/10 bg-[#eee7f0] px-4 py-12 text-[#00008B] sm:px-8 lg:min-h-[220px] lg:py-14">
    <HeroGradient/>
    <motion.div className="relative z-10 mx-auto grid min-h-full max-w-[1320px] items-center gap-6 lg:grid-cols-[.9fr_1.1fr] lg:gap-10"
      initial={reduced ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .3 }} transition={{ duration: .4 }}>
      <div>
        <p className="mb-2 text-xs font-bold tracking-[.14em]">GET A DEMO</p>
        <h2 id="demo-title" className="font-heading text-[clamp(30px,3vw,40px)] font-bold leading-tight tracking-[-.04em] text-[#00008B]">Experience Birqai ERP</h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#00008B]/75 sm:text-base">Get a personalized walkthrough for your organization. Our team can show you how connected workflows support your day-to-day operations.</p>
      </div>
      <div className="demo-form-shell">
        <form action="/contact" method="get" className="flex flex-col gap-2.5 sm:flex-row">
          <label htmlFor="demo-email" className="sr-only">Work email</label>
          <input id="demo-email" name="email" type="email" required autoComplete="email" placeholder="you@organization.com" className="min-h-12 min-w-0 flex-1 rounded-full border border-[#00008B]/30 bg-[#eee7f0] px-5 text-sm text-[#00008B] shadow-[inset_0_1px_2px_#00008B10] outline-none placeholder:text-[#00008B]/45 focus:border-[#00008B] focus:ring-2 focus:ring-[#00008B]/15"/>
          <button type="submit" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#00008B] px-5 font-semibold text-[#eee7f0] shadow-[0_8px_20px_#00008B25] transition hover:-translate-y-0.5 hover:shadow-[0_12px_26px_#00008B35]"><Send size={16}/>Get Demo <ArrowRight size={16}/></button>
        </form>
      </div>
    </motion.div>
  </section>
}
