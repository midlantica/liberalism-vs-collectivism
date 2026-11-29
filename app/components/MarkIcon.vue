<script setup lang="ts">
  /**
   * The two marks, exported as drawn in Figma (page "Political Spectrum"):
   * ratchet C · Iron and torch 1 · Leaning fire. Change them there first.
   *   ratchet  the wheel, and the catch that lets it turn one way only
   *   torch    the favicon's torch, tipped to 45 degrees
   * Keep comments out of the template: one beside the root stops the parent's
   * sizing styles from reaching the drawing.
   */
  defineProps<{ kind: 'ratchet' | 'torch' }>()
</script>

<template>
  <svg
    v-if="kind === 'ratchet'"
    viewBox="2 0 60 60"
    aria-hidden="true"
    focusable="false"
  >
    <path
      fill="#9AA0A8"
      d="M49 37L51.42 51.11L45.75 46.99L39.42 59.83L37.25 53.17L24.58 59.83L26.75 53.17L12.58 51.11L18.25 46.99L8 37H15L12.58 22.89L18.25 27.01L24.58 14.17L26.75 20.83L39.42 14.17L37.25 20.83L51.42 22.89L45.75 27.01L56 37H49Z"
    />
    <circle cx="32" cy="37" r="6.5" fill="#1C1F24" />
    <path
      fill="#E2E5E9"
      d="M43.91 8.28L40.51 3.95L39.85 4.58L27.88 15.94L27.22 16.57L28.49 18.2L29.26 17.7L43.14 8.77L43.91 8.28Z"
    />
    <circle cx="44" cy="5" r="5" fill="#E2E5E9" />
    <circle cx="44" cy="5" r="1.8" fill="#1C1F24" />
  </svg>

  <svg v-else viewBox="0 0 64 64" aria-hidden="true" focusable="false">
    <path
      fill="#E0703A"
      d="M61 5.43C55.32 12.73 61 26.52 52.89 34.64C48.02 39.5 41.53 39.5 37.48 37.07L26.12 25.71C23.69 20.03 24.5 14.36 28.55 10.3C33.42 5.43 39.1 6.24 44.78 3.81C43.97 7.87 41.53 10.3 41.53 13.55C46.4 7.06 53.7 4.62 61 5.43Z"
    />
    <path
      fill="#F6C453"
      d="M51.27 13.55C47.21 19.22 50.45 27.34 45.59 32.2C42.34 35.45 38.29 36.26 35.04 34.64L28.55 28.15C26.93 24.9 27.74 20.85 30.99 17.6C33.42 15.17 36.66 15.17 40.72 14.36C39.91 16.79 38.29 18.41 39.1 20.85C42.34 15.98 46.4 13.55 51.27 13.55Z"
    />
    <path
      fill="#FFF1C2"
      d="M41.53 21.66C39.1 25.71 41.53 29.77 39.1 32.2C37.48 33.83 35.45 34.23 34.23 33.83L29.36 28.96C28.96 27.74 29.36 25.71 30.99 24.09C33.42 21.66 37.48 24.09 41.53 21.66Z"
    />
    <path
      fill="#F1DFAE"
      d="M19.63 19.22L43.97 43.56C44.86 44.45 44.86 45.91 43.97 46.8L42.34 48.43C41.45 49.32 39.99 49.32 39.1 48.43L14.76 24.09C13.87 23.2 13.87 21.74 14.76 20.85L16.38 19.22C17.28 18.33 18.74 18.33 19.63 19.22Z"
    />
    <path
      fill="#C9AA68"
      d="M16.38 25.71L37.48 46.8L25.31 47.62L15.57 37.88L16.38 25.71Z"
    />
    <path
      fill="#E8D9A8"
      d="M16.38 38.69L24.5 46.8L7.06 60.19L3 56.13L16.38 38.69Z"
    />
  </svg>
</template>
