import { monogram } from '@/lib/monogram'

// Browser tab icon: rounded maroon square with "DM".
export const size = { width: 192, height: 192 }
export const contentType = 'image/png'
export const dynamic = 'force-static'

export default function Icon() {
  return monogram(192, { rounded: true })
}
