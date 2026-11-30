import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
const SITE = 'https://travelgroups.tours'
const { render, routes, getMeta, fullTitle } = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')))
const tpl = fs.readFileSync('dist/index.html', 'utf8')
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
for (const r of routes) {
  const m = getMeta(r), url = SITE + (r === '/' ? '/' : r), title = esc(fullTitle(r)), desc = esc(m.desc)
  let html = tpl.replace('<div id="root"></div>', `<div id="root">${render(r)}</div>`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${desc}"/>`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}"/>`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${title}"/>`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${desc}"/>`)
  if (m.noindex) html = html.replace('</head>', '<meta name="robots" content="noindex"/></head>')
  const out = r === '/' ? 'dist/index.html' : `dist${r}/index.html`
  fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, html)
}
const urls = routes.filter(r => !getMeta(r).noindex)
fs.writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(r => `<url><loc>${SITE}${r === '/' ? '/' : r}</loc></url>`).join('\n')}\n</urlset>\n`)
fs.rmSync('dist-ssr', { recursive: true, force: true })
console.log(`Prerendered ${routes.length} pages`)
