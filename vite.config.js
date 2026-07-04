import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Personal user-site served from the domain root: https://saiprakashbodda.github.io
export default defineConfig({
  plugins: [react()],
  base: '/',
})
