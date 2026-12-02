/**
 * Resume content for /resume/. Edit this file to update the page.
 * Dates use a consistent "Mon YYYY" label; the page inserts the en dash.
 */

export type Inline = string | { text: string; href: string } | { text: string; abbr: string }

/** A bullet is a sentence, or a sentence with an inline abbreviation or link. */
export type Bullet = string | Inline[]

export interface ResumeLink {
  text: string
  href: string
}

export interface ResumeRole {
  title: string
  company: string
  startLabel: string
  start: string
  endLabel: string
  end?: string
  bullets: Bullet[]
}

export interface WorkItem {
  label: string
  href?: string
}

export const resumeMeta = {
  title: 'Resume',
  description:
    'Resume of Corey Bruyere, a Full-Stack Engineer building for the web since 2011. Experience, skills, and selected work.',
}

export const name = 'Corey Bruyere'
export const headline = 'Full-Stack Engineer'

export const contact: ResumeLink[] = [
  {
    text: 'Southern California',
    href: 'https://en.wikipedia.org/wiki/Southern_California#/media/File:Southern_California_counties_in_red.png',
  },
  { text: 'hello@coreybruyere.com', href: 'mailto:hello@coreybruyere.com' },
  { text: '+1 (562) 922-5145', href: 'tel:+1-562-922-5145' },
  { text: 'coreybruyere.com', href: 'http://coreybruyere.com' },
  { text: 'LinkedIn', href: 'https://www.linkedin.com/in/corey-bruyere' },
  { text: 'GitHub', href: 'http://github.com/coreybruyere' },
  { text: 'Stack Overflow', href: 'http://stackoverflow.com/users/2794048/corey-bruyere' },
  { text: 'Twitter', href: 'https://twitter.com/coreybruyere' },
  { text: 'CodePen', href: 'http://codepen.io/coreybruyere/' },
]

export const about: string[] = [
  "I'm a Full-Stack Engineer with more than 15 years of varied technical experience, building professionally since May 2011. I specialize in building performant, accessible, and maintainable front-end experiences on small to large-scale websites and web apps using modern web standard technologies.",
  'What sets me apart is my deep understanding and passion for UX (User Experience). I strive to build a more inclusive and performant web using tools, systems, and best practices that enable myself and others on my team to work more efficiently.',
]

export const capabilities: string[] = [
  'Design Systems',
  'Responsive Front-end Development',
  'Package Management / Development',
  'CI/CD',
  'Accessibility',
  'Front-end Performance',
  'Maintainable CSS',
  'Design Collaboration',
  'User Experience',
  'Project Leadership',
  'Agile / Scrum',
  'Documentation',
  'Code Reviews',
  'Workflows / Tooling',
  'Testing',
  'Prototyping',
  'SEO',
]

export const skills: string[] = [
  'HTML5',
  'CSS (SCSS, PostCSS, CSS Modules)',
  'JavaScript',
  'TypeScript',
  'React',
  'CSS-in-JS (Emotion, styled-components, stitches, vanilla-extract)',
  'SVG',
  'WAI-ARIA',
  'Style Dictionary',
  'SemVer',
  'Storybook',
  'Jamstack',
  'Gatsby / Next.js / Remix / Astro',
  'OOCSS / BEM / ITCSS',
  'Git',
  'PHP',
  'Ruby on Rails',
  'WordPress',
  'Shopify',
  'WooCommerce',
]

