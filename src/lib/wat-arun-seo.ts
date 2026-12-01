import type { Route } from '../types'
import watArunSeo from '../data/wat-arun-seo.json'

export type WatArunSeoPack = {
  title: string
  meta: string
  keywords: string[]
}

const PACKS = watArunSeo.packs

export function getWatArunSeo(locale: string | undefined, page: string): WatArunSeoPack | null {
  const effectiveLocale = locale || 'en'
  const pack = PACKS.find((item) => item.locale === effectiveLocale && item.page === page)
  if (!pack) return null
  return { title: pack.title, meta: pack.meta, keywords: pack.keywords }
}

/** Document-head SEO for Wat Arun only; other routes return null. */
export function watArunSeoFromRoute(route: Route): WatArunSeoPack | null {
  if (route.name === 'temple-tour' && route.id === 'wat-arun') {
    return getWatArunSeo(route.locale, 'tour')
  }
  if (route.name === 'temple' && route.id === 'wat-arun') {
    return getWatArunSeo(route.locale, route.chapter ?? 'overview')
  }
  return null
}
