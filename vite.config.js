import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// En GitHub Pages el sitio vive en /portfolio/; en Vercel o local, en la raíz.
export default defineConfig({
  base: process.env.GITHUB_PAGES ? '/portfolio/' : '/',
  plugins: [react()],
})
