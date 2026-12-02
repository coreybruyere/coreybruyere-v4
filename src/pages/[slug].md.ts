// Markdown twin of every post and page: /about/ -> /about.md (see llms.txt).
import type { APIRoute } from 'astro'
import { getCollection, type CollectionEntry } from 'astro:content'
import { getPosts } from '../lib/content'
import { pageMarkdown, postMarkdown } from '../lib/llms'

type Props = { post: CollectionEntry<'posts'> } | { page: CollectionEntry<'pages'> }

export async function getStaticPaths() {
  const [posts, pages] = await Promise.all([getPosts(), getCollection('pages')])
  return [
    ...posts.map(post => ({ params: { slug: post.id }, props: { post } })),
    ...pages.map(page => ({ params: { slug: page.id }, props: { page } })),
  ]
}

export const GET: APIRoute<Props> = async ({ props }) => {
  const body = 'post' in props ? await postMarkdown(props.post) : pageMarkdown(props.page)
  return new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } })
}
