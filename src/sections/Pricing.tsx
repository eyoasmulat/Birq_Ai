import { ArrowRight, Check } from 'lucide-react'
import { plans } from '../data/content'
import type { PricingProps } from '../types/erp'
import { SectionHeading } from '../components/SectionHeading'
export function Pricing({onChoose}: PricingProps) { return <section id="pricing" className="section-pad bg-[#f8f4f8]">
        <div className="wrap">
          <SectionHeading tag="Pricing" title="Plans for every stage." center>Sample monthly prices and limits are subject to Birqai confirmation.</SectionHeading>
          <div className="grid md:grid-cols-3 gap-5 items-stretch">
            {plans.map(p => <div key={p.name} className={'card flex flex-col p-6 sm:p-8 '+(p.name==='Normal'?'border-2 border-brand shadow-lg shadow-blue-100':'')}>
              <div className="flex items-center justify-between gap-2"><h3 className="font-bold text-2xl">{p.name}</h3>{p.name==='Normal' && <span className="rounded-full bg-rose px-3 py-1 text-xs font-bold">Recommended</span>}</div>
              <p className="text-slate-500 mt-1">{p.audience}</p>
              <div className="mt-6 font-heading font-bold text-3xl tracking-tight">ETB {p.price}</div><div className="text-slate-500 text-sm">per month · sample price</div>
              <div className="border-t border-[#ded5e5] mt-6 pt-5 font-bold">{p.users}</div>
              <ul className="space-y-3 mt-3 mb-7">{p.features.map(f => <li key={f} className="flex gap-2.5 text-slate-600"><Check size={18} className="text-brand shrink-0 mt-0.5"/>{f}</li>)}</ul>
              <button onClick={() => onChoose(p.name)} className={'btn mt-auto '+(p.name==='Normal'?'btn-primary':'btn-outline')}>{p.button} <ArrowRight size={17}/></button>
            </div>)}
          </div>
        </div>
      </section> }

