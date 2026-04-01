// react-src/vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({
plugins: [react()],
build: {
outDir: '../www',
emptyOutDir: true,
},
base: './', // ← file:// プロトコル対応に必須
})