// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: ['@nuxt/fonts'],
  fonts: {
    families: [
      { name: 'Khand', provider: 'google', weights: [500, 700] },
      {
        name: 'Kay Pho Du',
        provider: 'google',
        weights: [400, 500, 600, 700],
        styles: ['normal'],
      },
      // the era rail
      { name: 'Stint Ultra Condensed', provider: 'google', weights: [400] },
    ],
  },
})
