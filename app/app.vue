<script setup lang="ts">
  const { public: pub } = useRuntimeConfig()
  const route = useRoute()

  const title = 'The Long Road to Freedom — Liberalism vs Collectivism'
  const description =
    "A scroll-through timeline of the West's long road from tyranny to liberty — and the slow slide back toward the collective."

  // The torch of freedom. The SVG is the master; favicon.ico and
  // apple-touch-icon.png in public/ are rendered from it.
  useHead({
    link: [
      { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
      { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
    ],
  })

  /**
   * Title, description and the link preview (Facebook, X, LinkedIn, iMessage,
   * Slack, WhatsApp…). One card serves the whole site for now:
   * public/og/og-home.jpg, exported from the "og-home" frame on the Share
   * Images page of the Liberalism-vs-Collectivism Figma file. A page can
   * override any of these with its own useSeoMeta (see pages/sources.vue).
   * Scrapers don't run JavaScript: these land in the server-rendered HTML.
   */
  useSeoMeta({
    title,
    description,
    ogType: 'website',
    ogSiteName: 'The Long Road to Freedom',
    ogTitle: title,
    ogDescription: description,
    ogUrl: () => `${pub.siteUrl}${route.path}`,
    ogImage: `${pub.siteUrl}/og/og-home.jpg`,
    ogImageType: 'image/jpeg',
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt:
      'The West’s long road to Freedom… and the slide back to Tyranny: a bar from Total State to Liberty, with tyrants at one end and the Founders at the other.',
    twitterCard: 'summary_large_image',
  })
</script>

<template>
  <NuxtPage />
</template>

<style>
  /* ═══════════════ GLOBAL ═══════════════ */
  /* The page frame's accent follows the era on screen. Registered as a colour
   so the browser can fade from one age's to the next instead of snapping. */
  @property --chrome-accent {
    syntax: '<color>';
    inherits: true;
    initial-value: #d4a13a;
  }
  :root {
    transition: --chrome-accent 1.2s ease;
    /* the one gold: bronze, toward Dijon. Brighter under a pointer, duller
     when there is nothing to do */
    --gold: #d4a13a;
    --gold-hi: #e8b84e;
    --gold-quiet: #8f7034;
    /* the text: white with a little cream in it. Titles and labels at full
     strength, reading text a shade softer */
    --cream: #f3efe4;
    --cream-text: #e9e5db;
    --font-display: 'Khand', 'Arial Narrow', sans-serif;
    --font-body: 'Kay Pho Du', Georgia, serif;
    --font-headline: 'Khand', 'Arial Narrow', sans-serif;
    --font-ui: 'Khand', 'Arial Narrow', sans-serif;
    /* the era rail owns this much of the page — a column on the left, or on
     a phone a strip along the bottom. Everything else is laid out around it. */
    --rail-w: 7rem;
    --rail-h: 0px;
  }
  @media (max-width: 900px) {
    :root {
      --rail-w: 0px;
      --rail-h: calc(3.2rem + env(safe-area-inset-bottom));
    }
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }
  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    font-family: var(--font-headline);
  }

  html {
    scroll-behavior: smooth;
    /* global type scale — everything sized in rem/em grows with it */
    font-size: 112.5%;
  }
  /* on a desktop there is room to read at arm's length */
  @media (min-width: 901px) {
    html {
      font-size: 120%;
    }
  }

  body {
    margin: 0;
    font-family: var(--font-body);
    font-size: 1.06rem;
    background: #14120f;
    color: var(--cream-text);
    -webkit-font-smoothing: antialiased;
  }
</style>
