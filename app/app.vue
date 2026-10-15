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
    --font-display:
      'Libre Baskerville', 'Baskerville', 'Palatino', Georgia, serif;
    --font-body: 'Libre Baskerville', 'Baskerville', Georgia, serif;
    /* narrow and tall: the headline face, for big type in little room */
    --font-headline: 'Instrument Serif', 'Libre Baskerville', Georgia, serif;
    /* Condensed UI face — fits far more copy into tight chart spaces */
    --font-ui:
      'Barlow Condensed', 'Barlow Semi Condensed', 'Helvetica Neue', Arial,
      sans-serif;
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

  /* Era heading faces reach the page through a custom property (--era-display),
   which the fonts module cannot see. Naming each one here, in a real
   font-family declaration, is what makes it load them. */
  /* (one rule per face: only the first family in a declaration is picked up) */
  .era-face-1 {
    font-family: 'Cinzel';
  }
  .era-face-2 {
    font-family: 'Almendra';
  }
  .era-face-3 {
    font-family: 'Cormorant Garamond';
  }
  .era-face-4 {
    font-family: 'IM Fell English';
  }
  .era-face-5 {
    font-family: 'Rokkitt';
  }
  .site-face-1 {
    font-family: 'Libre Baskerville';
  }
  .site-face-2 {
    font-family: 'Instrument Serif';
  }
  .era-face-6 {
    font-family: 'Oswald';
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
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
