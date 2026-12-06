import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { seoPlugin } from './build/seo-plugin.ts'
import { firmData } from './src/config/firmData.ts'

/**
 * Variáveis de build (opcionais):
 *  - BASE_PATH: caminho-base do site. Ex.: "/escritorio-advocacia-elite/" no GitHub Pages
 *               de projeto, ou "/" em domínio próprio. Padrão: "/".
 *  - SITE_URL:  URL pública absoluta, usada em canonical, Open Graph, sitemap e robots.
 *               Padrão: `firmData.seo.siteUrl` ou o endereço local de preview.
 * No GitHub Actions ambas são definidas automaticamente (ver .github/workflows/deploy.yml).
 */
const normalizeBase = (value: string | undefined) => {
  if (!value || value.trim() === '') return '/'
  let base = value.trim()
  if (!base.startsWith('/')) base = `/${base}`
  if (!base.endsWith('/')) base = `${base}/`
  return base
}

const base = normalizeBase(process.env.BASE_PATH)
const siteUrl = process.env.SITE_URL || firmData.seo.siteUrl || `http://localhost:4173${base}`
const page = (path: string) => fileURLToPath(new URL(path, import.meta.url))

export default defineConfig({
  base,
  plugins: [react(), tailwindcss(), seoPlugin({ siteUrl })],
  build: {
    target: 'es2022',
    rolldownOptions: {
      input: {
        main: page('./index.html'),
        privacy: page('./politica-de-privacidade/index.html'),
        notFound: page('./404.html'),
      },
    },
  },
  preview: {
    port: 4173,
  },
})
