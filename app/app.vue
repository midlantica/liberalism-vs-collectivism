<script setup lang="ts">
  useHead({
    title: 'The Long Road to Freedom — Liberalism vs Collectivism',
    meta: [
      {
        name: 'description',
        content:
          "A scroll-through timeline of humanity's long road from tyranny to liberty — and the slow slide back toward the collective.",
      },
    ],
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
    initial-value: #e8d9a8;
  }
  :root {
    transition: --chrome-accent 1.2s ease;
    --font-display: 'Khand', 'Arial Narrow', sans-serif;
    --font-body: 'Kay Pho Du', Georgia, serif;
    --font-headline: 'Khand', 'Arial Narrow', sans-serif;
    --font-ui: 'Khand', 'Arial Narrow', sans-serif;
    /* the era rail owns this much of the page — a column on the right, or on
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
    color: #ece6d9;
    -webkit-font-smoothing: antialiased;
  }
</style>
