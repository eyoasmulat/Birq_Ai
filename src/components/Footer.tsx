import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react'
import { links, modules } from '../data/content'
import { Logo } from './Logo'

const destinations: Record<string, string> = {
  home: '/#home', about: '/about', how: '/how-it-works', features: '/#features',
  why: '/why-birqai', pricing: '/pricing', contact: '/contact',
}
const featuredModules = ['Human resources', 'Operations', 'Finance', 'Security']

export function Footer({ onPrivacy }: { onPrivacy: () => void }) {
  const ecosystem = featuredModules.map(name => modules.find(module => module.name === name)).filter((module): module is typeof modules[number] => Boolean(module))
  return <footer className="border-t border-[#eee7f0]/15 bg-[#26345b] text-[#eee7f0]">
    <div className="mx-auto w-[min(100%-40px,1440px)] py-12 sm:py-16">
      <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-[1.15fr_.9fr_1fr_1.1fr] xl:gap-12">
        <div>
          <Logo/>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#eee7f0]/75">Birqai brings your teams, everyday operations, and business insights together in one connected ERP workspace.</p>
          <p className="mt-5 text-sm font-semibold">Connected work. Clearer decisions.</p>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-bold uppercase tracking-[.1em]">Quick directory</h2>
          <nav aria-label="Footer navigation" className="grid gap-2.5 text-sm text-[#eee7f0]/75">
            {links.map(({ id, label }) => <a key={id} href={destinations[id]} className="w-fit transition hover:text-[#eee7f0]">{label}</a>)}
          </nav>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-bold uppercase tracking-[.1em]">AIT ERP ecosystem</h2>
          <div className="grid gap-4">
            {ecosystem.map(module => <a key={module.name} href="/#features" className="group">
              <span className="text-sm font-bold underline decoration-[#eee7f0]/35 underline-offset-2 group-hover:decoration-[#eee7f0]">{module.name}</span>
              <span className="mt-1 block text-sm leading-relaxed text-[#eee7f0]/70">{module.text}</span>
            </a>)}
          </div>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-bold uppercase tracking-[.1em]">Direct support</h2>
          <p className="text-sm leading-relaxed text-[#eee7f0]/80">Need help or want to learn more about AIT ERP? Contact our team.</p>
          <div className="mt-4 grid gap-3 text-sm text-[#eee7f0]/80">
            {import.meta.env.VITE_AIT_PHONE && <a className="flex items-center gap-2.5 hover:text-[#eee7f0]" href={'tel:' + import.meta.env.VITE_AIT_PHONE}><Phone size={16}/>{import.meta.env.VITE_AIT_PHONE}</a>}
            {import.meta.env.VITE_AIT_EMAIL && <a className="flex items-center gap-2.5 hover:text-[#eee7f0]" href={'mailto:' + import.meta.env.VITE_AIT_EMAIL}><Mail size={16}/>{import.meta.env.VITE_AIT_EMAIL}</a>}
            {import.meta.env.VITE_AIT_ADDRESS && <p className="flex items-start gap-2.5"><MapPin className="mt-0.5 shrink-0" size={16}/>{import.meta.env.VITE_AIT_ADDRESS}</p>}
            {!import.meta.env.VITE_AIT_PHONE && !import.meta.env.VITE_AIT_EMAIL && <a href="/contact" className="w-fit font-semibold underline decoration-[#eee7f0]/40 underline-offset-4 hover:decoration-[#eee7f0]">Contact the team</a>}
          </div>
        </div>
      </div>

      <div className="mt-12 flex flex-col gap-4 border-t border-[#eee7f0]/15 pt-5 text-sm text-[#eee7f0]/70 md:flex-row md:items-center md:justify-between">
        <p>Powered by <span className="ml-2 inline-flex rounded-full border border-[#eee7f0]/30 px-3 py-1 font-semibold text-[#eee7f0]">AIT ERP</span></p>
        <div className="flex items-center gap-5"><button onClick={onPrivacy} className="hover:text-[#eee7f0]">Privacy</button><a href="#top" className="inline-flex items-center gap-1.5 hover:text-[#eee7f0]">Back to top <ArrowUp size={15}/></a></div>
        <p>© {new Date().getFullYear()} Birqai. All rights reserved.</p>
      </div>
    </div>
  </footer>
}

