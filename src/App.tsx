import { useEffect, useState } from 'react'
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
import { FAQSection } from './components/FAQSection'
import { HeroGradient } from './components/HeroGradient'
import { Link, navigate, normalizePathname, routes, useDocumentTitle, useRoute } from './router'
import { siteTitle } from './config/site'
import { planNames } from './config/plans'
import type { PlanName } from './types/erp'

function planFromSearch(search: string): PlanName | '' {
  const selected = new URLSearchParams(search).get('plan')
  return planNames.includes(selected as PlanName) ? selected as PlanName : ''
}

function HomePage() {
  useDocumentTitle(siteTitle)
  return <>
    <HomeHero />
    <DepartmentNetwork />
    <AiErpSection />
    <CustomerSolutionsSection />
    <WorkflowNotesSection />
    <PricingPage embedded />
    <FAQSection />
    <HomeCtaSection />
    <DemoSection />
  </>
}

function NotFoundPage() {
  useDocumentTitle('Page not found | Birqai')
  return <section className="grid min-h-[60vh] place-items-center px-4 py-16 text-center text-[#00008B]">
    <div className="max-w-md">
      <p className="text-sm font-bold tracking-[.14em] text-[#00008B]/60">404</p>
      <h1 className="mt-2 font-heading text-4xl font-extrabold tracking-tight">Page not found</h1>
      <p className="mt-3 text-sm leading-relaxed text-[#00008B]/75">The page you are looking for may have moved. Explore the platform or get in touch with our team.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link to={routes.home} className="btn btn-primary">Back to Home</Link>
        <Link to={routes.contact} className="btn btn-outline">Contact Us</Link>
      </div>
    </div>
  </section>
}

function PricingRedirect() {
  const { search } = useRoute()
  useEffect(() => { navigate('/' + search + '#pricing', { replace: true }) }, [search])
  return null
}

export function App() {
  const { pathname, search } = useRoute()
  const path = normalizePathname(pathname)
  const [plan, setPlan] = useState<PlanName | ''>(() => planFromSearch(search))
  const [privacy, setPrivacy] = useState(false)

  useEffect(() => { setPlan(planFromSearch(search)) }, [search])

  let page
  if (path === '/pricing') page = <PricingRedirect />
  else if (path === routes.about) page = <AboutPage />
  else if (path === routes.how) page = <HowItWorksPage />
  else if (path === routes.features) page = <FeaturesPage />
  else if (path === routes.why) page = <WhyPage />
  else if (path === routes.blog) page = <BlogPage />
  else if (path.startsWith('/blog/')) page = <BlogPage articleSlug={path.slice('/blog/'.length)} />
  else if (path === routes.contact) page = <div className="contact-page"><HeroGradient /><ContactPage plan={plan} onPlanChange={setPlan} /></div>
  else if (path === routes.home) page = <HomePage />
  else page = <NotFoundPage />

  return <>
    <Header />
    <main>{page}</main>
    <Footer onPrivacy={() => setPrivacy(true)} />
    {privacy && <Modal title="Privacy information" onClose={() => setPrivacy(false)}>
      <p className="text-slate-600 mt-3">Enquiry details are used to respond to your request. A full privacy policy will be provided by Birqai before launch.</p>
    </Modal>}
  </>
}
