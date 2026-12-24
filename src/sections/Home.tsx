import { ArrowRight, Check } from 'lucide-react'
import { motion, MotionConfig, useReducedMotion } from 'framer-motion'
import { HeroGradient } from '../components/HeroGradient'
import { navigationSurface } from '../styles/appearance'

const highlights = ['Connected departments', 'Shared workspace', 'Clear reporting']
const previews = [
  { title: 'Calendar', image: '/dashboard-previews/preview-1.png', position: 'top-[5%] -left-[7%] -rotate-3' },
  { title: 'Weekly planning', image: '/dashboard-previews/preview-2.png', position: 'top-[36%] -right-[9%] rotate-3' },
  { title: 'Meetings', image: '/dashboard-previews/preview-3.png', position: 'bottom-[3%] left-[5%] -rotate-2' },
]

export function Home() {
  const reduced = useReducedMotion()
  return <MotionConfig reducedMotion="user">
    <section id="home" className={'landing-hero relative isolate overflow-hidden text-[#26345b] ' + navigationSurface}>
      <HeroGradient />
      <div className="relative z-10 mx-auto grid min-h-[calc(100svh-76px)] w-[calc(100%-64px)] max-w-[1440px] grid-cols-1 content-center items-center gap-6 py-6 md:grid-cols-[0.9fr_1.1fr] md:gap-[clamp(22px,4vw,56px)] md:py-0 max-md:w-[calc(100%-32px)]">
        <motion.div initial={reduced ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45 }}>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#26345b]/20 bg-white/30 px-3 py-1.5 text-xs font-semibold">
            <span className="size-2 rounded-full bg-[#26345b]"/>Unified Enterprise ERP
          </div>
          <h1 className="font-heading text-[clamp(29px,3.3vw,54px)] leading-[1.13] font-bold tracking-[-0.045em]">
            One Platform. Every Business Operation. <span className="block text-[#26345b]">Complete Control.</span>
          </h1>
          <p className="mt-4 max-w-xl text-[clamp(15px,1.3vw,20px)] leading-relaxed text-[#26345b]">Connect your teams, simplify processes and follow performance in one integrated ERP workspace.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="/features" className="inline-flex items-center gap-2 rounded-full bg-[#26345b] px-5 py-3 font-semibold text-white shadow-lg transition hover:brightness-110">Explore Features <ArrowRight size={16}/></a>
          </div>
          <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            {highlights.map(item => <li key={item} className="flex items-center gap-1.5"><Check size={14}/>{item}</li>)}
          </ul>
        </motion.div>
        <motion.div className="relative min-w-0" initial={reduced ? false : { opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .5, delay: .08 }}>
          <img src="/birqai-dashboard-laptop.png" alt="Birqai workspace calendar displayed on a laptop" className="mx-auto block max-h-[36svh] w-full object-contain drop-shadow-2xl md:max-h-[calc(100svh-100px)]"/>
          <div className="pointer-events-none absolute inset-0 hidden md:block" aria-label="Birqai workspace previews">
            {previews.map(({ title, image, position }, index) => <motion.figure key={title}
              className={'absolute m-0 w-[clamp(142px,15vw,225px)] overflow-hidden rounded-xl border border-[#ece6f1] bg-linear-to-br from-navy to-[#7072b0] p-1 text-[#ece6f1] shadow-xl ' + position}
              initial={reduced ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .2 + index * .12 }}>
              <img src={image} alt={'Birqai ' + title + ' dashboard preview'} className="aspect-[1.9/1] w-full rounded-lg object-cover object-top"/>
              <figcaption className="px-1.5 py-1.5 text-xs font-semibold">{title}</figcaption>
            </motion.figure>)}
          </div>
        </motion.div>
      </div>
    </section>
  </MotionConfig>
}
