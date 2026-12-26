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
  return <section aria-labelledby="role-permissions-title" className="role-permissions-section relative isolate flex min-h-[calc(100svh-76px)] items-center overflow-hidden bg-[radial-gradient(ellipse_at_12%_8%,rgba(0,0,139,.1),transparent_32%),radial-gradient(ellipse_at_90%_92%,rgba(0,0,139,.12),transparent_35%),linear-gradient(135deg,#eee7f0,#e9e1ed_55%,#eee7f0)] px-4 py-4 text-[#00008B] sm:px-6 lg:py-5">
    <div aria-hidden="true" className="pointer-events-none absolute right-5 top-8 grid grid-cols-6 gap-3 opacity-25">{Array.from({ length: 24 }, (_, i) => <span key={i} className="size-1.5 rounded-full bg-[#00008B]"/>)}</div>
    <div className="relative z-10 mx-auto w-full max-w-[1120px]">
      <motion.header className="mx-auto max-w-4xl text-center" initial={reduced ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .4 }} transition={{ duration: .45 }}>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00008B]/20 bg-[#eee7f0] px-2.5 py-1 text-[11px] font-semibold"><ShieldCheck size={14}/>Role-Based Access</span>
        <h2 id="role-permissions-title" className="mt-1.5 font-heading text-[clamp(23px,2.5vw,32px)] font-bold leading-tight tracking-[-.045em]">Designed for Every Role</h2>
        <p className="mx-auto mt-1.5 max-w-3xl text-[13px] leading-snug text-[#00008B]/80 sm:text-sm">Secure, flexible permissions tailored to each person’s responsibilities. Give the right access to the right people.</p>
      </motion.header>

      <div className="role-permissions-content mt-4 grid items-center gap-4 md:grid-cols-[.9fr_1.1fr] md:gap-5 lg:gap-7">
        <motion.div className="relative mx-auto aspect-square w-full max-w-[360px] max-md:max-w-[min(100%,310px)]" initial={reduced ? false : { opacity: 0, scale: .97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .5 }}>
          <div aria-hidden="true" className="absolute left-1/2 top-1/2 aspect-square w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#00008B]/10"/>
          <div aria-hidden="true" className="absolute left-1/2 top-1/2 aspect-square w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#00008B]/15"/>
          <div aria-hidden="true" className="absolute left-1/2 top-1/2 aspect-square w-[43%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#00008B]/20"/>
          <svg aria-hidden="true" className="absolute inset-0 size-full" viewBox="0 0 600 600" fill="none">
            <path d="M300 300 300 90M300 300 90 280M300 300 510 280M300 300 145 500M300 300 455 500" stroke="#00008B" strokeOpacity=".2" strokeWidth="2" strokeDasharray="6 8"/>
            <circle cx="300" cy="300" r="7" fill="#00008B" fillOpacity=".55"/><circle cx="300" cy="90" r="5" fill="#00008B" fillOpacity=".35"/><circle cx="90" cy="280" r="5" fill="#00008B" fillOpacity=".35"/><circle cx="510" cy="280" r="5" fill="#00008B" fillOpacity=".35"/><circle cx="145" cy="500" r="5" fill="#00008B" fillOpacity=".35"/><circle cx="455" cy="500" r="5" fill="#00008B" fillOpacity=".35"/>
          </svg>
          <div className="absolute left-1/2 top-1/2 z-10 grid size-[clamp(96px,11vw,120px)] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[24px] border border-[#eee7f0] bg-[#00008B] text-center text-[#eee7f0] shadow-[0_18px_48px_#00008B38]">
            <div><ShieldCheck className="mx-auto" size={30}/><strong className="mt-1 block font-heading text-base">Birqai</strong><span className="mt-0.5 block text-[9px] text-[#eee7f0]/75">Protected access</span></div>
          </div>
          {roles.map((role, index) => <motion.article key={role.name} initial={reduced ? false : { opacity: 0, scale: .92, y: 8 }} whileInView={{ opacity: 1, scale: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .35, delay: index * .07 }} whileHover={{ scale: 1.045, y: -3 }} className={'role-person-card group absolute z-20 flex size-[clamp(90px,10vw,116px)] flex-col items-center justify-center gap-0.5 rounded-full border-2 border-[#eee7f0] bg-linear-to-br from-[#eee7f0] to-[#e5ddea] p-1.5 text-center text-[#00008B] shadow-[0_0_0_3px_#00008B30,0_10px_24px_#00008B20] backdrop-blur-sm transition-[border-color,box-shadow,background,color] duration-300 hover:border-[#eee7f0] hover:bg-linear-to-br hover:from-[#00008B] hover:to-[#34436d] hover:text-[#eee7f0] hover:shadow-[0_0_0_4px_#00008B35,0_18px_34px_#00008B40] ' + role.position}>
            <img src={role.image} alt="" className="size-8 shrink-0 rounded-full border-2 border-[#eee7f0] object-cover shadow-[0_0_0_2px_#00008B40,0_5px_12px_#00008B30] transition-[border-color,transform,box-shadow] duration-300 group-hover:scale-105 group-hover:border-[#eee7f0] group-hover:shadow-[0_0_0_3px_#eee7f080,0_8px_16px_#11182f50] sm:size-9"/>
            <span className="min-w-0"><strong className="block text-[11px] font-bold sm:text-xs">{role.name}</strong><span className="mt-0.5 block text-[9px] text-[#00008B]/75 transition-colors duration-300 group-hover:text-[#eee7f0]/80 sm:text-[10px]">{role.access}</span></span>
            <span aria-hidden="true" className="grid size-4 shrink-0 place-items-center rounded-full bg-[#00008B] text-[#eee7f0] transition-colors duration-300 group-hover:bg-[#eee7f0] group-hover:text-[#00008B]"><ShieldCheck size={10}/></span>
          </motion.article>)}
          <motion.div initial={reduced ? false : { opacity: 0, scale: .92, y: 8 }} whileInView={{ opacity: 1, scale: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .35, delay: .28 }} whileHover={reduced ? undefined : { scale: 1.045, y: -3 }} className="group absolute bottom-[6%] right-[7%] z-20 flex size-[clamp(90px,10vw,116px)] flex-col items-center justify-center gap-1 rounded-full border-2 border-[#eee7f0] bg-linear-to-br from-[#eee7f0] to-[#e5ddea] p-1.5 text-center text-[#00008B] shadow-[0_0_0_3px_#00008B30,0_10px_24px_#00008B20] transition-[border-color,box-shadow,background,color] duration-300 hover:border-[#eee7f0] hover:bg-linear-to-br hover:from-[#00008B] hover:to-[#34436d] hover:text-[#eee7f0] hover:shadow-[0_0_0_4px_#00008B35,0_18px_34px_#00008B40]">
            <UsersRound size={20} className="transition-transform duration-300 group-hover:scale-110"/>
            <span><strong className="block text-[11px] font-bold sm:text-xs">Other roles</strong><span className="mt-0.5 block text-[9px] text-[#00008B]/70 transition-colors duration-300 group-hover:text-[#eee7f0]/80 sm:text-[10px]">Custom access</span></span>
          </motion.div>
        </motion.div>

        <div className="role-benefit-grid grid gap-2">
          {benefits.map(({ icon: Icon, title, text }, index) => <motion.article key={title} initial={reduced ? false : { opacity: 0, x: 14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .35 }} transition={{ duration: .35, delay: index * .06 }} whileHover={{ y: -2, scale: 1.003 }} className="role-feature-card group relative flex items-center gap-2.5 overflow-hidden rounded-xl border border-[#00008B]/15 bg-linear-to-br from-[#eee7f0] to-[#e5ddea] p-2.5 text-[#00008B] shadow-[0_6px_16px_#00008B10] transition-[border-color,box-shadow,background,color] duration-300 hover:border-[#eee7f0]/55 hover:bg-linear-to-br hover:from-[#00008B] hover:to-[#34436d] hover:text-[#eee7f0] hover:shadow-[0_12px_26px_#00008B28] sm:p-3">
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#00008B] text-[#eee7f0] transition-[transform,background,color] duration-300 group-hover:scale-105 group-hover:bg-[#eee7f0] group-hover:text-[#00008B]"><Icon size={17}/></span>
            <span className="min-w-0 flex-1"><strong className="block font-heading text-[13px] font-bold sm:text-sm">{title}</strong><span className="mt-0.5 block text-[11px] leading-tight text-[#00008B]/75 transition-colors duration-300 group-hover:text-[#eee7f0]/80">{text}</span></span>
            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#00008B]/10 text-[#00008B] transition-[background,color,transform] duration-300 group-hover:translate-x-0.5 group-hover:bg-[#eee7f0] group-hover:text-[#00008B]"><ArrowRight size={13}/></span>
          </motion.article>)}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#00008B]/15 bg-[#eee7f0]/90 px-3 py-2.5 shadow-[0_6px_18px_#00008B10] sm:px-4">
        <div className="flex items-center gap-2.5"><ChartNoAxesCombined size={23}/><span className="hidden h-8 w-px bg-[#00008B]/20 sm:block"/><span><strong className="block font-heading text-[13px] font-bold sm:text-sm">Smarter Access. Greater Productivity.</strong><span className="mt-0.5 block text-[11px] text-[#00008B]/75">Give your team the right tools and permissions in Birqai.</span></span></div>
        <a href="/features" className="inline-flex items-center gap-1.5 rounded-full bg-[#00008B] px-3.5 py-2 text-xs font-semibold text-[#eee7f0] transition hover:-translate-y-0.5 hover:shadow-[0_10px_24px_#00008B35]">Explore Features <ArrowRight size={14}/></a>
      </div>
    </div>
  </section>
}
