import { fileURLToPath, URL } from 'node:url'

import process from 'node:process'
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import { seoHead } from './src/seo-head.js'

// En desarrollo inyecta los mismos metadatos que el build.
const devSeo = () => ({
  name: 'dev-seo',
  apply: 'serve',
  transformIndexHtml(html, { originalUrl = '/' }) {
    const path = `${originalUrl.split(/[?#]/)[0].replace(/(index\.html)?\/*$/, '')}/`
    const site = loadEnv('production', process.cwd()).VITE_SITE_URL || ''
    return html.replace(/<!--seo-->[\s\S]*<!--\/seo-->/, () => seoHead(path, site))
  },
})

// https://vite.dev/config/
export default defineConfig(({ isPreview }) => ({
  // La vista previa responde 404 en rutas que no existen, como debe hacer el servidor.
  appType: isPreview ? 'mpa' : 'spa',
  plugins: [vue(), vueDevTools(), devSeo()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
}))
