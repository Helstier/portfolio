import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages serves a project site from /<repo-name>/.
// `base` MUST match your repository name or the live site will be a blank page.
export default defineConfig({
  base: '/portfolio/',
  plugins: [react(), tailwindcss()],
})
