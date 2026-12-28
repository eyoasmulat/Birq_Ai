import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Minus, Plus } from 'lucide-react'
import { Link, routes } from '../router'

const questions = [
  {
    question: 'What is BIRQAI ERP?',
    answer: 'BIRQAI ERP is an integrated Enterprise Resource Planning system that helps organizations manage daily operations, connect departments and improve productivity through one centralized platform.',
  },
  {
    question: 'What modules are included in BIRQAI ERP?',
    answer: 'BIRQAI ERP includes Dashboard, Human Resource Management (HR), Finance, Inventory, Procurement and Customer Relationship Management (CRM).',
  },
  {
    question: 'Who can use BIRQAI ERP?',
    answer: 'Organizations, business owners, managers and employees who want to manage business activities efficiently through one integrated system.',
  },
  {
    question: 'How does BIRQAI ERP improve business efficiency?',
    answer: 'It simplifies processes, reduces manual tasks, centralizes information, improves communication between departments and supports better decisions.',
  },
  {
    question: 'Is BIRQAI ERP secure?',
    answer: 'BIRQAI ERP provides role-based access and permission management to help protect information and limit users to authorized features.',
  },
  {
    question: 'Can I access BIRQAI ERP from different devices?',
    answer: 'Yes. BIRQAI ERP is web-based and works in supported browsers on computers and other compatible devices with an internet connection.',
  },
  {
    question: 'How can I get started with BIRQAI ERP?',
    answer: 'Contact the AIT Technology team to discuss your requirements, learn about the system and request a demonstration.',
  },
  {
    question: 'How does AI help in BIRQAI ERP?',
    answer: 'AI capabilities provide intelligent assistance, help analyze business information and support informed decisions, making everyday tasks simpler.',
  },
  {
    question: 'Is training provided for employees?',
    answer: 'Contact our team to discuss training for your administrators, managers and employees.',
  },
  {
    question: 'Can I see a demonstration before deciding?',
    answer: 'Yes. Contact the AIT Technology team to request a demonstration and discuss your business needs.',
  },
  {
    question: 'Why should my business move from spreadsheets to an ERP system?',
    answer: 'Spreadsheets can become hard to manage as a business grows. An ERP system keeps information in one place, which helps reduce duplicate entry and errors.',
  },
  {
    question: 'What happens if I need technical support?',
    answer: 'Contact the AIT Technology team to report the problem and learn about the available support options.',
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const reduced = useReducedMotion()

  return <section id="faq" className="faq-section" aria-labelledby="faq-title">
    <div className="faq-wrap">
      <header className="faq-heading">
        <div>
          <span className="faq-eyebrow">FAQs</span>
          <h2 id="faq-title">Frequently asked questions</h2>
          <p>Answers to common questions about getting started with BIRQAI ERP.</p>
        </div>

      </header>

      <div className="faq-grid">
        {questions.map(({ question, answer }, index) => {
          const isOpen = openIndex === index
          const answerId = `faq-answer-${index + 1}`
          const questionId = `faq-question-${index + 1}`

          return <article className={'faq-item' + (isOpen ? ' is-open' : '')} key={question}>
            <button
              id={questionId}
              type="button"
              className="faq-question"
              aria-expanded={isOpen}
              aria-controls={answerId}
              onClick={() => setOpenIndex(isOpen ? null : index)}
            >
              <span>{question}</span>
              <span className="faq-toggle-icon" aria-hidden="true">{isOpen ? <Minus size={17} /> : <Plus size={17} />}</span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && <motion.div
                id={answerId}
                role="region"
                aria-labelledby={questionId}
                className="faq-answer"
                initial={reduced ? false : { height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: reduced ? 0 : .2 }}
              >
                <p>{answer}</p>
              </motion.div>}
            </AnimatePresence>
          </article>
        })}
      </div>
    </div>
  </section>
}
