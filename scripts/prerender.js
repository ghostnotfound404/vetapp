import process from 'node:process'
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { loadEnv } from 'vite'
import * as app from '../dist-ssr/entry-server.js'
import { seoHead } from '../src/seo-head.js'

const { seo, plans, faqs, billingPrice, financeModules, phone, whatsapp, render } = app
const site = (loadEnv('production', process.cwd()).VITE_SITE_URL || '').replace(/\/$/, '')
const out = (file, body) => writeFileSync(`dist/${file}`, body)
const { legalPages, resources } = app
const guides = [...app.guides, ...resources]
const html = readFileSync('dist/index.html', 'utf8')
const page = (head, body) =>
  html
    .replace(/<!--seo-->[\s\S]*<!--\/seo-->/, () => head)
    .replace('<div id="app"></div>', () => `<div id="app">${body}</div>`)

const paths = ['/', ...[...guides, ...legalPages].map((p) => p.path)]

for (const path of paths) {
  mkdirSync(`dist${path}`, { recursive: true })
  out(`${path.slice(1)}index.html`, page(seoHead(path, site), await render(path)))
}

out(
  '404.html',
  page(
    '<title>Página no encontrada | VetApp</title>\n    <meta name="robots" content="noindex">',
    '<main style="padding:4rem 1.25rem;text-align:center"><h1>Página no encontrada</h1><p>La dirección no existe o cambió. Puedes seguir desde aquí:</p><nav aria-label="Ir a"><p><a href="/">Inicio</a> · <a href="/software-peluqueria-canina/">Peluquería canina</a> · <a href="/facturacion-electronica-veterinaria/">Facturación electrónica</a> · <a href="/historia-clinica-veterinaria/">Historia clínica</a></p></nav></main>',
  ).replace(/<script type="module"[^>]*><\/script>/, ''),
)

const yes = (v) => (v ? 'Sí' : 'No')
const pricing = `# Precios de VetApp (Perú)

Precios mensuales en soles, por sede.

| Plan | Precio | Usuarios | Clientes | Mascotas | Fotos y archivos | Historia clínica, exámenes y agenda médica | Finanzas |
|---|---|---|---|---|---|---|---|
${plans.map((p) => `| ${p.name} | S/ ${p.price} | ${p.users} | ${p.clients} | ${p.pets} | ${p.storage ?? 'No incluye'} | ${yes(p.clinical)} | ${yes(p.finance)} |`).join('\n')}

- Todos los planes incluyen punto de venta, inventario, caja diaria y soporte por WhatsApp.
- ¿Más de 8 usuarios o varias sedes? Escríbenos.
- Plan recomendado: Clínica Premium, con soporte prioritario por WhatsApp.
- En Clínica Premium puedes solicitar mejoras al sistema: cada una se evalúa y se cotiza aparte, y no se empieza sin tu aprobación.
- Facturación electrónica SUNAT: S/ ${billingPrice} al mes, aparte del plan.
- Finanzas (solo Premium): ${financeModules.join(', ')}.
- Contacto: ${phone} (${whatsapp()})
`
out('pricing.md', pricing)
out(
  'llms.txt',
  `# VetApp

> ${seo.description}

## Páginas
- [Inicio](${site}/): funciones, planes y preguntas frecuentes
- [Precios](${site}/pricing.md): planes, límites y facturación electrónica

${guides.map((g) => `- [${g.name}](${site}${g.path}): ${g.description}`).join('\n')}

## Preguntas frecuentes
${faqs.map((f) => `\n### ${f.q}\n${f.a}`).join('\n')}
`,
)
if (site) {
  const today = new Date().toISOString().slice(0, 10)
  const urls = paths
    .map((p) => `  <url><loc>${site}${p}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n')
  out(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  )
  out('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`)
} else {
  rmSync('dist/sitemap.xml', { force: true })
  console.warn(
    '\n⚠ Falta VITE_SITE_URL: no se generaron canonical, og:image ni sitemap.xml (ver .env.example).',
  )
}
if (!loadEnv('production', process.cwd()).VITE_LIBRO_URL) {
  console.warn('⚠ Falta VITE_LIBRO_URL: la web no enlaza un Libro de Reclamaciones.')
}
rmSync('dist-ssr', { recursive: true, force: true })
