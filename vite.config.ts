import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// base '/' works because the repo is named ViktorJonsson95.github.io
// (a user site). For a repo named e.g. "portfolio", use base: '/portfolio/'.
export default defineConfig({
  plugins: [react()],
  base: '/',
})
