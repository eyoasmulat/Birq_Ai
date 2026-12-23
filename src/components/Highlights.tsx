import { ArrowUpRight, Users, BriefcaseBusiness, Boxes, Wallet } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface Highlight {
  title: string
  module: string
  description: string
  icon: LucideIcon
}

const highlights: Highlight[] = [
  { title: 'People & HR', module: 'Human resources', description: 'Manage the employee lifecycle.', icon: Users },
  { title: 'Projects', module: 'Operations', description: 'Coordinate tasks and milestones.', icon: BriefcaseBusiness },
  { title: 'Inventory', module: 'Inventory', description: 'Track stock across warehouses.', icon: Boxes },
  { title: 'Finance', module: 'Finance', description: 'Connect financial records.', icon: Wallet }
]

export function Highlights({onSelect}: {onSelect: (name: string) => void}) {
  return <section className="highlights" aria-labelledby="highlights-heading">
    <div className="wrap">
      <div className="highlights-heading">
        <div className="eyebrow">Connected modules</div>
        <h2 id="highlights-heading">Explore your workspace</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {highlights.map(({title,module,description,icon:Icon}) =>
          <a key={module} href="#features" onClick={() => onSelect(module)} className="highlight-card">
            <span className="highlight-icon"><Icon size={34} strokeWidth={1.6}/></span>
            <ArrowUpRight className="highlight-arrow" size={19}/>
            <h3>{title}</h3><p>{description}</p>
          </a>
        )}
      </div>
    </div>
  </section>
}

