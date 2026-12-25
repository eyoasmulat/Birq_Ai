import { ArrowRight, Building2, Check, Gift, Search, UsersRound } from 'lucide-react'
import { motion, MotionConfig, useReducedMotion } from 'framer-motion'
import { navigationSurface } from '../styles/appearance'

const highlights = ['Connected departments', 'Shared workspace', 'Clear reporting']

export function HomeHero() {
  const reduced = useReducedMotion()
  return <MotionConfig reducedMotion="user">
    <section id="home" className={'landing-hero relative z-20 isolate overflow-visible text-[#eee7f0] ' + navigationSurface}>
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <img src="/home-hero-office.png" alt="" className="absolute inset-0 size-full object-cover object-center" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#14234bf2_0%,#14234bd9_38%,#14234b85_67%,#14234b35_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,#14234b80_0%,transparent_38%)]" />
      </div>
      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-116px)] w-[calc(100%-64px)] max-w-[1440px] items-center pb-36 pt-10 max-md:w-[calc(100%-32px)] max-md:flex-col max-md:items-stretch max-md:justify-center max-md:gap-7 max-md:pb-8">
        <motion.div className="max-w-[600px]" initial={reduced ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45 }}>
          <h1 className="max-w-[13ch] font-heading text-[clamp(32px,3.8vw,56px)] font-extrabold leading-[1.18] tracking-[-0.04em]">
            The All-in-One ERP Software to Drive <span className="block text-[#b9b9e5]">Your Enterprise</span>
          </h1>
          <p className="mt-5 max-w-xl text-[clamp(15px,1.3vw,19px)] leading-relaxed text-[#eee7f0]/85">Optimize your operations, centralize your data, and make better decisions with one connected ERP workspace.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-[#344f91] px-5 py-3 font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#4564ad]">Request a Demo <ArrowRight size={16} /></a>
            <a href="/features" className="inline-flex items-center gap-2 rounded-xl border border-[#eee7f0]/45 bg-[#26345b]/45 px-5 py-3 font-semibold text-[#eee7f0] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#eee7f0]/15">Explore Features <ArrowRight size={16} /></a>
          </div>
          <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#eee7f0]/85">
            {highlights.map(item => <li key={item} className="flex items-center gap-1.5"><Check size={14} className="text-[#b9b9e5]" />{item}</li>)}
          </ul>
        </motion.div>
        <motion.aside aria-label="Launch offer" className="absolute right-[2%] top-[38%] w-[clamp(190px,18vw,230px)] rounded-2xl border border-[#26345b]/10 bg-[#f8f7fb] px-5 pb-5 pt-8 text-center text-[#26345b] shadow-[0_18px_48px_#11182f55] max-md:static max-md:mx-auto max-md:w-[min(100%,250px)]" initial={reduced ? false : { opacity: 0, y: 12, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: .5, delay: .16 }}>
          <span className="absolute -top-6 left-1/2 grid size-12 -translate-x-1/2 place-items-center rounded-full border-4 border-[#f8f7fb] bg-[#737fc0] text-[#f8f7fb] shadow-[0_8px_20px_#26345b45]"><Gift size={23}/></span>
          <strong className="block text-lg font-bold">Launch Offer</strong>
          <span className="mt-1 block text-[38px] font-extrabold leading-tight tracking-tight">-20%</span>
          <span className="block text-sm">on all plans for 3 months</span>
          <a href="/pricing?offer=launch-20" className="mt-4 inline-flex min-h-10 w-full items-center justify-center rounded-lg bg-[#344f91] px-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#4564ad]">Claim Offer</a>
        </motion.aside>
        <form action="/contact" method="get" className="relative z-30 grid w-full grid-cols-1 items-end gap-3 rounded-2xl border border-[#26345b]/10 bg-[#f8f7fb] p-4 text-[#26345b] shadow-[0_18px_44px_#11182f45] sm:grid-cols-2 lg:absolute lg:inset-x-0 lg:bottom-[-64px] lg:grid-cols-[1fr_1fr_1fr_auto] lg:gap-4 lg:p-5">
          <label className="grid gap-1.5 text-xs font-semibold sm:text-sm">Your Industry
            <span className="relative"><Building2 size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#26345b]/60"/><select name="industry" required defaultValue="" className="h-11 w-full appearance-none rounded-lg border border-[#26345b]/20 bg-white pl-9 pr-8 text-sm font-normal text-[#26345b] outline-none focus:border-[#344f91]"><option value="" disabled>Select an industry</option><option>Education</option><option>Manufacturing</option><option>Healthcare</option><option>Professional services</option><option>Other</option></select><span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">⌄</span></span>
          </label>
          <label className="grid gap-1.5 text-xs font-semibold sm:text-sm">Company Size
            <span className="relative"><UsersRound size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#26345b]/60"/><select name="size" required defaultValue="" className="h-11 w-full appearance-none rounded-lg border border-[#26345b]/20 bg-white pl-9 pr-8 text-sm font-normal text-[#26345b] outline-none focus:border-[#344f91]"><option value="" disabled>Number of employees</option><option>1–25</option><option>26–100</option><option>101–500</option><option>500+</option></select><span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">⌄</span></span>
          </label>
          <label className="grid gap-1.5 text-xs font-semibold sm:text-sm">Primary Need
            <span className="relative"><Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#26345b]/60"/><select name="need" required defaultValue="" className="h-11 w-full appearance-none rounded-lg border border-[#26345b]/20 bg-white pl-9 pr-8 text-sm font-normal text-[#26345b] outline-none focus:border-[#344f91]"><option value="" disabled>Choose a solution</option><option>Connect departments</option><option>Manage people</option><option>Track projects and tasks</option><option>Improve reporting</option><option>Manage finance and inventory</option></select><span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">⌄</span></span>
          </label>
          <button type="submit" className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#344f91] px-5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#4564ad]">Find My Solution <Search size={16}/></button>
        </form>
      </div>
    </section>
  </MotionConfig>
}
