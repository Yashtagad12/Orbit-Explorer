
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  devtools: {

  },
  plugins: [react()],
  test: {
    environment: "jsdom",
      pool: "vmThreads",
    globals: true,
    setupFiles: "./src/tests/setup.ts",
    css: true,
    clearMocks: true,
    restoreMocks: true,
  }
});