export const experience: ResumeRole[] = [
  {
    title: 'Senior Front-End Developer',
    company: 'Splitero',
    startLabel: 'Jan 2023',
    start: '2023-01',
    endLabel: 'Present',
    bullets: [
      "Built Splitero's blog with Storyblok and Next.js, the primary lead generation form, and CI/CD with end-to-end testing.",
      'Founded the Turborepo and pnpm monorepo and moved every customer-facing surface into it.',
      'Built the shared Lintel UI design system and its Storybook.',
      'Built the wholesale partner portal, the shortform v2 lead funnel, and the retail homeowner portal, taking the retail portal from an empty app to production.',
      'Rebuilt the marketing site on a CMS-assembled component system.',
      'Set up an AI-assisted engineering harness (repo rules, skills, and agents) shared by the whole team.',
      'Established an accessibility triage process, release automation, and analytics with A/B testing.',
      'Shipped 300+ merged pull requests.',
    ],
  },
  {
    title: 'Senior UX Engineer',
    company: 'Sundae',
    startLabel: 'Sep 2021',
    start: '2021-09',
    endLabel: 'Dec 2022',
    end: '2022-12',
    bullets: [
      "Built Sundae's design system, which serves 3 different products and 2 different environments (React + CSS/HTML).",
      'Managed and published 2 packages within design system under one monorepo.',
      'Worked closely with designers to standardize UI and UX.',
      'Implemented design system documentation for different environments (React + CSS/HTML).',
      'Worked with other designers and engineers to build sign up flow.',
      'Contributed features to an internal tool primarily using design system components.',
      'Organized theme values in Style Dictionary to expose theme tokens to different platforms (web, SCSS, iOS).',
      'Worked with other engineers to implement SaaS/subscription model into primary product.',
      ['Led initiatives to teach and prioritize ', { text: 'a11y', abbr: 'accessibility' }, '.'],
      'Created internal engineering education blog using Remix + GraphCMS.',
    ],
  },
  {
    title: 'Senior Front-End Developer',
    company: 'Hart',
    startLabel: 'May 2018',
    start: '2018-05',
    endLabel: 'Sep 2021',
    end: '2021-09',
    bullets: [
      'Developed front-end of marketing site using React and Gatsby along with other engineers using the Prismic CMS API.',
      'Converted a small CSS component library to a React-based design system by designing API, defining a theme spec, creating documentation, and building and maintaining components.',
      'Helped to migrate to TypeScript inside of design system.',
      'Led initiative to move design system to monorepo using Lerna for easier dependency management.',
      'Converted CSS styles inside of design system to styled-components to handle theming in a more maintainable fashion.',
      'Converted design system to functional React components to simplify state via hooks.',
      'Built UI for historical data viewer utilizing design system along with app specific components (combobox, autocomplete, date picker, draggable panes).',
      'Built UI for user management dashboard utilizing design system along with app specific components (file uploader, dropdowns, JSON viewer).',
      [
        'Worked with other engineers and designers to ensure we were adhering to ',
        { text: 'a11y', abbr: 'accessibility' },
        ' best practices.',
      ],
      'Debugged broken features and code across multiple products.',
      'Contributed features to an internal admin tool for scooping data.',
      'Performed code reviews.',
      'Cross-browser tested front-end across target browsers.',
      'Image performance enhancements on marketing site.',
    ],
  },
  {
    title: 'Front-End Developer',
    company: 'Love With Food / EdgiLife Insights',
    startLabel: 'Sep 2016',
    start: '2016-09',
    endLabel: 'May 2018',
    end: '2018-05',
    bullets: [
      'Designed and developed the front-end of an insights dashboard for brand managers to gather analytical results from products recently tested and reviewed from target consumers.',
      'Created a new internal styleguide to document insights dashboard code, site colors, and typography.',
      'Implemented stricter CSS coding conventions through linting, organizing file structure, and documenting guidelines and best practices.',
      'Contributed to existing styleguide that is consumed directly through a Rails application.',
      'Monitored website performance.',
      'Performed code reviews.',
      'Prototyped new features before moving into code.',
      'Participated in team learning in the form of book and video tutorial discussions.',
      'Cross-browser tested front-end across target browsers.',
    ],
  },
  {
    title: 'Web Developer',
    company: 'Freelance',
    startLabel: 'Mar 2014',
    start: '2014-03',
    endLabel: 'Present',
    bullets: [
      'Developed, tested, and deployed small WordPress sites.',
      'Developed and deployed SPAs.',
      'Collaborated closely with designer to ensure design requirements were met during development.',
      'Debugged broken features and code on existing client sites.',
      'Designed, developed, tested, and deployed small WooCommerce and Shopify ecommerce stores.',
    ],
  },
  {
    title: 'Front-End Developer',
    company: 'Revolve Clothing',
    startLabel: 'Mar 2015',
    start: '2015-03',
    endLabel: 'Sep 2016',
    end: '2016-09',
    bullets: [
      'Directed the planning and execution of an internal style guide that held and documented all website components and design properties.',
      'Coordinated with designers, developers, and stakeholders during beginning phases of styleguide planning.',
      'Implemented stricter CSS coding conventions and guidelines.',
      'Collaborated with designers to ensure the technical feasibility of UI/UX designs.',
      'Helped open up communication between developers and designers.',
      'Implemented front-end tooling to ensure quicker workflow and minification of assets and code.',
      'Oversaw performance monitoring for new features.',
      'Led workshops introducing and discussing front-end best practices.',
      'Compiled a list of existing accessibility warnings and errors that needed to be addressed.',
      'Worked with stakeholders and developers on ensuring that old and new code conforms with the WCAG 2.0 guidelines at Level AA.',
    ],
  },
  {
    title: 'Front-End Developer',
    company: '530medialab',
    startLabel: 'Oct 2012',
    start: '2012-10',
    endLabel: 'Mar 2015',
    end: '2015-03',
    bullets: [
      'Created a responsive front-end pattern library of common UI used throughout client sites.',
      'Implemented front-end pattern library into a WordPress theme that went on to be the team’s boilerplate for any new project.',
      'Built and tested responsive front-end code for high traffic ecommerce websites.',
      'Maintained codebases of existing sites while looking for opportunities to refactor whenever possible.',
      'Worked collaboratively in a cross-functional team to meet client needs.',
    ],
  },
  {
    title: 'Jr. Front-End Developer',
    company: '530medialab',
    startLabel: 'May 2011',
    start: '2011-05',
    endLabel: 'Oct 2012',
    end: '2012-10',
    bullets: [
      'Developed multilingual HTML emails.',
      'Worked with QA and developers through completion of client projects.',
      'Developed front-end of smaller client projects under supervision of senior developers and designers.',
      'Cross-browser tested sites during development.',
      'Set up the first collaborative, office-friendly music playlist through Spotify.',
    ],
  },
]

