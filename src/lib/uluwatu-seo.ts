import type { Route } from '../types'
import uluwatuSeo from '../data/uluwatu-seo.json'

export type UluwatuSeoPack = {
  title: string
  meta: string
  keywords: string[]
}

const PACKS = uluwatuSeo.packs

export function getUluwatuSeo(locale: string | undefined, page: string): UluwatuSeoPack | null {
  const effectiveLocale = locale || 'en'
  const pack = PACKS.find((item) => item.locale === effectiveLocale && item.page === page)
  if (!pack) return null
  return { title: pack.title, meta: pack.meta, keywords: pack.keywords }
}

/** Document-head SEO for Uluwatu only; other routes return null. */
export function uluwatuSeoFromRoute(route: Route): UluwatuSeoPack | null {
  if (route.name === 'temple-tour' && route.id === 'uluwatu') {
    return getUluwatuSeo(route.locale, 'tour')
  }
  if (route.name === 'temple' && route.id === 'uluwatu') {
    return getUluwatuSeo(route.locale, route.chapter ?? 'overview')
  }
  return null
}
