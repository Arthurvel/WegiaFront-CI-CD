// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@pinia/nuxt'],
  css: ["@/assets/scss/default.scss"],

  pinia: {
    storesDirs: ['./stores/**'],
  },

  compatibilityDate: '2024-11-01',
  devtools: { enabled: true }
})
