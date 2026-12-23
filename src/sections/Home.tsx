import { ArrowRight, ArrowUpRight } from 'lucide-react'

export function Home() {
  return <section id="home" className="hero">
    <div className="hero-layout wrap">
      <div className="hero-copy">
        <h1>One Platform. Every Business Operation. Complete Control.</h1>
        <p>Connect your departments, simplify business processes, manage organizational resources, and monitor performance through one integrated ERP solution.</p>
        <div className="flex flex-wrap gap-3 mt-8">
          <a href="#features" className="btn btn-primary">Explore Features <ArrowRight size={18}/></a>
          <a href="#contact" className="btn btn-outline">Contact Us <ArrowUpRight size={17}/></a>
        </div>
      </div>
    </div>
  </section>
}
