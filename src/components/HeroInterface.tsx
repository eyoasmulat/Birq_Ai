import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  Boxes,
  BriefcaseBusiness,
  CheckCircle2,
  LayoutDashboard,
  ShieldCheck,
  Users,
  Wallet,
} from 'lucide-react'

type TabKey = 'overview' | 'finance' | 'hr' | 'inventory'

interface MetricItem {
  label: string
  value: string
  delta: string
}

interface ActivityItem {
  title: string
  meta: string
  status: string
  active?: boolean
}

interface TabView {
  id: TabKey
  label: string
  icon: typeof LayoutDashboard
  subtitle: string
  metrics: MetricItem[]
  bars: number[]
  chartLabel: string
  activities: ActivityItem[]
  floatingTitle: string
  floatingDetail: string
}

const TAB_VIEWS: TabView[] = [
  {
    id: 'overview',
    label: 'Overview',
    icon: LayoutDashboard,
    subtitle: 'Cross-department operations',
    metrics: [
      { label: 'Active teams', value: '14', delta: '100% synced' },
      { label: 'Open approvals', value: '18', delta: '4 urgent' },
      { label: 'Tasks on track', value: '94%', delta: '+6.2%' },
    ],
    bars: [38, 52, 46, 64, 58, 72, 68, 84, 78, 92],
    chartLabel: 'Weekly operational throughput',
    activities: [
      { title: 'Procurement requisition #408', meta: 'Operations · Pending review', status: 'In review', active: true },
      { title: 'Q4 departmental budget allocation', meta: 'Finance · Verified by CFO', status: 'Approved' },
    ],
    floatingTitle: 'Role-based sync',
    floatingDetail: 'Permissions verified across 13 modules',
  },
  {
    id: 'finance',
    label: 'Finance',
    icon: Wallet,
    subtitle: 'Ledger, budgets & approvals',
    metrics: [
      { label: 'Invoices cleared', value: '142', delta: 'This month' },
      { label: 'Reconciled accounts', value: '100%', delta: 'Up to date' },
      { label: 'Budget variance', value: '-2.1%', delta: 'Under cap' },
    ],
    bars: [44, 56, 62, 54, 70, 76, 72, 86, 90, 95],
    chartLabel: 'Monthly ledger settlement rate',
    activities: [
      { title: 'Vendor settlement batch #19', meta: 'General ledger · Ready to post', status: 'In review', active: true },
      { title: 'Tax & compliance summary', meta: 'Finance · Exported CSV', status: 'Approved' },
    ],
    floatingTitle: 'Audit log active',
    floatingDetail: 'Every ledger entry stamped by role',
  },
  {
    id: 'hr',
    label: 'People & HR',
    icon: Users,
    subtitle: 'Attendance, leave & payroll',
    metrics: [
      { label: 'Employees active', value: '248', delta: '6 departments' },
      { label: 'Leave requests', value: '7', delta: 'Pending review' },
      { label: 'Payroll readiness', value: '99%', delta: 'On schedule' },
    ],
    bars: [60, 64, 62, 70, 74, 78, 82, 80, 88, 91],
    chartLabel: 'Attendance & onboarding completion',
    activities: [
      { title: 'Monthly payroll verification', meta: 'HR & Finance · Ready for sign-off', status: 'In review', active: true },
      { title: 'Engineering onboarding checklist', meta: 'HR · 5 of 5 completed', status: 'Approved' },
    ],
    floatingTitle: 'Approval routing',
    floatingDetail: 'Auto-escalates pending HR requests',
  },
  {
    id: 'inventory',
    label: 'Inventory',
    icon: Boxes,
    subtitle: 'Warehouses, transfers & stock',
    metrics: [
      { label: 'Tracked SKUs', value: '1,284', delta: '3 warehouses' },
      { label: 'Goods receipts', value: '29', delta: 'This week' },
      { label: 'Stock accuracy', value: '98.4%', delta: '+1.8%' },
    ],
    bars: [50, 48, 60, 68, 64, 74, 82, 85, 87, 94],
    chartLabel: 'Warehouse fulfillment velocity',
    activities: [
      { title: 'Central depot transfer #72', meta: 'Inventory · Dispatched', status: 'In review', active: true },
      { title: 'Hardware asset assignment', meta: 'Operations · Assigned to staff', status: 'Approved' },
    ],
    floatingTitle: 'Live stock levels',
    floatingDetail: 'Synced with purchase orders',
  },
]

