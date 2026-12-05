<script setup lang="ts">
  /**
   * A card's cover prints, lying overlapped like photographs on a table
   * (data/galleries.ts). The whole stack is one button: it opens the walk
   * through them (GalleryTour.vue).
   */
  import type { Gallery } from '~/data/galleries'
  import { images } from '~/data/images'

  const props = defineProps<{ gallery: Gallery; title: string }>()
  defineEmits<{ open: [] }>()

  const prints = computed(() =>
    props.gallery.cover.flatMap((key) => {
      const img = images[key]
      return img ? [{ key, ...img }] : []
    })
  )
</script>

<template>
  <button
    type="button"
    class="stack"
    :aria-label="`Walk through ${title}: ${gallery.slides.length} pictures`"
    @click="$emit('open')"
  >
    <img
      v-for="(p, i) in prints"
      :key="p.key"
      :class="[`print p${i}`, { tall: p.h > p.w }]"
      :src="p.src"
      :width="p.w"
      :height="p.h"
      alt=""
      loading="lazy"
    />
    <span class="badge" aria-hidden="true"
      ><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>Walk through it
      · {{ gallery.slides.length }}</span
    >
  </button>
</template>

<style scoped>
  .stack {
    position: relative;
    display: block;
    width: 100%;
    aspect-ratio: 1.12;
    padding: 0;
    border: 0;
    background: none;
    cursor: pointer;
    font: inherit;
    color: inherit;
  }
  /* each print framed like the plates, and laid at its own angle */
  .print {
    position: absolute;
    display: block;
    width: 74%;
    height: auto;
    padding: 0.3rem;
    background: var(--era-surface, rgba(0, 0, 0, 0.4));
    border: 1px solid color-mix(in srgb, var(--era-accent) 45%, transparent);
    border-radius: 3px;
    box-shadow: 0 10px 26px rgba(0, 0, 0, 0.42);
    filter: sepia(0.08);
    transition: transform 0.35s ease;
  }
  /* back: across the top left; middle: standing at the right (a tall print,
     the dome); front: lower down, on top of both */
  .print.tall {
    width: 41%;
  }
  .p0 {
    width: 68%;
    top: 5%;
    left: 0;
    transform: rotate(-4deg);
  }
  .p1 {
    top: 0;
    right: 1%;
    transform: rotate(4deg);
  }
  .p2 {
    width: 62%;
    top: 45%;
    left: 6%;
    transform: rotate(-2deg);
  }
  /* under the pointer the prints spread a little, as if touched */
  .stack:hover .p0,
  .stack:focus-visible .p0 {
    transform: rotate(-7deg) translate(-3%, -3%);
  }
  .stack:hover .p1,
  .stack:focus-visible .p1 {
    transform: rotate(6deg) translate(3%, -1%);
  }
  .stack:hover .p2,
  .stack:focus-visible .p2 {
    transform: rotate(-1deg) translate(-2%, 4%);
  }
  .stack:focus-visible {
    outline: 2px solid var(--era-accent);
    outline-offset: 6px;
  }

  .badge {
    position: absolute;
    right: 4%;
    bottom: 2%;
    z-index: 1;
    display: flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0.3rem 0.85rem 0.28rem 0.3rem;
    border: 1.5px solid var(--era-accent);
    border-radius: 999px;
    background: rgba(14, 12, 11, 0.94);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.45);
    font-family: var(--font-ui);
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    white-space: nowrap;
    color: var(--cream, #f3f0e8);
    transition: transform 0.2s ease;
  }
  .badge svg {
    width: 1.45rem;
    height: 1.45rem;
    padding: 0.3rem;
    border-radius: 50%;
    background: var(--era-accent);
    fill: #14110f;
  }
  .stack:hover .badge,
  .stack:focus-visible .badge {
    transform: scale(1.05);
  }
</style>
