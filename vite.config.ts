import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'
import fs from 'node:fs'
import path from 'node:path'

function singleFilePlugin(): Plugin {
  const logoPath = path.resolve(path.dirname(fileURLToPath(import.meta.url)), 'src/assets/logo.png')
  const logoDataUri = fs.existsSync(logoPath)
    ? `data:image/png;base64,${fs.readFileSync(logoPath).toString('base64')}`
    : ''

  return {
    name: 'single-file-bundle',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const htmlAsset = bundle['index.html']
      if (!htmlAsset || htmlAsset.type !== 'asset') return

      let html = typeof htmlAsset.source === 'string'
        ? htmlAsset.source
        : new TextDecoder().decode(htmlAsset.source)

      const toDelete: string[] = []

      // Inline favicon / apple-touch-icon logo
      if (logoDataUri) {
        html = html.replace(/href="\.?\/logo\.png"/g, () => `href="${logoDataUri}"`)
      }

      // Inline CSS stylesheets from bundle
      html = html.replace(
        /<link\b[^>]*rel="stylesheet"[^>]*href="([^"]+)"[^>]*\/?>/gi,
        (fullMatch, href: string) => {
          const normalized = href.replace(/^\.?\//, '')
          const asset = bundle[normalized]
          if (asset && asset.type === 'asset') {
            const css = typeof asset.source === 'string'
              ? asset.source
              : new TextDecoder().decode(asset.source)
            toDelete.push(normalized)
            return `<style>${css}</style>`
          }
          return fullMatch
        }
      )

      // Inline JS module scripts from bundle
      html = html.replace(
        /<script\b[^>]*type="module"[^>]*src="([^"]+)"[^>]*><\/script>/gi,
        (fullMatch, src: string) => {
          const normalized = src.replace(/^\.?\//, '')
          const chunk = bundle[normalized]
          if (chunk && chunk.type === 'chunk') {
            toDelete.push(normalized)
            const safeCode = chunk.code.replace(/<\/script/gi, '<\\/script')
            return `<script type="module">${safeCode}</script>`
          }
          return fullMatch
        }
      )

      // Also drop any modulepreload links pointing to inlined chunks
      html = html.replace(
        /<link\b[^>]*rel="modulepreload"[^>]*href="([^"]+)"[^>]*\/?>/gi,
        (fullMatch, href: string) => {
          const normalized = href.replace(/^\.?\//, '')
          if (toDelete.includes(normalized)) return ''
          return fullMatch
        }
      )

      htmlAsset.source = html

      for (const fileName of toDelete) {
        delete bundle[fileName]
      }
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  base: './',
  plugins: [react(), singleFilePlugin()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    assetsInlineLimit: 100_000_000,
    cssCodeSplit: false,
    copyPublicDir: false,
    emptyOutDir: true,
    rolldownOptions: {
      output: {
        codeSplitting: false,
      },
    },
  },
  server: {
    port: 5173,
    host: true,
  },
})
