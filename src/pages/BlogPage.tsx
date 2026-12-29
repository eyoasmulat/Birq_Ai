import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, Check, Copy } from 'lucide-react'
import { motion, MotionConfig, useReducedMotion } from 'framer-motion'
import { articles, featuredSlug, type Article } from '../data/blogArticles'
import { Link, navigate, routes, useDocumentTitle, useRoute } from '../router'

const articlesPerPage = 2

function blogPageHref(page: number, search = '') {
  const params = new URLSearchParams(search)
  if (page > 1) params.set('page', String(page))
  else params.delete('page')
  const query = params.toString()
  return query ? `${routes.blog}?${query}` : routes.blog
}

function articleHref(slug: string, page: number) {
  return `/blog/${slug}${page > 1 ? `?page=${page}` : ''}`
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(date + 'T12:00:00'))
}

function headingId(heading: string) {
  return heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

function BlogCard({ article, index, reduced, page }: { article: Article; index: number; reduced: boolean; page: number }) {
  return <motion.article
    initial={reduced ? false : { opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: .1 }}
    transition={{ duration: .28, delay: index * .035 }}
    whileHover={reduced ? undefined : { y: -3 }}
    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#071B49]/10 bg-white shadow-[0_8px_22px_#071B490e] transition-shadow hover:shadow-[0_14px_30px_#071B491a]"
  >
    <Link to={articleHref(article.slug, page)} className="relative block aspect-[1.85] overflow-hidden bg-[#EAF2FF]" aria-label={'Read ' + article.title}>
      <img src={article.image} alt={article.alt} width={article.imageWidth} height={article.imageHeight} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.035]" />
      {article.slug === featuredSlug && <span className="absolute right-3 top-3 rounded-full bg-gradient-to-r from-[#155EEF] to-[#7546E8] px-2.5 py-1 text-[10px] font-bold text-white shadow-sm">Featured</span>}
    </Link>
    <div className="flex flex-1 flex-col p-4">
      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#071B49]/55"><span>{formatDate(article.publishedAt)}</span><span aria-hidden="true">·</span><span>{article.readTime}</span></div>
      <h2 className="mt-2 line-clamp-2 font-heading text-base font-bold leading-snug tracking-[-.02em] text-[#071B49] sm:text-lg">
        <Link to={articleHref(article.slug, page)} className="transition-colors group-hover:text-[#155EEF]">{article.title}</Link>
      </h2>
      <p className="mt-2 line-clamp-3 flex-1 text-[13px] leading-5 text-[#071B49]/70">{article.summary}</p>
      <Link to={articleHref(article.slug, page)} className="mt-3 inline-flex w-fit items-center gap-1.5 text-xs font-bold text-[#155EEF] transition hover:gap-2.5">Read article <ArrowRight size={14} /></Link>
    </div>
  </motion.article>
}

function BlogPagination({ page, totalPages, onChange }: { page: number; totalPages: number; onChange: (page: number) => void }) {
  return <nav className="blog-pagination" aria-label="Blog pagination">
    <button type="button" className="blog-pagination-step" disabled={page === 1} onClick={() => onChange(page - 1)}>
      <ArrowLeft size={15} /> Previous
    </button>
    <div className="blog-pagination-pages" aria-label="Choose a blog page">
      {Array.from({ length: totalPages }, (_, index) => index + 1).map(number => <button
        type="button"
        key={number}
        className={'blog-pagination-number' + (page === number ? ' is-active' : '')}
        aria-current={page === number ? 'page' : undefined}
        aria-label={`Page ${number}`}
        onClick={() => onChange(number)}
      >{number}</button>)}
    </div>
    <button type="button" className="blog-pagination-step" disabled={page === totalPages} onClick={() => onChange(page + 1)}>
      Next <ArrowRight size={15} />
    </button>
  </nav>
}

