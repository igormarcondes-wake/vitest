/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom', // simula o navegador
    globals: true,         // permite usar funções globais como "describe", "it", "expect"
    setupFiles: './src/setupTests.ts', // arquivo opcional para setup (como jest-dom)
  },
})
