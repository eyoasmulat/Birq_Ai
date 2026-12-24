import { useEffect, useState } from 'react'
import { Mail, Menu, Phone, X } from 'lucide-react'
import { FaFacebookF, FaLinkedinIn, FaTelegramPlane } from 'react-icons/fa'
import { links } from '../data/content'
import { Logo } from './Logo'
import { navigationSurface } from '../styles/appearance'

const destinations: Record<string, string> = {
  home: '/', about: '/about', how: '/how-it-works', features: '/features',
  why: '/why-birqai', pricing: '/pricing', contact: '/contact',
}
const pageLinks = links.filter(({ id }) => id !== 'contact')

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const path = window.location.pathname.replace(new RegExp("/+$"), '') || '/'
  const active = (id: string) => destinations[id] === path
  const blend = path === '/' && !scrolled
  const email = import.meta.env.VITE_AIT_EMAIL || 'aittechworld@gmail.com'
  const phone = import.meta.env.VITE_AIT_PHONE || '+251 907412708'
  const linkedIn = import.meta.env.VITE_AIT_LINKEDIN_URL
  const facebook = import.meta.env.VITE_AIT_FACEBOOK_URL
  const telegram = import.meta.env.VITE_AIT_TELEGRAM_URL

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return <header id="top" className={'site-header sticky top-0 z-30 shrink-0 px-4 py-2 text-[#26345b] transition-[background-color,box-shadow,border-color] duration-200 ' + (scrolled ? 'header-scrolled ' : '') + navigationSurface +
    (blend ? ' border-b border-transparent' : ' border-b border-[#26345b]/20 shadow-[0_4px_16px_#26345b18]')}>
    <div className="-mx-4 -mt-2 mb-2 bg-[#26345b] text-[#ece6f1]">
      <div className="mx-auto flex min-h-10 w-full max-w-[1600px] flex-wrap items-center justify-between gap-x-5 gap-y-1 px-5 py-2 text-xs sm:px-8 sm:text-sm">
        <div className="flex items-center gap-2.5">
          {facebook ? <a href={facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="grid size-8 place-items-center rounded-full border border-white/70 bg-white/10 text-white transition hover:bg-white/25"><FaFacebookF size={15}/></a> : <span aria-label="Facebook" title="Facebook" className="grid size-8 place-items-center rounded-full border border-white/70 bg-white/10 text-white"><FaFacebookF size={15}/></span>}
          {linkedIn ? <a href={linkedIn} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid size-8 place-items-center rounded-full border border-white/70 bg-white/10 text-white transition hover:bg-white/25"><FaLinkedinIn size={15}/></a> : <span aria-label="LinkedIn" title="LinkedIn" className="grid size-8 place-items-center rounded-full border border-white/70 bg-white/10 text-white"><FaLinkedinIn size={15}/></span>}
          {telegram ? <a href={telegram} target="_blank" rel="noreferrer" aria-label="Telegram" className="grid size-8 place-items-center rounded-full border border-white/70 bg-white/10 text-white transition hover:bg-white/25"><FaTelegramPlane size={15}/></a> : <span aria-label="Telegram" title="Telegram" className="grid size-8 place-items-center rounded-full border border-white/70 bg-white/10 text-white"><FaTelegramPlane size={15}/></span>}
        </div>
        <div className="flex flex-wrap items-center justify-end gap-x-5 gap-y-1.5 text-white">
          {email && <a href={'mailto:' + email} className="inline-flex items-center gap-2 transition hover:opacity-75"><Mail size={15}/><span className="break-all">{email}</span></a>}
          {phone && <a href={'tel:' + phone} className="inline-flex items-center gap-2 whitespace-nowrap transition hover:opacity-75"><Phone size={15}/>{phone}</a>}
        </div>
      </div>
    </div>
    <div className="mx-auto flex min-h-[60px] w-full max-w-[1600px] items-center justify-between gap-4 px-2 sm:px-6 xl:grid xl:grid-cols-[1fr_auto_1fr]">
      <Logo/>
      <nav aria-label="Main navigation" className="hidden items-center justify-center gap-1 xl:flex">
        {pageLinks.map(({ label, id }) => <a key={id} href={destinations[id]} aria-current={active(id) ? 'page' : undefined}
          className={'rounded-full px-3 py-2.5 text-[14px] font-semibold whitespace-nowrap transition-colors 2xl:px-4 ' +
            (active(id) ? 'bg-[#26345b]/10' : 'hover:bg-[#26345b]/10')}>
          {label}
        </a>)}
      </nav>
      <div className="flex items-center justify-end gap-2">
        <a href="/contact" aria-current={active('contact') ? 'page' : undefined} onClick={() => setOpen(false)}
          className="rounded-full bg-[#26345b] px-5 py-2.5 text-sm font-semibold text-[#ece6f1] transition hover:brightness-125">Contact Us</a>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-navigation" aria-label="Toggle menu"
          className="grid size-10 place-items-center rounded-full border border-[#26345b]/20 xl:hidden">
          {open ? <X size={20}/> : <Menu size={20}/>}
        </button>
      </div>
    </div>
    {open && <nav id="mobile-navigation" aria-label="Mobile navigation"
        className="mobile-nav mx-4 mb-3 grid gap-1 rounded-3xl border border-[#26345b]/20 bg-[#eee7f0] p-2 shadow-lg sm:grid-cols-2 xl:hidden">
      {pageLinks.map(({ label, id }) => <a key={id} href={destinations[id]} aria-current={active(id) ? 'page' : undefined}
        onClick={() => setOpen(false)}
        className={'rounded-full px-4 py-2.5 text-sm font-semibold ' + (active(id) ? 'bg-[#26345b] text-[#ece6f1]' : 'hover:bg-[#26345b]/10')}>{label}</a>)}
    </nav>}
  </header>
}

