import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChartNoAxesCombined, CircleHelp, LayoutDashboard, Search, Settings2, Sparkles, Users } from 'lucide-react'

const panels = [
  { title: 'Revenue forecast', status: 'Updated', points: '0,28 24,23 46,26 68,14 91,18 116,8' },
  { title: 'Inventory outlook', status: 'On track', points: '0,26 22,19 45,22 68,16 92,18 116,7' },
  { title: 'Workflow activity', status: 'Ready', points: '0,28 24,24 46,15 68,19 91,11 116,8' },
]

export function AiErpSection() {
  const reduced = useReducedMotion()
  return <section aria-labelledby="ai-erp-title" className="relative isolate overflow-hidden bg-[#26345b] px-4 py-16 text-[#eee7f0] sm:px-8 lg:py-24">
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
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_32%,rgba(238,231,240,.1),transparent_55%)]"/>
    </div>

    <div className="relative z-10 mx-auto max-w-[1320px]">
      <motion.div className="mx-auto max-w-4xl text-center" initial={reduced ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .35 }} transition={{ duration: .45 }}>
        <p className="mb-4 text-sm font-semibold tracking-[.15em] text-[#eee7f0]/80">INTELLIGENT <span className="mx-1">•</span> AUTOMATED <span className="mx-1">•</span> ENTERPRISE-READY</p>
        <h2 id="ai-erp-title" className="font-heading text-[clamp(32px,4.3vw,58px)] font-bold leading-[1.08] tracking-[-.045em]">
          Supercharge Your Business <span className="block text-[#eee7f0]/75">with AI-Powered Intelligence</span>
        </h2>
        <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-[#eee7f0]/80 sm:text-lg">Automate workflows, understand business trends, and make confident decisions with intelligent assistance across your ERP workspace.</p>
        <a href="#features" className="mt-7 inline-flex items-center gap-2 rounded-xl border border-[#eee7f0]/65 bg-[#26345b] px-6 py-3.5 font-semibold text-[#eee7f0] shadow-[0_0_24px_#eee7f02b] transition hover:-translate-y-0.5 hover:bg-[#eee7f0] hover:text-[#26345b] hover:shadow-[0_0_30px_#eee7f044] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#eee7f0] motion-reduce:transform-none">Explore AI Features <ArrowRight size={18}/></a>
      </motion.div>

      <motion.div className="mx-auto mt-12 max-w-[1160px] overflow-hidden rounded-[24px] border border-[#eee7f0]/30 bg-[#26345b]/95 shadow-[0_28px_75px_#11182f80]" initial={reduced ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .55, delay: .08 }}>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eee7f0]/20 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5"><span className="grid size-8 place-items-center rounded-lg bg-[#eee7f0]/10 text-[#eee7f0]"><LayoutDashboard size={17}/></span><span className="font-heading text-sm font-semibold">AIT Intelligence</span></div>
          <div className="flex items-center gap-2 rounded-lg border border-[#eee7f0]/20 px-3 py-2 text-xs text-[#eee7f0]/70 sm:w-56"><Search size={14}/>Search workspace</div>
          <div className="flex items-center gap-2 text-[#eee7f0]/75"><CircleHelp size={17}/><Settings2 size={17}/><span className="grid size-8 place-items-center rounded-full border border-[#eee7f0]/35 text-xs font-semibold">A</span></div>
        </div>
        <div className="grid lg:grid-cols-[190px_1fr]">
          <aside className="hidden border-r border-[#eee7f0]/20 p-4 lg:block">
            <p className="mb-4 px-2 text-[11px] font-semibold uppercase tracking-[.14em] text-[#eee7f0]/60">Workspace</p>
            <div className="grid gap-1 text-sm">
              <div className="flex items-center gap-2 rounded-lg bg-[#eee7f0]/12 px-3 py-2.5 font-semibold"><LayoutDashboard size={15}/>Overview</div>
              <div className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-[#eee7f0]/75"><ChartNoAxesCombined size={15}/>Analytics</div>
              <div className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-[#eee7f0]/75"><Users size={15}/>Operations</div>
            </div>
          </aside>
          <div className="min-w-0 p-4 sm:p-6">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs text-[#eee7f0]/65">AI WORKSPACE</p><h3 className="mt-1 font-heading text-xl font-semibold sm:text-2xl">Business overview</h3></div><span className="inline-flex items-center gap-1.5 rounded-full border border-[#eee7f0]/25 px-3 py-1.5 text-xs text-[#eee7f0]/80"><Sparkles size={13}/>Insights updated</span></div>
            <div className="grid gap-3 sm:grid-cols-3">
              {panels.map(panel => <article key={panel.title} className="rounded-xl border border-[#eee7f0]/20 bg-[#26345b] p-4 shadow-[inset_0_1px_0_#eee7f014]">
                <div className="flex items-center justify-between gap-2"><p className="text-sm text-[#eee7f0]/75">{panel.title}</p><span className="rounded-full bg-[#eee7f0]/10 px-2 py-1 text-[10px] text-[#eee7f0]/80">{panel.status}</span></div>
                <div className="mt-3 flex items-end justify-between"><strong className="font-heading text-xl">AI insight</strong><svg viewBox="0 0 116 36" className="h-9 w-28 overflow-visible" aria-hidden="true"><polyline points={panel.points} fill="none" stroke="#eee7f0" strokeOpacity=".85" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg></div>
                <p className="mt-2 text-xs text-[#eee7f0]/60">Explore the latest workspace signals</p>
              </article>)}
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-[1.2fr_.8fr]">
              <div className="rounded-xl border border-[#eee7f0]/20 bg-[#26345b] p-4 sm:p-5"><div className="flex items-center justify-between"><h4 className="font-semibold">Predictive analytics</h4><span className="text-xs text-[#eee7f0]/65">Activity trends</span></div><div className="ai-dashboard-chart mt-5 h-28 rounded-lg border border-[#eee7f0]/15" aria-label="Decorative rising analytics chart"/></div>
              <div className="rounded-xl border border-[#eee7f0]/20 bg-[#26345b] p-4 sm:p-5"><h4 className="font-semibold">Workflow intelligence</h4><p className="mt-1 text-xs text-[#eee7f0]/65">AI-supported process overview</p><div className="mt-5 grid gap-3">{['Data review','Task routing','Forecast planning'].map((label, index) => <div key={label}><div className="mb-1.5 flex justify-between text-xs"><span>{label}</span><span className="text-[#eee7f0]/65">{['Active','Ready','Review'][index]}</span></div><div className="h-1.5 overflow-hidden rounded-full bg-[#eee7f0]/15"><div className="h-full rounded-full bg-[#eee7f0]/70" style={{ width: `${[78, 56, 68][index]}%` }}/></div></div>)}</div></div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
}
