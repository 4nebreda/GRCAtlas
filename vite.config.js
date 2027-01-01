import process from 'node:process'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd())
  const privacyReady = Boolean(env.VITE_PRIVACY_NAME?.trim() && env.VITE_PRIVACY_EMAIL?.trim())

  return {
    plugins: [react()],
    base: '/GRCAtlas/',
    define: { 'import.meta.env.PRIVACY_READY': JSON.stringify(privacyReady) },
    build: {
      rolldownOptions: {
        input: ['index.html', 'privacidad.html', 'gracias.html'],
      },
    },
  }
})
