import { useState, type FormEvent } from 'react'
import { Search, Users, Building2, ClipboardList, ArrowRight } from 'lucide-react'
import type { PlanName } from '../types/erp'

const needs = [
  { value: 'people', label: 'Human resources', normal: false },
  { value: 'projects', label: 'Projects and operations', normal: true },
  { value: 'sales', label: 'Sales and CRM', normal: true },
  { value: 'stock', label: 'Inventory and procurement', normal: true },
  { value: 'finance', label: 'Finance and accounting', normal: false }
]
export function SolutionFinder({onChoose}: {onChoose: (plan: PlanName) => void}) {
  const [sector,setSector] = useState('')
  const [size,setSize] = useState('')
  const [need,setNeed] = useState('')
  const [result,setResult] = useState<PlanName | null>(null)
  function find(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setResult(need === 'finance' || size === 'large' ? 'VIP' : size === 'medium' || needs.find(n => n.value === need)?.normal ? 'Normal' : 'Starter')
  }
  return <div className="finder-wrap">
    <form className="wrap finder" onSubmit={find}>
      <label><span>Your sector</span><div className="select-wrap"><Building2 size={17}/><select required value={sector} onChange={e => {setSector(e.target.value);setResult(null)}}><option value="">Select a sector</option>{['Education','Retail','Manufacturing','Professional services','Nonprofit','Other'].map(v => <option key={v}>{v}</option>)}</select></div></label>
      <label><span>Team size</span><div className="select-wrap"><Users size={17}/><select required value={size} onChange={e => {setSize(e.target.value);setResult(null)}}><option value="">Select team size</option><option value="small">Up to 10 people</option><option value="medium">11–50 people</option><option value="large">More than 50 people</option></select></div></label>
      <label><span>Primary need</span><div className="select-wrap"><ClipboardList size={17}/><select required value={need} onChange={e => {setNeed(e.target.value);setResult(null)}}><option value="">Choose a need</option>{needs.map(n => <option key={n.value} value={n.value}>{n.label}</option>)}</select></div></label>
      <button className="btn btn-primary" type="submit"><Search size={17}/> Find my solution</button>
      {result && <div className="finder-result" role="status">
        <p>For your {sector.toLowerCase()} team, consider the <strong>{result}</strong> plan for {needs.find(n => n.value === need)?.label.toLowerCase()}. Plan limits and prices are samples.</p>
        <a href="#contact" onClick={() => onChoose(result)} className="inline-flex items-center gap-2 font-bold text-brand">Enquire about {result} <ArrowRight size={16}/></a>
      </div>}
    </form>
  </div>
}

