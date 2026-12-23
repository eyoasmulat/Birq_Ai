import { useState } from 'react'
import { Menu, X, LockKeyhole } from 'lucide-react'
import { links } from '../data/content'
import type { HeaderProps } from '../types/erp'
import { Logo } from './Logo'
export function Header({onSignIn}: HeaderProps) {
  const [open,setOpen] = useState(false)
  return <header className="sticky top-0 z-30 bg-white border-b border-[#ded5e5]">
    <div className="wrap flex items-center justify-between gap-5 h-[76px]">
      <Logo/>
      <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-5 2xl:gap-7">
        {links.map(({label,id}) => <a key={id} className="font-semibold text-[15px] text-navy hover:text-brand whitespace-nowrap" href={'#'+id}>{label}</a>)}
      </nav>
      <div className="flex items-center gap-3">
        <button onClick={onSignIn} className="btn btn-primary px-4 min-h-[42px] py-2"><LockKeyhole size={16}/> Sign In</button>
        <button onClick={() => setOpen(!open)} className="xl:hidden flex items-center gap-1.5 font-semibold text-navy" aria-expanded={open} aria-label="Toggle menu">{open ? <X size={21}/> : <Menu size={21}/>} <span className="hidden sm:inline">Menu</span></button>
      </div>
    </div>
    {open && <nav aria-label="Mobile navigation" className="xl:hidden border-t border-slate-100 bg-white px-6 py-3 grid sm:grid-cols-2 gap-1">
      {links.map(({label,id}) => <a key={id} href={'#'+id} onClick={() => setOpen(false)} className="py-2.5 px-3 rounded-lg hover:bg-pale font-semibold">{label}</a>)}
    </nav>}
  </header>
}
