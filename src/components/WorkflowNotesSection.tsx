import { motion, useReducedMotion } from 'framer-motion'

interface WorkflowNote {
  number: string
  text: string
  cardBg: string
  numberColor: string
  tapeBg: string
  cardTiltClass: string
  tapeTiltClass: string
}

const NOTES: WorkflowNote[] = [
  {
    number: '01',
    text: 'Capture leads, employee records, requests, and stock movements in one workspace.',
    cardBg: '#fdeceb',
    numberColor: '#b64b3b',
    tapeBg: 'rgba(235, 114, 102, 0.78)',
    cardTiltClass: 'lg:rotate-[6.5deg] lg:translate-y-3',
    tapeTiltClass: 'rotate-[10deg]',
  },
  {
    number: '02',
    text: 'Route approvals, leave, budgets, and tasks through role-based access rules.',
    cardBg: '#dcf7e2',
    numberColor: '#2d7a47',
    tapeBg: 'rgba(86, 198, 106, 0.78)',
    cardTiltClass: 'lg:-rotate-[6deg] lg:-translate-y-1',
    tapeTiltClass: '-rotate-[3deg]',
  },
  {
    number: '03',
    text: 'Track project milestones, SLA tickets, stock levels, and ledger balances live.',
    cardBg: '#fef0bc',
    numberColor: '#94711b',
    tapeBg: 'rgba(239, 212, 106, 0.84)',
    cardTiltClass: 'lg:rotate-[6.5deg] lg:translate-y-2',
    tapeTiltClass: 'rotate-[2deg]',
  },
  {
    number: '04',
    text: 'Review executive digests, export auditable reports, and scale across every unit.',
    cardBg: '#d8f4f7',
    numberColor: '#156f7c',
    tapeBg: 'rgba(108, 199, 206, 0.78)',
    cardTiltClass: 'lg:-rotate-[7deg] lg:-translate-y-1',
    tapeTiltClass: '-rotate-[8deg]',
  },
]

export function WorkflowNotesSection() {
  const reduced = useReducedMotion()

  return (
    <section
      aria-labelledby="workflow-notes-title"
      className="workflow-notes-outer"
    >
      <div className="workflow-notes-content mx-auto w-[min(100%-40px,1200px)] px-0 pt-80 pb-16 sm:pt-80 sm:pb-24">
        <div className="mx-auto mb-3 w-fit rounded-full border border-white/35 bg-white/10 px-4 py-1.5 text-[11px] font-semibold tracking-[0.13em] text-white uppercase backdrop-blur-sm sm:text-xs">
          #WORKFLOW
        </div>
        <motion.div
          className="mx-auto max-w-xl text-center"
          initial={reduced ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45 }}
        >
          <h2
            id="workflow-notes-title"
            className="font-heading text-[clamp(30px,3.8vw,46px)] font-semibold leading-[1.15] tracking-[-0.03em] text-white"
          >
            So, what happens next?
          </h2>
          <p className="mx-auto mt-3.5 max-w-md text-[13.5px] leading-[1.55] text-[#e4edff] sm:text-[14.5px]">
            Once your departments connect inside Birqai ERP, daily work moves cleanly from request to verified results.
          </p>
        </motion.div>

        {/* Four tilted taped sticky-note cards */}
        <div className="mx-auto mt-12 grid max-w-[1200px] grid-cols-1 gap-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-7">
          {NOTES.map((note, index) => (
            <motion.article
              key={note.number}
              initial={reduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.42, delay: index * 0.08 }}
              whileHover={reduced ? undefined : { y: -6, scale: 1.02 }}
              className={`workflow-note-card relative mx-auto w-full max-w-[260px] rounded-[22px] bg-white p-3.5 shadow-[0_22px_42px_-12px_rgba(24,34,62,0.14),0_8px_18px_-6px_rgba(24,34,62,0.08)] transition-shadow duration-300 hover:shadow-[0_28px_52px_-12px_rgba(24,34,62,0.2)] sm:max-w-none ${note.cardTiltClass}`}
            >
              {/* Semi-transparent masking tape strip */}
              <span
                aria-hidden="true"
                style={{ backgroundColor: note.tapeBg }}
                className={`workflow-note-tape pointer-events-none absolute -top-7 left-1/2 z-10 h-16 w-8 -translate-x-1/2 ${note.tapeTiltClass}`}
              />

              <div
                style={{ backgroundColor: note.cardBg }}
                className="flex min-h-[168px] flex-col justify-between rounded-[14px] p-5 text-left sm:p-6"
              >
                <span
                  style={{ color: note.numberColor }}
                  className="font-heading text-[32px] font-medium leading-none tracking-[-0.03em] sm:text-[36px]"
                >
                  {note.number}
                </span>
                <p className="mt-3 text-[13.5px] leading-[1.45] font-normal text-[#1e2430] sm:text-[14px]">
                  {note.text}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
