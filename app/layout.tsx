import type { Metadata, Viewport } from 'next'
import { DM_Sans, Newsreader } from 'next/font/google'
import { ScrollToTop } from '@/components/scroll-to-top'
import './globals.css'

// DM Sans: a friendly, rounded sans for body text and labels.
const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' })
// Newsreader: an editorial, newspaper-style serif for headings (optical sizes sharpen it at display sizes).
const newsreader = Newsreader({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  variable: '--font-newsreader',
})

export const metadata: Metadata = {
  title: {
    default: 'Divya Menon — Product Designer & UX Researcher',
    template: '%s — Divya Menon',
  },
  description:
    'UX research and design portfolio of Divya Menon, a Carnegie Mellon MHCI student with a background in cognitive science. Follow the path through her case studies.',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f4efe7',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${newsreader.variable} bg-background`}>
      <body className="font-sans antialiased">
        <ScrollToTop />
        {children}
      </body>
    </html>
  )
}
