import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// "/api/..." is forwarded to the FastAPI backend, so the browser never needs CORS
const proxy = {
  '/api': {
    target: process.env.API_URL ?? 'http://127.0.0.1:8000',
    changeOrigin: true,
    rewrite: (path: string) => path.replace(/^\/api/, ''),
  },
}

export default defineConfig({
  plugins: [react()],
  server: { port: 5173, proxy },
  preview: { port: 4173, proxy },
})
