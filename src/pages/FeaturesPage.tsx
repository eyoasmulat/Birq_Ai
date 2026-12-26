import { useEffect, useState } from 'react'
import { motion, MotionConfig, useReducedMotion } from 'framer-motion'
import { ArrowRight, BrainCircuit, BriefcaseBusiness, Boxes, CircleDollarSign, Files, LayoutDashboard, LifeBuoy, ShieldCheck, UsersRound } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { HeroGradient } from '../components/HeroGradient'

type CatalogFeature = { title: string; detail: string }
type Suite = { name: string; icon: LucideIcon; summary: string; features: CatalogFeature[] }

const suites: Suite[] = [
  { name: 'Workspace & Productivity', icon: LayoutDashboard, summary: 'A permission-aware workspace that keeps daily priorities and organization-wide signals together.', features: [
    { title: 'Role-Based Customizable Dashboard', detail: 'Personalized KPI widgets, status charts, approval queues, My Work, deadlines, stock health, and procurement pipeline, strictly filtered by user permissions.' },
    { title: 'Global Quick Search', detail: 'Use Ctrl+K or Cmd+K for instant cross-module navigation and record discovery, alongside filterable sidebar navigation.' },
    { title: 'Operations Command Radar', detail: 'Bring blocked work, overdue tasks, project updates, and items needing follow-up into one clear view.' },
    { title: 'Daily Executive Digest', detail: 'Give leaders a concise view of operational progress, financial activity, team targets, and approvals that need attention.' },
    { title: 'Telegram & WhatsApp Morning Briefings', detail: 'Help each employee start the day with a useful summary of priorities, meetings, follow-ups, and pending approvals.' },
    { title: 'Unified Calendar', detail: 'View meetings, task deadlines, leave, and project milestones together.' },
  ] },
  { name: 'CRM & Growth', icon: UsersRound, summary: 'Manage relationships from first contact through conversion, onboarding, and ongoing follow-up.', features: [
    { title: 'Lead Management & Scoring', detail: 'Organize leads, understand their level of interest, identify duplicate records, and keep promising conversations moving.' },
    { title: 'Lead Assignment & Response Tracking', detail: 'Route new leads to the right team members and keep response follow-ups visible to managers.' },
    { title: 'Clear Customer Records', detail: 'Keep organizations, contacts, and customers organized so teams can find the right relationship information.' },
    { title: 'Opportunities & Kanban Board', detail: 'Follow sales opportunities from first conversation to decision with a visual pipeline and clear history.' },
    { title: 'Marketing Campaigns & Segments', detail: 'Organize audiences and campaign activity, then review which efforts are bringing in useful leads.' },
    { title: 'Activities & Follow-Up Rules', detail: 'Coordinate calls, meetings, and tasks with idempotent automated reminders and manager escalation.' },
    { title: 'School & Institutional Onboarding', detail: 'Guide new institutions through onboarding, keep branch information together, and track required documents and next steps.' },
  ] },
  { name: 'Projects & Planning', icon: BriefcaseBusiness, summary: 'Connect project governance, tasks, time, and team commitments in one delivery process.', features: [
    { title: 'Portfolio & Project Management', detail: 'Manage project teams, unit or restricted visibility, inter-project dependencies, milestone completion gates, linked-task completion, and deliverable acceptance gates.' },
    { title: 'Risk & Scope Governance', detail: 'Review project risks, manage scope changes through clear approvals, and keep a reliable record of progress.' },
    { title: 'Task & Deadline Control', detail: 'Coordinate priorities, checklists, dependencies, deadlines, recurring work, and reviews in one place.' },
    { title: 'Timesheets & Utilization', detail: 'Link time entries to projects and tasks, filter by project, and feed records into Time Billing and Utilization Reports.' },
    { title: 'Weekly & Monthly Planning', detail: 'Set employee commitments, link dependencies, attach evidence, request manager reviews, roll up team and department plans, and track planned-versus-actual variance.' },
  ] },
  { name: 'Service Desk & SLAs', icon: LifeBuoy, summary: 'Manage service requests with explicit ownership, response targets, and escalation trails.', features: [
    { title: 'Enterprise Ticketing', detail: 'Create issue, risk, blocker, request, or other ticket types with categories, configurable custom fields, comments, attachments, and 5-day auto-close / 7-day reopen rules.' },
    { title: 'Automated SLA Engine', detail: 'Track response and resolution expectations, account for working hours, and alert teams when a request needs attention.' },
    { title: 'Blocker-to-Task Sync', detail: 'Opening a blocker linked to a task flags the task as blocked; resolving the blocker clears the flag.' },
    { title: 'BPO Service Desk Mode', detail: 'Support busy service teams with straightforward ticket handling, team oversight, and useful performance insights.' },
  ] },
  { name: 'People & HR', icon: UsersRound, summary: 'Support employee records, attendance, leave, performance, and payroll workflows.', features: [
    { title: 'Employee Directory & Lifecycle', detail: 'Keep central employee profiles while separating sensitive HR fields, tracking training expiry, protecting HR documents, and using onboarding/offboarding checklist templates.' },
    { title: 'Work Schedules & Attendance', detail: 'Manage shifts, attendance, breaks, and correction requests while taking approved leave and holidays into account.' },
    { title: 'Leave Management', detail: 'Configure paid and unpaid leave, calculate balances, collect supporting attachments, manage company holidays, and route supervisor approvals.' },
    { title: 'Performance Management', detail: 'Run review cycles with weighted criteria, self and manager assessments, goals, 360° feedback requests, evidence links, development plans, and training recommendations.' },
    { title: 'Statutory Payroll Engine', detail: 'Organize salary, earnings, deductions, payroll review, and payslips with support for local payroll requirements.' },
  ] },
  { name: 'Finance & Accounting', icon: CircleDollarSign, summary: 'Manage accounting, billing, cash flow, budgets, and tax in a controlled fiscal calendar.', features: [
    { title: 'Guided Setup & Ethiopian Fiscal Calendar', detail: 'Set up financial periods, organize account records, and bring existing information into your workspace.' },
    { title: 'Accounts Receivable & Billing', detail: 'Create customer invoices, record partial or full payments, credit notes, and voids; support recurring CRM contract billing, won-tender tracking, and timesheet-based time billing.' },
    { title: 'Accounts Payable & Employee Expenses', detail: 'Organize vendors, bills, payments, expense claims, and upcoming or overdue finance work.' },
    { title: 'General Ledger & Banking', detail: 'Keep accounting entries, bank records, reconciliations, and cash-flow reporting organized and reviewable.' },
    { title: 'Budgets, Cost Centers & Tax Compliance', detail: 'Follow spending and team targets while organizing tax records and finance requirements.' },
  ] },
  { name: 'Procurement & Inventory', icon: Boxes, summary: 'Track purchasing, receiving, stock, warehouses, and assigned assets from request to use.', features: [
    { title: 'Procurement-to-Pay', detail: 'Move purchase requisitions through Draft → Submit → Approve/Reject → Convert to PO. Link purchase orders to vendors, cost centers, projects, and warehouses, then convert received orders to vendor bills.' },
    { title: 'Goods Receipt Notes', detail: 'Receive against purchase orders or standalone receipts, separate inspection from final stock-in, and auto-create serial or asset tracking records.' },
    { title: 'Dual Inventory Tracking', detail: 'Track both bulk stock quantities and individually identified assets in one consistent inventory record.' },
    { title: 'Warehouse Operations', detail: 'Manage multi-warehouse levels, material requests and issue, dispatch/in-transit/receive transfers, reservations (including serials), employee asset assignments and overdue returns, adjustments, stock cards, and low-stock replenishment alerts.' },
  ] },
  { name: 'Documents & Collaboration', icon: Files, summary: 'Keep business records, conversations, and meeting actions connected to the work.', features: [
    { title: 'Controlled Business Documents', detail: 'Store and review business files, keep revisions organized, track important dates, and link documents to related work.' },
    { title: 'Real-Time Team Chat & Meetings', detail: 'Use direct, group (up to 50 members), and channel chats with join-point history protection, full-text search, interactive project/task/ticket/document link cards, and @mentions. Record meeting agendas, notes, and tracked action items.' },
  ] },
  { name: 'Governance, Security & Insights', icon: ShieldCheck, summary: 'Apply consistent workflows and access rules, then review activity through auditable reports.', features: [
    { title: 'Dynamic Workflow Engine', detail: 'Build visual workflows with clear conditions, responsible owners, notifications, and escalation steps.' },
    { title: 'Enterprise Access & Audit', detail: 'Manage permissions by role, protect sensitive information, and review a dependable history of important activity.' },
    { title: 'Role-Scoped Reports', detail: 'Give teams and leaders clear reports on operations, projects, customers, people, inventory, and finance.' },
    { title: 'Safe Data Exports', detail: 'Export approved business information while keeping the same access controls used in the workspace.' },
  ] },
  { name: 'AI-Powered Integration', icon: BrainCircuit, summary: 'Bring intelligent assistance, automation, and timely operational insight into connected ERP workflows.', features: [
    { title: 'AI-Powered ERP Integration', detail: 'Connect AI-assisted insights with shared ERP information across finance, inventory, CRM, projects, and people operations.' },
    { title: 'Notification Automation', detail: 'Send configurable reminders and alerts when tasks are due, approvals are waiting, stock needs attention, or service targets approach.' },
    { title: 'Predictive Business Insights', detail: 'Surface trends in operational information to help teams plan resources and review emerging changes.' },
    { title: 'AI Assistant & Knowledge Search', detail: 'Help users find relevant workspace information and get concise answers from accessible business records.' },
    { title: 'Workflow Assistance', detail: 'Support teams with suggested next steps and contextual guidance as work moves through configured processes.' },
    { title: 'AI-Assisted Reporting', detail: 'Summarize key report findings so managers can review activity, exceptions, and follow-up priorities.' },
    { title: 'Role-Aware AI Access', detail: 'Keep assistance aligned with the records and actions a user is permitted to access.' },
  ] },
]

