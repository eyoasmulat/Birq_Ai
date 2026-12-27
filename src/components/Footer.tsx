import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react'
import { modules } from '../data/content'
import { Logo } from './Logo'

const platformModules = ['Dashboard', 'Human resources', 'CRM', 'Operations', 'Inventory', 'Finance', 'Reports']
const companyLinks = [
  { title: 'About Us', href: '/about' },
  { title: 'How It Works', href: '/how-it-works' },
  { title: 'Why Birqai', href: '/why-birqai' },
  { title: 'Pricing', href: '/pricing' },
]

export function Footer({ onPrivacy }: { onPrivacy: () => void }) {
  const platform = platformModules.map(name => modules.find(module => module.name === name)).filter((module): module is typeof modules[number] => Boolean(module))
  const contactPhone = '+251 911234567'
  const contactEmail = 'support@adeyfee.com'
  const contactAddress = 'Addis Ababa, Ethiopia'
  return <footer className="border-t border-[#eee7f0]/15 bg-[#00008B] text-[#eee7f0]">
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
          <p className="max-w-xs text-sm leading-relaxed text-[#eee7f0]/80">Need help with payments or setting up your account? <a href="/contact" className="font-semibold text-[#eee7f0] underline decoration-[#eee7f0]/40 underline-offset-4 hover:decoration-[#eee7f0]">Contact our team.</a></p>
          <div className="mt-4 grid gap-3 text-sm text-[#eee7f0]/80">
            <a className="flex items-center gap-2.5 hover:text-[#eee7f0]" href="tel:+251911234567"><Phone size={16} />{contactPhone}</a>
            <a className="flex items-center gap-2.5 hover:text-[#eee7f0]" href={'mailto:' + contactEmail}><Mail size={16} />{contactEmail}</a>
            <p className="flex items-start gap-2.5"><MapPin className="mt-0.5 shrink-0" size={16} />{contactAddress}</p>
          </div>
          <a href="/contact" className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[#eee7f0]/40 bg-[#eee7f0] px-4 py-2.5 text-sm font-semibold text-[#00008B] shadow-[0_7px_18px_#11182f35] transition hover:-translate-y-0.5 hover:shadow-[0_11px_24px_#11182f50]">Talk to our team <ArrowUp size={15} className="rotate-45" /></a>
        </div>
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-center gap-x-2 gap-y-2 border-t border-[#eee7f0]/15 pt-5 text-center text-sm text-[#eee7f0]/75">
        <span>© {new Date().getFullYear()} Birqai · Powered by</span>
        <a href="https://aittechworld.com/" target="_blank" rel="noopener noreferrer" aria-label="Visit AIT Technology website (opens in a new tab)" title="Visit AIT Technology" className="inline-flex h-10 w-[60px] items-center justify-center overflow-hidden rounded-md bg-transparent p-0.5 transition hover:opacity-85">
          <img src="/ait-technology-footer.png" alt="AIT Technology" className="max-h-full max-w-full object-contain mix-blend-screen" />
        </a>

      </div>
    </div>
  </footer>
}

