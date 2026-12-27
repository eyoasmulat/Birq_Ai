import { Sparkles, LayoutDashboard, Users, BriefcaseBusiness, Boxes, ShoppingCart, Wallet, Files, MessagesSquare, ChartNoAxesCombined, ShieldCheck, Settings, ClipboardList, CircleCheck, Target, Eye } from 'lucide-react'
import type { NavigationLink, ModuleDefinition, WorkflowStep, PlanDefinition } from '../types/erp'
export const links: NavigationLink[] = [
  { label: 'Home', id: 'home' }, { label: 'About Us', id: 'about' }, { label: 'How It Works', id: 'how' },
  { label: 'Features', id: 'features' }, { label: 'Why Choose Birqai ERP', id: 'why' }, { label: 'Blog', id: 'blog' }, { label: 'Contact Us', id: 'contact' }
]
export const modules: ModuleDefinition[] = [
  { name: 'AI', icon: Sparkles, text: 'Stay informed with AI notifications across the system, bringing important updates to your attention.', items: ['Cross-module notifications', 'Relevant updates', 'Timely reminders'] },
  { name: 'Dashboard', icon: LayoutDashboard, text: 'Keep your day in view with a configurable workspace and shared tools.', items: ['Configurable layouts', 'Global calendar and search', 'Notifications'] },
  { name: 'Human resources', icon: Users, text: 'Manage the employee lifecycle in one place.', items: ['Employee records and onboarding', 'Leave, attendance and payroll', 'Training and performance reviews'] },
  { name: 'CRM', icon: Target, text: 'Manage relationships from the first lead through ongoing customer support.', items: ['Leads, contacts and opportunities', 'Meetings and campaigns', 'Customer tickets and school onboarding'] },
  { name: 'Operations', icon: BriefcaseBusiness, text: 'Coordinate projects and the work that moves them forward.', items: ['Projects, milestones and risks', 'Tasks, timesheets and tickets', 'Workload and weekly or monthly plans'] },
  { name: 'Inventory', icon: Boxes, text: 'See where items are and how stock moves across your organization.', items: ['Items and warehouses', 'Goods receipts and transfers', 'Assignments and stock levels'] },
  { name: 'Procurement', icon: ShoppingCart, text: 'Connect purchase requests with approvals and vendors.', items: ['Requisitions and approvals', 'Purchase orders', 'Vendor records'] },
  { name: 'Finance', icon: Wallet, text: 'Bring financial records and planning together.', items: ['Invoices, bills and expenses', 'General ledger and bank reconciliation', 'Budgets and tax'] },
  { name: 'Documents', icon: Files, text: 'Organize shared documents throughout their lifecycle.', items: ['Central library and versions', 'Approvals and expiry dates', 'Document access controls'] },
  { name: 'Chat', icon: MessagesSquare, text: 'Keep conversations connected to everyday work.', items: ['Direct and group chats', 'Mentions and attachments', 'Message search'] },
  { name: 'Reports', icon: ChartNoAxesCombined, text: 'Turn operational records into useful views for teams and leaders.', items: ['Management and HR reports', 'CRM and project reports', 'Inventory and procurement reports'] },
  { name: 'Security', icon: ShieldCheck, text: 'Manage access and review activity across the workspace.', items: ['Roles and permissions', 'Record sharing and audit logs', 'Security alerts'] },
  { name: 'Administration', icon: Settings, text: 'Manage settings and recurring work across the system.', items: ['Settings and reminders', 'Scheduled jobs and recurring tasks', 'Telegram integration'] }
]
export const steps: WorkflowStep[] = [
  { title: 'Set up', icon: Settings, description: 'Add departments, employees, roles and permissions.' },
  { title: 'Record', icon: ClipboardList, description: 'Enter requests, tasks, customers and transactions.' },
  { title: 'Approve', icon: CircleCheck, description: 'Send requests to the responsible people for review.' },
  { title: 'Track', icon: Eye, description: 'Follow progress, deadlines and stock levels.' },
  { title: 'Report', icon: ChartNoAxesCombined, description: 'View reports and export them as CSV files.' }
]
export const plans: PlanDefinition[] = [
  { name: 'Starter', price: '3,000', audience: 'Small teams', users: 'Up to 10 users', features: ['Dashboard, HR, tasks and chat', 'Basic reports', 'Email support'], button: 'Choose Starter' },
  { name: 'Normal', price: '8,000', audience: 'Growing organizations', users: 'Up to 50 users', features: ['Starter features plus CRM and projects', 'Inventory and procurement', 'Standard reports with CSV export', 'Email and phone support'], button: 'Choose Normal' },
  { name: 'VIP', price: '20,000', audience: 'Large organizations', users: 'Unlimited users', features: ['All modules, including finance', 'All reports', 'Priority support and training'], button: 'Contact Sales' }
]


