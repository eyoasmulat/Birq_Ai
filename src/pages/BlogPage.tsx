import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, Copy } from 'lucide-react'
import { motion, MotionConfig, useReducedMotion } from 'framer-motion'
import { Link, routes, useDocumentTitle } from '../router'

type ArticleSection = {
  heading: string
  paragraphs: string[]
  points?: string[]
  callout?: string
}

type Article = {
  slug: string
  category: string
  title: string
  summary: string
  image: string
  imageWidth: number
  imageHeight: number
  alt: string
  readTime: string
  publishedAt: string
  tags: string[]
  intro: string
  sections: ArticleSection[]
}

const categories = [
  { name: 'ERP & Business Management' },
  { name: 'AI & Innovation' },
  { name: 'Digital Transformation' },
  { name: 'CRM' },
] as const

const articles: Article[] = [
  {
    slug: 'practical-ai-for-erp-teams',
    category: categories[1].name,
    title: 'How Artificial Intelligence Is Changing ERP Systems',
    summary: 'Explore how AI can support enterprise resource planning through helpful automation, clearer analysis, and more informed decisions.',
    image: '/erp-ai-insights.png',
    imageWidth: 235, imageHeight: 176,
    alt: 'ERP and AI illustrated as connected digital systems',
    readTime: '5 min read',
    publishedAt: '2026-12-27',
    tags: ['Artificial intelligence', 'ERP', 'Automation'],
    intro: 'AI is changing how teams find and use information in enterprise software. When it is connected to reliable business records and clear review steps, it can help people spend less time preparing information and more time deciding what to do next.',
    sections: [
      {
        heading: 'Make business information easier to understand',
        paragraphs: [
          'ERP systems bring together information from many parts of an organization. AI can help people explore that information by summarizing a report, finding relevant records, or highlighting a change that may deserve a closer look.',
          'The useful result is a faster starting point for a person. Teams should still be able to open the underlying records, check the context, and understand how a summary was created.',
        ],
        points: ['Summarize long operational updates', 'Find records related to a business question', 'Bring unusual changes to a person’s attention'],
      },
      {
        heading: 'Reduce repetitive preparation work',
        paragraphs: [
          'People often spend time collecting updates, formatting reports, and looking up information before they can begin their main work. AI assistance can help organize these routine tasks so employees have a clearer first draft or a shorter path to the information they need.',
          'The right level of automation depends on the work. A draft or recommendation can be reviewed by a person, while a sensitive action can remain behind an explicit approval step.',
        ],
        callout: 'Start with tasks that are repetitive, easy to review, and supported by trustworthy records.',
      },
      {
        heading: 'Keep people in control',
        paragraphs: [
          'AI should work within the same access rules as the ERP system. Employees should only receive information they are allowed to see, and important decisions should retain a clear owner.',
          'A practical rollout begins with one team and one well-understood use case. Collect feedback, check the quality of the results, and expand only when the workflow is useful and understandable to the people who rely on it.',
        ],
      },
    ],
  },
  {
    slug: 'erp-connected-departments',
    category: categories[0].name,
    title: 'ERP and Business Management: One Workspace, Clearer Operations',
    summary: 'See how shared records help finance, people, operations, and leadership coordinate everyday work.',
    image: '/home-hero-office.png',
    imageWidth: 1344, imageHeight: 756,
    alt: 'Team members collaborating around a shared business workspace',
    readTime: '6 min read',
    publishedAt: '2026-12-27',
    tags: ['ERP', 'Operations', 'Business management'],
    intro: 'When departments keep separate records, even simple work can involve repeated entry, missed updates, and unclear ownership. An ERP workspace gives teams a shared place to record work and follow it through.',
    sections: [
      {
        heading: 'Connect the work between teams',
        paragraphs: [
          'A purchase request may involve an employee, a manager, and finance. When each step is recorded in a shared workflow, the people involved can follow its status and see what is needed next without relying on a chain of separate messages.',
          'The same approach can support onboarding, inventory requests, project work, and other processes that cross team boundaries.',
        ],
        points: ['Give each step a clear owner', 'Keep supporting details with the request', 'Make progress visible to the right people'],
      },
      {
        heading: 'Use shared records with clear access',
        paragraphs: [
          'A shared platform does not mean every employee needs access to every record. Roles and permissions can limit sensitive information while giving each person the details they need to complete their work.',
          'Agreeing on who can view, update, and approve information helps teams collaborate while keeping responsibilities clear.',
        ],
      },
      {
        heading: 'Begin with a practical workflow',
        paragraphs: [
          'Choose a process that has visible handoffs or repeated data entry. Map what happens today, identify the people who own each step, and decide which updates other teams need to see.',
          'Once the workflow is working for its users, use their feedback to decide what to improve or connect next. A focused starting point makes it easier to build confidence and learn as you go.',
        ],
        callout: 'A useful ERP workflow makes the next step and its owner easier to see.',
      },
    ],
  },
  {
    slug: 'digital-transformation-roadmap',
    category: categories[2].name,
    title: 'A Practical Roadmap for Digital Transformation',
    summary: 'Build a steady transformation plan around real workflows, connected information, and useful measures of progress.',
    image: '/birqai-dashboard-laptop.png',
    imageWidth: 1180, imageHeight: 680,
    alt: 'Birqai ERP workspace displayed on a laptop',
    readTime: '7 min read',
    publishedAt: '2026-12-27',
    tags: ['Digital transformation', 'Workflows', 'Planning'],
    intro: 'Digital transformation changes how an organization gets work done. New technology can help, but lasting progress comes from improving real processes and making information easier for people to use.',
    sections: [
      {
        heading: 'Understand the current process',
        paragraphs: [
          'Start by talking with the people who do the work. Map the handoffs, approvals, repeated entry, and delays they encounter. This gives the team a shared view of the problem before choosing a tool or redesigning a workflow.',
          'Look for a first improvement that matters to its users and can be described clearly. A smaller scope is easier to explain, deliver, and review.',
        ],
        points: ['Where does work wait for an update?', 'Which information is entered more than once?', 'Who needs to approve or act next?'],
      },
      {
        heading: 'Connect information in stages',
        paragraphs: [
          'Begin with a manageable set of related teams and records. Agree on shared terms, ownership, and access before expanding the change to more departments.',
          'A staged rollout gives people time to learn the new process and gives the organization a chance to address issues while the scope is still focused.',
        ],
      },
      {
        heading: 'Measure progress people can see',
        paragraphs: [
          'Use practical measures that reflect the original problem: fewer duplicate entries, clearer request status, more consistent reports, or a smoother approval handoff. Pair these measures with feedback from the people using the workflow.',
          'Review what is working, refine the process, and then choose the next step. Transformation is an ongoing way of improving work, rather than a single technology launch.',
        ],
        callout: 'Choose measures that describe a better workday, not just a completed software rollout.',
      },
    ],
  },
  {
    slug: 'customer-relationships-with-connected-crm',
    category: categories[3].name,
    title: 'Build Better Customer Relationships with a Connected CRM',
    summary: 'Learn how a shared customer view can help teams keep conversations organized and follow through with care.',
    image: '/customer-solutions-team.png',
    imageWidth: 1247, imageHeight: 832,
    alt: 'Customer and business teams working together',
    readTime: '5 min read',
    publishedAt: '2026-12-27',
    tags: ['CRM', 'Customer experience', 'Sales'],
    intro: 'Customers may speak with sales, service, and operations at different points in their relationship with a business. A connected CRM helps teams keep those conversations organized and understand what has already happened.',
    sections: [
      {
        heading: 'Give teams a shared customer history',
        paragraphs: [
          'When contact details, requests, and follow-ups are scattered across inboxes and spreadsheets, a colleague may not know what a customer has already discussed. A shared CRM record gives authorized team members a more useful place to review that history.',
          'Keeping notes timely and focused on relevant business context helps the next person respond with continuity.',
        ],
        points: ['Record the next step and its owner', 'Keep contact information up to date', 'Make relevant conversations easier to find'],
      },
      {
        heading: 'Make follow-up easier to manage',
        paragraphs: [
          'A clear follow-up process helps teams see which conversations need attention and when. Reminders, task ownership, and a consistent way to record outcomes can reduce the chance that a useful conversation is forgotten.',
          'The goal is a dependable process that supports thoughtful communication, not simply more messages.',
        ],
      },
      {
        heading: 'Connect customer work to operations',
        paragraphs: [
          'Customer commitments often depend on work happening elsewhere in the business. Linking CRM activity with relevant service, inventory, or finance workflows can help teams coordinate next steps using current information.',
          'Start by deciding which information each team needs and how it should be protected. Then improve the handoff based on feedback from both employees and customers.',
        ],
        callout: 'Good customer records help people continue a conversation with context and care.',
      },
    ],
  },
]

