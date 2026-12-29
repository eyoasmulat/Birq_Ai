import { motion, useReducedMotion } from 'framer-motion'
import { Activity, ArrowRight, Check, ChartNoAxesCombined } from 'lucide-react'
import { Link, routes } from '../router'

const benefits = [
  'Personalized workflows',
  'Real-time business insights',
  'Seamlessly connected modules',
  'AI-assisted decisions',
]

const modules = ['People', 'Finance', 'Operations']

const proofPoints = [
  { value: 'All-In-One-ERP', label: '' },
  { value: '>10', label: 'Connected business areas' },
  { value: 'AI', label: 'Built-in insights' },
]

export function CustomerSolutionsSection() {
  const reduced = useReducedMotion()

  return <section aria-labelledby="customer-solutions-title" className="customer-solutions-section relative isolate overflow-hidden px-4 py-10 text-[#00008B] sm:px-6 lg:min-h-[calc(100svh-76px)] lg:py-10">
    <div aria-hidden="true" className="customer-solutions-glow pointer-events-none absolute inset-0" />
    <div className="relative z-10 mx-auto grid w-full max-w-[1160px] items-center gap-8 lg:grid-cols-[.96fr_1.04fr] lg:gap-10">
      <motion.figure
        className="customer-solutions-visual relative mx-auto w-full max-w-[500px] lg:max-w-[440px]"
        initial={reduced ? false : { opacity: 0, x: -24, scale: .98 }}
        whileInView={{ opacity: 1, x: 0, scale: 1 }}
        viewport={{ once: true, amount: .25 }}
        transition={{ duration: .65, ease: 'easeOut' }}
      >
        <div className="customer-solutions-photo-frame relative aspect-[1.55] overflow-hidden rounded-[28px] sm:aspect-[1.7]">
          <img src="/pages/home/customer-solutions/team.png" alt="A team collaborating around computers in a bright workspace" width={1247} height={832} className="customer-solutions-photo h-full w-full object-cover" loading="lazy" decoding="async" />
          <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-[#071638]/55 via-transparent to-[#071638]/10" />

          <motion.div
            className="customer-solutions-dashboard absolute left-3 top-3 w-[190px] rounded-xl border border-white/70 bg-white/95 p-3 shadow-[0_16px_40px_#0b1e472e] backdrop-blur-md sm:left-5 sm:top-5 sm:w-[220px]"
            animate={reduced ? undefined : { y: [0, -4, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="flex items-center justify-between gap-2 border-b border-[#e7ebf4] pb-2">
              <span className="flex items-center gap-1.5 text-[10px] font-bold text-[#17244d] sm:text-[11px]"><Activity size={13} className="text-[#1758bb]" /> Workspace snapshot</span>
              <span className="flex items-center gap-1 text-[7px] font-extrabold tracking-[.1em] text-[#148c70] sm:text-[8px]"><i className="size-1.5 rounded-full bg-[#18a783]" /> CONNECTED</span>
            </div>
            <div className="mt-2.5 grid gap-2">
              {modules.map((module, index) => <div key={module} className="flex items-center justify-between gap-2 text-[9px] font-semibold text-[#5c6783] sm:text-[10px]">
                <span>{module}</span>
                <span className="flex items-center gap-1.5"><i className="h-1 w-9 rounded-full bg-[#e6ebf6] sm:w-12"><i className={`block h-full rounded-full bg-linear-to-r from-[#315cc2] to-[#1ba58e] ${index === 0 ? 'w-[78%]' : index === 1 ? 'w-[92%]' : 'w-[68%]'}`} /></i><i className="size-1.5 rounded-full bg-[#1ba58e]" /></span>
              </div>)}
            </div>
          </motion.div>

          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 sm:bottom-5 sm:left-5 sm:right-5">
            <span className="max-w-[270px] text-sm font-semibold leading-snug text-white drop-shadow sm:text-base">One clear view of the work that moves your business forward.</span>
            <span className="hidden size-10 shrink-0 place-items-center rounded-full border border-white/45 bg-white/15 text-white backdrop-blur-md sm:grid"><ChartNoAxesCombined size={18} /></span>
          </div>
        </div>
        <div aria-hidden="true" className="customer-solutions-image-accent absolute -bottom-3 left-8 right-8 -z-10 h-8 rounded-full" />
      </motion.figure>

      <motion.div
        className="customer-solutions-copy"
        initial={reduced ? false : { opacity: 0, x: 24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: .25 }}
        transition={{ duration: .6, delay: .08, ease: 'easeOut' }}
      >

        <h2 id="customer-solutions-title" className="max-w-[620px] font-heading text-[clamp(27px,3.1vw,42px)] font-extrabold leading-[1.08] tracking-[-.05em] text-[#101d48]">Customer-Driven ERP Solutions for Growing Businesses</h2>
        <p className="mt-3 max-w-[610px] text-[14px] leading-relaxed text-[#586581] sm:text-[15px]">Birqai connects HR, finance, inventory, procurement, and customer operations in one adaptable platform, with real-time information and AI-powered insights to help teams move forward together.</p>

        <div className="customer-solutions-benefits mt-4 grid gap-x-5 gap-y-2 sm:grid-cols-2">
          {benefits.map((benefit, index) => <motion.div key={benefit} className="flex items-center gap-2.5 text-[12px] font-semibold text-[#354263] sm:text-[13px]" initial={reduced ? false : { opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .35, delay: .16 + index * .07 }}>
            <span className="grid size-[18px] shrink-0 place-items-center rounded-full bg-[#148c70]/10 text-[#148c70]"><Check size={11} strokeWidth={3} /></span>
            {benefit}
          </motion.div>)}
        </div>

        <div className="customer-solutions-proof mt-5 grid grid-cols-3 border-y border-[#00008B]/[.12] py-3 sm:mt-5 sm:py-4">
          {proofPoints.map((point, index) => <div key={point.value} className={`min-w-0 px-2 first:pl-0 ${index > 0 ? 'border-l border-[#00008B]/[.12] pl-3 sm:pl-5' : ''}`}>
            <strong className="block font-heading text-[22px] font-extrabold leading-none tracking-[-.04em] text-[#111d4a] sm:text-[27px]">{point.value}</strong>
            <span className="mt-1.5 block max-w-[125px] text-[9px] font-medium leading-snug text-[#77819a] sm:text-[10px]">{point.label}</span>
          </div>)}
        </div>

        <Link to={routes.features} className="customer-solutions-cta mt-4 inline-flex items-center gap-2 rounded-xl bg-[#00008B] px-4 py-3 text-[12px] font-bold text-white shadow-[0_10px_24px_#00008b24] transition hover:-translate-y-0.5 hover:shadow-[0_14px_30px_#00008b35] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1758bb]">
          Explore Birqai ERP <ArrowRight size={15} />
        </Link>
      </motion.div>
    </div>
  </section>
}
