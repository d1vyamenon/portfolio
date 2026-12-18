import { monogram } from '@/lib/monogram'

// Browser tab icon, written out as /favicon.png at build time.
export const dynamic = 'force-static'

export function GET() {
  return monogram(192, { rounded: true })
}
