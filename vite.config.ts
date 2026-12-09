/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    // Tests run on the TVmaze origin
    environmentOptions: { jsdom: { url: 'https://api.tvmaze.com' } },
    setupFiles: ['./src/test/setup.ts'],
  },
})
