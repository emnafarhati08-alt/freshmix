import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    // Proxy : quand React demande "/api/...", Vite transmet la demande
    // au back-end Express (port 5000). Pour le navigateur, tout vient
    // de la même adresse, donc pas d'erreur CORS.
    proxy: {
      '/api': 'http://localhost:5000',
    },
  },
})
