import { Layers3, Users, ShieldCheck, ChartNoAxesCombined } from 'lucide-react'
export function Highlights() { return <div className="border-y border-[#ded5e5] bg-white">
        <div className="wrap grid grid-cols-2 md:grid-cols-4 divide-x divide-[#e7dfea]">
          {([[Layers3,'Connected modules'],[Users,'Shared records'],[ShieldCheck,'Role-based access'],[ChartNoAxesCombined,'Unified reporting']] as const).map(([Icon,label]) => <div key={label} className="flex items-center justify-center gap-2.5 py-5 text-sm sm:text-base font-semibold"><Icon size={20} className="text-brand shrink-0"/>{label}</div>)}
        </div>
      </div> }
