import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'serve-static-pages',
      configureServer(server) {
        const staticPrefixes = ['/blog', '/privacy', '/terms', '/delete-account']
        server.middlewares.use((req, res, next) => {
          if (!staticPrefixes.some((p) => req.url?.startsWith(p))) return next()
          const url = req.url.split('?')[0]
          const file = url.endsWith('/') ? url + 'index.html' : url
          const filePath = path.join(process.cwd(), 'public', file)
          if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
            const ext = path.extname(filePath).slice(1)
            const mime = { html: 'text/html', css: 'text/css', js: 'application/javascript' }
            res.setHeader('Content-Type', (mime[ext] ?? 'text/plain') + '; charset=utf-8')
            res.end(fs.readFileSync(filePath))
            return
          }
          next()
        })
      },
    },
  ],
})
