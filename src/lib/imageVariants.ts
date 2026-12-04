/**
 * Responsive image variants for the two remote image hosts the content uses.
 * Wikimedia thumbnails accept both a `<width>px-` resize and a `.webp` suffix;
 * Unsplash accepts `w`, `fm`, and `q` parameters.
 */
export type ImageVariants = {
  src: string
  srcSet?: string
  webpSrcSet?: string
  sizes?: string
}

type ImageKind = 'hero' | 'card'

const WIKI = /^https?:\/\/(?:upload|thumb)\.wikimedia\.org\/wikipedia\//

const SIZES: Record<ImageKind, string> = {
  hero: '100vw',
  card: '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw',
}

const WIDTHS: Record<ImageKind, number[]> = {
  hero: [960, 1280, 1920],
  card: [960, 1280],
}

function wikiWidth(src: string, width: number, ext = ''): string {
  return src.replace(/\/\d+px-/, `/${width}px-`) + ext
}

function unsplash(src: string, width: number, format: 'webp' | 'jpg'): string {
  const url = new URL(src)
  url.searchParams.set('w', String(width))
  url.searchParams.set('fm', format)
  url.searchParams.set('q', format === 'webp' ? '72' : '78')
  return url.toString()
}

export function imageVariants(src: string, kind: ImageKind = 'card'): ImageVariants {
  if (!src) return { src }

  if (WIKI.test(src)) {
    const widths = WIDTHS[kind]
    return {
      src: wikiWidth(src, widths[widths.length - 1]),
      srcSet: widths.map((w) => `${wikiWidth(src, w)} ${w}w`).join(', '),
      webpSrcSet: widths.map((w) => `${wikiWidth(src, w, '.webp')} ${w}w`).join(', '),
      sizes: SIZES[kind],
    }
  }

  if (src.includes('images.unsplash.com')) {
    const widths = kind === 'hero' ? [640, 1280, 1920] : [480, 960]
    return {
      src: unsplash(src, widths[widths.length - 1], 'jpg'),
      srcSet: widths.map((w) => `${unsplash(src, w, 'jpg')} ${w}w`).join(', '),
      webpSrcSet: widths.map((w) => `${unsplash(src, w, 'webp')} ${w}w`).join(', '),
      sizes: SIZES[kind],
    }
  }

  return { src }
}
