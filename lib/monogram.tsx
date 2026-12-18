import { ImageResponse } from 'next/og'

// The "DM" monogram used for the browser tab icon and the iPhone home-screen icon:
// cream Newsreader initials on the site's maroon, matching the headings.
const MAROON = '#6e1f2c'
const CREAM = '#f7f3ec'
const TEXT = 'DM'

/** Fetches Newsreader (display optical size) from Google Fonts at build time, trimmed to just "DM". */
async function loadNewsreader(): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@72,400&text=${encodeURIComponent(TEXT)}`,
    ).then((res) => res.text())
    const match = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)
    if (!match) return null
    return await fetch(match[1]).then((res) => res.arrayBuffer())
  } catch {
    return null
  }
}

export async function monogram(size: number, { rounded }: { rounded: boolean }) {
  const font = await loadNewsreader()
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
