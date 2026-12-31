// npm run build: packs src into night.js, then stamps both the page and the game with the contents of what they load.
import { build } from 'esbuild'
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
const hash = list => { const h = createHash('sha256'); for (const f of list) h.update(f).update(readFileSync(f)); return h.digest('hex').slice(0, 10) }
const assets = readdirSync('assets', { recursive: true, withFileTypes: true }).filter(f => f.isFile()).map(f => `${f.parentPath.replaceAll('\\', '/')}/${f.name}`).sort(), files = hash(assets)
const r = await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'iife', target: ['es2021', 'safari15'], outfile: 'night.js', define: { RELEASE: JSON.stringify(files) } })
if (r.errors.length) process.exit(1)
const game = hash(['night.js']), page = readFileSync('index.html', 'utf8')
const next = page.replace(/<script src="night\.js[^"]*">/, `<script src="night.js?v=${game}">`).replace(/href="assets\/bunk\.bin\.gz[^"]*"/, `href="assets/bunk.bin.gz?v=${files}"`)
if (!next.includes('night.js?v=' + game) || !next.includes('gz?v=' + files)) throw Error('index.html could not be stamped')
if (next !== page) writeFileSync('index.html', next); console.log('night.js', game, 'files', files)
