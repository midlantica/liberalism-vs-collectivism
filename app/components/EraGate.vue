<script setup lang="ts">
  import type { Era } from '~/data/eras'

  import { images } from '~/data/images'
  import { typo } from '~/utils/typo'

  const props = defineProps<{ era: Era }>()

  const hero = computed(
    () => props.era.theme.heroImage ?? images[`hero-${props.era.id}`]?.src
  )
</script>

<template>
  <div class="era-gate">
    <div
      v-if="hero"
      class="gate-hero"
      :style="{ backgroundImage: `url(${hero})` }"
      aria-hidden="true"
    />
    <div class="gate-inner reveal">
      <p class="gate-tagline">{{ typo(era.tagline) }}</p>
      <CommonMan :men="era.commonMan" :era-id="era.id" />
    </div>
  </div>
</template>

<style scoped>
  .era-gate {
    position: relative;
    min-height: 72vh;
    display: flex;
    /* hung from the top, not centred: the tagline then sits the same distance
       under the masthead in every era, however tall the plates below it */
    align-items: flex-start;
    justify-content: center;
    text-align: center;
    padding: 8rem 1.5rem 4rem;
    overflow: hidden;
  }
  .gate-hero {
    position: absolute;
    inset: 0;
    background-size: cover;
    background-position: center;
    opacity: 0.42;
    filter: sepia(0.2) saturate(0.85);
    -webkit-mask-image: linear-gradient(
      180deg,
      transparent 0%,
      #000 18%,
      #000 80%,
      transparent 100%
    );
    mask-image: linear-gradient(
      180deg,
      transparent 0%,
      #000 18%,
      #000 80%,
      transparent 100%
    );
    pointer-events: none;
  }
  .gate-inner {
    position: relative;
    z-index: 1;
  }
  .gate-inner {
    max-width: 46rem;
  }
  .gate-tagline {
    max-width: 42rem;
    margin-inline: auto;
  }
  .gate-tagline {
    position: relative;
    isolation: isolate;
    margin: 0;
    font-size: clamp(1rem, 1.5vw, 1.25rem);
    line-height: 1.75;
    color: var(--era-text);
    letter-spacing: -0.02em;
    font-weight: 500;
  }
  /* a soft pad of the era's own card colour behind the words, fading out at
     its edges, so a bright patch of the photo (the Sphinx) cannot wash them
     out */
  .gate-tagline::before {
    content: '';
    position: absolute;
    inset: -1.4rem -3rem;
    z-index: -1;
    background: var(--era-surface, transparent);
    opacity: 0.62;
    -webkit-mask-image: radial-gradient(
      closest-side,
      #000 55%,
      transparent 100%
    );
    mask-image: radial-gradient(closest-side, #000 55%, transparent 100%);
    pointer-events: none;
  }

  .reveal {
    opacity: 0;
    transform: translateY(30px);
    transition:
      opacity 1s ease,
      transform 1s ease;
  }
  .reveal.visible {
    opacity: 1;
    transform: none;
  }
</style>
