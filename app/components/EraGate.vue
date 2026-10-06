<script setup lang="ts">
  import type { Era } from '~/data/eras'

  import { images } from '~/data/images'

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
      <div class="gate-dates">{{ era.dates }}</div>
      <h2 class="gate-name">{{ era.name }}</h2>
      <div class="gate-rule" />
      <p class="gate-tagline">{{ era.tagline }}</p>
      <CommonMan :men="era.commonMan" :era-id="era.id" />
    </div>
  </div>
</template>

<style scoped>
  .era-gate {
    position: relative;
    min-height: 88vh;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 4rem 1.5rem;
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
  .gate-dates {
    font-family: var(--font-ui);
    font-size: 0.85rem;
    font-weight: 700;
    letter-spacing: 0.35em;
    text-transform: uppercase;
    color: var(--era-accent);
    margin-bottom: 1.2rem;
  }
  .gate-name {
    margin: 0;
    font-family: var(--era-display, var(--font-display));
    font-size: clamp(2.04rem, 5.1vw, 3.57rem);
    font-weight: 700;
    line-height: 1.08;
    color: var(--era-text);
    letter-spacing: 0.01em;
  }
  .gate-rule {
    width: 5.5rem;
    height: 2px;
    margin: 1.6rem auto;
    background: var(--era-accent);
    opacity: 0.7;
  }
  .gate-tagline {
    margin: 0;
    font-size: clamp(1.15rem, 1.84vw, 1.32rem);
    line-height: 1.75;
    font-style: italic;
    color: color-mix(in srgb, var(--era-text) 78%, transparent);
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
