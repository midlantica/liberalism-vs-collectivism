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
   * The rail runs in page order: Intro at the top, the eras, then the
   * closing sections down to the Fight for Freedom — a plain list of names
   * between hairlines, the current one filled with its era's colour.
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
      accent: era.theme.chromeAccent ?? era.theme.accent,
      bg: era.theme.bg,
      heroImage: era.theme.heroImage,
    })),
    {
      id: 'spectrum',
      label: 'Dueling Spectrums',
      targetId: 'spectrum',
      accent: '#e05252',
      bg: 'linear-gradient(135deg, #101426 0%, #3a1010 100%)',
    },
    {
      id: 'leviathan',
      label: 'The Leviathan',
      targetId: 'leviathan',
      accent: '#e0703a',
      bg: 'linear-gradient(135deg, #1a0f0c 0%, #3a1608 100%)',
    },
    {
      id: 'reckoning',
      label: 'The Reckoning',
      targetId: 'reckoning',
      accent: '#c8362a',
      bg: '',
    },
    {
      id: 'dream',
      label: 'Dream of Freedom',
      targetId: 'dream',
      accent: '#c9aa68',
      bg: 'linear-gradient(135deg, #160f11 0%, #11141e 100%)',
    },
    {
      id: 'fight',
      label: 'Fight for Freedom',
      targetId: 'fight',
      accent: '#7aa8f0',
      bg: 'linear-gradient(135deg, #151321 0%, #171412 100%)',
    },
  ]

  function toTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function jumpTo(item: RailItem) {
    document
      .getElementById(item.targetId)
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  /**
   * On a phone the rail is a strip along the bottom that scrolls sideways, so
   * the active era has to be brought into view by hand. Only the strip's own
   * scrollLeft is touched — scrollIntoView would be free to move the page.
   */
  const stripEl = ref<HTMLElement | null>(null)
  watch(
    () => props.activeEra,
    async () => {
      await nextTick()
      const strip = stripEl.value
      const active = strip?.querySelector<HTMLElement>('.rail-box.active')
      if (!strip || !active) return
      if (strip.scrollWidth <= strip.clientWidth) return
      strip.scrollTo({
        left: active.offsetLeft - (strip.clientWidth - active.offsetWidth) / 2,
        behavior: 'smooth',
      })
    }
  )
</script>

<template>
  <!-- The rail owns its own column (--rail-w) or, on a phone, its own strip
       (--rail-h). The page reserves that space, so nothing runs under it. -->
  <nav class="era-rail" aria-label="Era navigation">
    <div class="rail-head">
      <slot />
    </div>
    <div ref="stripEl" class="rail-list">
      <button
        v-for="item in railItems"
        :key="item.id"
        class="rail-box"
        :data-rail="item.id"
        :class="{ active: activeEra === item.id }"
        :aria-current="activeEra === item.id ? 'true' : undefined"
        :style="{ '--rail-accent': item.accent }"
        @click="jumpTo(item)"
      >
        {{ item.label }}
      </button>
    </div>
    <!-- always present, so the list above it never shifts -->
    <button
      class="to-top"
      :class="{ idle: !activeEra || activeEra === 'intro' }"
      title="Back to the top"
      @click="toTop"
    >
      <span aria-hidden="true">▲</span> Top
    </button>
  </nav>
</template>

<style scoped>
  .era-rail {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    width: var(--rail-w);
    z-index: 50;
    display: flex;
    flex-direction: column;
    /* the frame carries the colour of the age being read (see app.vue) */
    background: color-mix(in srgb, var(--chrome-accent) 9%, #1b1413);
    box-shadow: -6px 0 22px rgba(0, 0, 0, 0.45);
  }
  .rail-list {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    overflow-y: hidden;
    scrollbar-width: none;
  }
  .rail-list::-webkit-scrollbar {
    display: none;
  }

  /* a name between two hairlines — nothing else */
  .rail-box {
    flex: 1 1 0;
    min-height: 0;
    width: 100%;
    padding: clamp(0.06rem, 0.32vh, 0.18rem) 0.1rem;
    border: none;
    border-top: 1px solid rgba(255, 255, 255, 0.2);
    background: none;
    font-family: 'Khand', var(--font-ui);
    font-weight: 500;
    font-size: clamp(0.7rem, 1.32vh, 0.92rem);
    line-height: 0.92;
    letter-spacing: 0.07em;
    text-transform: uppercase;
    color: #e9e2d4;
    cursor: pointer;
    transition:
      background 0.4s ease,
      color 0.3s ease;
  }
  .rail-box:last-child {
    border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  }
  .rail-box:hover {
    background: rgba(255, 255, 255, 0.06);
  }
  .rail-box.active {
    background: color-mix(in srgb, var(--rail-accent) 38%, #2a0500);
    color: #fff;
  }

  /* back to the top — at the foot of the rail's own column */
  .to-top {
    flex: none;
    width: 100%;
    padding: clamp(0.3rem, 0.72vh, 0.48rem) 0.15rem;
    border: none;
    border-top: 1px solid rgba(255, 255, 255, 0.2);
    background: rgba(0, 0, 0, 0.3);
    font-family: var(--font-ui);
    font-size: 0.62rem;
    font-weight: 700;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: #e4ddcb;
    cursor: pointer;
    transition:
      background 0.3s ease,
      color 0.3s ease,
      opacity 0.4s ease;
  }
  .to-top:hover {
    background: color-mix(in srgb, var(--chrome-accent) 30%, #1b1413);
    color: #fff;
  }
  /* at the top already: still there, just quiet */
  .to-top.idle {
    color: #6d665a;
  }

  /* ═════════ phone: a strip along the bottom, scrolling sideways ═════════ */
  @media (max-width: 900px) {
    .era-rail {
      top: auto;
      left: 0;
      width: auto;
      height: var(--rail-h);
      flex-direction: row;
      align-items: stretch;
      box-shadow: 0 -6px 22px rgba(0, 0, 0, 0.45);
      padding-bottom: env(safe-area-inset-bottom);
    }
    .rail-list {
      flex-direction: row;
      justify-content: flex-start;
      overflow-x: auto;
      overflow-y: hidden;
    }
    .rail-box {
      flex: none;
      width: auto;
      padding: 0 0.95rem;
      border-top: none;
      border-left: 1px solid rgba(255, 255, 255, 0.2);
      font-size: 0.95rem;
      letter-spacing: 0.055em;
    }
    .rail-box:last-child {
      border-bottom: none;
      border-right: 1px solid rgba(255, 255, 255, 0.2);
    }
    .rail-box {
      white-space: nowrap;
    }
    /* on a phone it floats in the corner, just above the strip */
    .to-top {
      position: fixed;
      right: 0.7rem;
      bottom: calc(var(--rail-h) + 0.7rem);
      width: auto;
      padding: 0.6rem 0.8rem 0.55rem;
      border: 1px solid rgba(255, 255, 255, 0.25);
      border-radius: 999px;
      background: rgba(16, 14, 13, 0.9);
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.5);
    }
    .to-top.idle {
      opacity: 0;
      pointer-events: none;
    }
  }
</style>
