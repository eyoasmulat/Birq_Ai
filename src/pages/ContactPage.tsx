import { useState, type FormEvent } from 'react'
import { Mail, MapPin, Phone, Send } from 'lucide-react'
import emailjs from '@emailjs/browser'
import { siteContact } from '../config/site'
import { useRoute } from '../router'
import type { ContactProps } from '../types/erp'

export function ContactPage({ plan, onPlanChange }: ContactProps) {
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)
  const { search } = useRoute()
  const params = new URLSearchParams(search)
  const initialEmail = params.get('email') ?? ''
  const initialIndustry = params.get('industry')
  const initialSize = params.get('size')
  const initialNeed = params.get('need')
  const initialMessage = [
    initialIndustry && `Industry: ${initialIndustry}`,
    initialSize && `Company size: ${initialSize}`,
    initialNeed && `Primary need: ${initialNeed}`,
    params.get('offer') === 'launch-20' && 'Interested in the launch offer: 20% off all plans for 3 months.',
  ].filter(Boolean).join('\n')
  const { phone, email, address } = siteContact

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const senderName = String(formData.get('name') ?? '').trim()
    const senderEmail = String(formData.get('email') ?? '').trim()
    const senderPhone = String(formData.get('phone') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()
    const selectedPlan = String(formData.get('plan') ?? '').trim()
    const subject = selectedPlan ? `Website enquiry — ${selectedPlan} plan` : 'Website enquiry'
    const { VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY } = import.meta.env
    if (!VITE_EMAILJS_SERVICE_ID || !VITE_EMAILJS_TEMPLATE_ID || !VITE_EMAILJS_PUBLIC_KEY) {
      setStatus(`Email delivery is not configured. Please email us at ${email}.`)
      return
    }

    setBusy(true)
    setStatus('')
    try {
      await emailjs.send(VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, {
        from_name: senderName,
        from_email: senderEmail,
        reply_to: senderEmail,
        phone: senderPhone,
        plan: selectedPlan,
        subject,
        message,
        to_email: email,
      }, { publicKey: VITE_EMAILJS_PUBLIC_KEY })
      form.reset()
      onPlanChange('')
      setStatus('Thank you! Your enquiry has been received.')
    } catch (error) {
      console.error('EmailJS contact form submission failed:', error)
      setStatus(`Your enquiry could not be sent. Please try again or email us at ${email}.`)
    } finally {
      setBusy(false)
    }
  }

  return (
    <section id="contact" className="contact-content">
      <div className="contact-layout">
        <div className="contact-details">
          <p className="contact-eyebrow">Get in touch</p>
          <h1 className="contact-title">Contact Us</h1>
          <p className="contact-lead">
            We have flexible support via live chat, email and phone. We guarantee that you’ll be able to have any issue resolved within 24 hours.
          </p>

          <dl className="contact-detail-list">
            <div className="contact-detail">
              <dt>Phone:</dt>
              <dd><Phone aria-hidden="true" size={21}/><a href={'tel:' + phone.replace(/\s+/g, '')}>{phone}</a></dd>
            </div>
            <div className="contact-detail">
              <dt>Send Email:</dt>
              <dd><Mail aria-hidden="true" size={23}/><a href={'mailto:' + email}>{email}</a></dd>
            </div>
            <div className="contact-detail">
              <dt>Address:</dt>
              <dd className="contact-address"><MapPin aria-hidden="true" size={23}/><span>{address.split('\n').map((line, index) => <span key={index}>{line}</span>)}</span></dd>
            </div>
          </dl>
        </div>

        <form onSubmit={submit} className="contact-form-panel">
          <h2>Drop Us a Line</h2>
          <p className="contact-form-intro">Tell us what your organization needs. We’ll get back to you within 24 hours.</p>
          <input type="hidden" name="plan" value={plan}/>
          <div className="contact-form-grid">
            <label className="contact-line-field">
              <span className="sr-only">Your Name*</span>
              <input name="name" required autoComplete="name" placeholder="Your Name*"/>
            </label>
            <label className="contact-line-field">
              <span className="sr-only">Email*</span>
              <input name="email" type="email" required autoComplete="email" defaultValue={initialEmail || undefined} placeholder="Email*"/>
            </label>
            <label className="contact-line-field">
              <span className="sr-only">Phone</span>
              <input name="phone" type="tel" autoComplete="tel" placeholder="Phone"/>
            </label>
            <label className="contact-message-field">
              <span className="contact-message-label">Message*</span>
              <textarea name="message" required rows={5} defaultValue={initialMessage || undefined} placeholder="How can we help?"/>
            </label>
          </div>
          <button type="submit" disabled={busy} className="contact-submit-button">
            <Send aria-hidden="true" size={16}/>{busy ? 'Sending…' : 'Send Message'}
          </button>
          {status && <p role="status" className="contact-form-status">{status}</p>}
        </form>
      </div>
    </section>
  )
}
