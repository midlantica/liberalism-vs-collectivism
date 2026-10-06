// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/fonts'],
  fonts: {
    families: [
      // era heading faces — one per material (see app/data/eras.ts)
      { name: 'Cinzel', provider: 'google', weights: [500, 700] },
      { name: 'Uncial Antiqua', provider: 'google', weights: [400] },
      { name: 'Cormorant Garamond', provider: 'google', weights: [500, 700] },
      { name: 'IM Fell English', provider: 'google', weights: [400] },
      { name: 'Rokkitt', provider: 'google', weights: [500, 700] },
      { name: 'Oswald', provider: 'google', weights: [500, 700] },
      // the era rail
      { name: 'Stint Ultra Condensed', provider: 'google', weights: [400] },
      {
        name: 'Barlow Condensed',
        provider: 'google',
        weights: [300, 400, 500, 600, 700, 800],
      },
      {
        name: 'Barlow Semi Condensed',
        provider: 'google',
        weights: [400, 500, 600, 700],
      },
    ],
  },
})
