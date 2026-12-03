import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base = имя вашего репозитория на GitHub (для GitHub Pages).
// Для Netlify замените на '/'.
export default defineConfig({
  plugins: [react()],
  base: '/antiphishing-trainer/',
})