function ArticleDetails({ article, reduced, blogPage }: { article: Article; reduced: boolean; blogPage: number }) {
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

  const backToBlog = blogPageHref(blogPage)

  return <motion.article initial={reduced ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .3 }} className="mx-auto max-w-[1080px]">
    <Link to={backToBlog} className="inline-flex items-center gap-2 text-sm font-bold text-[#155EEF] transition hover:gap-3"><ArrowLeft size={16} />All insights</Link>
    <header className="mx-auto mt-7 max-w-[820px]">
      <span className="inline-flex rounded-full bg-[#EAF2FF] px-3.5 py-1.5 text-xs font-bold text-[#155EEF]">{article.category}</span>
      <h1 className="mt-4 font-heading text-[clamp(34px,5vw,58px)] font-extrabold leading-[1.08] tracking-[-.05em] text-[#071B49]">{article.title}</h1>
      <p className="mt-4 text-lg leading-8 text-[#071B49]/70">{article.intro}</p>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#071B49]/55">
        <span>{formatDate(article.publishedAt)}</span><span aria-hidden="true">·</span><span>{article.readTime}</span>
        <button type="button" onClick={copyLink} className="inline-flex items-center gap-1.5 font-semibold text-[#155EEF] hover:underline"><Copy size={14} />{copied ? 'Link copied' : 'Copy link'}</button>
      </div>
    </header>
    <img src={article.image} alt={article.alt} width={article.imageWidth} height={article.imageHeight} className="mx-auto mt-7 block aspect-[1.9] max-h-[380px] w-full max-w-[760px] rounded-3xl object-cover shadow-[0_20px_55px_#071B491a]" />
    <div className="mx-auto mt-9 max-w-[760px] space-y-8">
      {article.sections.map(section => <section id={headingId(section.heading)} key={section.heading} className="scroll-mt-28">
        <h2 className="font-heading text-2xl font-extrabold tracking-[-.03em] text-[#071B49] sm:text-[28px]">{section.heading}</h2>
        <div className="mt-3 space-y-3">
          {section.paragraphs.map((paragraph, index) => <p key={index} className="text-base leading-8 text-[#071B49]/75">{paragraph}</p>)}
        </div>
        {section.points && <ul className="mt-4 grid gap-2 text-sm leading-6 text-[#071B49]/80">
          {section.points.map(point => <li key={point} className="flex items-start gap-2.5"><Check size={16} className="mt-1 shrink-0 text-[#155EEF]" />{point}</li>)}
        </ul>}
        {section.callout && <p className="mt-4 rounded-xl border border-[#155EEF]/15 bg-[#EAF2FF]/70 px-4 py-3 text-sm font-semibold leading-6 text-[#183c78]">{section.callout}</p>}
      </section>)}
    </div>
    <section className="mt-12 border-t border-[#071B49]/10 pt-8" aria-labelledby="related-title">
      <div className="mb-4 flex items-end justify-between gap-3"><h2 id="related-title" className="font-heading text-2xl font-extrabold text-[#071B49]">Related insights</h2><Link to={backToBlog} className="inline-flex items-center gap-1.5 text-sm font-bold text-[#155EEF]">All articles <ArrowRight size={16} /></Link></div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{related.map((item, index) => <BlogCard key={item.slug} article={item} index={index} reduced={reduced} page={blogPage} />)}</div>
    </section>
  </motion.article>
}

export function BlogPage({ articleSlug }: { articleSlug?: string }) {
  const reduced = useReducedMotion() ?? false
  const { search } = useRoute()
  const article = articles.find(item => item.slug === articleSlug)
  const totalPages = Math.max(1, Math.ceil(articles.length / articlesPerPage))
  const requestedPage = Number(new URLSearchParams(search).get('page') ?? '1')
  const currentPage = Number.isInteger(requestedPage) && requestedPage > 0 ? Math.min(requestedPage, totalPages) : 1
  const visibleArticles = articles.slice((currentPage - 1) * articlesPerPage, currentPage * articlesPerPage)

  function changePage(page: number) {
    navigate(blogPageHref(page, search))
  }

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
    <section className={'blog-page relative isolate min-h-[calc(100svh-76px)] overflow-x-clip px-4 py-5 text-[#071B49] sm:px-8 sm:py-7 lg:py-8' + (articleSlug ? '' : ' blog-listing-page')}>
      <div className="relative z-10 mx-auto max-w-[1380px]">
        {articleSlug ? article ? <ArticleDetails article={article} reduced={reduced} blogPage={currentPage} /> : <div className="mx-auto max-w-xl rounded-2xl border border-[#071B49]/10 bg-white p-8 text-center shadow-lg"><BookOpen className="mx-auto text-[#155EEF]" size={28} /><h1 className="mt-4 font-heading text-2xl font-bold text-[#071B49]">Article not found</h1><p className="mt-2 text-sm leading-6 text-[#071B49]/65">Browse the latest Birqai insights to find another guide.</p><Link to={blogPageHref(currentPage)} className="mt-5 inline-flex items-center gap-2 font-bold text-[#155EEF]">Browse insights <ArrowRight size={16} /></Link></div> : <>
          <header className="mb-4 flex items-end justify-between border-b border-[#071B49]/10 pb-3 sm:mb-5">
            <div><h1 className="mt-1 font-heading text-3xl font-extrabold tracking-[-.04em] text-[#071B49] sm:text-4xl">Latest Articles</h1></div>
          </header>
          <div className="blog-listing-grid mx-auto grid w-full max-w-[860px] items-stretch gap-3 sm:grid-cols-2">
            {visibleArticles.map((item, index) => <BlogCard key={item.slug} article={item} index={index} reduced={reduced} page={currentPage} />)}
          </div>
          <BlogPagination page={currentPage} totalPages={totalPages} onChange={changePage} />
        </>}
      </div>
    </section>
  </MotionConfig>
}
