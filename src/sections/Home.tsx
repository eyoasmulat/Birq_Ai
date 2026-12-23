import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react'

export function Home() {
  return <section id="home" className="hero">
    <div className="hero-layout">
      <div className="hero-copy">
        <div className="hero-badge"><Sparkles size={16}/> AI-enabled enterprise ERP</div>
        <h1>Every department, working from the <span>same page.</span></h1>
        <p>People, projects, sales, stock and finance in one system, with each person seeing what their role allows.</p>
        <div className="flex flex-wrap gap-3 mt-8">
          <a href="#features" className="btn btn-primary">Explore Features <ArrowRight size={18}/></a>
          <a href="#contact" className="btn btn-outline">Contact Us <ArrowUpRight size={17}/></a>
        </div>
      </div>
      <div className="hero-mobile-art" aria-hidden="true"/>
    </div>
  </section>
}