export function HeroInterface() {
  const [activeTab, setActiveTab] = useState<TabKey>('overview')
  const reduced = useReducedMotion()
  const current = TAB_VIEWS.find(tab => tab.id === activeTab) ?? TAB_VIEWS[0]

  return (
    <motion.div
      className="hero-ui-stage"
      initial={reduced ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut', delay: 0.08 }}
    >
      <div className="hero-ui-card">
        <div className="hero-ui-topbar">
          <div className="hero-ui-brand">
            <span className="hero-ui-badge-dot" aria-hidden="true" />
            <span className="hero-ui-title">Birqai Workspace</span>
            <span className="hero-ui-divider">/</span>
            <span className="hero-ui-sub">{current.subtitle}</span>
          </div>
          <span className="hero-ui-live">
            <ShieldCheck size={13} aria-hidden="true" />
            Connected
          </span>
        </div>

        <div className="hero-ui-tabs" role="tablist" aria-label="Workspace module preview">
          {TAB_VIEWS.map(tab => {
            const Icon = tab.icon
            const selected = tab.id === activeTab
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.id)}
                className={`hero-ui-tab ${selected ? 'is-active' : ''}`}
              >
                <Icon size={13} aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>

        <div className="hero-ui-metrics">
          {current.metrics.map(metric => (
            <div key={metric.label} className="hero-ui-metric">
              <div className="hero-ui-metric-label">{metric.label}</div>
              <div className="hero-ui-metric-row">
                <span className="hero-ui-metric-value">{metric.value}</span>
                <span className="hero-ui-metric-delta">{metric.delta}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="hero-ui-chart-box">
          <div className="hero-ui-chart-head">
            <span>{current.chartLabel}</span>
            <span className="hero-ui-chart-tag">Live ERP stream</span>
          </div>
          <div className="hero-ui-bars" aria-hidden="true">
            {current.bars.map((height, index) => (
              <motion.span
                key={`${current.id}-${index}`}
                className={`hero-ui-bar ${index >= current.bars.length - 2 ? 'is-highlight' : ''}`}
                initial={reduced ? { height: `${height}%` } : { height: '20%' }}
                animate={{ height: `${height}%` }}
                transition={{ duration: 0.35, delay: index * 0.025, ease: 'easeOut' }}
              />
            ))}
          </div>
        </div>

        <div className="hero-ui-list">
          {current.activities.map(item => (
            <div key={item.title} className="hero-ui-list-row">
              <div className="hero-ui-list-icon">
                <BriefcaseBusiness size={14} aria-hidden="true" />
              </div>
              <div className="hero-ui-list-text">
                <div className="hero-ui-list-title">{item.title}</div>
                <div className="hero-ui-list-meta">{item.meta}</div>
              </div>
              <span className={`hero-ui-status ${item.active ? 'is-pending' : 'is-done'}`}>
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      <motion.div
        className="hero-ui-floating"
        initial={reduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.22, ease: 'easeOut' }}
      >
        <span className="hero-ui-floating-icon" aria-hidden="true">
          <CheckCircle2 size={16} />
        </span>
        <div>
          <div className="hero-ui-floating-title">{current.floatingTitle}</div>
          <div className="hero-ui-floating-detail">{current.floatingDetail}</div>
        </div>
        <ArrowUpRight size={15} className="hero-ui-floating-arrow" aria-hidden="true" />
      </motion.div>
    </motion.div>
  )
}
