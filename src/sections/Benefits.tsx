import { Layers3, ShieldCheck, Clock3, Bell, ChartNoAxesCombined } from 'lucide-react'
export function Benefits() { return <section id="why" className="section-pad bg-[#14234b] text-white">
        <div className="wrap">
          <div className="eyebrow text-[#d9b4d0] mb-3">Why Choose Birqai ERP</div>
          <h2 className="section-title max-w-3xl mb-10">Connected work, from every angle.</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {([[Layers3,'One system','Departments share records across the workspace.'],[ShieldCheck,'Controlled access','Roles and permissions protect sensitive information.'],[Clock3,'Clear history','Audit logs show what happened and who did it.'],[Bell,'Less follow-up','Reminders and escalations run automatically.'],[ChartNoAxesCombined,'Better decisions','Reports bring work and business data into view.']] as const).map(([Icon,title,copy]) => <div key={title} className="rounded-xl border border-white/15 bg-white/5 p-5">
              <Icon className="text-rose mb-4" size={24}/><h3 className="font-bold">{title}</h3><p className="text-[#d4cce0] mt-2">{copy}</p>
            </div>)}
          </div>
        </div>
      </section> }

