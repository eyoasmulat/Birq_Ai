import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, CalendarDays, Clock3 } from 'lucide-react'
import { motion, MotionConfig, useReducedMotion } from 'framer-motion'

const categories = [
  { name: 'ERP & Business Management', focus: 'ERP እና የንግድ አስተዳደር' },
  { name: 'AI & Innovation', focus: 'AI እና አዳዲስ ቴክኖሎጂዎች' },
  { name: 'Digital Transformation', focus: 'ዲጂታል ለውጥ' },
] as const

const articles = [
  {
    slug: 'erp-connected-departments',
    category: categories[0].name,
    title: 'ERP and business management: one workspace, clearer operations',
    summary: 'See how connected records help finance, people, operations, and leadership coordinate everyday work.',
    image: '/home-hero-office.png',
    alt: 'Team using a shared ERP workspace in an office',
    readTime: '6 min read',
    intro: 'When teams keep separate records, simple work can turn into repeated entry, missed updates, and unclear ownership. An ERP workspace gives departments a shared place to record work and follow it through.',
    sections: [
      { heading: 'Connect the work between teams', body: 'A purchase request can move from an employee to a manager and then to finance without being copied into several systems. The people involved can see its status, next owner, and supporting details in one place.' },
      { heading: 'Use shared records with clear access', body: 'A shared platform does not mean every employee needs access to everything. Role and department permissions can keep sensitive records limited while giving each person the information needed for their work.' },
      { heading: 'Start with a practical workflow', body: 'Choose a workflow that crosses departments, such as onboarding, purchasing, or project delivery. Agree on who records each step, who approves it, and which updates other teams need to see.' },
    ],
  },
  {
    slug: 'practical-ai-for-erp-teams',
    category: categories[1].name,
    title: 'AI in ERP: practical intelligence for everyday work',
    summary: 'Explore useful ways AI can help teams find patterns, prepare updates, and focus on the work that needs attention.',
    image: '/ai-powered-erp.png',
    alt: 'AI-powered ERP concept artwork',
    readTime: '5 min read',
    intro: 'AI is most useful in business software when it helps people act on information they already trust. In an ERP workspace, it can make large sets of operational records easier to review and understand.',
    sections: [
      { heading: 'Find patterns worth reviewing', body: 'AI can summarize changes in sales, stock, or task activity and point out records that differ from a usual pattern. A manager can then review the source information and decide what action is appropriate.' },
      { heading: 'Reduce routine preparation', body: 'Teams can use AI to draft a report summary, organize a long update, or locate relevant records. This gives people a useful starting point while keeping review and approval with the responsible team.' },
      { heading: 'Keep people accountable', body: 'Good AI workflows show where an insight came from, respect access permissions, and make it clear when a person needs to confirm a result. AI should support business judgment, not hide it.' },
    ],
  },
  {
    slug: 'digital-transformation-roadmap',
    category: categories[2].name,
    title: 'A practical roadmap for digital transformation',
    summary: 'Build a steady transformation plan around real workflows, connected information, and useful measures of progress.',
    image: '/birqai-dashboard-laptop.png',
    alt: 'ERP workspace shown on a laptop',
    readTime: '7 min read',
    intro: 'Digital transformation is a change in how an organization gets work done. New tools help, but lasting progress comes from improving real processes and making information easier for people to use.',
    sections: [
      { heading: 'Map the current process', body: 'Talk with the people who do the work and note where handoffs, approvals, and repeated entry happen. This makes it easier to choose a first improvement that matters to the team.' },
      { heading: 'Connect information in stages', body: 'Start with a small number of related departments and records. Agree on common terms, ownership, and permissions before expanding to more workflows.' },
      { heading: 'Measure outcomes people can see', body: 'Track practical results such as fewer duplicate entries, clearer request status, faster approvals, or more reliable reports. Use feedback to improve the process before adding more scope.' },
    ],
  },
] as const

