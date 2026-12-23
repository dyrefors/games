/** Shows dist/ the way a static host would: http://localhost:5170 */
import { createReadStream, existsSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, normalize } from 'node:path'

const dist = join(import.meta.dirname, '..', 'dist')
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.woff': 'font/woff', '.woff2': 'font/woff2',
}

createServer((request, response) => {
  const path = decodeURIComponent(new URL(request.url, 'http://x').pathname)
  let file = join(dist, normalize(path))
  if (!file.startsWith(dist) || !existsSync(file)) return response.writeHead(404).end('Not found')
  if (statSync(file).isDirectory()) {
    if (!path.endsWith('/')) return response.writeHead(301, { location: `${path}/` }).end()
    file = join(file, 'index.html')
    if (!existsSync(file)) return response.writeHead(404).end('Not found')
  }
  response.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' })
  createReadStream(file).pipe(response)
}).listen(5170, '127.0.0.1', () => console.log('http://localhost:5170'))