export function FeaturesPage() {
  const [activeSuite, setActiveSuite] = useState(0)
  const reduced = useReducedMotion()
  useEffect(() => {
    const previous = document.title
    document.title = 'Core System Features | Birqai'
    return () => { document.title = previous }
  }, [])

  const selected = suites[activeSuite]
  return <MotionConfig reducedMotion="user">
    <div className="features-page">
      <HeroGradient/>
      <div className="core-catalog">
                <header className="core-catalog-heading">
          <motion.span className="core-catalog-eyebrow" initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .4 }}>
            <span className="mr-2 inline-block size-1.5 rounded-full bg-[#d5a0c3] align-middle shadow-[0_0_0_4px_rgba(213,160,195,0.18)]" aria-hidden="true" />
            Birqai ERP Product Catalog
          </motion.span>
          <motion.h1 initial={reduced ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5, delay: .06 }}>
            <span className="text-[#00008B]">Core System </span>
            <span className="text-gradient-brand">Features</span>
          </motion.h1>
          <div className="hero-accent-strip" aria-hidden="true"><span /></div>
          <motion.p initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .5, delay: .18 }}>
            Explore the platform capabilities by suite. Choose a category to see the workflows, controls, and tools included.
          </motion.p>
        </header>
        <div className="core-catalog-layout">
          <nav className="core-suite-nav" aria-label="Core feature suites">
            <p className="core-suite-nav-title">Module suites</p>
            {suites.map(({ name, icon: Icon }, index) => <button key={name} type="button" aria-pressed={activeSuite === index} onClick={() => setActiveSuite(index)} className={'core-suite-button ' + (activeSuite === index ? 'is-active' : '')}>
              <Icon size={18}/><span>{name}</span><span className="core-suite-count">{String(suites[index].features.length).padStart(2, '0')}</span>
            </button>)}
          </nav>
          <motion.section key={selected.name} className="core-suite-content" aria-live="polite" initial={reduced ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .28 }}>
            <div className="core-suite-header"><span className="core-suite-icon"><selected.icon size={23}/></span><div><p>SUITE {String(activeSuite + 1).padStart(2, '0')} / {String(suites.length).padStart(2, '0')}</p><h2>{selected.name}</h2><span>{selected.summary}</span></div></div>
            <div className="core-suite-grid">
              {selected.features.map((feature, index) => <motion.article key={feature.title} className="core-suite-card feature-glow-card" initial={reduced ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} whileHover={reduced ? undefined : { y: -4, scale: 1.01 }} transition={{ duration: .28, delay: index * .04 }}>
                <span className="core-suite-card-index">{String(index + 1).padStart(2, '0')}</span>
                <h3>{feature.title}</h3>
                <p>{feature.detail}</p>
                <span className="core-suite-card-strip" aria-hidden="true"/>
              </motion.article>)}
            </div>
            <div className="core-catalog-actions"><a className="btn btn-primary" href="/contact">Contact Us <ArrowRight size={18}/></a></div>
          </motion.section>
        </div>
      </div>
    </div>
  </MotionConfig>
}