export function BlogPage({ articleSlug }: { articleSlug?: string }) {
  const reduced = useReducedMotion()
  const [category, setCategory] = useState<string>('All topics')
  const [sort, setSort] = useState<'Featured' | 'A–Z'>('Featured')
  const article = articles.find(item => item.slug === articleSlug)
  const visibleArticles = useMemo(() => {
    const filtered = category === 'All topics' ? [...articles] : articles.filter(item => item.category === category)
    return sort === 'A–Z' ? filtered.sort((a, b) => a.title.localeCompare(b.title)) : filtered
  }, [category, sort])

  return <MotionConfig reducedMotion="user">
    <section className="blog-page relative isolate min-h-[calc(100svh-76px)] overflow-hidden px-4 py-12 text-[#00008B] sm:px-8 lg:py-16">
      <div className="relative z-10 mx-auto max-w-[1160px]">
        {article ? <motion.article initial={reduced ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .35 }} className="mx-auto max-w-4xl">
          <a href="/blog" className="inline-flex items-center gap-2 rounded-full border border-[#00008B]/20 bg-[#eee7f0]/80 px-4 py-2 text-sm font-semibold text-[#00008B] transition hover:bg-[#00008B] hover:text-[#eee7f0]"><ArrowLeft size={16}/>Back to Blog</a>
          <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold text-[#00008B]/70 sm:text-sm">
            <span className="rounded-full border border-[#00008B]/20 bg-[#eee7f0]/75 px-3 py-1.5">{article.category}</span>
            <span className="inline-flex items-center gap-1.5"><Clock3 size={15}/>{article.readTime}</span>
          </div>
          <h1 className="mt-4 font-heading text-[clamp(30px,4.5vw,52px)] font-bold leading-[1.1] tracking-[-.045em]">{article.title}</h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#00008B]/75 sm:text-lg">{article.intro}</p>
          <img src={article.image} alt={article.alt} className="mt-7 max-h-[440px] w-full rounded-2xl border border-[#00008B]/15 object-cover shadow-[0_16px_38px_#00008B18]" />
          <div className="mx-auto mt-7 max-w-3xl space-y-7">
            {article.sections.map(section => <section key={section.heading}>
              <h2 className="font-heading text-xl font-bold tracking-tight sm:text-2xl">{section.heading}</h2>
              <p className="mt-2 text-sm leading-7 text-[#00008B]/80 sm:text-base">{section.body}</p>
            </section>)}
          </div>
          <div className="mt-8 border-t border-[#00008B]/15 pt-5"><a href="/blog" className="inline-flex items-center gap-2 font-semibold text-[#00008B] hover:underline">More articles <ArrowRight size={16}/></a></div>
        </motion.article> : <>
          <motion.header className="mx-auto max-w-3xl text-center" initial={reduced ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .4 }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00008B]/20 bg-[#eee7f0]/80 px-3 py-1.5 text-xs font-bold uppercase tracking-[.12em]"><BookOpen size={15}/>Birqai Insights</span>
            <h1 className="mt-3 font-heading text-[clamp(34px,5vw,54px)] font-extrabold leading-tight tracking-[-.05em]">Blog</h1>
            <p className="mx-auto mt-2 max-w-2xl text-base leading-relaxed text-[#00008B]/75 sm:text-lg">Learn and read about ERP, AI, and digital transformation from practical business guides.</p>
          </motion.header>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2" aria-label="Filter articles by category">
              {['All topics', ...categories.map(item => item.name)].map(name => <button key={name} type="button" aria-pressed={category === name} onClick={() => setCategory(name)} className={'rounded-full border px-3.5 py-2 text-xs font-semibold transition sm:text-sm ' + (category === name ? 'border-[#00008B] bg-[#00008B] text-[#eee7f0]' : 'border-[#00008B]/20 bg-[#eee7f0]/75 text-[#00008B] hover:border-[#00008B]/50 hover:bg-[#eee7f0]')}>{name}</button>)}
            </div>
            <label className="flex items-center gap-2 text-xs font-semibold text-[#00008B]/70">Sort
              <select value={sort} onChange={event => setSort(event.target.value as 'Featured' | 'A–Z')} className="rounded-full border border-[#00008B]/20 bg-[#eee7f0]/85 px-3 py-2 text-sm text-[#00008B] outline-none focus:border-[#00008B]"><option>Featured</option><option>A–Z</option></select>
            </label>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {visibleArticles.map((item, index) => <motion.article key={item.slug} initial={reduced ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .35, delay: index * .05 }} whileHover={reduced ? undefined : { y: -4 }} className="group flex flex-col overflow-hidden rounded-2xl border border-[#00008B]/15 bg-[#eee7f0]/80 shadow-[0_10px_26px_#00008B12] transition-[border-color,box-shadow] duration-300 hover:border-[#00008B]/35 hover:shadow-[0_18px_36px_#00008B20]">
              <a href={'/blog/' + item.slug} className="relative block h-48 overflow-hidden bg-[#dfe4f0]">
                <img src={item.image} alt={item.alt} className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.035]" />
                <span className="absolute left-3 top-3 rounded-full border border-white/60 bg-[#eee7f0]/90 px-3 py-1 text-[11px] font-bold text-[#00008B]">{item.category}</span>
              </a>
              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <div className="flex items-center gap-2 text-[11px] font-medium text-[#00008B]/60"><CalendarDays size={13}/>Birqai guide<span aria-hidden="true">·</span><Clock3 size={13}/>{item.readTime}</div>
                <h2 className="mt-2 font-heading text-lg font-bold leading-snug tracking-tight sm:text-xl"><a href={'/blog/' + item.slug} className="transition-colors hover:text-[#465a91]">{item.title}</a></h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#00008B]/75">{item.summary}</p>
                <a href={'/blog/' + item.slug} className="mt-4 inline-flex w-fit items-center gap-2 rounded-full border border-[#00008B]/35 bg-[#f5f3f7] px-4 py-2 text-sm font-semibold text-[#00008B] transition hover:border-[#00008B] hover:bg-[#00008B] hover:text-[#eee7f0]">Read Article <ArrowRight size={16}/></a>
              </div>
            </motion.article>)}
          </div>
          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            {categories.map(item => <div key={item.name} className="rounded-xl border border-[#00008B]/12 bg-[#eee7f0]/55 px-4 py-3 text-center">
              <strong className="block text-xs font-bold text-[#00008B] sm:text-sm">{item.name}</strong>
              <span lang="am" className="mt-1 block text-xs text-[#00008B]/65">{item.focus}</span>
            </div>)}
          </div>
        </>}
      </div>
    </section>
  </MotionConfig>
}
