import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],

  // GitHub Pages repository path
  base: '/tamiru-portfol/',

  build: {
    chunkSizeWarningLimit: 1500
  }
})
