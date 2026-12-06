import type { Plugin } from 'vite'
import { firmData, isFilled } from '../src/config/firmData.ts'

interface SeoOptions {
  /** URL pública absoluta do site (com barra final). */
  siteUrl: string
}

interface PageMeta {
  title: string
  description: string
  path: string
  indexable: boolean
}

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const PAGES: Record<string, PageMeta> = {
  home: {
    title: firmData.seo.title,
    description: firmData.seo.description,
    path: '',
    indexable: true,
  },
  privacy: {
    title: `Política de Privacidade — ${firmData.name}`,
    description: `Como o site ${firmData.name} trata dados pessoais: navegação sem rastreamento, triagem sem armazenamento e direitos do titular.`,
    path: 'politica-de-privacidade/',
    indexable: true,
  },
  '404': {
    title: `Página não encontrada — ${firmData.name}`,
    description: firmData.seo.description,
    path: '404.html',
    indexable: false,
  },
}

/**
 * Gera metadados (title, description, canonical, Open Graph, Twitter), dados estruturados
 * verdadeiros, `robots.txt` e `sitemap.xml` a partir de `firmData.ts` e da URL pública.
 */
export function seoPlugin({ siteUrl }: SeoOptions): Plugin {
  const root = siteUrl.endsWith('/') ? siteUrl : `${siteUrl}/`
  const absolute = (path = '') => new URL(path, root).toString()

  /** Somente informações reais: o LegalService só é publicado quando a identidade não é demonstrativa. */
  const structuredData = () => {
    const graph: Record<string, unknown>[] = [
      {
        '@type': 'WebSite',
        name: firmData.fullName,
        url: root,
        inLanguage: 'pt-BR',
        description: firmData.seo.description,
      },
    ]

    if (!firmData.isDemo) {
      const { contact } = firmData
      const legal: Record<string, unknown> = {
        '@type': 'LegalService',
        name: firmData.name,
        url: root,
        description: firmData.description,
        image: absolute(firmData.seo.ogImage),
      }
      if (isFilled(contact.phone)) legal.telephone = contact.phone
      if (isFilled(contact.email)) legal.email = contact.email
      if (isFilled(contact.address.street) && isFilled(contact.address.city)) {
        legal.address = {
          '@type': 'PostalAddress',
          streetAddress: [contact.address.street, contact.address.complement].filter(isFilled).join(', '),
          addressLocality: contact.address.city,
          addressRegion: contact.address.state || undefined,
          postalCode: contact.address.zip || undefined,
          addressCountry: 'BR',
        }
      }
      const sameAs = firmData.social.map((social) => social.url).filter(isFilled)
      if (sameAs.length > 0) legal.sameAs = sameAs
      graph.push(legal)
    }

    const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')
    return `<script type="application/ld+json">${json}</script>`
  }

  const headFor = (key: string) => {
    const page = PAGES[key] ?? PAGES.home
    const url = absolute(page.path)
    const image = absolute(firmData.seo.ogImage)
    const tags = [
      `<title>${escapeHtml(page.title)}</title>`,
      `<meta name="description" content="${escapeHtml(page.description)}" />`,
      `<meta name="robots" content="${page.indexable ? 'index, follow' : 'noindex, follow'}" />`,
      page.indexable ? `<link rel="canonical" href="${url}" />` : '',
      `<meta name="theme-color" content="${firmData.seo.themeColor}" />`,
      key === 'home' ? `<meta name="keywords" content="${escapeHtml(firmData.seo.keywords.join(', '))}" />` : '',
      `<meta property="og:type" content="website" />`,
      `<meta property="og:locale" content="${firmData.seo.locale}" />`,
      `<meta property="og:site_name" content="${escapeHtml(firmData.fullName)}" />`,
      `<meta property="og:title" content="${escapeHtml(page.title)}" />`,
      `<meta property="og:description" content="${escapeHtml(page.description)}" />`,
      `<meta property="og:url" content="${url}" />`,
      `<meta property="og:image" content="${image}" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta property="og:image:alt" content="${escapeHtml(firmData.seo.ogImageAlt)}" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<meta name="twitter:title" content="${escapeHtml(page.title)}" />`,
      `<meta name="twitter:description" content="${escapeHtml(page.description)}" />`,
      `<meta name="twitter:image" content="${image}" />`,
      key === 'home' ? structuredData() : '',
    ]
    return tags.filter(Boolean).join('\n    ')
  }

  return {
    name: 'va-seo',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) => html.replace(/<!--\s*seo:([\w-]+)\s*-->/, (_match, key: string) => headFor(key)),
    },
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10)
      const urls = Object.values(PAGES).filter((page) => page.indexable)
      const sitemap = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...urls.map(
          (page) =>
            `  <url>\n    <loc>${absolute(page.path)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${page.path === '' ? '1.0' : '0.4'}</priority>\n  </url>`,
        ),
        '</urlset>',
        '',
      ].join('\n')
      const robots = `User-agent: *\nAllow: /\n\nSitemap: ${absolute('sitemap.xml')}\n`

      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap })
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots })
    },
  }
}
