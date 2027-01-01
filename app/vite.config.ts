import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/krishna-gunasekar-python-learning/',
  plugins: [react()],
})
