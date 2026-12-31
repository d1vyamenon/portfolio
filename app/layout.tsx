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

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''

export const metadata: Metadata = {
  title: {
    default: 'Divya Menon — Product Designer & UX Researcher',
    template: '%s — Divya Menon',
  },
  description:
    'UX research and design portfolio of Divya Menon, a Carnegie Mellon MHCI student with a background in cognitive science. Follow the path through her case studies.',
  metadataBase: new URL('https://d1vyamenon.github.io'),
  // Link-preview thumbnail, generated at build time (app/og-image.png/route.tsx).
  openGraph: {
    type: 'website',
    siteName: 'Divya Menon',
    title: 'Divya Menon — Product Designer & UX Researcher',
    description: 'UX research and design portfolio of Divya Menon, a Carnegie Mellon MHCI student.',
    url: `${basePath}/`,
    images: [{ url: `${basePath}/og-image.png`, width: 1200, height: 630, alt: 'Divya Menon, Product Designer & UX Researcher' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: [`${basePath}/og-image.png`],
  },
  // Draft previews (NEXT_PUBLIC_DRAFT) are kept out of search results.
  ...(process.env.NEXT_PUBLIC_DRAFT ? { robots: { index: false, follow: false } } : {}),
  // "DM" monogram icons, generated at build time (see lib/monogram.tsx). Listed by hand so they include the base path.
  icons: {
    icon: [{ url: `${basePath}/favicon.png`, type: 'image/png', sizes: '192x192' }],
    apple: [{ url: `${basePath}/apple-touch-icon.png`, sizes: '180x180' }],
  },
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
        {process.env.NEXT_PUBLIC_DRAFT ? (
          <div className="fixed bottom-4 left-4 z-50 rounded-full bg-foreground px-3 py-1.5 text-xs font-semibold tracking-wide text-background shadow-lg">
            Draft preview
          </div>
        ) : null}
        {children}
      </body>
    </html>
  )
}
