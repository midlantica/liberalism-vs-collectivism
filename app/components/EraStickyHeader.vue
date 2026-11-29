<script setup lang="ts">
  withDefaults(
    defineProps<{
      name: string
      accent?: string
      detail?: string
    }>(),
    {
      accent: '#d4a13a',
      detail: '',
    }
  )
</script>

<template>
  <div class="era-sticky" aria-hidden="true">
    <span class="era-pill">
      <span class="es-name">{{ name }}</span>
      <span v-if="detail" class="es-sub" :style="{ color: accent }">
        {{ detail }}
      </span>
    </span>
  </div>
</template>

<style scoped>
  .era-sticky {
    position: sticky;
    top: 0;
    z-index: 20;
    width: 100%;
    height: 0;
    pointer-events: none;
  }
  .era-pill {
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.3rem;
    padding: 0.9rem 1.2rem 0.85rem 1.9rem;
    background: rgba(8, 7, 6, 0.82);
    box-shadow: 0 6px 22px rgba(0, 0, 0, 0.55);
    text-align: center;
    opacity: 0;
    transform: translateY(-100%);
    backdrop-filter: blur(8px);
    transition:
      opacity 0.4s ease,
      transform 0.4s ease;
  }
  .es-name {
    font-family: var(--font-headline);
    font-size: clamp(1.9rem, 3.2vw, 2.6rem);
    font-weight: 700;
    line-height: 1.1;
    letter-spacing: 0.03em;
    color: var(--cream);
  }
  .es-sub {
    font-family: var(--font-ui);
    font-size: 1.05rem;
    font-weight: 500;
    letter-spacing: 0.16em;
    text-transform: uppercase;
  }

  @media (max-width: 900px) {
    .era-pill {
      padding: 0.58rem 0.8rem 0.52rem;
    }
    .es-name {
      font-size: clamp(1.3rem, 6vw, 1.85rem);
    }
    .es-sub {
      font-size: 0.72rem;
    }
  }
</style>

<style>
  body.scrolled .era-pill {
    opacity: 1;
    transform: none;
  }
</style>
