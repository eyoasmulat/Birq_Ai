import { useState, type CSSProperties } from 'react'
import { motion, MotionConfig, useReducedMotion } from 'framer-motion'
import { HeroGradient } from './HeroGradient'
import { BarChart3, Boxes, ClipboardCheck, ClipboardList, ContactRound, Landmark, LayoutDashboard, ShoppingCart, Users } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface Department {
  name: string
  description: string
  icon: LucideIcon
  x: number
  y: number
}

const departments: Department[] = [
  { name: 'Finance', description: 'Connect budgets, expenses and financial records.', icon: Landmark, x: 23, y: 23 },
  { name: 'HR', description: 'Manage employee information and people processes.', icon: Users, x: 50, y: 12 },
  { name: 'Inventory', description: 'Track stock, locations and item movements.', icon: Boxes, x: 77, y: 23 },
  { name: 'Procurement', description: 'Follow purchase requests and supplier orders.', icon: ShoppingCart, x: 13, y: 53 },
  { name: 'CRM', description: 'Keep customer relationships and activity in view.', icon: ContactRound, x: 87, y: 53 },
  { name: 'Task Management', description: 'Coordinate assignments, deadlines and progress.', icon: ClipboardList, x: 30, y: 84 },
  { name: 'Operations', description: 'Manage projects, tasks, weekly plans and tickets.', icon: ClipboardCheck, x: 50, y: 84 },
  { name: 'Reporting', description: 'Review shared information and performance.', icon: BarChart3, x: 70, y: 84 },
]

function connectionPath(x: number, y: number) {
  const centerX = 500
  const centerY = 250
  const targetX = x * 10
  const targetY = y * 5
  const dx = targetX - centerX
  const dy = targetY - centerY
  const edgeScale = (halfWidth: number, halfHeight: number) => Math.min(
    halfWidth / Math.max(Math.abs(dx), 1),
    halfHeight / Math.max(Math.abs(dy), 1),
  )
  const startScale = edgeScale(118, 82)
  const endScale = edgeScale(92, 48)
  const startX = centerX + dx * startScale
  const startY = centerY + dy * startScale
  const endX = targetX - dx * endScale
  const endY = targetY - dy * endScale
  return `M ${startX} ${startY} C ${startX + (endX - startX) * .42} ${startY}, ${startX + (endX - startX) * .58} ${endY}, ${endX} ${endY}`
}

