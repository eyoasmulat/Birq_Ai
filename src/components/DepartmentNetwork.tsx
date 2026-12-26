import { useState, type CSSProperties } from 'react'
import { motion, MotionConfig, useReducedMotion } from 'framer-motion'
import { Building2, GraduationCap, Headset, LayoutDashboard, Megaphone, Monitor, UserRound, Workflow } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface Department {
  name: string
  description: string
  icon: LucideIcon
  x: number
  y: number
}

const departments: Department[] = [
  { name: 'Arif Education', description: 'Coordinate school programs, staff and student services.', icon: GraduationCap, x: 23, y: 23 },
  { name: 'Call Center', description: 'Respond to requests and coordinate customer support.', icon: Headset, x: 50, y: 12 },
  { name: 'IT', description: 'Support systems, devices and secure access.', icon: Monitor, x: 77, y: 23 },
  { name: 'Marketing', description: 'Plan campaigns and share communications.', icon: Megaphone, x: 13, y: 53 },
  { name: 'Office Admin', description: 'Coordinate office services and administration.', icon: Building2, x: 87, y: 53 },
  { name: 'Operation', description: 'Coordinate day-to-day work across the organization.', icon: Workflow, x: 30, y: 84 },
  { name: 'Unassigned', description: 'Keep staff visible until a department is assigned.', icon: UserRound, x: 70, y: 84 },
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
      className="relative isolate overflow-hidden px-4 py-16 pt-36 text-[#00008B] sm:px-8 lg:py-24 lg:pt-44">
      <div className="relative z-10 mx-auto max-w-[1120px]">
        <motion.div className="mx-auto max-w-3xl text-center"
          initial={reduced ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: .5 }} transition={{ duration: .4 }}>
          
          <h2 id="department-network-title" className="font-heading text-[clamp(28px,3.4vw,44px)] font-bold leading-tight tracking-tight">One Platform, Every Department</h2>
          <p className="mt-3 text-lg font-semibold text-[#465475]">Connect Every Department. Manage Everything in One Place.</p>
          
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
          <div className="relative z-10 col-span-full mx-auto flex w-full max-w-[260px] flex-col items-center rounded-2xl border border-[#7183bf] bg-linear-to-br from-[#00008B] to-[#465a91] px-5 py-5 text-center text-white shadow-[0_10px_35px_#00008B38] transition-shadow duration-300 hover:shadow-[0_0_35px_#2563eb55] sm:mb-3 lg:absolute lg:top-1/2 lg:left-1/2 lg:mb-0 lg:-translate-x-1/2 lg:-translate-y-1/2">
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
                className={'group flex h-full w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left shadow-[0_10px_28px_#00008B1c,0_2px_6px_#00008B0d] backdrop-blur-sm transition-[transform,box-shadow,border-color,background,color] duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_38px_#00008B38] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00008B] motion-reduce:transform-none motion-reduce:transition-none lg:flex-col lg:gap-1.5 lg:px-3 lg:py-3 lg:text-center ' +
                  (highlighted === name
                    ? 'border-[#00008B] bg-linear-to-br from-[#00008B] to-[#465a91] text-white shadow-[0_18px_38px_#00008B38]'
                    : 'border-white/90 bg-white/90 text-[#00008B]')}>
                <span className={'grid size-9 shrink-0 place-items-center rounded-xl transition-[transform,background,color] duration-300 group-hover:scale-110 group-focus-visible:scale-110 motion-reduce:transform-none ' +
                  (highlighted === name ? 'bg-white/15 text-white' : 'bg-[#e5e8f2] text-[#00008B]')}><Icon size={21} aria-hidden="true"/></span>
                <span><span className="block text-sm font-bold">{name}</span><span className={'mt-0.5 block text-xs leading-snug ' + (highlighted === name ? 'text-[#e0e7ff]' : 'text-[#52617e]')}>{description}</span></span>
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  </MotionConfig>
}
