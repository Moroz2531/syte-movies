import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  devtools: {
    apply: 'serve',
  },
  plugins: [tailwindcss(), react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  server: {
    proxy: {
      '/api': {
        target: process.env.VITE_PROXY_TARGET || 'http://server:5092',
        changeOrigin: true,
      }
    }
  }
})