const featuredSlug = 'practical-ai-for-erp-teams'

function formatDate(date: string) {
  return new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(date + 'T12:00:00'))
}

function headingId(heading: string) {
  return heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

function BlogCard({ article, index, reduced }: { article: Article; index: number; reduced: boolean }) {
  return <motion.article
    initial={reduced ? false : { opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: .1 }}
    transition={{ duration: .28, delay: index * .035 }}
    whileHover={reduced ? undefined : { y: -3 }}
    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#071B49]/10 bg-white shadow-[0_8px_22px_#071B490e] transition-shadow hover:shadow-[0_14px_30px_#071B491a]"
  >
    <Link to={'/blog/' + article.slug} className="relative block aspect-[1.85] overflow-hidden bg-[#EAF2FF]" aria-label={'Read ' + article.title}>
      <img src={article.image} alt={article.alt} width={article.imageWidth} height={article.imageHeight} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.035]" />
      {article.slug === featuredSlug && <span className="absolute right-3 top-3 rounded-full bg-gradient-to-r from-[#155EEF] to-[#7546E8] px-2.5 py-1 text-[10px] font-bold text-white shadow-sm">Featured</span>}
    </Link>
    <div className="flex flex-1 flex-col p-4">
      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#071B49]/55"><span>{formatDate(article.publishedAt)}</span><span aria-hidden="true">·</span><span>{article.readTime}</span></div>
      <h2 className="mt-2 line-clamp-2 font-heading text-base font-bold leading-snug tracking-[-.02em] text-[#071B49] sm:text-lg">
        <Link to={'/blog/' + article.slug} className="transition-colors group-hover:text-[#155EEF]">{article.title}</Link>
      </h2>
      <p className="mt-2 line-clamp-3 flex-1 text-[13px] leading-5 text-[#071B49]/70">{article.summary}</p>
      <Link to={'/blog/' + article.slug} className="mt-3 inline-flex w-fit items-center gap-1.5 text-xs font-bold text-[#155EEF] transition hover:gap-2.5">Read article <ArrowRight size={14} /></Link>
    </div>
  </motion.article>
}

