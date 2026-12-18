import { monogram } from '@/lib/monogram'

// iPhone/iPad home-screen icon, written out as /apple-touch-icon.png. Square corners: iOS rounds them itself.
export const dynamic = 'force-static'

export function GET() {
  return monogram(180, { rounded: false })
}
