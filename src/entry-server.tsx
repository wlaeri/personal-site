// Build-time renderer: every page is prerendered to static HTML (no client JS shipped).
import type { ComponentType } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { Layout } from './components/Layout'
import { LINKS, SITE_URL } from './config'
import { Contact } from './pages/Contact'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { Roadmap } from './pages/Roadmap'

export type Route = {
  path: string
  /** Output file relative to dist/ */
  file: string
  title: string
  description: string
  Component: ComponentType
  indexable: boolean
  jsonLd?: object
}

const DEFAULT_DESCRIPTION =
  'William E. Laeri helps funded companies without a technical co-founder design the technology roadmap investors can diligence — then build the core platform.'

const PERSON_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Will Laeri',
  alternateName: 'William E. Laeri',
  jobTitle: 'Fractional CTO & Principal Software Architect',
  url: SITE_URL,
  image: `${SITE_URL}/og-image.jpg`,
  knowsAbout: ['Software architecture', 'AI-native systems', 'Technology roadmaps', 'Engineering leadership'],
  sameAs: [LINKS.linkedin, LINKS.github],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Jupiter',
    addressRegion: 'FL',
    addressCountry: 'US',
  },
}

export const routes: Route[] = [
  {
    path: '/',
    file: 'index.html',
    title: 'Will Laeri — Fractional CTO & Technology Roadmap for Funded Companies | Jupiter, FL',
    description: DEFAULT_DESCRIPTION,
    Component: Home,
    indexable: true,
    jsonLd: PERSON_SCHEMA,
  },
  {
    path: '/roadmap',
    file: 'roadmap.html',
    title: 'Raise-Ready Technology Roadmap | Will Laeri, Fractional CTO',
    description:
      'A fixed-fee, 2–3 week technology roadmap for funded companies: architecture, phased build plan, honest costs, hiring plan, and an investor-ready summary for your data room.',
    Component: Roadmap,
    indexable: true,
  },
  {
    path: '/contact',
    file: 'contact.html',
    title: 'Contact | Will Laeri, Fractional CTO',
    description:
      'Book a paid diagnostic or ask about a Raise-Ready Technology Roadmap. Tell me what the business does, what’s working, and what breaks in the next six months.',
    Component: Contact,
    indexable: true,
  },
  {
    path: '/404',
    file: '404.html',
    title: 'Page not found | Will Laeri',
    description: DEFAULT_DESCRIPTION,
    Component: NotFound,
    indexable: false,
  },
]

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function renderHead(route: Route): string {
  const canonical = route.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${route.path}`
  const image = `${SITE_URL}/og-image.jpg`
  const tags = [
    `<title>${esc(route.title)}</title>`,
    `<meta name="description" content="${esc(route.description)}" />`,
    route.indexable
      ? `<link rel="canonical" href="${canonical}" />`
      : `<meta name="robots" content="noindex" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Will Laeri" />`,
    `<meta property="og:title" content="${esc(route.title)}" />`,
    `<meta property="og:description" content="${esc(route.description)}" />`,
    route.indexable ? `<meta property="og:url" content="${canonical}" />` : '',
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="1200" />`,
    `<meta property="og:image:alt" content="Portrait of Will Laeri" />`,
    `<meta name="twitter:card" content="summary" />`,
    `<meta name="twitter:title" content="${esc(route.title)}" />`,
    `<meta name="twitter:description" content="${esc(route.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    route.jsonLd
      ? `<script type="application/ld+json">${JSON.stringify(route.jsonLd).replace(/</g, '\\u003c')}</script>`
      : '',
  ]
  return tags.filter(Boolean).join('\n    ')
}

export function render(route: Route): { head: string; html: string } {
  const { Component } = route
  const html = renderToStaticMarkup(
    <Layout current={route.path}>
      <Component />
    </Layout>,
  )
  return { head: renderHead(route), html }
}

export function sitemap(): string {
  const urls = routes
    .filter((r) => r.indexable)
    .map((r) => `  <url><loc>${r.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${r.path}`}</loc></url>`)
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
}
