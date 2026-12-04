import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import React from 'react'
import { createJiti } from 'jiti'
import { applyShell, escapeHtml } from './prerender-html.mjs'

globalThis.React = React

const jiti = createJiti(import.meta.url, { jsx: true })
const { render } = jiti('../src/entry-server.tsx')

const packs = JSON.parse(
  readFileSync(new URL('../src/data/wat-arun-seo.json', import.meta.url), 'utf8'),
).packs

const SHELL = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="SanctaWay — visit guides for temples, churches, mosques, shrines, and sacred places worldwide. Hours, etiquette, how to get there." />
    <title>SanctaWay — Visit guides to the world's sacred places</title>
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>`

test('all 49 Wat Arun packs render exact title, description, and keywords', () => {
  assert.equal(packs.length, 49, 'should have 49 packs')
  const titles = new Set()
  const metas = new Set()
  for (const pack of packs) {
    const rendered = render(pack.path)
    assert.equal(rendered.title, pack.title, `${pack.path} title`)
    assert.equal(rendered.description, pack.meta, `${pack.path} description`)
    assert.deepEqual(rendered.keywords, pack.keywords, `${pack.path} keywords`)
    titles.add(pack.title)
    metas.add(pack.meta)
  }
  assert.equal(titles.size, 49)
  assert.equal(metas.size, 49)
})

test('applyShell emits exact escaped title, description, and keywords for all 7 packs', () => {
  for (const pack of packs) {
    const rendered = render(pack.path)
    const page = applyShell(SHELL, {
      html: rendered.html,
      title: rendered.title,
      description: rendered.description,
      keywords: rendered.keywords,
      canonical: `https://sanctaway.com${pack.path}`,
      lang: rendered.lang,
    })
    assert.ok(page.includes(`<title>${escapeHtml(pack.title)}</title>`), `${pack.path} title`)
    assert.ok(
      page.includes(`<meta name="description" content="${escapeHtml(pack.meta)}" />`),
      `${pack.path} description`,
    )
    assert.ok(
      page.includes(`<meta name="keywords" content="${escapeHtml(pack.keywords.join(', '))}" />`),
      `${pack.path} keywords`,
    )
  }
})

test('Walk href on Wat Arun overview keeps the trailing-slash tour path', () => {
  const overview = render('/temple/wat-arun').html
  assert.match(overview, /href="\/temple\/wat-arun\/tour\/"/)
  assert.equal(overview.match(/href="\/temple\/wat-arun\/tour\/"/g).length, 1)
  assert.doesNotMatch(overview, /href="\/temple\/wat-arun\/tour"/)
})

test('visit keeps 100 baht and 200 baht side by side and does not invent a last-entry time', () => {
  const visit = render('/temple/wat-arun/visit/').html
  assert.match(visit, /100 baht/)
  assert.match(visit, /200 baht/)
  assert.match(visit, /08:00–18:00/)
  assert.match(visit, /08:00–17:30/)
  assert.match(visit, /No official page publishes a last-entry time, so none is given here/)
  assert.doesNotMatch(visit, /last entry ~17:30/i)
  assert.doesNotMatch(visit, /last entry at /i)
  assert.doesNotMatch(visit, /OpeningHoursSpecification/)
})

test('getting-there prefers the 5 April 2024 Chao Phraya Express Boat notice', () => {
  const getting = render('/temple/wat-arun/getting-there/').html
  assert.match(getting, /5 April 2024/)
  assert.match(getting, /Tha Tien/)
  assert.match(getting, /05:00–19:00/)
  assert.match(getting, /Isaraphap/)
  assert.match(getting, /Sanam Chai/)
  assert.match(getting, /Rajsingkorn/)
  assert.doesNotMatch(getting, /อิสะราภาพ/)
})

test('Thai-national free admission is scoped, and ticketsUrl is omitted', () => {
  const overview = render('/temple/wat-arun/').html
  const visit = render('/temple/wat-arun/visit/').html
  assert.match(visit, /Thai nationals/)
  assert.doesNotMatch(overview, /tourismthailand\.org\/Attraction\/phraprang-wat-arun/)
  assert.doesNotMatch(visit, /tourismthailand\.org\/Attraction\/phraprang-wat-arun/)
  assert.doesNotMatch(overview, /ticketsUrl/)
  assert.doesNotMatch(visit, /ticketsUrl/)
  assert.doesNotMatch(overview, /klook|getyourguide|viator/i)
  assert.doesNotMatch(visit, /klook|getyourguide|viator/i)
})

test('Non-Wat Arun pages do not get Wat Arun keywords', () => {
  const istiqlal = render('/temple/istiqlal-mosque/')
  assert.ok(istiqlal.keywords && istiqlal.keywords.length > 0)
  assert.ok(!istiqlal.keywords.some((k) => /Wat Arun|Temple of Dawn|Tossakan/.test(k)))
})
