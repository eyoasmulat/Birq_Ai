import { useState, type FormEvent } from 'react'
import { Mail, ArrowRight } from 'lucide-react'

export function Newsletter() {
  const [status,setStatus] = useState('')
  const [busy,setBusy] = useState(false)
  async function subscribe(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const email = String(new FormData(form).get('email') || '')
    setBusy(true); setStatus('')
    try {
      const response = await fetch('/api/subscriptions', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({email})})
      if (!response.ok) throw new Error('Subscription failed')
      form.reset(); setStatus('Thank you. Your subscription has been recorded.')
    } catch { setStatus('Subscription could not be recorded. Please try again.') }
    finally { setBusy(false) }
  }
  return <section className="newsletter" aria-labelledby="newsletter-title">
    <div className="wrap newsletter-inner">
      <div className="newsletter-copy"><span className="newsletter-icon"><Mail size={24}/></span><div><h2 id="newsletter-title">ERP updates in your inbox</h2><p>Subscribe for Birqai ERP news and product updates.</p></div></div>
      <form onSubmit={subscribe} className="newsletter-form">
        <div className="flex flex-wrap gap-2"><label className="sr-only" htmlFor="newsletter-email">Email address</label><input id="newsletter-email" name="email" type="email" required placeholder="Your email address"/><button className="btn btn-primary" disabled={busy}>Subscribe <ArrowRight size={16}/></button></div>
        {status && <p role="status" className="newsletter-status">{status}</p>}
      </form>
    </div>
  </section>
}

