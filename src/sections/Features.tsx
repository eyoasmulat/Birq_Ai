import { createElement } from 'react'
import { ArrowRight, CircleCheck } from 'lucide-react'
import { modules } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'
export function Features({active,onSelect}: {active: number; onSelect: (index: number) => void}) {
 return <section id="features" className="section-pad">
        <div className="wrap">
          <SectionHeading tag="Features" title="Explore the ERP modules.">Choose an area to see what your teams can manage in Birqai ERP.</SectionHeading>
          <div className="grid lg:grid-cols-[.9fr_1.1fr] gap-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2.5" aria-label="ERP modules">
              {modules.map(({name,icon:Icon},i) => <button key={name} onClick={() => onSelect(i)} aria-pressed={active===i} className={'flex items-center gap-2.5 text-left px-4 py-3 rounded-xl border font-semibold transition '+(active===i?'bg-brand border-brand text-white':'bg-white border-[#ded5e5] hover:bg-pale')}><Icon size={19} className="shrink-0"/>{name}</button>)}
            </div>
            <div className="rounded-2xl bg-pale border border-[#ddd0e4] p-7 sm:p-10 flex flex-col justify-center" aria-live="polite">
              {createElement(modules[active].icon,{size:32,className:'text-brand mb-5'})}
              <h3 className="font-heading font-bold text-3xl">{modules[active].name}</h3>
              <p className="section-copy mt-3">{modules[active].text}</p>
              <ul className="space-y-3 mt-6">{modules[active].items.map(item => <li key={item} className="flex items-center gap-3 font-semibold"><CircleCheck size={19} className="text-brand shrink-0"/>{item}</li>)}</ul>
            </div>
          </div>
          <a href="/features" className="inline-flex items-center gap-2 text-brand font-bold mt-6">Explore core features <ArrowRight size={18}/></a>
        </div>
      </section>
}




