// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  runtimeConfig: {
    // Password for /stats. Set NUXT_STATS_PASSWORD in Netlify (functions
    // scope); never commit it.
    statsPassword: '',
    public: {
      // The site's public address, used for canonical links. Change it here when
      // the real domain arrives, or set NUXT_PUBLIC_SITE_URL in Netlify.
      // (United-States-Eras.txt and the Figma board carry it as plain text.)
      siteUrl: 'https://liberalism-vs-collectivism.netlify.app',
    },
  },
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
