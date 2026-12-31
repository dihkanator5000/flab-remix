import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative base keeps the build portable for GitHub Pages project sites
// and any static sub-path hosting. Hash routing lives in src/lib/router.tsx.
export default defineConfig({
  base: './',
  plugins: [react()],
})
