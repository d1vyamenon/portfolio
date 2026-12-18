import { monogram } from '@/lib/monogram'

// iPhone/iPad home-screen icon. Square corners: iOS rounds them itself.
export const size = { width: 180, height: 180 }
export const contentType = 'image/png'
export const dynamic = 'force-static'

export default function AppleIcon() {
  return monogram(180, { rounded: false })
}
