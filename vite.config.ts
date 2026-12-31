import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { brand } from './brand.ts'

export default defineConfig({
  plugins: [react(), brand('Antiyoy')],
  build: {
    target: 'es2020',
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom'],
        },
      },
    },
  },
})
