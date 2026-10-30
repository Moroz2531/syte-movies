import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    allowedHosts: ['web'],
    watch: {
      usePolling: true,
      interval: 200,
    },
    proxy: {
      '/api/Valera': {
        target: 'http://server:5092',
      }
    }
  },
})
