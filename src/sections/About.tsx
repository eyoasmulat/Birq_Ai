import { ArrowRight } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'

export function About() {
  return <section id="about" className="section-pad">
    <div className="wrap">
      <SectionHeading tag="About Us" title="One workspace for daily work.">
        Birqai connects your teams, information and processes so your organization can work with greater clarity.
      </SectionHeading>
      <a href="/about" className="inline-flex items-center gap-2 text-brand font-bold">Discover Birqai <ArrowRight size={18}/></a>
    </div>
  </section>
}
