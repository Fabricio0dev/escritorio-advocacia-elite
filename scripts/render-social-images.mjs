/**
 * Gera public/og-image.png (1200×630) e public/apple-touch-icon.png (180×180)
 * a partir de HTML com as fontes do projeto, usando o Chrome/Edge já instalado
 * em modo headless. Nenhum download é feito.
 *
 * Uso:  npm run assets:social
 * Opcional: BROWSER_PATH="caminho/do/navegador" npm run assets:social
 *
 * Os textos são lidos de src/config/firmData.ts (nome e descritor). Ao alterar a identidade,
 * rode o comando novamente.
 */
import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = resolve(import.meta.dirname, '..')

const firmSource = readFileSync(join(root, 'src/config/firmData.ts'), 'utf8')
const firmName = firmSource.match(/const FIRM_NAME = '([^']+)'/)?.[1] ?? 'Escritório'

const font = (pkg, file) =>
  readFileSync(join(root, 'node_modules/@fontsource-variable', pkg, 'files', file)).toString('base64')

const fonts = `
@font-face { font-family: 'Cormorant'; font-weight: 300 700; font-style: normal; src: url(data:font/woff2;base64,${font('cormorant-garamond', 'cormorant-garamond-latin-wght-normal.woff2')}) format('woff2'); }
@font-face { font-family: 'Cormorant'; font-weight: 300 700; font-style: italic; src: url(data:font/woff2;base64,${font('cormorant-garamond', 'cormorant-garamond-latin-wght-italic.woff2')}) format('woff2'); }
@font-face { font-family: 'Mono'; font-weight: 100 800; src: url(data:font/woff2;base64,${font('jetbrains-mono', 'jetbrains-mono-latin-wght-normal.woff2')}) format('woff2'); }
`

const monogram = (size, stroke = 1.2) => `
<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" stroke="#C6A87C" stroke-linecap="square">
  <circle cx="32" cy="32" r="30" stroke-width="${stroke}" vector-effect="non-scaling-stroke"/>
  <circle cx="32" cy="32" r="26.5" stroke-width="${stroke}" stroke-opacity="0.35" vector-effect="non-scaling-stroke"/>
  <polyline points="14,20 24,44 34,20" stroke-width="${stroke}" vector-effect="non-scaling-stroke"/>
  <polyline points="30,44 40,20 50,44" stroke-width="${stroke}" vector-effect="non-scaling-stroke"/>
  <line x1="33.75" y1="35" x2="46.25" y2="35" stroke-width="${stroke}" vector-effect="non-scaling-stroke"/>
</svg>`