export function DepartmentNetwork() {
  const reduced = useReducedMotion()
  const [hovered, setHovered] = useState<string | null>(null)
  const [selected, setSelected] = useState<string | null>(null)
  const highlighted = hovered ?? selected

  return <MotionConfig reducedMotion="user">
    <section aria-labelledby="department-network-title"
      className="relative isolate overflow-hidden px-4 py-16 text-[#26345b] sm:px-8 lg:py-24">
      <HeroGradient />
      <div className="relative z-10 mx-auto max-w-[1120px]">
        <motion.div className="mx-auto max-w-3xl text-center"
          initial={reduced ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: .5 }} transition={{ duration: .4 }}>
          <p className="mb-3 text-sm font-semibold tracking-wide text-[#2563eb]">Connected departments</p>
          <h2 id="department-network-title" className="font-heading text-[clamp(28px,3.4vw,44px)] font-bold leading-tight tracking-tight">One Platform, Every Department</h2>
          <p className="mt-3 text-lg font-semibold">Connect Every Department. Manage Everything in One Place.</p>
          <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-[#465475]">AIT ERP brings all business departments together through one integrated platform, improving collaboration, operational visibility, and business efficiency.</p>
        </motion.div>

        <div className="relative mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-12 lg:block lg:h-[510px]">
          <svg aria-hidden="true" viewBox="0 0 1000 500" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 hidden size-full lg:block">
            <defs>
              <marker id="department-arrow" markerWidth="8" markerHeight="8" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse">
                <path d="M0 0 8 4 0 8Z" fill="#65779E"/>
              </marker>
              <marker id="department-arrow-active" markerWidth="8" markerHeight="8" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse">
                <path d="M0 0 8 4 0 8Z" fill="#2563eb"/>
              </marker>
            </defs>
            {departments.map(({ name, x, y }, index) => {
              const path = connectionPath(x, y)
              const active = highlighted === name
              return <g key={name}>
                <path id={'department-path-' + index} d={path} fill="none"
                  stroke={active ? '#2563eb' : '#8997bf'} strokeWidth={active ? 3 : 2}
                  markerEnd={active ? 'url(#department-arrow-active)' : 'url(#department-arrow)'}
                  vectorEffect="non-scaling-stroke" className="transition-all duration-300 motion-reduce:transition-none"/>
                {!reduced && <motion.circle r="5" fill="#6579d2" stroke="white" strokeWidth="2"
                  animate={{ opacity: [0, 1, 1, 0], scale: [.65, 1.2, 1.2, .65] }}
                  transition={{ duration: 3.2, delay: index * .38, repeat: Infinity, ease: 'easeInOut' }}>
                  <animateMotion dur="3.2s" begin={`${index * .38}s`} repeatCount="indefinite" path={path}/>
                </motion.circle>}
              </g>
            })}
          </svg>
          <div className="relative z-10 col-span-full mx-auto flex w-full max-w-[260px] flex-col items-center rounded-2xl border border-[#7183bf] bg-linear-to-br from-[#26345b] to-[#465a91] px-5 py-5 text-center text-white shadow-[0_10px_35px_#26345b38] transition-shadow duration-300 hover:shadow-[0_0_35px_#2563eb55] sm:mb-3 lg:absolute lg:top-1/2 lg:left-1/2 lg:mb-0 lg:-translate-x-1/2 lg:-translate-y-1/2">
            <LayoutDashboard size={28} aria-hidden="true"/>
            <h3 className="mt-2 font-heading text-xl font-bold">ERP System</h3>
            <p className="mt-1 text-sm text-[#e0e7ff]">Shared workspace</p>
          </div>
          {departments.map(({ name, description, icon: Icon, x, y }, index) =>
            <motion.div key={name}
              initial={reduced ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: .2 }} transition={{ duration: .35, delay: index * .045 }}
              className="relative z-10 lg:absolute lg:top-[var(--card-y)] lg:left-[var(--card-x)] lg:w-[clamp(145px,18%,200px)] lg:-translate-x-1/2 lg:-translate-y-1/2"
              style={{ '--card-x': x + '%', '--card-y': y + '%' } as CSSProperties}
            >
              <button type="button" aria-pressed={selected === name}
                onClick={() => setSelected(selected === name ? null : name)}
                onPointerEnter={() => setHovered(name)} onPointerLeave={() => setHovered(null)}
                onFocus={() => setHovered(name)} onBlur={() => setHovered(null)}
                className={'group flex h-full w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left shadow-[0_10px_28px_#26345b1c,0_2px_6px_#26345b0d] backdrop-blur-sm transition-[transform,box-shadow,border-color,background,color] duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_38px_#26345b38] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#26345b] motion-reduce:transform-none motion-reduce:transition-none lg:flex-col lg:gap-1.5 lg:px-3 lg:py-3 lg:text-center ' +
                  (highlighted === name
                    ? 'border-[#26345b] bg-linear-to-br from-[#26345b] to-[#465a91] text-white shadow-[0_18px_38px_#26345b38]'
                    : 'border-white/90 bg-white/90 text-[#26345b]')}>
                <span className={'grid size-9 shrink-0 place-items-center rounded-xl transition-[transform,background,color] duration-300 group-hover:scale-110 group-focus-visible:scale-110 motion-reduce:transform-none ' +
                  (highlighted === name ? 'bg-white/15 text-white' : 'bg-[#e5e8f2] text-[#26345b]')}><Icon size={21} aria-hidden="true"/></span>
                <span><span className="block text-sm font-bold">{name}</span><span className={'mt-0.5 block text-xs leading-snug ' + (highlighted === name ? 'text-[#e0e7ff]' : 'text-[#52617e]')}>{description}</span></span>
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  </MotionConfig>
}
