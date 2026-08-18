import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/fritid/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        sailing: resolve(__dirname, 'sailing.html'),
        club: resolve(__dirname, 'club.html'),
        contact: resolve(__dirname, 'contact.html')
      }
    }
  }
})
