// Builders for the machine-readable versions of the site: /llms.txt,
// /llms-full.txt, /work.md and /<slug>.md. Format follows https://llmstxt.org.
import { getCollection, getEntries, type CollectionEntry } from 'astro:content'
import { excerpt, getPosts, getWork, isoDate } from './content'

export const SITE_URL = 'https://www.coreybruyere.com'

export const summary =
  'Self-taught UX Engineer in Long Beach, California, building for the web since 2013. Design systems, accessibility, performance, and applied AI.'

const intro = `Corey Bruyere is a self-taught UX Engineer based in Long Beach, California, building for the web since 2013. His work centers on the "front of the front-end": design systems, accessibility, performance, and the space where design and engineering meet. These days he brings that same focus to applied AI, building products and engineering the systems behind them.`

const notes = [
  'Every page listed below has a plain Markdown version at the same path ending in `.md`.',
  'Posts were written between 2016 and 2021. Tools and practices they mention reflect their publish date.',
  'Work entries describe past client and employer projects. They are not a statement of current employment.',
  'Contact: hello@coreybruyere.com · X: https://x.com/coreybruyere · GitHub: https://github.com/coreybruyere/',
]

const url = (path: string) => new URL(path, SITE_URL).href

// One-line description: the meta description if there is one, otherwise the
// first sentence of the body (headings skipped).
export function describe(entry: { body?: string; data: { metaDescription?: string } }) {
  if (entry.data.metaDescription) return entry.data.metaDescription
  const text = excerpt((entry.body ?? '').replace(/^#{1,6} .*$/gm, ''), 400)
  const sentence = text.match(/^(.{40,220}?[.!?])(\s|$)/)?.[1]
  return sentence ?? excerpt((entry.body ?? '').replace(/^#{1,6} .*$/gm, ''), 160)
}
const year = (d: Date) => d.getUTCFullYear()

// Make site-relative links and images absolute so the Markdown works anywhere.
export function absolutize(markdown = '') {
  return markdown
    .replace(/\]\(\/(?!\/)/g, `](${SITE_URL}/`)
    .replace(/(src|srcset|href)="\s*\/(?!\/)/g, `$1="${SITE_URL}/`)
    .trim()
}

type Post = CollectionEntry<'posts'>
type Page = CollectionEntry<'pages'>
type Work = CollectionEntry<'work'>

async function tagNames(post: Post) {
  return (await getEntries(post.data.tags)).map(t => t.data.title)
}

export async function postMarkdown(post: Post) {
  const tags = await tagNames(post)
  const meta = [`Published: ${isoDate(post.data.publishDate)}`, tags.length ? `Tags: ${tags.join(', ')}` : '', `URL: ${url(`/${post.id}/`)}`]
  return [
    `# ${post.data.title}`,
    `> ${describe(post)}`,
    meta.filter(Boolean).join('\n'),
    absolutize(post.body),
  ].join('\n\n') + '\n'
}

export function pageMarkdown(page: Page) {
  return [
    `# ${page.data.title}`,
    page.data.metaDescription ? `> ${page.data.metaDescription}` : '',
    `URL: ${url(`/${page.id}/`)}`,
    absolutize(page.body),
  ].filter(Boolean).join('\n\n') + '\n'
}

function workSection(work: Work, level = 2) {
  return [
    `${'#'.repeat(level)} ${work.data.title} (${year(work.data.publishDate)})`,
    work.data.metaDescription ? `> ${work.data.metaDescription}` : '',
    absolutize(work.body),
  ].filter(Boolean).join('\n\n')
}

export async function workMarkdown() {
  const work = await getWork()
  return [
    '# Work',
    `> Selected projects by Corey Bruyere, newest first. Shown on the home page at ${url('/#work')}.`,
    ...work.map(w => workSection(w)),
  ].join('\n\n') + '\n'
}

const bullet = (title: string, href: string, note?: string) => `- [${title}](${href})${note ? `: ${note}` : ''}`

export async function llmsTxt() {
  const [posts, pages, work] = await Promise.all([getPosts(), getCollection('pages'), getWork()])
  return [
    '# Corey Bruyere',
    `> ${summary}`,
    intro,
    notes.map(n => `- ${n}`).join('\n'),
    '## About',
    pages.map(p => bullet(p.data.title, url(`/${p.id}.md`), p.data.metaDescription)).join('\n'),
    '## Writing',
    posts
      .map(p => bullet(p.data.title, url(`/${p.id}.md`), `${describe(p)} (${year(p.data.publishDate)})`))
      .join('\n'),
    '## Work',
    [
      bullet('All work', url('/work.md'), 'every project below with full descriptions'),
      ...work.map(w => `- ${w.data.title} (${year(w.data.publishDate)})${w.data.metaDescription ? `: ${w.data.metaDescription}` : ''}`),
    ].join('\n'),
    '## Optional',
    [
      bullet('Full site text', url('/llms-full.txt'), 'everything above in one file'),
      bullet('Rewind', url('/archive/'), 'earlier versions of this site, v1 (2013) through v3 (2020-2026)'),
      bullet('RSS feed', url('/rss.xml')),
    ].join('\n'),
  ].join('\n\n') + '\n'
}

export async function llmsFullTxt() {
  const [posts, pages, work] = await Promise.all([getPosts(), getCollection('pages'), getWork()])
  const postDocs = await Promise.all(posts.map(postMarkdown))
  const demote = (md: string) => md.replace(/^(#{1,5}) /gm, '#$1 ')
  return [
    '# Corey Bruyere',
    `> ${summary}`,
    intro,
    notes.map(n => `- ${n}`).join('\n'),
    ...pages.map(p => demote(pageMarkdown(p))),
    '## Work',
    ...work.map(w => workSection(w, 3)),
    '## Writing',
    ...postDocs.map(d => demote(demote(d))),
  ].join('\n\n') + '\n'
}
