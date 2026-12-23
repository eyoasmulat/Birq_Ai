import { Workflow } from 'lucide-react'
import { steps } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'
export function HowItWorks() { return <section id="how" className="section-pad bg-pale">
        <div className="wrap">
          <SectionHeading tag="How It Works" title="From setup to reporting." center>Follow work across five steps, with each team contributing to the same record.</SectionHeading>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {steps.map(({title,icon:Icon,description:copy},i) => <div key={title} className="card p-5">
              <div className="flex items-center justify-between mb-5"><span className="grid place-items-center w-11 h-11 rounded-xl bg-pale text-brand"><Icon size={23}/></span><span className="font-heading font-bold text-[#807a96] text-sm">0{i+1}</span></div>
              <h3 className="font-bold text-lg">{title}</h3><p className="text-slate-600 mt-2">{copy}</p>
            </div>)}
          </div>
          <div className="mt-6 rounded-xl bg-white border border-[#ddd0e4] p-5 flex items-start gap-3"><Workflow className="text-brand shrink-0" size={22}/><p className="text-slate-600"><strong className="text-navy">For example</strong> — An employee requests a laptop. After approval, procurement orders it, the warehouse receives it, and the laptop is assigned to the employee.</p></div>
        </div>
      </section> }

