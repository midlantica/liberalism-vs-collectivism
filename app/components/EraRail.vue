<script setup lang="ts">
  import { eras } from '~/data/eras'

  const props = defineProps<{ activeEra: string }>()

  interface RailItem {
    id: string
    label: string
    targetId: string
    accent: string
    bg: string
    heroImage?: string
  }

  /**
   * The rail runs chronologically: Intro at the top, the Spectrum finale at
   * the bottom. Each item is a rectangular "photo box" — it uses the era's
   * hero image when one exists, otherwise its theme gradient.
   */
  const railItems: RailItem[] = [
    {
      id: 'intro',
      label: 'Intro',
      targetId: 'intro',
      accent: '#e8d9a8',
      bg: 'linear-gradient(135deg, #1d1a22 0%, #2b2420 100%)',
    },
    ...eras.map((era) => ({
      id: era.id,
      label: era.short,
      targetId: `era-${era.id}`,
      accent: era.theme.accent,
      bg: era.theme.bg,
      heroImage: era.theme.heroImage,
    })),
    {
      id: 'spectrum',
      label: 'The Spectrum',
      targetId: 'spectrum',
      accent: '#e05252',
      bg: 'linear-gradient(135deg, #101426 0%, #3a1010 100%)',
    },
  ]

  function scrollToId(targetId: string) {
    const el = document.getElementById(targetId)
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function jumpTo(item: RailItem) {
    scrollToId(item.targetId)
  }

  /**
   * On the Spectrum finale the whole history rail would only be noise — the
   * reader has left the timeline behind. So every history step tucks itself up
   * into a single "Back to History" button, which returns them to the last era
   * of the timeline (the one sitting directly above the finale).
   */
  const onSpectrum = computed(() => props.activeEra === 'spectrum')

  /** the last era item — railItems ends with […, lastEra, spectrum] */
  const historyTargetId = railItems[railItems.length - 2]!.targetId

  function backToHistory() {
    scrollToId(historyTargetId)
  }
</script>

<template>
  <nav
    class="era-rail"
    :class="{ tucked: onSpectrum }"
    aria-label="Era navigation"
  >
    <!-- ── the Spectrum finale: everything tucked into one way back ── -->
    <button
      v-if="onSpectrum"
      class="back-to-history"
      title="Back to the history timeline"
      @click="backToHistory"
    >
      <img class="bth-art" src="/back-to-history.svg" alt="Back to History" />
    </button>

    <!-- ── everywhere else: the full chronological rail ── -->
    <template v-else>
      <button
        v-for="item in railItems"
        :key="item.id"
        class="rail-box"
        :class="{ active: activeEra === item.id }"
        :style="{
          '--rail-accent': item.accent,
          background: item.heroImage ? undefined : item.bg,
          backgroundImage: item.heroImage
            ? `url(${item.heroImage})`
            : undefined,
        }"
        @click="jumpTo(item)"
      >
        <span class="rail-shade" aria-hidden="true" />
        <span class="rail-label">{{ item.label }}</span>
      </button>
    </template>
  </nav>
</template>

<style scoped>
  .era-rail {
    position: fixed;
    right: 1.1rem;
    top: 50%;
    transform: translateY(-50%);
    z-index: 50;
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
  }
  .rail-box {
    position: relative;
    width: 8.2rem;
    height: 2.35rem;
    padding: 0;
    border: 1px solid rgba(255, 255, 255, 0.16);
    border-radius: 6px;
    background-size: cover;
    background-position: center;
    cursor: pointer;
    overflow: hidden;
    opacity: 0.62;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.45);
    transition:
      opacity 0.25s ease,
      transform 0.25s ease,
      border-color 0.25s ease,
      box-shadow 0.25s ease;
  }
  .rail-box:hover {
    opacity: 1;
    transform: translateX(-3px);
  }
  .rail-box.active {
    opacity: 1;
    transform: translateX(-6px) scale(1.04);
    border-color: var(--rail-accent);
    box-shadow:
      0 3px 14px rgba(0, 0, 0, 0.6),
      0 0 10px color-mix(in srgb, var(--rail-accent) 45%, transparent);
  }

  /* darkening layer so the name always reads over any photo */
  .rail-shade {
    position: absolute;
    inset: 0;
    background: linear-gradient(
      180deg,
      rgba(0, 0, 0, 0.28),
      rgba(0, 0, 0, 0.5)
    );
    pointer-events: none;
  }

  .rail-label {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: var(--font-ui);
    font-size: 0.62rem;
    font-weight: 700;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: #e6e0d3;
    text-shadow: 0 1px 3px rgba(0, 0, 0, 0.9);
    transition: color 0.25s ease;
    padding: 0 0.4rem;
    text-align: center;
    line-height: 1.15;
  }
  .rail-box.active .rail-label {
    color: var(--rail-accent);
  }

  /* ═════════ tucked state — the Spectrum's "Back to History" ═════════ */
  .era-rail.tucked {
    /* set into the top-right corner, alongside the beat head: it is a way
     out, not a map */
    top: 0;
    right: 0;
    transform: none;
  }
  /* The button IS the Figma export — /back-to-history.svg, 66×71, the arrow
   and the two lines of type drawn white on nothing. So the button supplies
   only the black ground it is meant to be read on, and the artwork sits in
   the middle of it; nothing is rebuilt in CSS. */
  .back-to-history {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 5.75rem;
    padding: 0.65rem 0.5rem;
    border: none;
    border-radius: 0 0 0 4px;
    background: #000;
    cursor: pointer;
    box-shadow: 0 4px 18px rgba(0, 0, 0, 0.6);
    transition:
      background 0.25s ease,
      box-shadow 0.25s ease;
  }
  .back-to-history:hover {
    background: #14121a;
    box-shadow: 0 6px 22px rgba(0, 0, 0, 0.75);
  }
  .bth-art {
    display: block;
    width: 3.6rem;
    height: auto;
    transition: transform 0.25s ease;
  }
  .back-to-history:hover .bth-art {
    transform: translateY(-2px);
  }

  @media (max-width: 900px) {
    .era-rail {
      right: 0.5rem;
      gap: 0.3rem;
    }
    .rail-box {
      width: 4.6rem;
      height: 1.7rem;
      border-radius: 4px;
    }
    .rail-label {
      font-size: 0.48rem;
      letter-spacing: 0.1em;
    }
    .back-to-history {
      width: 4.3rem;
      padding: 0.45rem 0.35rem;
    }
    .bth-art {
      width: 2.6rem;
    }
  }
</style>
