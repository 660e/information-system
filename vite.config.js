import { fileURLToPath, URL } from 'node:url';

import tailwindcss from '@tailwindcss/vite';
import { TDesignResolver } from '@tdesign-vue-next/auto-import-resolver';
import vue from '@vitejs/plugin-vue';
import vueJsx from '@vitejs/plugin-vue-jsx';
import AutoImport from 'unplugin-auto-import/vite';
import Components from 'unplugin-vue-components/vite';
import { defineConfig } from 'vite';
import vueDevTools from 'vite-plugin-vue-devtools';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    // https://github.com/unplugin/unplugin-auto-import
    AutoImport({
      eslintrc: {
        enabled: true,
        filepath: './.eslintrc-auto-import.js',
      },
      imports: ['vue', 'vue-router'],
      resolvers: [TDesignResolver({ library: 'vue-next' })],
    }),

    // https://github.com/unplugin/unplugin-vue-components
    Components({
      globs: ['src/components/*.vue', 'src/components/**/index.vue'],
      resolvers: [TDesignResolver({ library: 'vue-next' })],
    }),

    // https://tailwindcss.com/docs/installation/using-vite
    tailwindcss(),

    vue(),
    vueJsx(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 10086,
    proxy: {
      '/noncoal/admin/nationalMjjApi': {
        target: 'http://172.19.12.110',
        changeOrigin: true,
      },
    },
  },
});
