import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
process.env.BROWSER='chrome'; // Fixes "ReferenceError: navigator is not defined" in some environments
// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
        '/api': {
            target: 'http://localhost:5000',
            changeOrigin: true,
            rewrite: (path) => path.replace(/^\/api/, '')
        }
    },
    open: true, // Automatically open the browser on server start
  }
})
