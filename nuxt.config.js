import tailwindcss from "@tailwindcss/vite";
import Aura from "@primeuix/themes/aura";
// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  target: "static",
  nitro: {
    preset: "static",
  },
  css: ["@/assets/styles/main.css", "@/assets/styles/app.scss"],
  vite: {
    plugins: [tailwindcss()],
  },
  modules: ["@primevue/nuxt-module", "@vueuse/nuxt"],
  primevue: {
    options: {
      theme: {
        preset: Aura,
        options: {
          darkModeSelector: ".app-dark",
        },
      },
    },
  },
});
