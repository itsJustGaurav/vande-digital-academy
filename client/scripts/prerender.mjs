import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'
import { courses } from '../src/data/siteData.js'
import { getCanonicalUrl } from '../src/data/seo.js'

const clientRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const distRoot = path.join(clientRoot, 'dist')
const routes = [
  '/',
  '/courses',
  ...courses.map((course) => `/courses/${course.slug}`),
  '/student-work',
  '/learning-experience',
  '/about',
  '/blog',
  '/contact',
  '/workshop',
]
const vite = await createServer({
  configFile: path.join(clientRoot, 'vite.config.js'),
  root: clientRoot,
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
  ssr: { noExternal: ['react-helmet-async'] },
})

try {
  const { render } = await vite.ssrLoadModule('/src/ssr.jsx')
  const template = await readFile(path.join(distRoot, 'index.html'), 'utf8')
  if (!template.includes('<!-- SEO_META_START -->') || !template.includes('<!-- SEO_META_END -->')) {
    throw new Error('SEO metadata markers are missing from client/index.html')
  }

  async function renderPage(route) {
    const { markup, helmet } = render(route)
    const head = [
      helmet.title.toString(),
      helmet.meta.toString(),
      helmet.link.toString(),
      helmet.script.toString(),
    ].filter(Boolean).join('\n')
    if (!head || !markup) throw new Error(`Could not prerender route: ${route}`)

    return template
      .replace(/<!-- SEO_META_START -->[\s\S]*?<!-- SEO_META_END -->/, head)
      .replace('<div id="root"></div>', `<div id="root">${markup}</div>`)
  }

  for (const route of routes) {
    const outputPath = route === '/'
      ? path.join(distRoot, 'index.html')
      : path.join(distRoot, route.slice(1), 'index.html')
    await mkdir(path.dirname(outputPath), { recursive: true })
    await writeFile(outputPath, await renderPage(route))
  }

  await writeFile(path.join(distRoot, '404.html'), await renderPage('/__prerender_not_found__'))

  const sitemapEntries = routes.map((route) => `  <url><loc>${getCanonicalUrl(route)}</loc></url>`).join('\n')
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    sitemapEntries,
    '</urlset>',
    '',
  ].join('\n')
  await writeFile(path.join(distRoot, 'sitemap.xml'), sitemap)
  console.info(`Prerendered ${routes.length} pages and generated sitemap.xml`)
} finally {
  await vite.close()
}
