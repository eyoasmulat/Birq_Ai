import { useState } from 'react'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Modal } from './components/Modal'
import { HomeHero } from './components/HomeHero'
import { AboutPage } from './pages/AboutPage'
import { HowItWorksPage } from './pages/HowItWorksPage'
import { FeaturesPage } from './pages/FeaturesPage'
import { WhyPage } from './pages/WhyPage'
import { PricingPage } from './pages/PricingPage'
import { ContactPage } from './pages/ContactPage'
import { BlogPage } from './pages/BlogPage'
import { DepartmentNetwork } from './components/DepartmentNetwork'
import { WorkflowNotesSection } from './components/WorkflowNotesSection'
import { AiErpSection } from './components/AiErpSection'
import { CustomerSolutionsSection } from './components/CustomerSolutionsSection'
import { HomeCtaSection } from './components/HomeCtaSection'
import { DemoSection } from './components/DemoSection'
import { HeroGradient } from './components/HeroGradient'
import type { PlanName } from './types/erp'

function normalizePathname(pathname: string) {
  return pathname.replace(/\/+$/, '') || '/'
}

export function App() {
  const pathname = normalizePathname(window.location.pathname)
  const isAboutPage = pathname === '/about'
  const isHowPage = pathname === '/how-it-works'
  const isFeaturesPage = pathname === '/features'
  const isWhyPage = pathname === '/why-birqai'
  const isPricingPage = pathname === '/pricing'
  const isBlogPage = pathname === '/blog' || pathname.startsWith('/blog/')
  const blogSlug = pathname.startsWith('/blog/') ? pathname.slice('/blog/'.length) : undefined
  const isContactPage = pathname === '/contact'
  const [plan, setPlan] = useState<PlanName | ''>(() => {
    const selected = new URLSearchParams(window.location.search).get('plan')
    return selected === 'Starter' || selected === 'Normal' || selected === 'VIP' ? selected : ''
  })
  const [privacy, setPrivacy] = useState(false)
  return <>
    <Header />
    <main>{isAboutPage ? <AboutPage /> : isHowPage ? <HowItWorksPage /> : isFeaturesPage ? <FeaturesPage /> : isWhyPage ? <WhyPage /> : isPricingPage ? <PricingPage /> : isBlogPage ? <BlogPage articleSlug={blogSlug} /> : <>
      {isContactPage ? <div className="contact-page"><HeroGradient /><ContactPage plan={plan} onPlanChange={setPlan} /></div> : <>
        <HomeHero />
        <DepartmentNetwork />
        <AiErpSection />
        <CustomerSolutionsSection />


        <WorkflowNotesSection />
        <PricingPage embedded />
        <HomeCtaSection />
        <DemoSection />
      </>}
    </>}</main>
    <Footer onPrivacy={() => setPrivacy(true)} />
    {privacy && <Modal title="Privacy information" onClose={() => setPrivacy(false)}>
      <p className="text-slate-600 mt-3">Enquiry details are used to respond to your request. A full privacy policy will be provided by Birqai before launch.</p>
    </Modal>}
  </>
}

