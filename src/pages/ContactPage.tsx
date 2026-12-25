import { useState, type FormEvent } from 'react'
import { MessagesSquare, Send } from 'lucide-react'
import { plans } from '../data/content'
import type { ContactProps, PlanName } from '../types/erp'
import { SectionHeading } from '../components/SectionHeading'

function queryValue(key: string) {
  return new URLSearchParams(window.location.search).get(key) ?? ''
}

export function ContactPage({plan,onPlanChange}: ContactProps) {
 const [status,setStatus] = useState('')
 const [busy,setBusy] = useState(false)
 const initialEmail = queryValue('email')
 const initialIndustry = queryValue('industry')
 const initialSize = queryValue('size')
 const initialNeed = queryValue('need')
 const initialMessage = [initialIndustry && `Industry: ${initialIndustry}`, initialSize && `Company size: ${initialSize}`, initialNeed && `Primary need: ${initialNeed}`].filter(Boolean).join('\n')
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const body = Object.fromEntries(new FormData(form))
    setBusy(true); setStatus('')
    try {
      const response = await fetch('/api/enquiries',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
      if(!response.ok) throw new Error('Unable to send')
      form.reset(); onPlanChange(''); setStatus('Thank you! Your enquiry has been received.')
    } catch { setStatus('Your enquiry could not be sent. Please try again.') }
    finally { setBusy(false) }
  }
 return <section id="contact" className="section-pad">
        <div className="wrap grid lg:grid-cols-[.8fr_1.2fr] gap-10 lg:gap-20">
          <div>
            <SectionHeading as="h1" tag="Contact Us" title="Let's talk about your workspace.">Tell us about your organization and what you need. Our team can help you explore the right plan.</SectionHeading>
            <div className="flex items-center gap-3 text-brand font-semibold"><MessagesSquare size={22}/> Send an enquiry to Birqai</div>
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
              <label className="font-semibold">Full name *<input name="name" className="field mt-1 font-normal" required autoComplete="name" placeholder="Your full name"/></label>
              <label className="font-semibold">Organization<input name="organization" className="field mt-1 font-normal" autoComplete="organization" placeholder="Organization name"/></label>
              <label className="font-semibold">Email *<input name="email" type="email" className="field mt-1 font-normal" required autoComplete="email" defaultValue={initialEmail || undefined} placeholder="you@organization.com"/></label>
              <label className="font-semibold">Phone<input name="phone" type="tel" className="field mt-1 font-normal" autoComplete="tel" placeholder="Phone number"/></label>
              <label className="font-semibold sm:col-span-2">Selected plan<select name="plan" className="field mt-1 font-normal" value={plan} onChange={e => onPlanChange(e.target.value as PlanName | '')}><option value="">Select a plan</option>{plans.map(p => <option key={p.name}>{p.name}</option>)}</select></label>
              <label className="font-semibold sm:col-span-2">Message *<textarea name="message" required rows={4} className="field mt-1 resize-y font-normal" defaultValue={initialMessage || undefined} placeholder="How can we help?"/></label>
            </div>
            <button disabled={busy} className="btn btn-primary mt-5 disabled:opacity-60"><Send size={17}/>{busy?'Sending…':'Send Enquiry'}</button>
            {status && <p role="status" className="mt-3 font-semibold text-brand">{status}</p>}
          </form>
        </div>
      </section>
}

