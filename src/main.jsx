import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowRight, ArrowUpRight, Sparkles, Menu, X, LayoutDashboard, Users, BriefcaseBusiness,
  Boxes, ShoppingCart, Wallet, Files, MessagesSquare, ChartNoAxesCombined, ShieldCheck,
  Settings, CalendarDays, Bell, Search, Check, Workflow, ClipboardList, CircleCheck,
  Send, Layers3, Clock3, Target, Eye, Mail, Building2, ChevronRight, LockKeyhole
} from 'lucide-react'
import './index.css'

const links = [
  ['Home','home'], ['About Us','about'], ['How It Works','how'], ['Features','features'],
  ['Why Choose AIT ERP','why'], ['Pricing','pricing'], ['Contact Us','contact']
]
const modules = [
  { name:'AI', icon:Sparkles, text:'Stay informed with AI notifications across the system, bringing important updates to your attention.', items:['Cross-module notifications','Relevant updates','Timely reminders'] },
  { name:'Dashboard', icon:LayoutDashboard, text:'Keep your day in view with a configurable workspace and shared tools.', items:['Configurable layouts','Global calendar and search','Notifications'] },
  { name:'Human resources', icon:Users, text:'Manage the employee lifecycle in one place.', items:['Employee records and onboarding','Leave, attendance and payroll','Training and performance reviews'] },
  { name:'CRM', icon:Target, text:'Manage relationships from the first lead through ongoing customer support.', items:['Leads, contacts and opportunities','Meetings and campaigns','Customer tickets and school onboarding'] },
  { name:'Operations', icon:BriefcaseBusiness, text:'Coordinate projects and the work that moves them forward.', items:['Projects, milestones and risks','Tasks, timesheets and tickets','Workload and weekly or monthly plans'] },
  { name:'Inventory', icon:Boxes, text:'See where items are and how stock moves across your organization.', items:['Items and warehouses','Goods receipts and transfers','Assignments and stock levels'] },
  { name:'Procurement', icon:ShoppingCart, text:'Connect purchase requests with approvals and vendors.', items:['Requisitions and approvals','Purchase orders','Vendor records'] },
  { name:'Finance', icon:Wallet, text:'Bring financial records and planning together.', items:['Invoices, bills and expenses','General ledger and bank reconciliation','Budgets and tax'] },
  { name:'Documents', icon:Files, text:'Organize shared documents throughout their lifecycle.', items:['Central library and versions','Approvals and expiry dates','Document access controls'] },
  { name:'Chat', icon:MessagesSquare, text:'Keep conversations connected to everyday work.', items:['Direct and group chats','Mentions and attachments','Message search'] },
  { name:'Reports', icon:ChartNoAxesCombined, text:'Turn operational records into useful views for teams and leaders.', items:['Management and HR reports','CRM and project reports','Inventory and procurement reports'] },
  { name:'Security', icon:ShieldCheck, text:'Manage access and review activity across the workspace.', items:['Roles and permissions','Record sharing and audit logs','Security alerts'] },
  { name:'Administration', icon:Settings, text:'Manage settings and recurring work across the system.', items:['Settings and reminders','Scheduled jobs and recurring tasks','Telegram integration'] }
]
const steps = [
  ['Set up', Settings, 'Add departments, employees, roles and permissions.'],
  ['Record', ClipboardList, 'Enter requests, tasks, customers and transactions.'],
  ['Approve', CircleCheck, 'Send requests to the responsible people for review.'],
  ['Track', Eye, 'Follow progress, deadlines and stock levels.'],
  ['Report', ChartNoAxesCombined, 'View reports and export them as CSV files.']
]
const plans = [
  {name:'Starter', price:'3,000', audience:'Small teams', users:'Up to 10 users', features:['Dashboard, HR, tasks and chat','Basic reports','Email support'], button:'Choose Starter'},
  {name:'Normal', price:'8,000', audience:'Growing organizations', users:'Up to 50 users', features:['Starter features plus CRM and projects','Inventory and procurement','Standard reports with CSV export','Email and phone support'], button:'Choose Normal'},
  {name:'VIP', price:'20,000', audience:'Large organizations', users:'Unlimited users', features:['All modules, including finance','All reports','Priority support and training'], button:'Contact Sales'}
]
function Logo() {
  const logoUrl = import.meta.env.VITE_AIT_LOGO_URL
  if (logoUrl) return <a href="#home" aria-label="AIT Operation ERP home"><img src={logoUrl} alt="AIT Operation ERP" className="max-h-12 max-w-44 object-contain"/></a>
  return <a href="#home" className="flex items-center gap-2.5 shrink-0" aria-label="AIT Operation ERP home">
    <span className="grid place-items-center w-11 h-11 rounded-xl bg-brand text-white shadow-sm">
      <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true"><path d="M3 24 12.5 5h5L8 24Z" fill="white"/><path d="m13 24 5-10 5 10Z" fill="#FFC247"/><path d="M20 5h6v19h-5V12l-3-5Z" fill="white"/></svg>
    </span>
    <span className="leading-none"><span className="block font-heading font-extrabold text-[24px] tracking-[-.07em]">AIT<span className="text-brand"> ERP</span></span><span className="block text-[11px] font-semibold tracking-[.12em] text-slate-500 mt-1">OPERATION ERP</span></span>
  </a>
}
function Header({onSignIn}) {
  const [open,setOpen] = useState(false)
  return <header className="sticky top-0 z-30 bg-white border-b border-[#dce6f4]">
    <div className="wrap flex items-center justify-between gap-5 h-[76px]">
      <Logo/>
      <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-5 2xl:gap-7">
        {links.map(([label,id]) => <a key={id} className="font-semibold text-[15px] text-navy hover:text-brand whitespace-nowrap" href={'#'+id}>{label}</a>)}
      </nav>
      <div className="flex items-center gap-3">
        <button onClick={onSignIn} className="btn btn-primary px-4 min-h-[42px] py-2"><LockKeyhole size={16}/> Sign In</button>
        <button onClick={() => setOpen(!open)} className="xl:hidden flex items-center gap-1.5 font-semibold text-navy" aria-expanded={open} aria-label="Toggle menu">{open ? <X size={21}/> : <Menu size={21}/>} <span className="hidden sm:inline">Menu</span></button>
      </div>
    </div>
    {open && <nav aria-label="Mobile navigation" className="xl:hidden border-t border-slate-100 bg-white px-6 py-3 grid sm:grid-cols-2 gap-1">
      {links.map(([label,id]) => <a key={id} href={'#'+id} onClick={() => setOpen(false)} className="py-2.5 px-3 rounded-lg hover:bg-pale font-semibold">{label}</a>)}
    </nav>}
  </header>
}
function Preview() {
  const screenshotUrl = import.meta.env.VITE_ERP_SCREENSHOT_URL
  if (screenshotUrl) return <div className="hero-art"><img src={screenshotUrl} alt="AIT Operation ERP dashboard screenshot" className="w-full rounded-2xl border border-[#c7d9f1] shadow-xl"/></div>
  return <div className="hero-art" role="img" aria-label="Illustrative preview of the AIT ERP dashboard with project, stock and activity summaries">
    <div className="art-orbit"/>
    <div className="preview-window">
      <div className="flex items-center gap-1.5 h-9 px-3 border-b border-[#dce6f4] bg-white">
        <span className="w-2 h-2 rounded-full bg-[#f5a6a6]"/><span className="w-2 h-2 rounded-full bg-gold"/><span className="w-2 h-2 rounded-full bg-[#7ac9a5]"/>
        <span className="mx-auto text-[9px] font-semibold text-slate-500 tracking-wide">AIT Operation ERP</span>
      </div>
      <div className="preview-body">
        <div className="preview-side">
          <div className="font-heading font-bold text-[14px] text-white mb-4 px-1">AIT ERP</div>
          {[[LayoutDashboard,'Overview'],[Users,'People'],[BriefcaseBusiness,'Projects'],[Boxes,'Inventory'],[Wallet,'Finance']].map(([Icon,label],i) =>
            <div className={'preview-menu '+(i===0?'bg-brand text-white':'')} key={label}><Icon size={13}/>{label}</div>)}
        </div>
        <div className="preview-main">
          <div className="flex justify-between items-center mb-3"><div><div className="text-[9px] text-slate-500">Workspace / Overview</div><div className="font-heading font-bold text-[17px] mt-1">Business overview</div></div><Bell size={15} className="text-brand"/></div>
          <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5">
            {[[Users,'Employees','248'],[BriefcaseBusiness,'Projects','36'],[Boxes,'Stock items','1,284']].map(([Icon,label,value]) => <div className="preview-box p-2 sm:p-3" key={label}>
              <Icon size={16} className="text-brand mb-1.5"/><div className="preview-label text-slate-500">{label}</div><div className="font-heading font-bold text-[16px] sm:text-[20px]">{value}</div>
            </div>)}
          </div>
          <div className="preview-box mt-2.5 p-2 sm:p-3">
            <div className="flex justify-between items-center"><span className="text-[11px] font-bold">Project activity</span><span className="text-[9px] text-slate-500">This month</span></div>
            <svg viewBox="0 0 300 85" className="w-full mt-2" aria-hidden="true">
              {[15,38,61,80].map(y => <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="#e0e9f7" strokeDasharray="3 3"/>)}
              {[28,42,35,49,41,57,50,63,54,70,65,78].map((v,i) => <rect key={i} x={i*25+3} y={80-v} width="14" height={v} rx="3" fill={i===11?'#FFC247':i%2?'#0B5BD3':'#82aff3'}/>)}
            </svg>
          </div>
          <div className="preview-box mt-2.5 flex items-center gap-2 p-2 sm:p-3"><CalendarDays size={16} className="text-brand"/><div><div className="text-[10px] font-bold">Upcoming approvals</div><div className="text-[9px] text-slate-500">Review pending requests</div></div><ChevronRight size={13} className="ml-auto text-slate-400"/></div>
        </div>
      </div>
    </div>
    <div className="relative -mt-2 ml-auto mr-2 w-fit flex items-center gap-3 rounded-xl bg-white border border-[#cdddf3] px-4 py-3 shadow-lg">
      <span className="grid place-items-center bg-[#fff2c9] text-[#805500] w-9 h-9 rounded-lg"><Sparkles size={19}/></span>
      <span><span className="block font-bold text-sm">AI notifications</span><span className="block text-xs text-slate-500">Updates across your workspace</span></span>
    </div>
  </div>
}
function SectionHeading({tag,title,children,center=false}) {
  return <div className={center?'text-center max-w-3xl mx-auto mb-12':'max-w-3xl mb-10'}>
    <div className="eyebrow mb-3">{tag}</div><h2 className="section-title">{title}</h2>
    {children && <p className="section-copy mt-4">{children}</p>}
  </div>
}
function Modal({title, onClose, children}) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => { if (dialog.open) dialog.close() }
  }, [])
  return <dialog ref={ref} aria-label={title} onCancel={onClose} onClick={e => {if(e.target === e.currentTarget) onClose()}} className="card m-auto w-[min(90vw,420px)] p-6 shadow-xl backdrop:bg-navy/50">
    <div className="flex justify-between items-center gap-4"><h2 className="font-bold text-xl">{title}</h2><button onClick={onClose} aria-label="Close"><X size={20}/></button></div>
    {children}
  </dialog>
}
function App() {
  const [active,setActive] = useState(0)
  const [plan,setPlan] = useState('')
  const [signIn,setSignIn] = useState(false)
  const [privacy,setPrivacy] = useState(false)
  const [status,setStatus] = useState('')
  const [busy,setBusy] = useState(false)
  const loginUrl = import.meta.env.VITE_ERP_LOGIN_URL
  function openLogin() { if(loginUrl) window.location.assign(loginUrl); else setSignIn(true) }
  function choose(p) { setPlan(p); setStatus(''); document.getElementById('contact')?.scrollIntoView({behavior:'smooth'}) }
  async function submit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const body = Object.fromEntries(new FormData(form))
    setBusy(true); setStatus('')
    try {
      const response = await fetch('/api/enquiries',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
      if(!response.ok) throw new Error('Unable to send')
      form.reset(); setPlan(''); setStatus('Thank you! Your enquiry has been received.')
    } catch { setStatus('Your enquiry could not be sent. Please try again.') }
    finally { setBusy(false) }
  }
  return <>
    <Header onSignIn={openLogin}/>
    <main>
      <section id="home" className="hero">
        <div className="wrap relative grid lg:grid-cols-[.91fr_1.09fr] items-center gap-8 lg:gap-12 py-12 lg:py-20">
          <div className="max-w-[630px]">
            <div className="inline-flex items-center gap-2 bg-white border border-[#cbdcf5] rounded-full px-3.5 py-1.5 text-brand font-bold text-sm mb-6"><Sparkles size={16}/> AI-enabled enterprise ERP</div>
            <h1 className="font-heading font-bold tracking-[-.065em] text-navy text-[clamp(39px,4.4vw,70px)] leading-[1.08]">Every department, working from the <span className="text-brand">same page.</span></h1>
            <p className="text-[20px] lg:text-[22px] leading-[1.5] text-[#485d7c] mt-6 max-w-[560px]">People, projects, sales, stock and finance in one system, with each person seeing what their role allows.</p>
            <div className="flex flex-wrap gap-3 mt-8">
              <a href="#features" className="btn btn-primary">Explore Features <ArrowRight size={18}/></a>
              <a href="#contact" className="btn btn-outline">Contact Us <ArrowUpRight size={17}/></a>
            </div>
            <div className="flex items-center gap-2 mt-7 text-sm font-semibold text-[#536783]"><span className="w-2 h-2 rounded-full bg-gold"/> AIT Operation ERP</div>
          </div>
          <Preview/>
        </div>
      </section>
      <div className="border-y border-[#dce6f4] bg-white">
        <div className="wrap grid grid-cols-2 md:grid-cols-4 divide-x divide-[#e1e9f5]">
          {[[Layers3,'Connected modules'],[Users,'Shared records'],[ShieldCheck,'Role-based access'],[ChartNoAxesCombined,'Unified reporting']].map(([Icon,label]) => <div key={label} className="flex items-center justify-center gap-2.5 py-5 text-sm sm:text-base font-semibold"><Icon size={20} className="text-brand shrink-0"/>{label}</div>)}
        </div>
      </div>
      <section id="about" className="section-pad">
        <div className="wrap grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <SectionHeading tag="About Us" title="One workspace for daily work.">AIT Operation ERP is a shared workspace for an organization’s daily work, from hiring an employee to closing the accounts.</SectionHeading>
            <a href="#how" className="inline-flex items-center gap-2 text-brand font-bold">See how it works <ArrowRight size={18}/></a>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {[[Target,'Mission','Help organizations work with accurate, connected information.'],[Eye,'Vision','Be a trusted management system for growing organizations.'],[CircleCheck,'Values','Clarity, security, accountability and support.']].map(([Icon,title,copy],i) => <div key={title} className={'card p-6 '+(i===2?'sm:col-span-2 bg-pale':'')}>
              <Icon className="text-brand mb-3" size={24}/><h3 className="font-bold text-lg">{title}</h3><p className="text-slate-600 mt-2 text-lg">{copy}</p>
            </div>)}
            <p className="text-sm text-slate-500 sm:col-span-2">Mission, vision and values are proposed for AIT review.</p>
          </div>
        </div>
      </section>
      <section id="how" className="section-pad bg-pale">
        <div className="wrap">
          <SectionHeading tag="How It Works" title="From setup to reporting." center>Follow work across five steps, with each team contributing to the same record.</SectionHeading>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {steps.map(([title,Icon,copy],i) => <div key={title} className="card p-5">
              <div className="flex items-center justify-between mb-5"><span className="grid place-items-center w-11 h-11 rounded-xl bg-pale text-brand"><Icon size={23}/></span><span className="font-heading font-bold text-[#8296b4] text-sm">0{i+1}</span></div>
              <h3 className="font-bold text-lg">{title}</h3><p className="text-slate-600 mt-2">{copy}</p>
            </div>)}
          </div>
          <div className="mt-6 rounded-xl bg-white border border-[#d4e2f5] p-5 flex items-start gap-3"><Workflow className="text-brand shrink-0" size={22}/><p className="text-slate-600"><strong className="text-navy">For example</strong> — An employee requests a laptop. After approval, procurement orders it, the warehouse receives it, and the laptop is assigned to the employee.</p></div>
        </div>
      </section>
      <section id="features" className="section-pad">
        <div className="wrap">
          <SectionHeading tag="Features" title="Explore the ERP modules.">Choose an area to see what your teams can manage in AIT ERP.</SectionHeading>
          <div className="grid lg:grid-cols-[.9fr_1.1fr] gap-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2.5" aria-label="ERP modules">
              {modules.map(({name,icon:Icon},i) => <button key={name} onClick={() => setActive(i)} aria-pressed={active===i} className={'flex items-center gap-2.5 text-left px-4 py-3 rounded-xl border font-semibold transition '+(active===i?'bg-brand border-brand text-white':'bg-white border-[#dce6f4] hover:bg-pale')}><Icon size={19} className="shrink-0"/>{name}</button>)}
            </div>
            <div className="rounded-2xl bg-pale border border-[#d4e2f5] p-7 sm:p-10 flex flex-col justify-center" aria-live="polite">
              {React.createElement(modules[active].icon,{size:32,className:'text-brand mb-5'})}
              <h3 className="font-heading font-bold text-3xl">{modules[active].name}</h3>
              <p className="section-copy mt-3">{modules[active].text}</p>
              <ul className="space-y-3 mt-6">{modules[active].items.map(item => <li key={item} className="flex items-center gap-3 font-semibold"><CircleCheck size={19} className="text-brand shrink-0"/>{item}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>
      <section id="why" className="section-pad bg-[#0A1F45] text-white">
        <div className="wrap">
          <div className="eyebrow text-[#a9caff] mb-3">Why Choose AIT ERP</div>
          <h2 className="section-title max-w-3xl mb-10">Connected work, from every angle.</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[[Layers3,'One system','Departments share records across the workspace.'],[ShieldCheck,'Controlled access','Roles and permissions protect sensitive information.'],[Clock3,'Clear history','Audit logs show what happened and who did it.'],[Bell,'Less follow-up','Reminders and escalations run automatically.'],[ChartNoAxesCombined,'Better decisions','Reports bring work and business data into view.']].map(([Icon,title,copy]) => <div key={title} className="rounded-xl border border-white/15 bg-white/5 p-5">
              <Icon className="text-gold mb-4" size={24}/><h3 className="font-bold">{title}</h3><p className="text-[#c1d1e9] mt-2">{copy}</p>
            </div>)}
          </div>
        </div>
      </section>
      <section id="pricing" className="section-pad bg-[#f7faff]">
        <div className="wrap">
          <SectionHeading tag="Pricing" title="Plans for every stage." center>Sample monthly prices and limits are subject to AIT confirmation.</SectionHeading>
          <div className="grid md:grid-cols-3 gap-5 items-stretch">
            {plans.map(p => <div key={p.name} className={'card flex flex-col p-6 sm:p-8 '+(p.name==='Normal'?'border-2 border-brand shadow-lg shadow-blue-100':'')}>
              <div className="flex items-center justify-between gap-2"><h3 className="font-bold text-2xl">{p.name}</h3>{p.name==='Normal' && <span className="rounded-full bg-gold px-3 py-1 text-xs font-bold">Recommended</span>}</div>
              <p className="text-slate-500 mt-1">{p.audience}</p>
              <div className="mt-6 font-heading font-bold text-3xl tracking-tight">ETB {p.price}</div><div className="text-slate-500 text-sm">per month · sample price</div>
              <div className="border-t border-[#dce6f4] mt-6 pt-5 font-bold">{p.users}</div>
              <ul className="space-y-3 mt-3 mb-7">{p.features.map(f => <li key={f} className="flex gap-2.5 text-slate-600"><Check size={18} className="text-brand shrink-0 mt-0.5"/>{f}</li>)}</ul>
              <button onClick={() => choose(p.name)} className={'btn mt-auto '+(p.name==='Normal'?'btn-primary':'btn-outline')}>{p.button} <ArrowRight size={17}/></button>
            </div>)}
          </div>
        </div>
      </section>
      <section id="contact" className="section-pad">
        <div className="wrap grid lg:grid-cols-[.8fr_1.2fr] gap-10 lg:gap-20">
          <div>
            <SectionHeading tag="Contact Us" title="Let’s talk about your workspace.">Tell us about your organization and what you need. Our team can help you explore the right plan.</SectionHeading>
            <div className="flex items-center gap-3 text-brand font-semibold"><MessagesSquare size={22}/> Send an enquiry to AIT</div>
            <div className="mt-5 space-y-2 text-slate-600">
              {import.meta.env.VITE_AIT_EMAIL && <a className="block hover:text-brand" href={'mailto:'+import.meta.env.VITE_AIT_EMAIL}>{import.meta.env.VITE_AIT_EMAIL}</a>}
              {import.meta.env.VITE_AIT_PHONE && <a className="block hover:text-brand" href={'tel:'+import.meta.env.VITE_AIT_PHONE}>{import.meta.env.VITE_AIT_PHONE}</a>}
              {import.meta.env.VITE_AIT_ADDRESS && <p>{import.meta.env.VITE_AIT_ADDRESS}</p>}
              {import.meta.env.VITE_AIT_LINKEDIN_URL && <a className="block hover:text-brand" href={import.meta.env.VITE_AIT_LINKEDIN_URL}>LinkedIn</a>}
              {import.meta.env.VITE_AIT_TELEGRAM_URL && <a className="block hover:text-brand" href={import.meta.env.VITE_AIT_TELEGRAM_URL}>Telegram</a>}
            </div>
          </div>
          <form onSubmit={submit} className="card p-6 sm:p-8 shadow-sm">
            <div className="grid sm:grid-cols-2 gap-4">
              <label className="font-semibold">Full name *<input name="name" className="field mt-1" required autoComplete="name" placeholder="Your full name"/></label>
              <label className="font-semibold">Organization<input name="organization" className="field mt-1" autoComplete="organization" placeholder="Organization name"/></label>
              <label className="font-semibold">Email *<input name="email" type="email" className="field mt-1" required autoComplete="email" placeholder="you@organization.com"/></label>
              <label className="font-semibold">Phone<input name="phone" type="tel" className="field mt-1" autoComplete="tel" placeholder="Phone number"/></label>
              <label className="font-semibold sm:col-span-2">Selected plan<select name="plan" className="field mt-1" value={plan} onChange={e => setPlan(e.target.value)}><option value="">Select a plan</option>{plans.map(p => <option key={p.name}>{p.name}</option>)}</select></label>
              <label className="font-semibold sm:col-span-2">Message *<textarea name="message" required rows="4" className="field mt-1 resize-y" placeholder="How can we help?"/></label>
            </div>
            <button disabled={busy} className="btn btn-primary mt-5 disabled:opacity-60"><Send size={17}/>{busy?'Sending…':'Send Enquiry'}</button>
            {status && <p role="status" className="mt-3 font-semibold text-brand">{status}</p>}
          </form>
        </div>
      </section>
    </main>
    <footer className="bg-[#0A1F45] text-white py-8">
      <div className="wrap flex flex-wrap items-center justify-between gap-5"><Logo/><div className="flex gap-5 text-sm text-[#c1d1e9]"><button onClick={() => setPrivacy(true)}>Privacy</button><a href="#home">Back to top ↑</a></div><p className="text-sm text-[#c1d1e9]">© {new Date().getFullYear()} AIT Technology</p></div>
    </footer>
    {(signIn || privacy) && <Modal title={signIn?'ERP Sign In':'Privacy information'} onClose={() => {setSignIn(false);setPrivacy(false)}}>
      <p className="text-slate-600 mt-3">{signIn?'The ERP login address has not been connected yet. Please contact AIT for access.':'Enquiry details are used to respond to your request. A full privacy policy will be provided by AIT before launch.'}</p>
      {signIn && <a className="btn btn-primary mt-4" href="#contact" onClick={() => setSignIn(false)}>Contact Us <ArrowRight size={17}/></a>}
    </Modal>}
  </>
}
createRoot(document.getElementById('root')).render(<App/>)


