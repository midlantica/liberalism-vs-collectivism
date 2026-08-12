ro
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
  :root {
    --font-display:
      'Palatino', 'Palatino Linotype', 'Book Antiqua', Georgia, serif;
    --font-body: Georgia, 'Times New Roman', serif;
    /* Condensed UI face — fits far more copy into tight chart spaces */
    --font-ui:
      'Barlow Condensed', 'Barlow Semi Condensed', 'Helvetica Neue', Arial,
      sans-serif;
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
    /* global type scale — everything sized in rem/em grows ~12% */
    font-size: 112.5%;
  }

  body {
    margin: 0;
    font-family: var(--font-body);
    background: #14120f;
    color: #ddd6c8;
    -webkit-font-smoothing: antialiased;
  }
</style>
