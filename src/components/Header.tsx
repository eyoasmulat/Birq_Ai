import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { links } from '../data/content'
import { Logo } from './Logo'
import { Link, normalizePathname, routes, useRoute } from '../router'

const destinations: Record<string, string> = {
  home: routes.home, about: routes.about, how: routes.how, features: routes.features,
  why: routes.why, pricing: routes.pricing, blog: routes.blog, contact: routes.contact,
}
const pageLinks = links.filter(({ id }) => id !== 'contact')

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useRoute()
  const path = normalizePathname(pathname)
  const active = (id: string) => destinations[id] === path

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => { setOpen(false) }, [path])

  return <header id="top" className={'site-header sticky top-0 z-30 shrink-0 border-b border-[#00008B]/20 bg-white py-2 text-[#00008B] transition-shadow duration-200' + (scrolled ? ' shadow-[0_4px_16px_#00008B18]' : '')}>
    <div className="mx-auto flex min-h-[67px] w-[min(100%-120px,1280px)] items-center justify-between gap-4 max-md:w-[calc(100%-32px)] max-[360px]:gap-2 lg:grid lg:grid-cols-[1fr_auto_1fr]">
      <Logo />
      <nav aria-label="Main navigation" className="hidden items-center justify-center gap-1 lg:flex">
        {pageLinks.map(({ label, id }) => <Link key={id} to={destinations[id]} aria-current={active(id) ? 'page' : undefined}
          className="rounded-full px-3.5 py-2.5 text-[15px] font-semibold whitespace-nowrap transition-colors">
          {id === 'about' ? 'About us' : id === 'how' ? 'How it works' : label}
        </Link>)}
      </nav>
      <div className="flex items-center justify-end gap-2 max-[360px]:gap-1.5">
        <Link to={routes.contact} aria-current={active('contact') ? 'page' : undefined} onClick={() => setOpen(false)}
          className="rounded-md bg-[#00008B] px-8 py-3 text-sm font-semibold text-[#ece6f1] transition hover:brightness-125 whitespace-nowrap max-[360px]:px-[11px] max-[360px]:py-[9px] max-[360px]:text-xs">Contact us</Link>
        <button type="button" onClick={() => setOpen(current => !current)} aria-expanded={open} aria-controls="mobile-navigation" aria-label="Toggle menu"
          className="grid size-10 place-items-center rounded-full border border-[#00008B]/20 lg:hidden">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </div>
    {open && <nav id="mobile-navigation" aria-label="Mobile navigation"
      className="mobile-nav mx-4 mb-3 grid gap-1 rounded-3xl border border-[#00008B]/20 bg-[#eee7f0] p-2 shadow-lg sm:grid-cols-2 lg:hidden">
      {pageLinks.map(({ label, id }) => <Link key={id} to={destinations[id]} aria-current={active(id) ? 'page' : undefined}
        onClick={() => setOpen(false)}
        className="rounded-full px-4 py-2.5 text-sm font-semibold">{label}</Link>)}
    </nav>}
  </header>
}
