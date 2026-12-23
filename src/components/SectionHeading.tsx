import type { SectionHeadingProps } from '../types/erp'
export function SectionHeading({tag,title,children,center=false}: SectionHeadingProps) {
  return <div className={center?'text-center max-w-3xl mx-auto mb-12':'max-w-3xl mb-10'}>
    <div className="eyebrow mb-3">{tag}</div><h2 className="section-title">{title}</h2>
    {children && <p className="section-copy mt-4">{children}</p>}
  </div>
}

