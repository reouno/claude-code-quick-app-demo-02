import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Base path for GitHub Pages deployment (repo name)
export default defineConfig({
  plugins: [react()],
  base: '/claude-code-quick-app-demo-02/',
})
