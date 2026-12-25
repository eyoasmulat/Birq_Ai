import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react'
import { modules } from '../data/content'
import { Logo } from './Logo'

const platformModules = ['Dashboard', 'Human resources', 'CRM', 'Operations', 'Inventory', 'Finance', 'Reports']
const companyLinks = [
  { title: 'About Us', href: '/about' },
  { title: 'How It Works', href: '/how-it-works' },
  { title: 'Why Choose Birqai', href: '/why-birqai' },
  { title: 'Pricing', href: '/pricing' },
]

export function Footer({ onPrivacy }: { onPrivacy: () => void }) {
  const platform = platformModules.map(name => modules.find(module => module.name === name)).filter((module): module is typeof modules[number] => Boolean(module))
  return <footer className="border-t border-[#eee7f0]/15 bg-[#26345b] text-[#eee7f0]">
    <div className="mx-auto w-[min(100%-40px,1440px)] py-12 sm:py-16">
      <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-[1.2fr_.9fr_.9fr_1fr] xl:gap-12">
        <div>
          <Logo tone="light" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#eee7f0]/80">A clearer way to manage your organization. Bring teams, operations, and business information together in one connected ERP workspace.</p>
          <p className="mt-5 text-sm font-semibold">Connected work. Clearer decisions.</p>
        </div>

        <div>
          <h2 className="footer-column-title">Platform</h2>
          <nav aria-label="Platform modules" className="grid gap-2.5 text-sm text-[#eee7f0]/80">
            {platform.map(module => <a key={module.name} href="/features" className="w-fit transition hover:translate-x-0.5 hover:text-[#eee7f0]">{module.name}</a>)}
          </nav>
        </div>

        <div>
          <h2 className="footer-column-title">Company</h2>
          <nav aria-label="Company pages" className="grid gap-2.5 text-sm text-[#eee7f0]/80">
            {companyLinks.map(({ title, href }) => <a key={title} href={href} className="w-fit transition hover:translate-x-0.5 hover:text-[#eee7f0]">{title}</a>)}
          </nav>
        </div>

        <div>
          <h2 className="footer-column-title">Contact</h2>
          <p className="text-sm leading-relaxed text-[#eee7f0]/80">Have questions or want a walkthrough? Talk with our team.</p>
          <div className="mt-4 grid gap-3 text-sm text-[#eee7f0]/80">
            {import.meta.env.VITE_AIT_PHONE && <a className="flex items-center gap-2.5 hover:text-[#eee7f0]" href={'tel:' + import.meta.env.VITE_AIT_PHONE}><Phone size={16} />{import.meta.env.VITE_AIT_PHONE}</a>}
            {import.meta.env.VITE_AIT_EMAIL && <a className="flex items-center gap-2.5 hover:text-[#eee7f0]" href={'mailto:' + import.meta.env.VITE_AIT_EMAIL}><Mail size={16} />{import.meta.env.VITE_AIT_EMAIL}</a>}
            {import.meta.env.VITE_AIT_ADDRESS && <p className="flex items-start gap-2.5"><MapPin className="mt-0.5 shrink-0" size={16} />{import.meta.env.VITE_AIT_ADDRESS}</p>}
            {!import.meta.env.VITE_AIT_PHONE && !import.meta.env.VITE_AIT_EMAIL && <a href="/contact" className="w-fit font-semibold underline decoration-[#eee7f0]/40 underline-offset-4 hover:decoration-[#eee7f0]">Contact our team</a>}
          </div>
          <a href="/contact" className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[#eee7f0]/40 bg-[#eee7f0] px-4 py-2.5 text-sm font-semibold text-[#26345b] shadow-[0_7px_18px_#11182f35] transition hover:-translate-y-0.5 hover:shadow-[0_11px_24px_#11182f50]">Talk to our team <ArrowUp size={15} className="rotate-45" /></a>
        </div>
      </div>

      <div className="mt-12 flex flex-col gap-4 border-t border-[#eee7f0]/15 pt-5 text-sm text-[#eee7f0]/70 md:flex-row md:items-center md:justify-between">
        <p>Powered by <span className="ml-2 inline-flex rounded-full border border-[#eee7f0]/30 px-3 py-1 font-semibold text-[#eee7f0]">AIT TECHNOLOGY</span></p>
        <div className="flex items-center gap-5"><button onClick={onPrivacy} className="hover:text-[#eee7f0]">Privacy</button><a href="#top" className="inline-flex items-center gap-1.5 hover:text-[#eee7f0]">Back to top <ArrowUp size={15} /></a></div>
        <p>© {new Date().getFullYear()} Birqai. All rights reserved.</p>
      </div>
    </div>
  </footer>
}

