/// <reference types="vitest/config" />
import fs from 'node:fs'
import path from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { buscarEntradas } from './entradas.ts'

const WEB = import.meta.dirname
const SITIO = path.resolve(WEB, '..')

const TIPOS: Record<string, string> = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.mp3': 'audio/mpeg',
  '.mp4': 'video/mp4',
  '.pdf': 'application/pdf',
  '.woff2': 'font/woff2',
  '.glb': 'model/gltf-binary',
}

/**
 * Solo en desarrollo: sirve las imágenes y archivos del sitio viejo
 * (images/, favicon, fotos dentro de page/...) para que las páginas en
 * React puedan usar las mismas rutas que en producción.
 * En el build no hace falta: deploy/build.sh ya copia el sitio viejo.
 */
function archivosDelSitio(): Plugin {
  return {
    name: 'archivos-del-sitio',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = decodeURIComponent((req.url ?? '').split('?')[0])
        const tipo = TIPOS[path.extname(url).toLowerCase()]
        if (!tipo) return next()
        if (fs.existsSync(path.join(WEB, url))) return next()
        const archivo = path.join(SITIO, url)
        if (!archivo.startsWith(SITIO + path.sep) || !fs.existsSync(archivo)) {
          return next()
        }
        res.setHeader('Content-Type', tipo)
        fs.createReadStream(archivo).pipe(res)
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), archivosDelSitio()],
  resolve: {
    alias: {
      '@': path.resolve(WEB, './src'),
    },
  },
  publicDir: false,
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    // Carpeta propia para no chocar con nada del sitio viejo.
    assetsDir: 'assets-react',
    rollupOptions: {
      input: buscarEntradas(WEB),
    },
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts', '*.test.ts'],
  },
})
