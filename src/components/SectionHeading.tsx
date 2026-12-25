import type { SectionHeadingProps } from '../types/erp'
export function SectionHeading({tag,title,children,center=false,as='h2'}: SectionHeadingProps) {
  const Heading = as
  return <div className={center?'text-center max-w-3xl mx-auto mb-12':'max-w-3xl mb-10'}>
    <div className="eyebrow mb-3">{tag}</div><Heading className="section-title">{title}</Heading>
    {children && <p className="section-copy mt-4">{children}</p>}
  </div>
}

