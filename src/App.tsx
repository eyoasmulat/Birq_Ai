import { useState } from 'react'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Modal } from './components/Modal'
import { Home } from './sections/Home'
import { AboutPage } from './pages/AboutPage'
import { HowItWorksPage } from './pages/HowItWorksPage'
import { FeaturesPage } from './pages/FeaturesPage'
import { WhyPage } from './pages/WhyPage'
import { PricingPage } from './pages/PricingPage'
import { Contact } from './sections/Contact'
import { DepartmentNetwork } from './components/DepartmentNetwork'
import { AiErpSection } from './components/AiErpSection'
import { RolePermissionsSection } from './components/RolePermissionsSection'
import { HomeCtaSection } from './components/HomeCtaSection'
import { DemoSection } from './components/DemoSection'
import { HeroGradient } from './components/HeroGradient'
import type { PlanName } from './types/erp'

export function App() {
  const isAboutPage = window.location.pathname.replace(/\/+$/, '') === '/about'
  const isHowPage = window.location.pathname.replace(/\/+$/, '') === '/how-it-works'
  const isFeaturesPage = window.location.pathname.replace(/\/+$/, '') === '/features'
  const isWhyPage = window.location.pathname.replace(/\/+$/, '') === '/why-birqai'
  const isPricingPage = window.location.pathname.replace(/\/+$/, '') === '/pricing'
  const isContactPage = window.location.pathname.replace(/\/+$/, '') === '/contact'
  const [plan, setPlan] = useState<PlanName | ''>(() => {
    const selected = new URLSearchParams(window.location.search).get('plan')
    return selected === 'Starter' || selected === 'Normal' || selected === 'VIP' ? selected : ''
  })
  const [privacy, setPrivacy] = useState(false)
  return <>
    <Header/>
    <main>{isAboutPage ? <AboutPage/> : isHowPage ? <HowItWorksPage/> : isFeaturesPage ? <FeaturesPage/> : isWhyPage ? <WhyPage/> : isPricingPage ? <PricingPage/> : <>
      {isContactPage ? <div className="contact-page"><HeroGradient/><Contact plan={plan} onPlanChange={setPlan}/></div> : <>
        <Home/>
        <DepartmentNetwork/>
        <AiErpSection/>
        <RolePermissionsSection/>
        <HomeCtaSection/>
        <DemoSection/>
      </>}
    </>}</main>
    <Footer onPrivacy={() => setPrivacy(true)}/>
    {privacy && <Modal title="Privacy information" onClose={() => setPrivacy(false)}>
      <p className="text-slate-600 mt-3">Enquiry details are used to respond to your request. A full privacy policy will be provided by Birqai before launch.</p>
    </Modal>}
  </>
}

