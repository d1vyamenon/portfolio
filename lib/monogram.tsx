import { ImageResponse } from 'next/og'
import { loadGoogleFont } from '@/lib/google-font'

// The "DM" monogram used for the browser tab icon and the iPhone home-screen icon:
// cream Newsreader initials on the site's maroon, matching the headings.
const MAROON = '#6e1f2c'
const CREAM = '#f7f3ec'
const TEXT = 'DM'

export async function monogram(size: number, { rounded }: { rounded: boolean }) {
  const font = await loadGoogleFont('Newsreader', 'opsz,wght@72,400', TEXT)
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: MAROON,
          borderRadius: rounded ? size * 0.22 : 0,
          color: CREAM,
          fontFamily: font ? 'Newsreader' : 'serif',
          fontSize: size * (rounded ? 0.5 : 0.44),
          letterSpacing: size * -0.01,
          lineHeight: 1,
          // Nudge down slightly: capitals sit high in the line box.
          paddingTop: size * 0.04,
        }}
      >
        {TEXT}
      </div>
    ),
    {
      width: size,
      height: size,
      fonts: font ? [{ name: 'Newsreader', data: font, style: 'normal', weight: 400 }] : undefined,
    },
  )
}
