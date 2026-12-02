import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { watch: { ignored: ['**/artifacts/**', '**/test-results/**', '**/playwright-report/**', '**/dist/**'] } },
  test: { environment: 'jsdom', setupFiles: './src/tests/setup.ts', include: ['src/**/*.test.{ts,tsx}'] },
  build: { rollupOptions: { output: { onlyExplicitManualChunks: true, manualChunks(id) {
    const path = id.replaceAll('\\', '/')
    if (/node_modules\/(react|react-dom|scheduler)\//.test(path)) return 'react-vendor'
    if (path.includes('/node_modules/three/')) return 'three'
    if (path.includes('/node_modules/@react-three/')) return 'studio'
  } } } },
})
