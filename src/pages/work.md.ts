import { workMarkdown } from '../lib/llms'

export async function GET() {
  return new Response(await workMarkdown(), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } })
}
