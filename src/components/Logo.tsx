import { Link, routes } from '../router'

export function Logo({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const logoUrl = import.meta.env.VITE_BIRQAI_LOGO_URL || '/brand/birqai-logo.webp'
  return <Link to={routes.home} aria-label="Birqai ERP home" className="relative block h-[54px] w-[132px] shrink-0 overflow-hidden max-[360px]:w-[112px]">
    {/* The placeholder logo has wide transparent margins; update this crop when replacing VITE_BIRQAI_LOGO_URL. */}
    <img
      src={logoUrl}
      alt="Birqai ERP"
      className={'absolute top-[-107.7%] left-[-19.6%] w-[138.4%] max-w-none' + (tone === 'light' ? ' brightness-0 invert' : '')}
    />
  </Link>
}
