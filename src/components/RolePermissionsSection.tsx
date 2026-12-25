import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChartNoAxesCombined, LockKeyhole, ShieldCheck, SlidersHorizontal, UsersRound } from 'lucide-react'

const roles = [
  { name: 'Administrators', access: 'Full control', image: '/role-admin.png', position: 'left-1/2 top-0 -translate-x-1/2' },
  { name: 'Employees', access: 'Access tasks', image: '/role-employee.png', position: 'left-0 top-[38%]' },
  { name: 'Managers', access: 'Manage teams', image: '/role-manager.png', position: 'right-0 top-[38%]' },
  { name: 'Executives', access: 'View insights', image: '/role-executive.png', position: 'bottom-0 left-[8%]' },
]

const benefits = [
  { icon: ShieldCheck, title: 'Dynamic Permission Control', text: 'Manage access at page, feature, or action level.' },
  { icon: UsersRound, title: 'Role-Based Access', text: 'Assign permissions based on each user’s role.' },
  { icon: SlidersHorizontal, title: 'Custom Workflows', text: 'Configure workflows for different responsibilities.' },
  { icon: LockKeyhole, title: 'Enhanced Security', text: 'Keep business data protected with clear access controls.' },
]

export function RolePermissionsSection() {
  const reduced = useReducedMotion()
  return <section aria-labelledby="role-permissions-title" className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_12%_8%,rgba(38,52,91,.1),transparent_32%),radial-gradient(ellipse_at_90%_92%,rgba(38,52,91,.12),transparent_35%),linear-gradient(135deg,#eee7f0,#e9e1ed_55%,#eee7f0)] px-4 py-16 text-[#26345b] sm:px-8 lg:py-24">
    <svg aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 h-full w-full" viewBox="0 0 1600 900" preserveAspectRatio="none" fill="none">
      <path className="hero-wave" d="M-80 170C210 60 370 160 560 230S930 305 1110 180 1420 50 1680 150" stroke="#26345b" strokeOpacity=".12" strokeWidth="4"/>
      <path className="hero-wave hero-wave-two" d="M-80 220C200 120 390 220 565 280S930 355 1120 240 1435 110 1680 205" stroke="#26345b" strokeOpacity=".09" strokeWidth="2.5"/>
      <path className="hero-wave hero-wave-three" d="M-80 730C180 620 380 670 560 725S930 780 1120 660 1435 555 1680 645" stroke="#26345b" strokeOpacity=".12" strokeWidth="4"/>
    </svg>
    <div aria-hidden="true" className="pointer-events-none absolute right-5 top-8 grid grid-cols-6 gap-3 opacity-25">{Array.from({ length: 24 }, (_, i) => <span key={i} className="size-1.5 rounded-full bg-[#26345b]"/>)}</div>
    <div className="relative z-10 mx-auto max-w-[1280px]">
      <motion.header className="mx-auto max-w-4xl text-center" initial={reduced ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .4 }} transition={{ duration: .45 }}>
        <span className="inline-flex items-center gap-2 rounded-full border border-[#26345b]/20 bg-[#eee7f0] px-4 py-2 text-sm font-semibold"><ShieldCheck size={17}/>Role-Based Access</span>
        <h2 id="role-permissions-title" className="mt-4 font-heading text-[clamp(28px,3.2vw,44px)] font-bold leading-tight tracking-[-.045em]">Designed for Every Role</h2>
        <p className="mx-auto mt-3 max-w-3xl text-base leading-relaxed text-[#26345b]/80 sm:text-lg">Secure, flexible permissions tailored to each person’s responsibilities. Give the right access to the right people.</p>
      </motion.header>

      <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-12">
        <motion.div className="relative mx-auto aspect-square w-full max-w-[620px]" initial={reduced ? false : { opacity: 0, scale: .97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .5 }}>
          <div aria-hidden="true" className="absolute left-1/2 top-1/2 aspect-square w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#26345b]/10"/>
          <div aria-hidden="true" className="absolute left-1/2 top-1/2 aspect-square w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#26345b]/15"/>
          <div aria-hidden="true" className="absolute left-1/2 top-1/2 aspect-square w-[43%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#26345b]/20"/>
          <svg aria-hidden="true" className="absolute inset-0 size-full" viewBox="0 0 600 600" fill="none">
            <path d="M300 300 300 90M300 300 90 280M300 300 510 280M300 300 145 500M300 300 455 500" stroke="#26345b" strokeOpacity=".2" strokeWidth="2" strokeDasharray="6 8"/>
            <circle cx="300" cy="300" r="7" fill="#26345b" fillOpacity=".55"/><circle cx="300" cy="90" r="5" fill="#26345b" fillOpacity=".35"/><circle cx="90" cy="280" r="5" fill="#26345b" fillOpacity=".35"/><circle cx="510" cy="280" r="5" fill="#26345b" fillOpacity=".35"/><circle cx="145" cy="500" r="5" fill="#26345b" fillOpacity=".35"/><circle cx="455" cy="500" r="5" fill="#26345b" fillOpacity=".35"/>
          </svg>
          <div className="absolute left-1/2 top-1/2 z-10 grid size-[clamp(126px,24vw,172px)] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[32px] border border-[#eee7f0] bg-[#26345b] text-center text-[#eee7f0] shadow-[0_18px_48px_#26345b38]">
            <div><ShieldCheck className="mx-auto" size={42}/><strong className="mt-2 block font-heading text-xl">AIT ERP</strong><span className="mt-1 block text-xs text-[#eee7f0]/75">Protected access</span></div>
          </div>
          {roles.map((role, index) => <motion.article key={role.name} initial={reduced ? false : { opacity: 0, scale: .92, y: 8 }} whileInView={{ opacity: 1, scale: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .35, delay: index * .07 }} whileHover={{ scale: 1.055, y: -5 }} className={'role-person-card group absolute z-20 flex size-[clamp(126px,19vw,172px)] flex-col items-center justify-center gap-1.5 rounded-full border-2 border-[#eee7f0] bg-linear-to-br from-[#eee7f0] to-[#e5ddea] p-3 text-center text-[#26345b] shadow-[0_0_0_3px_#26345b30,0_14px_32px_#26345b25] backdrop-blur-sm transition-[border-color,box-shadow,background,color] duration-300 hover:border-[#eee7f0] hover:bg-linear-to-br hover:from-[#26345b] hover:to-[#34436d] hover:text-[#eee7f0] hover:shadow-[0_0_0_4px_#26345b35,0_22px_42px_#26345b45] ' + role.position}>
            <img src={role.image} alt="" className="size-12 shrink-0 rounded-full border-[3px] border-[#eee7f0] object-cover shadow-[0_0_0_2px_#26345b40,0_7px_16px_#26345b30] transition-[border-color,transform,box-shadow] duration-300 group-hover:scale-105 group-hover:border-[#eee7f0] group-hover:shadow-[0_0_0_3px_#eee7f080,0_10px_20px_#11182f50] sm:size-14"/>
            <span className="min-w-0"><strong className="block text-xs font-bold sm:text-sm">{role.name}</strong><span className="mt-0.5 block text-[10px] text-[#26345b]/75 transition-colors duration-300 group-hover:text-[#eee7f0]/80 sm:text-xs">{role.access}</span></span>
            <span aria-hidden="true" className="grid size-5 shrink-0 place-items-center rounded-full bg-[#26345b] text-[#eee7f0] transition-colors duration-300 group-hover:bg-[#eee7f0] group-hover:text-[#26345b]"><ShieldCheck size={12}/></span>
          </motion.article>)}
          <motion.div initial={reduced ? false : { opacity: 0, scale: .92, y: 8 }} whileInView={{ opacity: 1, scale: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .35, delay: .28 }} whileHover={reduced ? undefined : { scale: 1.055, y: -5 }} className="group absolute bottom-[6%] right-[7%] z-20 flex size-[clamp(126px,19vw,172px)] flex-col items-center justify-center gap-2 rounded-full border-2 border-[#eee7f0] bg-linear-to-br from-[#eee7f0] to-[#e5ddea] p-3 text-center text-[#26345b] shadow-[0_0_0_3px_#26345b30,0_14px_32px_#26345b25] transition-[border-color,box-shadow,background,color] duration-300 hover:border-[#eee7f0] hover:bg-linear-to-br hover:from-[#26345b] hover:to-[#34436d] hover:text-[#eee7f0] hover:shadow-[0_0_0_4px_#26345b35,0_22px_42px_#26345b45]">
            <UsersRound size={26} className="transition-transform duration-300 group-hover:scale-110"/>
            <span><strong className="block text-xs font-bold sm:text-sm">Other roles</strong><span className="mt-0.5 block text-[10px] text-[#26345b]/70 transition-colors duration-300 group-hover:text-[#eee7f0]/80 sm:text-xs">Custom access</span></span>
          </motion.div>
        </motion.div>

        <div className="grid gap-3.5">
          {benefits.map(({ icon: Icon, title, text }, index) => <motion.article key={title} initial={reduced ? false : { opacity: 0, x: 14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .35 }} transition={{ duration: .35, delay: index * .06 }} whileHover={{ y: -4, scale: 1.01 }} className="role-feature-card group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-[#26345b]/15 bg-linear-to-br from-[#eee7f0] to-[#e5ddea] p-4 text-[#26345b] shadow-[0_10px_28px_#26345b15] transition-[border-color,box-shadow,background,color] duration-300 hover:border-[#eee7f0]/55 hover:bg-linear-to-br hover:from-[#26345b] hover:to-[#34436d] hover:text-[#eee7f0] hover:shadow-[0_18px_38px_#26345b35] sm:p-5">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#26345b] text-[#eee7f0] transition-[transform,background,color] duration-300 group-hover:scale-105 group-hover:bg-[#eee7f0] group-hover:text-[#26345b]"><Icon size={23}/></span>
            <span className="min-w-0 flex-1"><strong className="block font-heading text-base font-bold sm:text-lg">{title}</strong><span className="mt-1 block text-sm text-[#26345b]/75 transition-colors duration-300 group-hover:text-[#eee7f0]/80">{text}</span></span>
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#26345b]/10 text-[#26345b] transition-[background,color,transform] duration-300 group-hover:translate-x-1 group-hover:bg-[#eee7f0] group-hover:text-[#26345b]"><ArrowRight size={18}/></span>
          </motion.article>)}
        </div>
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-5 rounded-[22px] border border-[#26345b]/15 bg-[#eee7f0]/90 px-5 py-5 shadow-[0_12px_34px_#26345b15] sm:px-8 lg:px-10">
        <div className="flex items-center gap-4"><ChartNoAxesCombined size={34}/><span className="hidden h-12 w-px bg-[#26345b]/20 sm:block"/><span><strong className="block font-heading text-lg font-bold sm:text-xl">Smarter Access. Greater Productivity.</strong><span className="mt-1 block text-sm text-[#26345b]/75">Give your team the right tools and permissions in AIT ERP.</span></span></div>
        <a href="/features" className="inline-flex items-center gap-2 rounded-full bg-[#26345b] px-5 py-3 font-semibold text-[#eee7f0] transition hover:-translate-y-0.5 hover:shadow-[0_10px_24px_#26345b35]">Explore Features <ArrowRight size={17}/></a>
      </div>
    </div>
  </section>
}
