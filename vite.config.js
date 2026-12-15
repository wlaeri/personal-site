import fs from 'node:fs/promises'
import path from 'node:path'
import { createServer, defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const ENTRY = '/src/entry-server.tsx'

/** @param {string} template @param {string} head @param {string} html */
function fill(template, head, html) {
  return template.replace('<!--app-head-->', head).replace('<!--app-html-->', html)
}

/**
 * Prerenders every route in src/entry-server.tsx to static HTML (no client JS).
 * Dev: renders on request. Build: writes one HTML file per route plus sitemap.xml.
 */
/** @returns {import('vite').Plugin} */
function prerender() {
  let outDir = 'dist'
  let root = process.cwd()
  return {
    name: 'prerender-pages',
    configResolved(config) {
      root = config.root
      outDir = path.resolve(config.root, config.build.outDir)
    },
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = (req.url ?? '/').split('?')[0]
        const isPage = !path.extname(url) && !url.startsWith('/@') && !url.startsWith('/src/')
        if (req.method !== 'GET' || !isPage) return next()
        try {
          const mod = (await server.ssrLoadModule(ENTRY))
          const route = mod.routes.find((r) => r.path === url) ?? mod.routes.find((r) => r.path === '/404')
          const template = await server.transformIndexHtml(
            url,
            await fs.readFile(path.join(root, 'index.html'), 'utf-8'),
          )
          const { head, html } = mod.render(route)
          res.statusCode = route.path === url ? 200 : 404
          res.setHeader('Content-Type', 'text/html')
          res.end(fill(template, head, html))
        } catch (e) {
          next(e)
        }
      })
    },
    async closeBundle() {
      if (this.meta.watchMode) return
      const server = await createServer({
        root,
        configFile: false,
        plugins: [react()],
        server: { middlewareMode: true, hmr: false },
        appType: 'custom',
        optimizeDeps: { noDiscovery: true, include: [] },
        logLevel: 'error',
      })
      try {
        const mod = (await server.ssrLoadModule(ENTRY))
        const template = await fs.readFile(path.join(outDir, 'index.html'), 'utf-8')
        for (const route of mod.routes) {
          const { head, html } = mod.render(route)
          await fs.writeFile(path.join(outDir, route.file), fill(template, head, html))
        }
        await fs.writeFile(path.join(outDir, 'sitemap.xml'), mod.sitemap())
      } finally {
        await server.close()
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), prerender()],
})