export const work: WorkItem[] = [
  { label: 'coreybruyere.com v4', href: 'https://www.coreybruyere.com/' },
  { label: 'Carson Park Island community site (Astro)' },
  { label: 'mAIt', href: 'https://www.mait.love/' },
  { label: 'Sundae Marketplace', href: 'https://marketplace.sundae.com/' },
  { label: 'Sundae Sell', href: 'https://sell.sundae.com/' },
  { label: 'Sundae Design System' },
  { label: 'Sundae Engineering Education Site' },
  { label: 'Historical Health Data Viewer' },
  { label: 'User Management Dashboard' },
  { label: 'Hart Component Library' },
  { label: 'Hart Marketing Site' },
  { label: 'coreybruyere.com V3', href: 'http://www.coreybruyere.com/' },
  { label: 'Love With Food', href: 'http://www.lovewithfood.com/' },
  { label: 'Love With Food Component Library' },
  { label: 'EdgiLife Insights', href: 'https://insights.edgilife.com/' },
  { label: 'Revolve Clothing Component Library' },
  { label: 'Revolve Clothing', href: 'http://www.revolveclothing.com/' },
  { label: 'Shay Designs V3', href: 'https://shaydesigns.com/' },
  { label: 'Cobb Tuning', href: 'http://www.cobbtuning.com/' },
  { label: 'Hall of Fame', href: 'http://halloffameltd.com' },
  { label: 'Edge Products', href: 'http://edgeproducts.com' },
  { label: 'Nike Winner Stays LA' },
  { label: 'Arbor Collective', href: 'http://arborcollective.com' },
  { label: 'Fung Consulting' },
  { label: 'Globe Strange Rumblings', href: 'http://www.globe.tv/StrangeRumblings' },
  { label: 'Teaching Kids Programming', href: 'http://teachingkidsprogramming.org' },
  { label: 'GroupY Network', href: 'http://groupynetwork.com' },
  { label: 'AllPosters.com HTML emails' },
]

export const community: Inline[][] = [
  [
    'I co-hosted the Long Beach ',
    { text: 'CodePen Meetup', href: 'http://blog.codepen.io/meetups/' },
    '.',
  ],
  [
    'I gave an in-house talk about ',
    {
      text: 'front end architecture',
      href: 'https://speakerdeck.com/coreybruyere/performance-accessibility-and-maintainability-an-intro-to-front-end-architecture',
    },
    '.',
  ],
  [
    'I have lots of work and non-work related projects on my ',
    { text: 'CodePen', href: 'http://codepen.io/coreybruyere/' },
    '.',
  ],
  [
    'I have private and public repos on ',
    { text: 'GitHub', href: 'https://github.com/coreybruyere' },
    '.',
  ],
]

export const goals: string[] = [
  'I’m eager to continue learning more full-stack development.',
  'I aim to find a position (ideally remote) where I can continue to grow individually and professionally.',
  'I want my skill-set to be used and valued by a team that values building and maintaining inclusive, accessible, and clean experiences for users in the form of design systems.',
]
