// Genera el HTML final de cada idioma para que se lea sin esperar a JavaScript
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { contents, render } from '../dist-ssr/entry-server.js'

const site = (process.env.SITE_URL || 'https://josemoran.pages.dev').replace(/\/$/, '')
const paths = { es: '/', en: '/en/' }
const template = await readFile('dist/index.html', 'utf8')
const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')

for (const [lang, path] of Object.entries(paths)) {
  const { title, description } = contents[lang].meta
  const head = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}">`,
    `<link rel="canonical" href="${site}${path}">`,
    ...Object.entries(paths).map(([code, href]) => `<link rel="alternate" hreflang="${code}" href="${site}${href}">`),
    '<meta property="og:type" content="profile">',
    `<meta property="og:title" content="${escape(title)}">`,
    `<meta property="og:description" content="${escape(description)}">`,
    `<meta property="og:url" content="${site}${path}">`,
    `<meta property="og:locale" content="${lang === 'es' ? 'es_MX' : 'en_US'}">`,
    `<meta property="og:image" content="${site}/og-${lang}.png">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    '<meta name="twitter:card" content="summary_large_image">'
  ].join('\n    ')

  const appHtml = await render(lang)
  const html = template
    .replace('<html lang="es">', `<html lang="${lang}">`)
    .replace('<!--head-->', () => head)
    .replace('<!--app-->', () => appHtml)

  await mkdir(`dist${path}`, { recursive: true })
  await writeFile(`dist${path}index.html`, html)
}

await rm('dist-ssr', { recursive: true })
