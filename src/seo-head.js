// Metadatos de cada página. Los usan el build (prerender) y `npm run dev`.
import { contactEmail, faqs as homeFaqs, plans, seo } from './data/site.js'
import { legalPages } from './data/legal.js'
import { guides } from './data/guides.js'
import { resources } from './data/resources.js'

const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const ogImageAlt = 'VetApp — Software de gestión veterinaria en Perú'

function organization(site) {
  return {
    '@type': 'Organization',
    ...(site && {
      '@id': `${site}/#organization`,
      url: `${site}/`,
      logo: `${site}/icon-192.png`,
    }),
    name: 'VetApp',
    alternateName: ['VetApp Perú', 'vetapp.pe'],
    email: contactEmail,
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'PE',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+51982738210',
      email: contactEmail,
      contactType: 'sales',
      areaServed: 'PE',
      availableLanguage: 'es',
    },
  }
}

function software(site) {
  const prices = plans.map((p) => p.price)
  return {
    '@type': 'SoftwareApplication',
    ...(site && { '@id': `${site}/#software`, url: `${site}/`, image: `${site}/og.png` }),
    name: 'VetApp',
    alternateName: 'VetApp Sistema de Gestión Veterinaria',
    description: seo.description,
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'Veterinary Practice Management Software',
    operatingSystem: 'Web',
    inLanguage: 'es-PE',
    featureList: [
      'Historia clínica veterinaria y agenda médica',
      'Turnos e historial de peluquería canina',
      'Punto de venta e inventario con código de barras',
      'Caja diaria con cuadre en Excel',
      'Facturación electrónica SUNAT (boletas, facturas y notas de crédito)',
      'Gestión de varias sedes y permisos por rol',
    ],
    publisher: site ? { '@id': `${site}/#organization` } : organization(site),
    offers: {
      '@type': 'AggregateOffer',
      lowPrice: String(Math.min(...prices)),
      highPrice: String(Math.max(...prices)),
      priceCurrency: 'PEN',
      offerCount: plans.length,
      offers: plans.map((p) => ({
        '@type': 'Offer',
        name: p.name,
        price: String(p.price),
        priceCurrency: 'PEN',
        availability: 'https://schema.org/InStock',
        ...(site && { url: `${site}/#planes` }),
        description: `${p.for} Precio mensual por sede.`,
      })),
    },
  }
}

function faqPage(items, id) {
  if (!items?.length) return null
  return {
    '@type': 'FAQPage',
    ...(id && { '@id': id }),
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a,
      },
    })),
  }
}

function graph(path, page, site) {
  if (path === '/') {
    const website = site && {
      '@type': 'WebSite',
      '@id': `${site}/#website`,
      url: `${site}/`,
      name: 'VetApp',
      alternateName: 'VetApp Perú',
      inLanguage: 'es-PE',
      publisher: { '@id': `${site}/#organization` },
    }
    return [
      site && organization(site),
      website,
      software(site),
      faqPage(homeFaqs, site && `${site}/#faq`),
    ].filter(Boolean)
  }
  return [
    site && organization(site),
    {
      '@type': 'WebPage',
      ...(site && {
        '@id': `${site}${path}`,
        url: `${site}${path}`,
        isPartOf: { '@id': `${site}/#website` },
      }),
      name: page.title,
      description: page.description,
      inLanguage: 'es-PE',
      publisher: site ? { '@id': `${site}/#organization` } : organization(site),
    },
    site && {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${site}/` },
        { '@type': 'ListItem', position: 2, name: page.name ?? page.title, item: `${site}${path}` },
      ],
    },
    faqPage(page.faqs, site && `${site}${path}#faq`),
  ].filter(Boolean)
}

export function seoHead(path, site) {
  const page = [...guides, ...resources, ...legalPages].find((p) => p.path === path)
  const isHome = !page
  const url = isHome ? '/' : path
  const title = isHome ? seo.title : page.title
  const fullTitle = isHome || title.includes('VetApp') ? title : `${title} | VetApp`
  const description = isHome ? seo.description : page.description
  const jsonLd = { '@context': 'https://schema.org', '@graph': graph(url, page, site) }

  return [
    `<title>${escape(fullTitle)}</title>`,
    `<meta name="description" content="${escape(description)}">`,
    '<meta property="og:type" content="website">',
    '<meta property="og:locale" content="es_PE">',
    '<meta property="og:site_name" content="VetApp">',
    `<meta property="og:title" content="${escape(fullTitle)}">`,
    `<meta property="og:description" content="${escape(description)}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${escape(fullTitle)}">`,
    `<meta name="twitter:description" content="${escape(description)}">`,
    ...(site
      ? [
          `<link rel="canonical" href="${site}${url}">`,
          `<meta property="og:url" content="${site}${url}">`,
          `<meta property="og:image" content="${site}/og.png">`,
          '<meta property="og:image:width" content="1200">',
          '<meta property="og:image:height" content="630">',
          `<meta property="og:image:alt" content="${ogImageAlt}">`,
          `<meta name="twitter:image" content="${site}/og.png">`,
          `<meta name="twitter:image:alt" content="${ogImageAlt}">`,
        ]
      : []),
    `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ')
}
