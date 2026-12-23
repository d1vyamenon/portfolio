import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { ImageResponse } from 'next/og'
import { loadGoogleFont } from '@/lib/google-font'
import { site } from '@/lib/site'

// The link-preview thumbnail (shown when the site is shared on LinkedIn, Slack, iMessage, etc.),
// written out as /og-image.png at build time. Same palette, fonts and photo as the homepage hero.
export const dynamic = 'force-static'

const BG = '#f4efe7'
const INK = '#24181a'
const MAROON = '#6e1f2c'
const MUTED = '#5f5351'

const EYEBROW = 'PRODUCT DESIGNER & UX RESEARCHER'
const NAME = 'Divya Menon'
const LINE = 'UX design & research portfolio · CMU MHCI'

export async function GET() {
  const [serif, sansBold, sans, photo] = await Promise.all([
    loadGoogleFont('Newsreader', 'opsz,wght@72,400', NAME),
    loadGoogleFont('DM+Sans', 'wght@700', EYEBROW),
    loadGoogleFont('DM+Sans', 'wght@400', LINE),
    readFile(path.join(process.cwd(), 'public', site.photo)).then((buf) => `data:image/jpeg;base64,${buf.toString('base64')}`),
  ])

  const fonts = [
    serif && { name: 'Newsreader', data: serif, weight: 400 as const, style: 'normal' as const },
    sansBold && { name: 'DM Sans', data: sansBold, weight: 700 as const, style: 'normal' as const },
    sans && { name: 'DM Sans', data: sans, weight: 400 as const, style: 'normal' as const },
  ].filter((f): f is NonNullable<typeof f> => Boolean(f))

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: BG, padding: '0 80px', alignItems: 'center' }}>
        {/* Text */}
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
          <div style={{ fontFamily: 'DM Sans', fontWeight: 700, fontSize: 22, letterSpacing: 3, color: INK }}>{EYEBROW}</div>
          <div style={{ fontFamily: 'Newsreader', fontSize: 112, lineHeight: 1, color: MAROON, marginTop: 24, letterSpacing: -2, whiteSpace: 'nowrap' }}>
            {NAME}
          </div>
          <div style={{ fontFamily: 'DM Sans', fontSize: 26, color: MUTED, marginTop: 30, whiteSpace: 'nowrap' }}>{LINE}</div>
          {/* A dotted trail, like the homepage journey */}
          <svg width="420" height="90" viewBox="0 0 420 90" style={{ marginTop: 34 }}>
            <path
              d="M4 20 C 90 20, 120 75, 210 70 S 330 20, 416 40"
              fill="none"
              stroke={MAROON}
              strokeOpacity="0.55"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="0.1 11"
            />
          </svg>
        </div>
        {/* Photo, in an oval with an offset outline like the hero */}
        <div style={{ display: 'flex', position: 'relative', width: 300, height: 375, marginLeft: 40 }}>
          <div
            style={{
              position: 'absolute',
              left: 14,
              top: 14,
              width: 300,
              height: 375,
              borderRadius: '50%',
              border: `3px solid ${MAROON}`,
              opacity: 0.3,
            }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo} width={300} height={375} style={{ borderRadius: '50%', objectFit: 'cover' }} alt="" />
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: fonts.length ? fonts : undefined },
  )
}
