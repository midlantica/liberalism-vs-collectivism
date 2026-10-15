// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/fonts'],
  fonts: {
    families: [
      // era heading faces — one per material (see app/data/eras.ts)
      { name: 'Cinzel', provider: 'google', weights: [500, 700] },
      { name: 'Almendra', provider: 'google', weights: [400, 700] },
      { name: 'Cormorant Garamond', provider: 'google', weights: [500, 700] },
      { name: 'IM Fell English', provider: 'google', weights: [400] },
      { name: 'Rokkitt', provider: 'google', weights: [600, 700, 800] },
      // site-wide: a tall-x-height Baskerville for reading, a narrow one for headlines
      {
        name: 'Libre Baskerville',
        provider: 'google',
        weights: [400, 700],
        styles: ['normal', 'italic'],
      },
      {
        name: 'Instrument Serif',
        provider: 'google',
        weights: [400],
        styles: ['normal', 'italic'],
      },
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
