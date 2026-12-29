import { Mail, MapPin, Phone } from 'lucide-react'
import { siteContact } from '../config/site'
import { Link, routes } from '../router'
import { Logo } from './Logo'

const companyLinks = [
  { title: 'About Us', href: routes.about },
  { title: 'How It Works', href: routes.how },
  { title: 'Features', href: routes.features },
  { title: 'Why Birqai', href: routes.why },
  { title: 'Pricing', href: routes.pricing },
]

const resourceLinks = [
  { title: 'FAQ', href: '/#faq' },
  { title: 'Blog & Insights', href: routes.blog },
]

export function Footer({ onPrivacy }: { onPrivacy: () => void }) {
  return <footer className="border-t border-[#eee7f0]/15 bg-[#00008B] text-[#eee7f0]">
    <div className="mx-auto w-[min(100%-40px,1440px)] py-12 sm:py-16">
      <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 md:grid-cols-[minmax(0,1.2fr)_minmax(0,.85fr)_minmax(0,.9fr)_minmax(0,1.05fr)] md:gap-x-5 lg:gap-x-8 xl:gap-x-12">
        <div className="sm:col-span-2 md:col-span-1">
          <Logo tone="light" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#eee7f0]/80">A clearer way to manage your organization. Bring teams, operations, and business information together in one connected ERP workspace.</p>
          <p className="mt-5 text-sm font-semibold">Connected work. Clearer decisions.</p>
        </div>



        <div>
          <h2 className="footer-column-title">Company</h2>
          <nav aria-label="Company pages" className="grid gap-2.5 text-sm text-[#eee7f0]/80">
            {companyLinks.map(({ title, href }) => <Link key={title} to={href} className="w-fit transition hover:translate-x-0.5 hover:text-[#eee7f0]">{title}</Link>)}
          </nav>
        </div>

        <div>
          <h2 className="footer-column-title">Resources</h2>
          <nav aria-label="Resources" className="grid gap-2.5 text-sm text-[#eee7f0]/80">
            {resourceLinks.map(({ title, href }) => <Link key={title} to={href} className="w-fit transition hover:translate-x-0.5 hover:text-[#eee7f0]">{title}</Link>)}
          </nav>
        </div>

        <div>
          <h2 className="footer-column-title">Contact</h2>
          <p className="max-w-xs text-sm leading-relaxed text-[#eee7f0]/80">Need help with payments or setting up your account?</p>
          <div className="mt-4 grid gap-3 text-sm text-[#eee7f0]/80">
            <a className="flex items-center gap-2.5 hover:text-[#eee7f0]" href={'tel:' + siteContact.phone.replace(/\s+/g, '')}><Phone size={16} />{siteContact.phone}</a>
            <a className="flex items-center gap-2.5 hover:text-[#eee7f0]" href={'mailto:' + siteContact.email}><Mail size={16} />{siteContact.email}</a>
            <p className="flex items-start gap-2.5"><MapPin className="mt-0.5 shrink-0" size={16} />{siteContact.address.split('\n').map((line, index) => <span key={index} className="block">{line}</span>)}</p>
          </div>

        </div>
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-t border-[#eee7f0]/15 pt-5 text-center text-sm text-[#eee7f0]/75">
        <span>© {new Date().getFullYear()} Birqai · Powered by</span>

        <a href="https://aittechworld.com/" target="_blank" rel="noopener noreferrer" aria-label="Visit AIT Technology website (opens in a new tab)" title="Visit AIT Technology" className="inline-flex h-10 w-[60px] items-center justify-center overflow-hidden rounded-md bg-transparent p-0.5 transition hover:opacity-85">
          <img src="/brand/ait-technology-footer.png" alt="AIT Technology" width={1173} height={864} loading="lazy" className="max-h-full max-w-full object-contain mix-blend-screen" />
        </a>
        <button type="button" className="transition hover:text-white" onClick={onPrivacy}>Privacy information</button>

      </div>
    </div>
  </footer>
}
