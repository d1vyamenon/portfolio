import { ImageResponse } from 'next/og'
import { loadGoogleFont } from '@/lib/google-font'

// LinkedIn profile banner (1584 × 396), in the portfolio's style. Written out as /linkedin-banner.png
// at build time so it can be downloaded and uploaded to LinkedIn. The lower-left is left empty
// because LinkedIn puts the profile photo there.
export const dynamic = 'force-static'

const W = 1584
const H = 396
const BG = '#f4efe7'
const INK = '#24181a'
const MAROON = '#6e1f2c'
const WORDS = ['RESEARCHER', 'DESIGNER', 'STUDENT']

export async function GET() {
  const sans = await loadGoogleFont('DM+Sans', 'wght@700', WORDS.join(''))

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: BG }}>
        {/* A dotted trail with a loop, like the homepage journey, sweeping toward the title words */}
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: 'absolute', left: 0, top: 0 }}>
          <path
            d="M -20 92 C 180 40, 360 150, 560 108 S 820 30, 930 92 C 990 126, 1050 118, 1060 76 C 1068 40, 1020 30, 1004 62 C 986 98, 1060 156, 1160 168 S 1380 176, 1470 238"
            fill="none"
            stroke={MAROON}
            strokeOpacity="0.5"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="0.1 14"
          />
        </svg>
        {/* Title words, bottom right, with small maroon markers between them */}
        <div
          style={{
            position: 'absolute',
            right: 72,
            bottom: 66,
            display: 'flex',
            alignItems: 'center',
            fontFamily: 'DM Sans',
            fontWeight: 700,
            fontSize: 34,
            letterSpacing: 5,
            color: INK,
          }}
        >
          {WORDS.map((word, i) => (
            <div key={word} style={{ display: 'flex', alignItems: 'center' }}>
              {i > 0 ? (
                <div style={{ width: 11, height: 11, borderRadius: 999, background: MAROON, margin: '0 30px' }} />
              ) : null}
              {word}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      width: W,
      height: H,
      fonts: sans ? [{ name: 'DM Sans', data: sans, weight: 700, style: 'normal' }] : undefined,
    },
  )
}
