import { Preview } from '../components/Preview' 
import { Target, Eye, CircleCheck, ArrowRight } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
export function About() { return <section id="about" className="section-pad">
        <div className="wrap grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <SectionHeading tag="About Us" title="One workspace for daily work.">AIT Operation ERP is a shared workspace for an organization’s daily work, from hiring an employee to closing the accounts.</SectionHeading>
            <a href="#how" className="inline-flex items-center gap-2 text-brand font-bold">See how it works <ArrowRight size={18}/></a>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {([[Target,'Mission','Help organizations work with accurate, connected information.'],[Eye,'Vision','Be a trusted management system for growing organizations.'],[CircleCheck,'Values','Clarity, security, accountability and support.']] as const).map(([Icon,title,copy],i) => <div key={title} className={'card p-6 '+(i===2?'sm:col-span-2 bg-pale':'')}>
              <Icon className="text-brand mb-3" size={24}/><h3 className="font-bold text-lg">{title}</h3><p className="text-slate-600 mt-2 text-lg">{copy}</p>
            </div>)}
            <p className="text-sm text-slate-500 sm:col-span-2">Mission, vision and values are proposed for AIT review.</p>
          </div>
        </div>
      <div className="wrap mt-12"><h3 className="text-2xl font-bold mb-5">Workspace preview</h3><Preview/></div></section> }

