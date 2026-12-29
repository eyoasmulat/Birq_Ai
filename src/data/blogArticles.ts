export type ArticleSection = {
  heading: string
  paragraphs: string[]
  points?: string[]
  callout?: string
}

export type Article = {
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

export const featuredSlug = 'ait-technology-birqai'

export const articles: Article[] = [
  {
    slug: featuredSlug,
    category: 'AIT Technology',
    title: 'Meet AIT Technology, the Team Behind Birqai',
    summary: 'Learn about AIT Technology’s focus on practical enterprise software and the work behind Birqai ERP.',
    image: '/pages/blog/articles/ait-company-team.png',
    imageWidth: 1247,
    imageHeight: 832,
    alt: 'A team collaborating around computers in a bright workspace',
    readTime: '4 min read',
    publishedAt: '2026-12-27',
    tags: ['AIT Technology', 'Birqai', 'Business software'],
    intro: 'AIT Technology is the technology company behind Birqai ERP. Its work focuses on building practical software that helps organizations bring day-to-day operations into one connected workspace.',
    sections: [
      {
        heading: 'Building software around real business work',
        paragraphs: [
          'Organizations depend on many teams and processes to keep work moving. AIT Technology builds Birqai ERP to connect areas such as people operations, finance, customer relationships, inventory, procurement, and projects.',
          'The goal is to give teams shared information and clearer processes so they can follow work from the first request through completion.',
        ],
        points: ['Connect information across business teams', 'Make ownership and next steps easier to follow', 'Support everyday work in one workspace'],
      },
      {
        heading: 'The thinking behind Birqai ERP',
        paragraphs: [
          'Birqai is designed for organizations that want a clearer view of their operations. Teams can use connected records, approvals, dashboards, and reports to coordinate work while keeping access aligned with each person’s role.',
          'A connected system also helps reduce repeated data entry and gives people a consistent place to check the latest status of work.',
        ],
      },
      {
        heading: 'A practical approach to modernization',
        paragraphs: [
          'Modernizing business operations starts with understanding how people work today. Organizations can identify repeated handoffs, scattered information, or delayed approvals, then choose a focused process to improve first.',
          'From there, teams can build on what they learn and expand their use of connected workflows over time.',
        ],
        callout: 'AIT Technology builds Birqai to help teams make everyday business work clearer and more connected.',
      },
    ],
  },
  {
    slug: 'what-is-erp',
    category: 'ERP & Business Management',
    title: 'What Is ERP? A Simple Guide for Business Teams',
    summary: 'Understand how enterprise resource planning connects business information, people, and everyday processes.',
    image: '/pages/blog/articles/erp-dashboard.png',
    imageWidth: 1180,
    imageHeight: 680,
    alt: 'Birqai ERP workspace displayed on a laptop',
    readTime: '5 min read',
    publishedAt: '2026-12-27',
    tags: ['ERP', 'Business management', 'Operations'],
    intro: 'ERP stands for enterprise resource planning. An ERP system brings important business processes and information together so teams can coordinate their work using a more consistent, shared view.',
    sections: [
      {
        heading: 'What an ERP system connects',
        paragraphs: [
          'A business may use different tools for finance, employees, customers, inventory, purchasing, and projects. ERP software connects these areas through shared records and workflows, helping teams see how one part of the work relates to another.',
          'For example, a purchase request can move through approval, purchasing, receiving, and finance while keeping its details and status connected along the way.',
        ],
        points: ['People operations and employee records', 'Finance, purchasing, and inventory', 'Customers, projects, and operational work'],
      },
      {
        heading: 'Why teams use ERP',
        paragraphs: [
          'When information is spread across separate files and systems, people may enter the same details more than once or ask several colleagues for updates. A shared ERP workspace can make responsibilities, approvals, and progress easier to see.',
          'Reports built from connected records can also help managers review activity and make decisions with a clearer understanding of current operations.',
        ],
      },
      {
        heading: 'Choosing a useful starting point',
        paragraphs: [
          'Organizations do not need to change every process at once. Start with a workflow that involves repeated entry, unclear ownership, or frequent follow-up. Map the steps, decide who needs access, and agree on what a successful improvement looks like.',
          'A focused rollout gives employees time to learn the new process and gives the organization useful feedback before expanding to other teams.',
        ],
        callout: 'A useful ERP system makes shared information and the next step easier to find.',
      },
    ],
  },
]
