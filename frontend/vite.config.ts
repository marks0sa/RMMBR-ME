/// <reference types="vitest/config" />                 // allows vitest config to be loaded only when a test is running, less runtime overhead. 
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'


export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/tests/setupTests.ts'],
  }
})
