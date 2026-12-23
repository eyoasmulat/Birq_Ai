import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react'
import { Preview } from '../components/Preview'
export function Home() { return <>
<section id="home" className="hero">
        <div className="hero-layout relative">
          <div className="hero-copy">
            <div className="inline-flex items-center gap-2 bg-white border border-[#d4c8dd] rounded-full px-3.5 py-1.5 text-brand font-bold text-sm mb-6"><Sparkles size={16}/> AI-enabled enterprise ERP</div>
            <h1 className="font-heading font-bold tracking-[-.065em] text-white text-[clamp(39px,4.4vw,70px)] leading-[1.08]">Every department, working from the <span className="text-rose">same page.</span></h1>
            <p className="text-[20px] lg:text-[22px] leading-[1.5] text-[#e0dcea] mt-6 max-w-[560px]">People, projects, sales, stock and finance in one system, with each person seeing what their role allows.</p>
            <div className="flex flex-wrap gap-3 mt-8">
              <a href="#features" className="btn btn-primary">Explore Features <ArrowRight size={18}/></a>
              <a href="#contact" className="btn btn-outline">Contact Us <ArrowUpRight size={17}/></a>
            </div>
            <div className="flex items-center gap-2 mt-7 text-sm font-semibold text-[#d4cce0]"><span className="w-2 h-2 rounded-full bg-rose"/> AIT Operation ERP</div>
          </div>
          <Preview/>
        </div>
      </section>
</> }
