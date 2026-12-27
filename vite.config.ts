import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import vueDevTools from 'vite-plugin-vue-devtools'
import tailwindcss from '@tailwindcss/vite'

import { resolve } from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueJsx(),
    vueDevTools(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    lib: {
      entry: resolve(import.meta.dirname, "src/index.ts"),
      name: "UiAtoms",
      fileName: "ui-atoms",
    },
    rollupOptions: {
      external: [
        "vue",
        "@vueuse/core",
        "@lucide/vue",
        "class-variance-authority",
        "clsx",
        "cn",
        "reka-ui",
        "tailwind-merge",
        "vee-validate",
      ],
      output: {
        globals: {
          vue: "Vue",
          "@vueuse/core": "VueUseCore",
          "@lucide/vue": "LucideVue",
          "class-variance-authority": "ClassVarianceAuthority",
          clsx: "Clsx",
          cn: "Cn",
          "reka-ui": "RekaUi",
          "tailwind-merge": "TailwindMerge",
          "vee-validate": "VeeValidate",
        },
      },
    },
  }
})
