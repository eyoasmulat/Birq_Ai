import { useEffect, useState } from 'react'
import { motion, MotionConfig, useReducedMotion } from 'framer-motion'
import { ArrowRight, BriefcaseBusiness, Boxes, CircleDollarSign, Files, LayoutDashboard, LifeBuoy, ShieldCheck, UsersRound } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { HeroGradient } from '../components/HeroGradient'

type CatalogFeature = { title: string; detail: string }
type Suite = { name: string; icon: LucideIcon; summary: string; features: CatalogFeature[] }

const suites: Suite[] = [
  { name: 'Workspace & Productivity', icon: LayoutDashboard, summary: 'A permission-aware workspace that keeps daily priorities and organization-wide signals together.', features: [
    { title: 'Role-Based Customizable Dashboard', detail: 'Personalized KPI widgets, status charts, approval queues, My Work, deadlines, stock health, and procurement pipeline, strictly filtered by user permissions.' },
    { title: 'Global Quick Search', detail: 'Use Ctrl+K or Cmd+K for instant cross-module navigation and record discovery, alongside filterable sidebar navigation.' },
    { title: 'Operations Command Radar', detail: 'At /operations/command, surface blocked and overdue team tasks, projects with no monitored update for 3+ days, unanswered monitoring questions past a 24-hour SLA, and active escalations.' },
    { title: 'Daily Executive Digest', detail: 'Scheduled leadership summaries cover operations and at-risk projects, finance pulse, revenue against team targets, and pending approvals. Finance pulse includes net cash flow, overdue AR/AP, and cost centers at 80% or more of budget.' },
    { title: 'Telegram & WhatsApp Morning Briefings', detail: 'Deliver a configurable daily briefing (07:30 by default) with each employee’s overdue tasks, due-today priorities, meetings, tickets, CRM follow-ups, and pending approvals.' },
    { title: 'Unified Calendar', detail: 'View meetings, task deadlines, leave, and project milestones together.' },
  ] },
  { name: 'CRM & Growth', icon: UsersRound, summary: 'Manage relationships from first contact through conversion, onboarding, and ongoing follow-up.', features: [
    { title: 'Lead Management & Scoring', detail: 'Track New → Contacted → Qualified or Unqualified → Converted; batch import leads; calculate explainable 0–100 scores (Hot ≥70, Warm ≥40) with override audit; detect duplicates for human-reviewed merge; and manage nurture queues.' },
    { title: 'Lead Assignment & SLA Monitoring', detail: 'Route leads by round-robin or workload, with configurable active-lead caps (50 by default), 60-minute first-response SLA tracking, and alerts for leads stale for 14 days.' },
    { title: 'Strict Customer Identity Model', detail: 'Keep Organizations, Contacts, and formal Customer accounts distinct, with database-enforced XOR uniqueness for customer identity.' },
    { title: 'Opportunities & Kanban Board', detail: 'Manage multi-currency pipeline stages with drag-and-drop Kanban, append-only stage history, products and tiered ProductPlan billing, and required loss-reason capture.' },
    { title: 'Marketing Campaigns & Segments', detail: 'Track campaign budgets and spend, dynamic audience segments, first-touch and last-touch attribution history, cost per lead, and campaign ROI.' },
    { title: 'Activities & Follow-Up Rules', detail: 'Coordinate calls, meetings, and tasks with idempotent automated reminders and manager escalation.' },
    { title: 'School & Institutional Onboarding', detail: 'At /crm/schools, follow a dedicated 12-stage onboarding workflow, track multiple branches, review a queue of 14 required institutional KYC documents, and use stage checklist templates.' },
  ] },
  { name: 'Projects & Planning', icon: BriefcaseBusiness, summary: 'Connect project governance, tasks, time, and team commitments in one delivery process.', features: [
    { title: 'Portfolio & Project Management', detail: 'Manage project teams, unit or restricted visibility, inter-project dependencies, milestone completion gates, linked-task completion, and deliverable acceptance gates.' },
    { title: 'Risk & Scope Governance', detail: 'Score risks by Probability (1–5) × Impact (1–5), route scope-change requests through separation of duties so requesters cannot self-approve, and keep weekly progress snapshots.' },
    { title: 'Task & Deadline Control', detail: 'Use weighted task categories, low-to-critical priority, checklists, dependencies, deadline-change approvals, recurring task generation, and peer or manager review.' },
    { title: 'Timesheets & Utilization', detail: 'Link time entries to projects and tasks, filter by project, and feed records into Time Billing and Utilization Reports.' },
    { title: 'Weekly & Monthly Planning', detail: 'Set employee commitments, link dependencies, attach evidence, request manager reviews, roll up team and department plans, and track planned-versus-actual variance.' },
  ] },
  { name: 'Service Desk & SLAs', icon: LifeBuoy, summary: 'Manage service requests with explicit ownership, response targets, and escalation trails.', features: [
    { title: 'Enterprise Ticketing', detail: 'Create issue, risk, blocker, request, or other ticket types with categories, configurable custom fields, comments, attachments, and 5-day auto-close / 7-day reopen rules.' },
    { title: 'Automated SLA Engine', detail: 'Set response and resolution targets by severity: Critical 1h/4h, High 4h/24h, Medium 8h/72h, Low 24h/120h. Calculate business hours, pause while waiting on customers, check breaches every 5 minutes, and keep escalation logs.' },
    { title: 'Blocker-to-Task Sync', detail: 'Opening a blocker linked to a task flags the task as blocked; resolving the blocker clears the flag.' },
    { title: 'BPO Service Desk Mode', detail: 'Support high-volume service desks with New / Open / Closed workflows, team supervision, and ticket analytics.' },
  ] },
  { name: 'People & HR', icon: UsersRound, summary: 'Support employee records, attendance, leave, performance, and payroll workflows.', features: [
    { title: 'Employee Directory & Lifecycle', detail: 'Keep central employee profiles while separating sensitive HR fields, tracking training expiry, protecting HR documents, and using onboarding/offboarding checklist templates.' },
    { title: 'Work Schedules & Attendance', detail: 'Assign custom shifts, record check-in, check-out, and breaks, handle correction requests, and automatically mark absences by the minute while respecting holidays, overnight shifts, and approved leave.' },
    { title: 'Leave Management', detail: 'Configure paid and unpaid leave, calculate balances, collect supporting attachments, manage company holidays, and route supervisor approvals.' },
    { title: 'Performance Management', detail: 'Run review cycles with weighted criteria, self and manager assessments, goals, 360° feedback requests, evidence links, development plans, and training recommendations.' },
    { title: 'Statutory Payroll Engine', detail: 'At /hr/payroll, configure salaries, earnings and deductions, calculation bases, progressive income tax and employee/employer pension rules (Ethiopian statutory defaults), live previews, multi-level approvals, payslips, and immutable history.' },
  ] },
  { name: 'Finance & Accounting', icon: CircleDollarSign, summary: 'Manage accounting, billing, cash flow, budgets, and tax in a controlled fiscal calendar.', features: [
    { title: 'Guided Setup & Ethiopian Fiscal Calendar', detail: 'Provision control accounts 1000–5000, set Ethiopian fiscal years and open/closed period locks, and import legacy migration or cutover data.' },
    { title: 'Accounts Receivable & Billing', detail: 'Create customer invoices, record partial or full payments, credit notes, and voids; support recurring CRM contract billing, won-tender tracking, and timesheet-based time billing.' },
    { title: 'Accounts Payable & Employee Expenses', detail: 'Manage vendors, bills, recurring bills, payments, category-controlled expense claims, and daily due or overdue finance alerts.' },
    { title: 'General Ledger & Banking', detail: 'Enforce balanced double-entry journals and reject unbalanced or closed-period postings. Manage the Chart of Accounts, bank accounts, reconciliation, and cash-flow statements.' },
    { title: 'Budgets, Cost Centers & Tax Compliance', detail: 'Monitor cost-center budget thresholds and team revenue targets; configure tax rules and rates including VAT 15%, WHT 2%/3%, Excise, Sales, and Advance Corporate Income Tax.' },
  ] },
  { name: 'Procurement & Inventory', icon: Boxes, summary: 'Track purchasing, receiving, stock, warehouses, and assigned assets from request to use.', features: [
    { title: 'Procurement-to-Pay', detail: 'Move purchase requisitions through Draft → Submit → Approve/Reject → Convert to PO. Link purchase orders to vendors, cost centers, projects, and warehouses, then convert received orders to vendor bills.' },
    { title: 'Goods Receipt Notes', detail: 'Receive against purchase orders or standalone receipts, separate inspection from final stock-in, and auto-create serial or asset tracking records.' },
    { title: 'Dual Inventory Tracking', detail: 'Track bulk quantity to 4-decimal precision and individual 6-digit asset tags or serial numbers in one transaction-locked StockMovementService ledger.' },
    { title: 'Warehouse Operations', detail: 'Manage multi-warehouse levels, material requests and issue, dispatch/in-transit/receive transfers, reservations (including serials), employee asset assignments and overdue returns, adjustments, stock cards, and low-stock replenishment alerts.' },
  ] },
  { name: 'Documents & Collaboration', icon: Files, summary: 'Keep business records, conversations, and meeting actions connected to the work.', features: [
    { title: 'Controlled Business Documents', detail: 'Store versioned files privately, generate numbers from {COMPANY}-{TYPE}-{YYYY}{MM}-{SEQ}, move documents through draft → review → approve with self-approval blocked, schedule expiry/review reminders, and link records across modules.' },
    { title: 'Real-Time Team Chat & Meetings', detail: 'Use direct, group (up to 50 members), and channel chats with join-point history protection, full-text search, interactive project/task/ticket/document link cards, and @mentions. Record meeting agendas, notes, and tracked action items.' },
  ] },
  { name: 'Governance, Security & Insights', icon: ShieldCheck, summary: 'Apply consistent workflows and access rules, then review activity through auditable reports.', features: [
    { title: 'Dynamic Workflow Engine', detail: 'Configure visual status transitions with safe condition rules, whitelisted actions, notifications, and timed escalations.' },
    { title: 'Enterprise RBAC & Tamper-Evident Audit', detail: 'Use 22 standard roles, a granular permission catalog, own / unit / unit_tree / all data scopes, a Last Administrator guard, 12+ character passwords and login throttling, sensitive-field redaction, security alerts, and nightly hash-chained audit sealing.' },
    { title: '30+ Role-Scoped Reports', detail: 'Cover daily operations, weekly departments, monthly management, planned vs. actual, projects, tasks, workload and utilization, overdue work, tickets and BPO, timesheets, document compliance, meeting actions, CRM and campaign ROI, customer health, renewals, school onboarding, HR, performance, inventory, and procurement.' },
    { title: 'High-Volume Safe Exports', detail: 'Queue CSV and Excel exports asynchronously, clean up files after 24 hours, and enforce the same record-level authorization as on-screen lists.' },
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
      <main className="core-catalog">
        <header className="core-catalog-heading">
          <span className="core-catalog-eyebrow">Birqai ERP · Product catalog</span>
          <h1>Core System Features</h1>
          <p>Explore the platform capabilities by suite. Choose a category to see the workflows, controls, and tools included.</p>
        </header>
        <div className="core-catalog-layout">
          <nav className="core-suite-nav" aria-label="Core feature suites">
            <p className="core-suite-nav-title">Module suites</p>
            {suites.map(({ name, icon: Icon }, index) => <button key={name} type="button" aria-current={activeSuite === index ? 'true' : undefined} onClick={() => setActiveSuite(index)} className={'core-suite-button ' + (activeSuite === index ? 'is-active' : '')}>
              <Icon size={18}/><span>{name}</span><span className="core-suite-count">{String(suites[index].features.length).padStart(2, '0')}</span>
            </button>)}
          </nav>
          <motion.section key={selected.name} className="core-suite-content" aria-live="polite" initial={reduced ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .28 }}>
            <div className="core-suite-header"><span className="core-suite-icon"><selected.icon size={23}/></span><div><p>SUITE {String(activeSuite + 1).padStart(2, '0')} / 09</p><h2>{selected.name}</h2><span>{selected.summary}</span></div></div>
            <div className="core-suite-grid">
              {selected.features.map((feature, index) => <motion.article key={feature.title} className="core-suite-card" initial={reduced ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} whileHover={reduced ? undefined : { y: -2 }} transition={{ duration: .25, delay: index * .035 }}>
                <span className="core-suite-card-index">{String(index + 1).padStart(2, '0')}</span>
                <h3>{feature.title}</h3>
                <p>{feature.detail}</p>
                <span className="core-suite-card-strip" aria-hidden="true"/>
              </motion.article>)}
            </div>
            <div className="core-catalog-actions"><a className="btn btn-primary" href="/contact">Contact Us <ArrowRight size={18}/></a></div>
          </motion.section>
        </div>
      </main>
    </div>
  </MotionConfig>
}
