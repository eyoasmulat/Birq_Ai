import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { links } from '../data/content'
import { Logo } from './Logo'

export function Header() {
  const [open,setOpen] = useState(false)
  const menuLinks = links.filter(link => link.id !== 'contact')
  return <header className="site-header sticky top-0 z-30">
    <div className="wrap header-layout h-[76px]">
      <Logo/>
      <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-5 2xl:gap-7">
        {menuLinks.map(({label,id}) => <a key={id} className="font-semibold text-[15px] text-navy hover:text-brand whitespace-nowrap" href={'#'+id}>{label}</a>)}
      </nav>
      <div className="header-actions">
        <a href="#contact" className="btn btn-primary contact-nav-button" onClick={() => setOpen(false)}>Contact Us</a>
        <button onClick={() => setOpen(!open)} className="xl:hidden flex items-center gap-1.5 font-semibold" aria-expanded={open} aria-label="Toggle menu">{open ? <X size={21}/> : <Menu size={21}/>} <span className="hidden sm:inline">Menu</span></button>
      </div>
    </div>
    {open && <nav aria-label="Mobile navigation" className="xl:hidden mobile-nav px-6 py-3 grid sm:grid-cols-2 gap-1">
      {menuLinks.map(({label,id}) => <a key={id} href={'#'+id} onClick={() => setOpen(false)} className="py-2.5 px-3 rounded-lg font-semibold">{label}</a>)}
    </nav>}
  </header>
}
