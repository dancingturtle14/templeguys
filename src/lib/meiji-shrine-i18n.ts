import type { TourStop } from '../data/fushimiInariTour'
import type { Locale, Temple, TempleChapter, TempleVisit } from '../types'
import esData from '../data/meiji-i18n/es/data.json'
import jaData from '../data/meiji-i18n/ja/data.json'
import koData from '../data/meiji-i18n/ko/data.json'
import thData from '../data/meiji-i18n/th/data.json'
import zhHansData from '../data/meiji-i18n/zh-hans/data.json'
import zhHantData from '../data/meiji-i18n/zh-hant/data.json'
import {
  DEFAULT_TOUR_CHROME,
  LOCALES,
  type FushimiI18n,
  type FushimiTourFrame,
  type TourChrome,
} from './fushimi-i18n'

export { LOCALES } from './fushimi-i18n'
export type { Locale, TourChrome }

export const MEIJI_SHRINE_TICKETS_URL = 'https://www.meijijingu.or.jp/en/visit/'
export const MEIJI_SHRINE_OFFICIAL_HREF = 'https://www.meijijingu.or.jp/en/visit/'

export function isMeijiShrineTemple(id: string): boolean {
  return id === 'meiji-shrine'
}

export type MeijiTourFrame = Omit<FushimiTourFrame, 'crossroads'> & {
  walkHref?: string
}

export type RelatedCardCopy = {
  name: string
  summary: string
}

export type MeijiShrineI18n = Omit<FushimiI18n, 'tour'> & {
  tour: MeijiTourFrame
  relatedCards: Record<string, RelatedCardCopy>
}

const DATA: Record<Locale, MeijiShrineI18n> = {
  ja: jaData as MeijiShrineI18n,
  'zh-hant': zhHantData as MeijiShrineI18n,
  'zh-hans': zhHansData as MeijiShrineI18n,
  ko: koData as MeijiShrineI18n,
  es: esData as MeijiShrineI18n,
  th: thData as MeijiShrineI18n,
}

export function getMeijiShrineI18n(locale: Locale): MeijiShrineI18n {
  return DATA[locale]
}

export function localizeMeijiRelatedCard(base: Temple, locale: Locale): Temple {
  const card = DATA[locale].relatedCards?.[base.id]
  if (!card) return base
  return { ...base, name: card.name, summary: card.summary }
}

export function localizeMeijiTemple(base: Temple, locale: Locale): Temple {
  const d = DATA[locale]
  return {
    ...base,
    name: d.h1,
    shortName: d.shortName,
    location: d.locationLine,
    summary: d.summary,
    quickFacts: d.quickFacts,
    overview: d.overview,
    visit: {
      ...d.visit,
      entryType: 'free',
      ticketsUrl: MEIJI_SHRINE_TICKETS_URL,
    },
    etiquette: d.etiquette,
    gettingThere: d.gettingThere,
    bestTime: d.bestTime,
    notes: d.notes,
  }
}

export function meijiTourChromeFor(locale?: Locale): TourChrome {
  if (!locale) return DEFAULT_TOUR_CHROME
  const { chrome, tour } = DATA[locale]
  return {
    ...DEFAULT_TOUR_CHROME,
    prev: chrome.prev || DEFAULT_TOUR_CHROME.prev,
    next: chrome.next || DEFAULT_TOUR_CHROME.next,
    routeLabel: tour.routeLabel || chrome.route_label || DEFAULT_TOUR_CHROME.routeLabel,
    mapsCta: tour.mapsCta || chrome.maps_cta || DEFAULT_TOUR_CHROME.mapsCta,
    walkProgressAria: chrome.walk_progress_aria || DEFAULT_TOUR_CHROME.walkProgressAria,
    walkStopsAria: chrome.walk_stops_aria || DEFAULT_TOUR_CHROME.walkStopsAria,
    routeMapAria: chrome.route_map_aria || DEFAULT_TOUR_CHROME.routeMapAria,
    enlargePhoto: chrome.enlarge_photo_aria || DEFAULT_TOUR_CHROME.enlargePhoto,
    enlargedPhotoAria: chrome.enlarged_photo_aria || DEFAULT_TOUR_CHROME.enlargedPhotoAria,
    photoPrefix: chrome.photo_prefix || DEFAULT_TOUR_CHROME.photoPrefix,
    tapToEnlarge: chrome.tap_to_enlarge || DEFAULT_TOUR_CHROME.tapToEnlarge,
    close: chrome.close || DEFAULT_TOUR_CHROME.close,
    optional: chrome.optional || DEFAULT_TOUR_CHROME.optional,
    stopPattern: chrome.stop_pattern || DEFAULT_TOUR_CHROME.stopPattern,
    kindMustSee: chrome.must_see || chrome.kind_must_see || DEFAULT_TOUR_CHROME.kindMustSee,
    kindObject: chrome.object || chrome.kind_object || DEFAULT_TOUR_CHROME.kindObject,
    kindStory: chrome.traditional_story || chrome.kind_story || DEFAULT_TOUR_CHROME.kindStory,
    kindPractice: chrome.practice || chrome.kind_practice || DEFAULT_TOUR_CHROME.kindPractice,
    whatToLookFor: chrome.what_to_look_for || DEFAULT_TOUR_CHROME.whatToLookFor,
    showEveryReading: chrome.show_every_reading || DEFAULT_TOUR_CHROME.showEveryReading,
    endHeading:
      tour.endHeading && tour.endHeading !== tour.endCopy
        ? tour.endHeading
        : chrome.end_heading || chrome.end_of_the_walk || DEFAULT_TOUR_CHROME.endHeading,
    overview: chrome.chapter_overview || DEFAULT_TOUR_CHROME.overview,
    etiquette: chrome.chapter_etiquette || DEFAULT_TOUR_CHROME.etiquette,
    gettingThere: chrome.chapter_getting_there || DEFAULT_TOUR_CHROME.gettingThere,
  }
}

const CHAPTER_CHROME: Record<TempleChapter, string> = {
  overview: 'chapter_overview',
  visit: 'chapter_visit',
  etiquette: 'chapter_etiquette',
  'getting-there': 'chapter_getting_there',
  'best-time': 'chapter_best_time',
  notes: 'chapter_notes',
}

export function meijiChapterLabelFor(id: TempleChapter, locale?: Locale): string {
  const fallback: Record<TempleChapter, string> = {
    overview: 'Overview',
    visit: 'Visit',
    etiquette: 'Etiquette',
    'getting-there': 'Getting there',
    'best-time': 'Best time',
    notes: 'Notes',
  }
  if (!locale) return fallback[id]
  return DATA[locale].chrome[CHAPTER_CHROME[id]] || fallback[id]
}

export function meijiI18nPathnames(): string[] {
  const chapters: TempleChapter[] = ['visit', 'etiquette', 'getting-there', 'best-time', 'notes']
  const out: string[] = []
  for (const locale of LOCALES) {
    out.push(`/${locale}/temple/meiji-shrine/`)
    for (const chapter of chapters) out.push(`/${locale}/temple/meiji-shrine/${chapter}/`)
    out.push(`/${locale}/temple/meiji-shrine/tour/`)
  }
  return out
}

export type { TempleVisit, TourStop }
