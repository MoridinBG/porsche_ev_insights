import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // base: '/porsche_ev_insights/', // Only needed for GitHub Pages - Vercel uses root
  build: {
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
