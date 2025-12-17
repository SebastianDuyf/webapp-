import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages will serve from username.github.io/repo-name/
  // Set base to '/' for custom domain or '/webapp/' for repo deployment
  base: process.env.GITHUB_PAGES ? '/webapp/' : '/',
})
