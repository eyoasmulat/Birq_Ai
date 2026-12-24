import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, BellRing, ChartNoAxesCombined, ShieldCheck, Workflow } from 'lucide-react'

const capabilities = [
  { icon: Workflow, label: 'Automated Workflows' },
  { icon: ChartNoAxesCombined, label: 'Predictive Insights' },
  { icon: ShieldCheck, label: 'Secure ERP Access' },
  { icon: BellRing, label: 'Smart Notifications' },
]
const audiences = ['Leadership', 'Finance Teams', 'Operations', 'Managers', 'Employees']

export function AiErpSection() {
  const reduced = useReducedMotion()
  return <section aria-labelledby="ai-erp-title" className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_50%_38%,rgba(238,231,240,.1),transparent_52%),linear-gradient(135deg,#202d53_0%,#26345b_52%,#202d53_100%)] px-4 py-16 text-[#eee7f0] sm:px-8 lg:py-20">
    <div aria-hidden="true" className="ai-circuit-backdrop pointer-events-none absolute inset-0 overflow-hidden">
      <svg className="ai-circuit-lines absolute inset-0 h-full w-full" viewBox="0 0 1600 900" preserveAspectRatio="none" fill="none">
        <path className="ai-circuit-path ai-circuit-a" d="M-80 170C210 60 370 160 560 230S930 305 1110 180 1420 50 1680 150"/>
        <path className="ai-circuit-path ai-circuit-b" d="M-70 230C200 125 390 225 565 285S930 365 1120 245 1435 115 1680 210"/>
        <path className="ai-circuit-path ai-circuit-c" d="M-80 720C180 610 380 660 560 715S930 770 1120 650 1435 545 1680 635"/>
        <path className="ai-circuit-path ai-circuit-d" d="M-80 790C195 680 395 735 570 785S950 840 1140 715 1450 620 1680 705"/>
        <path className="ai-circuit-path ai-circuit-vertical" d="M250 -80C330 150 260 280 285 450S390 740 510 980"/>
        <path className="ai-circuit-path ai-circuit-vertical ai-circuit-vertical-two" d="M1350 -80C1270 140 1330 300 1310 470S1230 760 1110 980"/>
        {[['340','201'],['560','275'],['920','332'],['1120','245'],['430','678'],['760','764'],['1140','715'],['1310','470']].map(([cx, cy], index) => <circle key={index} className="ai-circuit-node" cx={cx} cy={cy} r="5"/>)}
      </svg>
    </div>

    <div className="relative z-10 mx-auto max-w-[1240px] text-center">
      <motion.div initial={reduced ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .35 }} transition={{ duration: .45 }}>
        
        <h2 id="ai-erp-title" className="mx-auto mt-5 max-w-5xl font-heading text-[clamp(32px,4.2vw,56px)] font-bold leading-[1.12] tracking-[-.045em]">
          Supercharge Your Business, <span className="block text-[#eee7f0]/75">with AI-Powered Intelligence</span>
        </h2>
        <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-[#eee7f0]/80 sm:text-lg">Automate workflows, understand business trends, and make confident decisions with intelligent assistance across your ERP workspace.</p>
      </motion.div>

      <div className="relative mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        <div aria-hidden="true" className="absolute left-[12%] right-[12%] top-7 hidden h-px bg-linear-to-r from-transparent via-[#eee7f0]/45 to-transparent lg:block"/>
        {capabilities.map(({ icon: Icon, label }, index) => <motion.div key={label} initial={reduced ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .5 }} transition={{ duration: .35, delay: index * .06 }} className="group relative z-10 flex flex-col items-center gap-3">
          <motion.span whileHover={reduced ? undefined : { y: -4, scale: 1.1, rotate: -4 }} transition={{ type: 'spring', stiffness: 320, damping: 16 }} className="grid size-14 place-items-center rounded-2xl border border-[#eee7f0]/45 bg-[#26345b] text-[#eee7f0] shadow-[0_8px_22px_#11182f55] transition-[background-color,color,box-shadow] duration-300 group-hover:border-[#eee7f0] group-hover:bg-[#eee7f0] group-hover:text-[#26345b] group-hover:shadow-[0_12px_28px_#11182f75]"><Icon size={23}/></motion.span>
          <span className="text-sm font-semibold sm:text-base">{label}</span>
        </motion.div>)}
      </div>

      <div className="mt-9 flex flex-wrap justify-center gap-2.5">
        {audiences.map(audience => <span key={audience} className="rounded-full border border-[#eee7f0]/30 bg-[#26345b]/75 px-4 py-2 text-xs font-semibold tracking-wide text-[#eee7f0]/90 sm:text-sm">{audience}</span>)}
      </div>

      <motion.a href="/features" whileHover={reduced ? undefined : { y: -3, scale: 1.035 }} whileTap={reduced ? undefined : { scale: .98 }} transition={{ type: 'spring', stiffness: 320, damping: 18 }} className="group mt-9 inline-flex items-center gap-2 rounded-full border border-[#eee7f0]/60 bg-linear-to-r from-[#eee7f0]/15 to-[#eee7f0]/[.06] px-6 py-3.5 font-semibold text-[#eee7f0] shadow-[0_0_24px_#eee7f026] transition-colors duration-300 hover:bg-[#eee7f0] hover:text-[#26345b] hover:shadow-[0_0_30px_#eee7f040] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#eee7f0] motion-reduce:transform-none">Explore AI Features <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1"/></motion.a>
    </div>
  </section>
}
