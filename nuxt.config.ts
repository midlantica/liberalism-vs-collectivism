// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/fonts'],
  fonts: {
    families: [
      { name: 'Barlow Condensed', provider: 'google', weights: [300, 400, 500, 600, 700, 800] },
      { name: 'Barlow Semi Condensed', provider: 'google', weights: [400, 500, 600, 700] },
    ],
  },
})