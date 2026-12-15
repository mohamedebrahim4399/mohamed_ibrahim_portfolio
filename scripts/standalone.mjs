import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { extname } from 'node:path'
const mime = {
  '.woff2': 'font/woff2',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.pdf': 'application/pdf',
}
const uri = (p) =>
  'data:' + mime[extname(p)] + ';base64,' + readFileSync('dist' + p).toString('base64')
const images = readdirSync('dist/images').map((name) => '/images/' + name)
const pdfs = readdirSync('dist')
  .filter((n) => n.endsWith('.pdf'))
  .map((n) => '/' + n)
const assets = Object.fromEntries([...images, ...pdfs].map((p) => [p, uri(p)]))
let html = readFileSync('dist/index.html', 'utf8')
const bundle = readFileSync('dist' + html.match(/src="([^"]+\.js)"/)[1], 'utf8')
const css = readFileSync('dist' + html.match(/href="([^"]+\.css)"/)[1], 'utf8').replace(
  /url\(([^)]+\.woff2)\)/g,
  (_, url) => 'url(' + uri(url) + ')',
)
html = html
  .replace(/<script[^>]+src="[^"]+\.js"><\/script>/, '')
  .replace(/<link[^>]+href="[^"]+\.css">/, () => '<style>' + css + '</style>')

  .replace(
    '</body>',
    () =>
      '<script>window.portfolioAssets=' +
      JSON.stringify(assets) +
      '</script><script type="module">' +
      bundle.replaceAll('</script', '<\\/script') +
      '</script></body>',
  )
writeFileSync('dist/Mohamed_Ibrahim_Portfolio.html', html)
console.log('Standalone HTML includes ' + images.length + ' images and ' + pdfs.length + ' CV.')
