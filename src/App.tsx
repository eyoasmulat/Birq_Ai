import { useState } from 'react'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Highlights } from './components/Highlights'
import { Modal } from './components/Modal'
import { Home } from './sections/Home'
import { About } from './sections/About'
import { AboutPage } from './pages/AboutPage'
import { HowItWorksPage } from './pages/HowItWorksPage'
import { FeaturesPage } from './pages/FeaturesPage'
import { WhyPage } from './pages/WhyPage'
import { PricingPage } from './pages/PricingPage'
import { HowItWorks } from './sections/HowItWorks'
import { Features } from './sections/Features'
import { Benefits } from './sections/Benefits'
import { Pricing } from './sections/Pricing'
import { Contact } from './sections/Contact'
import { modules } from './data/content'
import type { PlanName } from './types/erp'

export function App() {
  const isAboutPage = window.location.pathname.replace(/\/+$/, '') === '/about'
  const isHowPage = window.location.pathname.replace(/\/+$/, '') === '/how-it-works'
  const isFeaturesPage = window.location.pathname.replace(/\/+$/, '') === '/features'
  const isWhyPage = window.location.pathname.replace(/\/+$/, '') === '/why-birqai'
  const isPricingPage = window.location.pathname.replace(/\/+$/, '') === '/pricing'
  const [plan, setPlan] = useState<PlanName | ''>(() => {
    const selected = new URLSearchParams(window.location.search).get('plan')
    return selected === 'Starter' || selected === 'Normal' || selected === 'VIP' ? selected : ''
  })
  const [activeModule, setActiveModule] = useState(0)
  const [privacy, setPrivacy] = useState(false)

  function choosePlan(selected: PlanName) {
    setPlan(selected)
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  function selectModule(name: string) {
    const index = modules.findIndex(module => module.name === name)
    if (index >= 0) setActiveModule(index)
  }

  return <>
    <Header/>
    <main>{isAboutPage ? <AboutPage/> : isHowPage ? <HowItWorksPage/> : isFeaturesPage ? <FeaturesPage/> : isWhyPage ? <WhyPage/> : isPricingPage ? <PricingPage/> : <>
      <Home/>
      <Highlights onSelect={selectModule}/>
      <About/>
      <HowItWorks/>
      <Features active={activeModule} onSelect={setActiveModule}/>
      <Benefits/>
      <Pricing onChoose={choosePlan}/>
      <Contact plan={plan} onPlanChange={setPlan}/>
    </>}</main>
    <Footer onPrivacy={() => setPrivacy(true)}/>
    {privacy && <Modal title="Privacy information" onClose={() => setPrivacy(false)}>
      <p className="text-slate-600 mt-3">Enquiry details are used to respond to your request. A full privacy policy will be provided by Birqai before launch.</p>
    </Modal>}
  </>
}

