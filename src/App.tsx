import { useState } from 'react'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Highlights } from './components/Highlights'
import { Modal } from './components/Modal'
import { Home } from './sections/Home'
import { About } from './sections/About'
import { HowItWorks } from './sections/HowItWorks'
import { Features } from './sections/Features'
import { Benefits } from './sections/Benefits'
import { Pricing } from './sections/Pricing'
import { Contact } from './sections/Contact'
import { modules } from './data/content'
import type { PlanName } from './types/erp'

export function App() {
  const [plan, setPlan] = useState<PlanName | ''>('')
  const [activeModule, setActiveModule] = useState(0)
  const [dialog, setDialog] = useState<'signin' | 'privacy' | null>(null)

  function openLogin() {
    const loginUrl = import.meta.env.VITE_ERP_LOGIN_URL
    if (loginUrl) window.location.assign(loginUrl)
    else setDialog('signin')
  }

  function choosePlan(selected: PlanName) {
    setPlan(selected)
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  function selectModule(name: string) {
    const index = modules.findIndex(module => module.name === name)
    if (index >= 0) setActiveModule(index)
  }

  return <>
    <Header onSignIn={openLogin}/>
    <main>
      <Home/>
      <Highlights onSelect={selectModule}/>
      <About/>
      <HowItWorks/>
      <Features active={activeModule} onSelect={setActiveModule}/>
      <Benefits/>
      <Pricing onChoose={choosePlan}/>
      <Contact plan={plan} onPlanChange={setPlan}/>
    </main>
    <Footer onPrivacy={() => setDialog('privacy')}/>
    {dialog && <Modal title={dialog === 'signin' ? 'ERP Sign In' : 'Privacy information'} onClose={() => setDialog(null)}>
      <p className="text-slate-600 mt-3">{dialog === 'signin'
        ? 'The ERP login address has not been connected yet. Please contact AIT for access.'
        : 'Enquiry details are used to respond to your request. A full privacy policy will be provided by AIT before launch.'}</p>
      {dialog === 'signin' && <a className="btn btn-primary mt-4" href="#contact" onClick={() => setDialog(null)}>Contact Us</a>}
    </Modal>}
  </>
}
