import assert from 'node:assert/strict'
import { test } from 'node:test'
import React from 'react'
import { createJiti } from 'jiti'
import { readFileSync } from 'node:fs'
import { sitemapPathnames } from './prerender-html.mjs'

globalThis.React = React

const jiti = createJiti(import.meta.url, { jsx: true })
const { parsePath } = jiti('../src/lib/router.tsx')
const { render } = jiti('../src/entry-server.tsx')
const { tourStopImage } = jiti('../src/data/fushimiInariTour.ts')
const { WAT_ARUN_TOUR, WAT_ARUN_TOUR_ID, WAT_ARUN_MAPS_WALKING, WAT_ARUN_TOUR_STOP_IDS } = jiti(
  '../src/data/watArunTour.ts',
)

const LEAK = /Soft Soft|Soft-home|NO_CTA|consecrat|Khmer-style|last entry/i
const MAPS_HREF = WAT_ARUN_MAPS_WALKING.replace(/&/g, '&amp;')

test('wat-arun tour route is its own path and accepts both slash forms', () => {
  assert.deepEqual(parsePath('/temple/wat-arun/tour', {}), {
    name: 'temple-tour',
    id: 'wat-arun',
  })
  assert.deepEqual(parsePath('/temple/wat-arun/tour/', {}), {
    name: 'temple-tour',
    id: 'wat-arun',
  })
  assert.equal(parsePath('/temple/wat-arun', '').name, 'temple')
  assert.equal(parsePath('/temple/wat-arun/visit', '').chapter, 'visit')
})

test('wat-arun tour data is six stable stops with a Wikimedia photo and credit each', () => {
  assert.equal(WAT_ARUN_TOUR_ID, 'wat-arun')
  assert.deepEqual(
    WAT_ARUN_TOUR.stops.map((stop) => stop.id),
    [...WAT_ARUN_TOUR_STOP_IDS],
  )
  assert.equal(WAT_ARUN_TOUR.stops.length, 6)
  const indexes = WAT_ARUN_TOUR.stops.map((stop) => stop.index)
  assert.deepEqual(indexes, ['01', '02', '03', '04', '05', '06'])
  assert.equal(new Set(indexes).size, 6)
  for (const stop of WAT_ARUN_TOUR.stops) {
    assert.ok(stop.sentences.length >= 1, stop.id)
    assert.ok(stop.checkpoints.some((item) => item.kind === 'must-see'), stop.id)
    const image = tourStopImage(stop)
    assert.ok(image, stop.id)
    assert.match(image.src, /^https:\/\/thumb\.wikimedia\.org\//)
    assert.ok(image.credit && image.credit.length > 0, stop.id)
    assert.ok(image.alt && image.alt.length > 0, stop.id)
    const blob = [
      stop.plate,
      stop.caption,
      ...stop.sentences,
      ...stop.checkpoints.flatMap((item) => [item.title, ...item.sentences, ...(item.lookFor ?? [])]),
    ].join(' ')
    assert.doesNotMatch(blob, LEAK)
  }
})

test('wat-arun tour page renders step player, stop photos, Prev / count / Next only', () => {
  const { html, title } = render('/temple/wat-arun/tour/')
  assert.equal(render('/temple/wat-arun/tour').title, title)
  assert.match(title, /Wat Arun Walking Tour/)
  assert.match(html, /Wat Arun on foot/)
  assert.match(html, />Prev</)
  assert.match(html, />Next</)
  assert.match(html, /1 \/ 6/)
  assert.doesNotMatch(html, />Play</)
  assert.doesNotMatch(html, />Skip</)
  assert.doesNotMatch(html, /Play voice/)
  assert.match(html, /Stop 01/)
  for (const stop of WAT_ARUN_TOUR.stops) {
    const image = tourStopImage(stop)
    assert.ok(html.includes(image.src), stop.id)
    assert.ok(html.includes(image.credit), stop.id)
  }
  assert.ok(html.includes(MAPS_HREF) || html.includes(WAT_ARUN_MAPS_WALKING))
})

test('sitemap lists the Wat Arun tour with a trailing slash', () => {
  const xml = readFileSync(new URL('../public/sitemap.xml', import.meta.url), 'utf8')
  const paths = sitemapPathnames(xml)
  assert.ok(paths.includes('/temple/wat-arun/tour/'))
  assert.ok(!paths.includes('/temple/wat-arun/tour'))
})
