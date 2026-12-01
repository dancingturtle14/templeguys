import type { Route } from '../types'
import meijiShrineSeo from '../data/meiji-shrine-seo.json'

export type MeijiShrineSeoPack = {
  title: string
  meta: string
  keywords: string[]
}

const PACKS = meijiShrineSeo.packs

export function getMeijiShrineSeo(locale: string | undefined, page: string): MeijiShrineSeoPack | null {
  const effectiveLocale = locale || 'en'
  const pack = PACKS.find((item) => item.locale === effectiveLocale && item.page === page)
  if (!pack) return null
  return { title: pack.title, meta: pack.meta, keywords: pack.keywords }
}

/** Document-head SEO for Meiji Shrine only; other routes return null. */
export function meijiShrineSeoFromRoute(route: Route): MeijiShrineSeoPack | null {
  if (route.name === 'temple-tour' && route.id === 'meiji-shrine') {
    return getMeijiShrineSeo(route.locale, 'tour')
  }
  if (route.name === 'temple' && route.id === 'meiji-shrine') {
    return getMeijiShrineSeo(route.locale, route.chapter ?? 'overview')
  }
  return null
}
