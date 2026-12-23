export function Logo() {
  const logoUrl = import.meta.env.VITE_AIT_LOGO_URL
  if (logoUrl) return <a href="#home" aria-label="AIT Operation ERP home"><img src={logoUrl} alt="AIT Operation ERP" className="max-h-12 max-w-44 object-contain"/></a>
  return <a href="#home" className="flex items-center gap-2.5 shrink-0" aria-label="AIT Operation ERP home">
    <span className="grid place-items-center w-11 h-11 rounded-xl bg-brand text-white shadow-sm">
      <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true"><path d="M3 24 12.5 5h5L8 24Z" fill="white"/><path d="m13 24 5-10 5 10Z" fill="#d5a0c3"/><path d="M20 5h6v19h-5V12l-3-5Z" fill="white"/></svg>
    </span>
    <span className="leading-none"><span className="block font-heading font-extrabold text-[24px] tracking-[-.07em]">AIT<span className="text-brand"> ERP</span></span><span className="block text-[11px] font-semibold tracking-[.12em] text-slate-500 mt-1">OPERATION ERP</span></span>
  </a>
}
