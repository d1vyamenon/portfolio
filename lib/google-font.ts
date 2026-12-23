/**
 * Fetches a Google font (as TTF/OTF) at build time for the generated images (icons, link preview).
 * `text` trims the download to just the characters needed. Returns null if the fetch fails,
 * so the image still builds with a fallback font.
 */
export async function loadGoogleFont(family: string, axes: string, text: string): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=${family}:${axes}&text=${encodeURIComponent(text)}`,
    ).then((res) => res.text())
    const match = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)
    if (!match) return null
    return await fetch(match[1]).then((res) => res.arrayBuffer())
  } catch {
    return null
  }
}
