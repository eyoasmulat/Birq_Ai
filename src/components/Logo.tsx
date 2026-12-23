export function Logo() {
  const logoUrl = import.meta.env.VITE_BIRQAI_LOGO_URL
  if (logoUrl) return <a href="/#home" aria-label="Birqai home"><img src={logoUrl} alt="Birqai" className="max-h-12 max-w-44 object-contain"/></a>
  return <a href="/#home" className="flex items-center gap-2.5 shrink-0" aria-label="Birqai home">
    <img src="/birqai-mark.svg" alt="" width="44" height="44" className="shrink-0"/>
    <span className="leading-none">
      <span className="block font-heading font-extrabold text-[25px] tracking-[-.06em]">Birqai</span>
      <span className="block text-[10px] font-semibold tracking-[.15em] text-slate-500 mt-1">ERP PLATFORM</span>
    </span>
  </a>
}