function ArticleDetails({ article, reduced }: { article: Article; reduced: boolean }) {
  const [copied, setCopied] = useState(false)
  const related = articles.filter(item => item.slug !== article.slug && item.category === article.category)
    .concat(articles.filter(item => item.slug !== article.slug && item.category !== article.category)).slice(0, 3)

  useEffect(() => {
    document.title = article.title + ' | Birqai Insights'
    document.querySelector('meta[name="description"]')?.setAttribute('content', article.summary)
  }, [article])

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return <motion.article initial={reduced ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .3 }} className="mx-auto max-w-[1080px]">
    <Link to={routes.blog} className="inline-flex items-center gap-2 text-sm font-bold text-[#155EEF] transition hover:gap-3"><ArrowLeft size={16} />All insights</Link>
    <header className="mx-auto mt-7 max-w-[820px]">
      <span className="inline-flex rounded-full bg-[#EAF2FF] px-3.5 py-1.5 text-xs font-bold text-[#155EEF]">{article.category}</span>
      <h1 className="mt-4 font-heading text-[clamp(34px,5vw,58px)] font-extrabold leading-[1.08] tracking-[-.05em] text-[#071B49]">{article.title}</h1>
      <p className="mt-4 text-lg leading-8 text-[#071B49]/70">{article.intro}</p>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#071B49]/55">
        <span>{formatDate(article.publishedAt)}</span><span aria-hidden="true">·</span><span>{article.readTime}</span>
        <button type="button" onClick={copyLink} className="inline-flex items-center gap-1.5 font-semibold text-[#155EEF] hover:underline"><Copy size={14} />{copied ? 'Link copied' : 'Copy link'}</button>
      </div>
    </header>
    <img src={article.image} alt={article.alt} width={article.imageWidth} height={article.imageHeight} className="mt-7 aspect-[1.9] max-h-[540px] w-full rounded-3xl object-cover shadow-[0_20px_55px_#071B491a]" />
    <div className="mx-auto mt-9 max-w-[760px] space-y-8">
      {article.sections.map(section => <section id={headingId(section.heading)} key={section.heading} className="scroll-mt-28">
        <h2 className="font-heading text-2xl font-extrabold tracking-[-.03em] text-[#071B49] sm:text-[28px]">{section.heading}</h2>
        <p className="mt-3 text-base leading-8 text-[#071B49]/75">{section.paragraphs.join(' ')}</p>
      </section>)}
    </div>
    <section className="mt-12 border-t border-[#071B49]/10 pt-8" aria-labelledby="related-title">
      <div className="mb-4 flex items-end justify-between gap-3"><h2 id="related-title" className="font-heading text-2xl font-extrabold text-[#071B49]">Related insights</h2><Link to={routes.blog} className="inline-flex items-center gap-1.5 text-sm font-bold text-[#155EEF]">All articles <ArrowRight size={16} /></Link></div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{related.map((item, index) => <BlogCard key={item.slug} article={item} index={index} reduced={reduced} />)}</div>
    </section>
  </motion.article>
}

