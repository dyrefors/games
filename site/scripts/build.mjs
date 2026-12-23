/**
 * Builds the landing page and all games into dist/, ready to put on any static host.
 * All addresses are relative, so it also works in a subfolder such as name.github.io/games/.
 */
import { execFile } from 'node:child_process'
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { promisify } from 'node:util'
import { GAMES } from '../games.mjs'

const run = promisify(execFile)
const site = join(import.meta.dirname, '..')
const dist = join(site, 'dist')

rmSync(dist, { recursive: true, force: true })
mkdirSync(join(dist, 'fonts'), { recursive: true })

await Promise.all(GAMES.map(async ({ folder, slug, name, ownIcon }) => {
  const root = join(site, '..', folder)
  const out = join(dist, slug)
  const vite = join(root, 'node_modules', 'vite', 'bin', 'vite.js')
  await run(process.execPath, [vite, 'build', '--base', './', '--outDir', out, '--emptyOutDir'], { cwd: root })

  // A proper name on the tab, and the icon of the site for games that have none or a placeholder
  const page = join(out, 'index.html')
  const html = readFileSync(page, 'utf8')
    .replace(/<title>game\d+<\/title>/, `<title>${name}</title>`)
  const own = ownIcon ? html : html.replace(/href="[^"]*favicon\.svg"/, 'href="../favicon.svg"')
  writeFileSync(page, own)
  console.log(`${name.padEnd(14)} /${slug}/`)
}))

cpSync(join(site, 'src'), dist, { recursive: true })
const tiles = GAMES.map(({ slug, name, text, focus, color, ink }) => `<li>
          <a href="./${slug}/" style="--color: ${color}; --tag-ink: ${ink}; --focus: ${focus}">
            <span class="tag"><span class="name">${name}</span> <span class="text">${text}</span></span>
            <span class="picture"><img src="./images/${slug}.jpg" alt="" width="960" height="960" /></span>
          </a>
        </li>`)
const page = readFileSync(join(site, 'src', 'index.html'), 'utf8')
writeFileSync(join(dist, 'index.html'), page.replace('<!-- games -->', tiles.join('\n        ')))
const fonts = join(site, '..', 'game4', 'node_modules')
cpSync(join(fonts, '@fontsource/chango/files/chango-latin-400-normal.woff2'), join(dist, 'fonts/chango.woff2'))
cpSync(join(fonts, '@fontsource-variable/grandstander/files/grandstander-latin-wght-normal.woff2'), join(dist, 'fonts/grandstander.woff2'))
console.log('Done: dist/')
