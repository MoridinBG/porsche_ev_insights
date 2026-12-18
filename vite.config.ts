import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Tests expect local times with an offset that is not zero
if (process.env.VITEST) process.env.TZ = 'Europe/Sofia'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // base: '/porsche_ev_insights/', // Only needed for GitHub Pages - Vercel uses root
  test: { setupFiles: 'tests/support/setup.ts', restoreMocks: true, unstubGlobals: true, silent: 'passed-only' },
  build: {
    // The chart library with its dependencies is one chunk of about 500 kB (140 kB compressed). Split further, its modules run out of order
    chunkSizeWarningLimit: 600,
    rolldownOptions: {
      output: {
        // Libraries and texts change rarely, so browsers can keep them when the app changes
        codeSplitting: {
          groups: [
            { name: 'react', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/, priority: 2 },
            { name: 'zip', test: /node_modules[\\/](jszip|pako)[\\/]/, priority: 2 },
            { name: 'libraries', test: /node_modules/, priority: 1 },
            { name: 'texts', test: /i18n[\\/]translations/ }
          ]
        }
      }
    }
  }
})