export function BlogPage({ articleSlug }: { articleSlug?: string }) {
  const reduced = useReducedMotion() ?? false
  const article = articles.find(item => item.slug === articleSlug)

  useDocumentTitle(article ? `${article.title} | Birqai Insights` : articleSlug ? 'Article not found | Birqai Insights' : 'Birqai Insights | ERP, AI & Business Guides')

  useEffect(() => {
    const meta = document.querySelector('meta[name="description"]')
    const previous = meta?.getAttribute('content')
    meta?.setAttribute('content',
      article?.summary ?? (articleSlug
        ? 'Browse Birqai insights on ERP, AI, digital transformation, and customer relationships.'
        : 'Explore practical Birqai guides on ERP, artificial intelligence, digital transformation, and customer relationships.'))
    return () => { if (previous && meta) meta.setAttribute('content', previous) }
  }, [article, articleSlug])

  return <MotionConfig reducedMotion="user">
    <section className="blog-page relative isolate min-h-[calc(100svh-76px)] overflow-x-clip px-4 py-5 text-[#071B49] sm:px-8 sm:py-7 lg:py-8">
      <div className="relative z-10 mx-auto max-w-[1380px]">
        {articleSlug ? article ? <ArticleDetails article={article} reduced={reduced} /> : <div className="mx-auto max-w-xl rounded-2xl border border-[#071B49]/10 bg-white p-8 text-center shadow-lg"><BookOpen className="mx-auto text-[#155EEF]" size={28} /><h1 className="mt-4 font-heading text-2xl font-bold text-[#071B49]">Article not found</h1><p className="mt-2 text-sm leading-6 text-[#071B49]/65">Browse the latest Birqai insights to find another guide.</p><Link to={routes.blog} className="mt-5 inline-flex items-center gap-2 font-bold text-[#155EEF]">Browse insights <ArrowRight size={16} /></Link></div> : <>
          <header className="mb-4 flex items-end justify-between border-b border-[#071B49]/10 pb-3 sm:mb-5">
            <div><p className="text-[11px] font-extrabold uppercase tracking-[.14em] text-[#155EEF]">Birqai Insights</p><h1 className="mt-1 font-heading text-3xl font-extrabold tracking-[-.04em] text-[#071B49] sm:text-4xl">Latest Articles</h1></div>
          </header>
          <div className="mb-10 grid items-stretch gap-3 sm:mb-14 sm:grid-cols-2 lg:grid-cols-4">
            {articles.map((item, index) => <BlogCard key={item.slug} article={item} index={index} reduced={reduced} />)}
          </div>
        </>}
      </div>
    </section>
  </MotionConfig>
}
