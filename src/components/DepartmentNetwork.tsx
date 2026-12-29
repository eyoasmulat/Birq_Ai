
import { useState, type CSSProperties } from 'react'
import { motion, MotionConfig, useReducedMotion } from 'framer-motion'
import {
  Building2,
  Users,
  Wallet,
  Monitor,
  BriefcaseBusiness,
  Workflow,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface Department {
  name: string
  description: string
  icon: LucideIcon
  x: number
  y: number
}

const departments: Department[] = [
  {
    name: 'Human Resources',
    description: 'Manage hiring, employee records, payroll, and staff development.',
    icon: Users,
    x: 18,
    y: 22,
  },
  {
    name: 'Finance & Accounting',
    description: 'Coordinate budgets, accounting, payments, and reporting.',
    icon: Wallet,
    x: 50,
    y: 10,
  },
  {
    name: 'Information Technology',
    description: 'Manage systems, devices, security, and technical support.',
    icon: Monitor,
    x: 82,
    y: 22,
  },
  {
    name: 'Executive Management',
    description: 'Set priorities and monitor performance across the business.',
    icon: BriefcaseBusiness,
    x: 12,
    y: 58,
  },
  {
    name: 'Operations',
    description: 'Coordinate daily processes, stock, and service delivery.',
    icon: Workflow,
    x: 88,
    y: 58,
  },
  {
    name: 'Administration',
    description: 'Manage office services, facilities, and shared resources.',
    icon: Building2,
    x: 50,
    y: 86,
  },
]

function connectionPath(x: number, y: number) {
  // viewBox 1000x600 maps x and y percentages directly onto the container.
  const centerX = 500
  const centerY = 300

  const targetX = x * 10
  const targetY = y * 6

  const dx = targetX - centerX
  const dy = targetY - centerY

  const edgeScale = (halfWidth: number, halfHeight: number) =>
    Math.min(
      halfWidth / Math.max(Math.abs(dx), 1),
      halfHeight / Math.max(Math.abs(dy), 1),
    )

  const startScale = edgeScale(170, 105)
  // Stop just outside each card so the arrowhead stays visible.
  const endScale = edgeScale(95, 72)

  const startX = centerX + dx * startScale
  const startY = centerY + dy * startScale

  const endX = targetX - dx * endScale
  const endY = targetY - dy * endScale

  return `M ${startX} ${startY} C ${startX + (endX - startX) * 0.42
    } ${startY}, ${startX + (endX - startX) * 0.58
    } ${endY}, ${endX} ${endY}`
}

export function DepartmentNetwork() {
  const reduced = useReducedMotion()

  const [hovered, setHovered] = useState<string | null>(null)
  const [selected, setSelected] = useState<string | null>(null)

  const highlighted = hovered ?? selected

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-labelledby="department-network-title"
        className="relative isolate overflow-hidden px-4 py-12 pt-12 text-[#00008B] sm:px-8 sm:py-14 lg:py-16 lg:pt-16"
      >
        <div className="relative z-10 mx-auto max-w-[1120px]">
          {/* Section Heading */}
          <motion.div
            className="mx-auto max-w-3xl text-center"
            initial={reduced ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.4 }}
          >
            <h2
              id="department-network-title"
              className="font-heading text-[clamp(28px,3.4vw,44px)] font-bold leading-tight tracking-tight"
            >
              One Platform, Every Department
            </h2>

            <p className="mt-3 text-lg font-semibold text-[#465475]">
              Connect Every Department. Manage Everything in One Place.
            </p>
          </motion.div>

          {/* Department Network */}
            <div className="relative mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-12 lg:block lg:h-[600px]">
            {/* SVG Connections */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 600"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 hidden size-full lg:block"
            >
              <defs>
                <marker
                  id="department-arrow"
                  markerWidth="8"
                  markerHeight="8"
                  refX="8"
                  refY="4"
                  orient="auto"
                  markerUnits="userSpaceOnUse"
                >
                  <path d="M0 0 8 4 0 8Z" fill="#3d5f9e" />
                </marker>

                <marker
                  id="department-arrow-active"
                  markerWidth="8"
                  markerHeight="8"
                  refX="8"
                  refY="4"
                  orient="auto"
                  markerUnits="userSpaceOnUse"
                >
                  <path d="M0 0 8 4 0 8Z" fill="#155EEF" />
                </marker>
              </defs>

              {departments.map(({ name, x, y }, index) => {
                const path = connectionPath(x, y)
                const active = highlighted === name

                return (
                  <g key={name}>
                    <path
                      d={path}
                      fill="none"
                      stroke="white"
                      strokeWidth={6}
                      opacity={0.9}
                      vectorEffect="non-scaling-stroke"
                    />
                    <path
                      id={'department-path-' + index}
                      d={path}
                      fill="none"
                      stroke={active ? '#155EEF' : '#3d5f9e'}
                      strokeWidth={active ? 3 : 2.5}
                      markerEnd={
                        active
                          ? 'url(#department-arrow-active)'
                          : 'url(#department-arrow)'
                      }
                      vectorEffect="non-scaling-stroke"
                      className="transition-all duration-300 motion-reduce:transition-none"
                    />

                    {!reduced && (
                      <motion.circle
                        r="5"
                        fill="#6579d2"
                        stroke="white"
                        strokeWidth="2"
                        animate={{
                          opacity: [0, 1, 1, 0],
                          scale: [0.65, 1.2, 1.2, 0.65],
                        }}
                        transition={{
                          duration: 3.2,
                          delay: index * 0.38,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                      >
                        <animateMotion
                          dur="3.2s"
                          begin={`${index * 0.38}s`}
                          repeatCount="indefinite"
                          path={path}
                        />
                      </motion.circle>
                    )}
                  </g>
                )
              })}
            </svg>

            {/* Center ERP Illustration */}
            <div className="relative z-10 col-span-full mx-auto flex h-[190px] w-full max-w-[320px] items-center justify-center sm:mb-3 lg:absolute lg:top-1/2 lg:left-1/2 lg:mb-0 lg:h-[210px] lg:w-[360px] lg:max-w-none lg:-translate-x-1/2 lg:-translate-y-1/2">
              <img
                src="/pages/home/department-network/monitor.png"
                alt="Birqai ERP workspace displayed on a desktop monitor"
                width={1344}
                height={756}
                className="h-full w-full object-contain drop-shadow-[0_14px_22px_#00008B24]"
              />
            </div>

            {/* Department Cards */}
            {departments.map(
              ({ name, description, icon: Icon, x, y }, index) => (
                <motion.div
                  key={name}
                  initial={reduced ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.045,
                  }}
                  className="relative z-10 lg:absolute lg:top-[var(--card-y)] lg:left-[var(--card-x)] lg:w-[clamp(150px,17%,190px)] lg:-translate-x-1/2 lg:-translate-y-1/2"
                  style={
                    {
                      '--card-x': x + '%',
                      '--card-y': y + '%',
                    } as CSSProperties
                  }
                >
                  <button
                    type="button"
                    aria-pressed={selected === name}
                    onClick={() =>
                      setSelected(selected === name ? null : name)
                    }
                    onPointerEnter={() => setHovered(name)}
                    onPointerLeave={() => setHovered(null)}
                    onFocus={() => setHovered(name)}
                    onBlur={() => setHovered(null)}
                    className={
                      'department-card group flex h-full w-full items-center gap-3 px-4 py-3 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00008B] lg:min-h-[112px] lg:flex-col lg:gap-1.5 lg:px-3 lg:py-3 lg:text-center ' +
                      (highlighted === name ? 'is-highlighted' : '')
                    }
                  >
                    <span className="department-card-icon grid size-10 shrink-0 place-items-center rounded-full">
                      <Icon size={20} aria-hidden="true" />
                    </span>

                    <span className="min-w-0">
                      <span className="department-card-title block text-sm font-bold">
                        {name}
                      </span>

                      <span className="department-card-description mt-0.5 block text-xs leading-snug lg:line-clamp-3">
                        {description}
                      </span>
                    </span>
                  </button>
                </motion.div>
              ),
            )}
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
