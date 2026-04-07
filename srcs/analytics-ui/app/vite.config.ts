import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const hmrClientPort = process.env.VITE_HMR_CLIENT_PORT
  ? Number(process.env.VITE_HMR_CLIENT_PORT)
  : undefined

// https://vite.dev/config/
export default defineConfig({
  base: '/analytics/',
  plugins: [react()],
  server: {
    hmr: {
      path: '/analytics-hmr',
      ...(hmrClientPort ? { clientPort: hmrClientPort } : {}),
    },
  },
})
