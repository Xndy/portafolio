import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base relativa: funciona en usuario.github.io y en usuario.github.io/repositorio
export default defineConfig({
  base: './',
  plugins: [react()],
})