const ogHtml = `<!doctype html><html><head><meta charset="utf-8"><style>
${fonts}
* { margin: 0; box-sizing: border-box; }
html, body { width: 1200px; height: 630px; overflow: hidden; background: #080A0F; }
.stage { position: relative; width: 1200px; height: 630px; overflow: hidden;
  background:
    radial-gradient(circle at 88% 8%, rgba(198,168,124,0.20), transparent 45%),
    radial-gradient(circle at 0% 100%, rgba(56,72,102,0.25), transparent 50%), #080A0F; }
.grid { position: absolute; inset: 0;
  background-image: linear-gradient(to right, rgba(198,168,124,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(198,168,124,0.07) 1px, transparent 1px);
  background-size: 70px 70px; -webkit-mask-image: radial-gradient(ellipse 80% 80% at 40% 50%, #000 30%, transparent 100%); }
.arch { position: absolute; right: -40px; bottom: -10px; width: 520px; height: 600px; }
.content { position: absolute; left: 84px; top: 84px; right: 480px; bottom: 72px; display: flex; flex-direction: column; }
.eyebrow { margin-top: 36px; font-family: 'Mono'; font-size: 15px; letter-spacing: 0.32em; text-transform: uppercase; color: #C6A87C; display: flex; align-items: center; gap: 18px; }
.eyebrow::before { content: ''; width: 46px; height: 1px; background: #C6A87C; }
h1 { margin-top: 22px; font-family: 'Cormorant'; font-weight: 500; font-size: 86px; line-height: 0.98; letter-spacing: -0.015em; color: #F8F6F1; }
p { margin-top: auto; font-family: 'Cormorant'; font-style: italic; font-size: 34px; line-height: 1.25; color: rgba(248,246,241,0.82); max-width: 640px; }
p em { color: #DEC39B; }
.rule { position: absolute; left: 84px; right: 84px; bottom: 44px; height: 1px; background: linear-gradient(to right, rgba(198,168,124,0.6), rgba(198,168,124,0.05)); }
</style></head><body><div class="stage">
<div class="grid"></div>
<svg class="arch" viewBox="0 0 560 720" fill="none" stroke="#C6A87C">
  <path d="M20 720 V318 A260 260 0 0 1 540 318 V720" stroke-opacity="0.22"/>
  <path d="M60 720 V326 A220 220 0 0 1 500 326 V720" stroke-opacity="0.32"/>
  <path d="M130 720 V370 A150 150 0 0 1 430 370 V720" stroke-opacity="0.8"/>
  <path d="M152 720 V374 A128 128 0 0 1 408 374 V720" stroke-opacity="0.3"/>
  <circle cx="280" cy="318" r="34" stroke-opacity="0.7"/>
  <circle cx="280" cy="318" r="22" stroke-opacity="0.3"/>
  <line x1="130" y1="440" x2="430" y2="440" stroke-opacity="0.4"/>
  <line x1="196" y1="440" x2="196" y2="720" stroke-opacity="0.24"/><line x1="238" y1="440" x2="238" y2="720" stroke-opacity="0.24"/>
  <line x1="322" y1="440" x2="322" y2="720" stroke-opacity="0.24"/><line x1="364" y1="440" x2="364" y2="720" stroke-opacity="0.24"/>
</svg>
<div class="content">
  ${monogram(84, 1.4)}
  <div class="eyebrow">Advocacia Estratégica</div>
  <h1>${firmName.replace('&', '<span style="font-style:italic;color:#C6A87C">&amp;</span>')}</h1>
  <p>Estratégia jurídica para decisões<br />que <em>definem</em> o futuro.</p>
</div>
<div class="rule"></div>
</div></body></html>`

const iconHtml = `<!doctype html><html><head><meta charset="utf-8"><style>
* { margin: 0; } html, body { width: 180px; height: 180px; overflow: hidden; background: #080A0F; }
.stage { width: 180px; height: 180px; display: flex; align-items: center; justify-content: center;
  background: radial-gradient(circle at 70% 20%, rgba(198,168,124,0.22), transparent 60%), #080A0F; }
</style></head><body><div class="stage">${monogram(132, 2.6)}</div></body></html>`

function findBrowser() {
  const candidates = [
    process.env.BROWSER_PATH,
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/usr/bin/microsoft-edge',
  ].filter(Boolean)
  const found = candidates.find((path) => existsSync(path))
  if (!found) throw new Error('Nenhum Chrome/Edge encontrado. Defina BROWSER_PATH.')
  return found
}

const browser = findBrowser()
const work = mkdtempSync(join(tmpdir(), 'va-social-'))

function render(html, width, height, output) {
  const file = join(work, `${width}x${height}.html`)
  writeFileSync(file, html)
  execFileSync(
    browser,
    [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--no-first-run',
      '--no-default-browser-check',
      '--force-device-scale-factor=1',
      `--user-data-dir=${join(work, 'profile')}`,
      `--window-size=${width},${height}`,
      '--virtual-time-budget=3000',
      `--screenshot=${output}`,
      pathToFileURL(file).href,
    ],
    { stdio: 'ignore', timeout: 60_000 },
  )
  console.log(`✓ ${output}`)
}

try {
  render(ogHtml, 1200, 630, join(root, 'public/og-image.png'))
  render(iconHtml, 180, 180, join(root, 'public/apple-touch-icon.png'))
} finally {
  rmSync(work, { recursive: true, force: true })
}
