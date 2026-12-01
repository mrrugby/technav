import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
<<<<<<< HEAD
import generateSitemap from 'vite-plugin-sitemap'
=======
>>>>>>> dev

export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
<<<<<<< HEAD

    generateSitemap({
      hostname: 'https://technav.store',
    }),
=======
>>>>>>> dev
  ],

  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
<<<<<<< HEAD
})
=======
})
>>>>>>> dev
