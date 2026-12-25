export function Logo({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const logoUrl = import.meta.env.VITE_BIRQAI_LOGO_URL || '/birqai-logo.webp'
  return <a href="/" aria-label="Birqai ERP home" className="relative block h-[54px] w-[132px] shrink-0 overflow-hidden">
    <img
      src={logoUrl}
      alt="Birqai ERP"
      className={'absolute top-[-107.7%] left-[-19.6%] w-[138.4%] max-w-none' + (tone === 'light' ? ' brightness-0 invert' : '')}
    />
  </a>
}
