import { build } from 'esbuild'
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises'

await rm('dist', { recursive: true, force: true })
await mkdir('dist/assets', { recursive: true })

await build({
  entryPoints: ['src/main.jsx'],
  bundle: true,
  minify: true,
  sourcemap: true,
  format: 'esm',
  outdir: 'dist/assets',
  entryNames: 'app',
  loader: { '.jsx': 'jsx', '.json': 'json' },
})

const html = await readFile('index.html', 'utf8')
const productionHtml = html
  .replace('/src/main.jsx', '/assets/app.js')
  .replace('</head>', '    <link rel="stylesheet" href="/assets/app.css" />\n  </head>')
  .replace('<link rel="icon" type="image/svg+xml" href="/vite.svg" />', '')
await writeFile('dist/index.html', productionHtml)
await cp('public', 'dist', { recursive: true })
