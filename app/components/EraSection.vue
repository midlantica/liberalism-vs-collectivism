<script setup lang="ts">
  import type { Era } from '~/data/eras'
  import { eventsForEra } from '~/data/events'
  import { freedomGradient } from '~/utils/freedom'

  const props = defineProps<{
    era: Era
    trackFocus?: 'both' | 'world' | 'america'
  }>()

  /** Chronological: earliest events at the top, latest at the bottom. */
  const displayEvents = computed(() => eventsForEra(props.era.id))

  const worldEvents = computed(() =>
    displayEvents.value.filter((e) => e.track === 'world')
  )
  const americaEvents = computed(() =>
    displayEvents.value.filter((e) => e.track === 'america')
  )

  /** Spine gradients (scores already in top→bottom display order). */
  const spineGradient = computed(() =>
    freedomGradient(displayEvents.value.map((e) => e.freedom))
  )
  const worldGradient = computed(() =>
    freedomGradient(
      (worldEvents.value.length ? worldEvents.value : displayEvents.value).map(
        (e) => e.freedom
      )
    )
  )
  const americaGradient = computed(() =>
    freedomGradient(
      (americaEvents.value.length
        ? americaEvents.value
        : displayEvents.value
      ).map((e) => e.freedom)
    )
  )

  /** The Industrial era is where the single road forks into two (1789). */
  const isForkStart = computed(
    () => props.era.forked && props.era.id === 'industrial'
  )

  function isDimmed(track: 'world' | 'america'): boolean {
    if (!props.era.forked) return false
    const focus = props.trackFocus ?? 'both'
    return focus !== 'both' && focus !== track
  }

  const sectionStyle = computed(() => ({
    background: props.era.theme.bg,
    '--era-accent': props.era.theme.accent,
    '--era-text': props.era.theme.text,
    '--era-muted': props.era.theme.muted,
  }))
</script>

<template>
  <section
    :id="`era-${era.id}`"
    class="era-section"
    :style="sectionStyle"
    :data-era="era.id"
  >
    <div
      v-if="era.theme.texture"
      class="texture"
      :style="{ backgroundImage: era.theme.texture }"
    />

    <!-- sticky era header — pinned to the top of the viewport -->
    <div class="era-sticky" aria-hidden="true">
      <span class="era-pill">
        <span class="es-name">{{ era.name }}</span>
        <span class="es-dates">{{ era.dates }}</span>
      </span>
    </div>

    <!-- era gate sits at the top: the first thing met on entering the era -->
    <EraGate :era="era" />

    <!-- ═════════ FORKED ERAS: two spines — the World and America ═════════ -->
    <div
      v-if="era.forked"
      class="era-body forked"
      :class="{ 'fork-start': isForkStart }"
    >
      <!-- the visual fork where one road splits into two (1789),
           sitting at the top — the past — of this era -->
      <div v-if="isForkStart" class="fork-split" aria-hidden="true">
        <svg viewBox="0 0 1000 190" preserveAspectRatio="none">
          <defs>
            <linearGradient id="fork-world" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#4a6fd4" />
              <stop offset="100%" stop-color="#b73a3a" />
            </linearGradient>
            <linearGradient id="fork-america" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#4a6fd4" />
              <stop offset="100%" stop-color="#3f6fe0" />
            </linearGradient>
          </defs>
          <path
            d="M500,0 C500,85 300,95 300,190"
            fill="none"
            stroke="url(#fork-world)"
            stroke-width="5"
            vector-effect="non-scaling-stroke"
          />
          <path
            d="M500,0 C500,85 700,95 700,190"
            fill="none"
            stroke="url(#fork-america)"
            stroke-width="5"
            vector-effect="non-scaling-stroke"
          />
        </svg>
        <p class="fork-caption">1776–1789 · the road forks</p>
      </div>

      <!-- lane headers -->
      <div class="lane-heads" aria-hidden="true">
        <span class="lane-head lh-world">🌍 The World</span>
        <span class="lane-head lh-america">🇺🇸 America</span>
      </div>

      <!-- dual spines (desktop) + merged spine (mobile) -->
      <div
        class="spine spine-lane spine-world"
        :style="{ background: worldGradient }"
      />
      <div
        class="spine spine-lane spine-america"
        :style="{ background: americaGradient }"
      />
      <div class="spine spine-mobile" :style="{ background: spineGradient }" />

      <EventCard
        v-for="ev in displayEvents"
        :key="ev.id"
        :event="ev"
        :side="ev.track === 'world' ? 'left' : 'right'"
        :lane="ev.track"
        :dimmed="isDimmed(ev.track)"
      />
    </div>

    <!-- ═════════ SINGLE-SPINE ERAS (before the fork) ═════════ -->
    <div v-else class="era-body">
      <div class="spine" :style="{ background: spineGradient }" />
      <EventCard
        v-for="(ev, i) in displayEvents"
        :key="ev.id"
        :event="ev"
        :side="i % 2 === 0 ? 'right' : 'left'"
      />
    </div>
  </section>
</template>

<style scoped>
  .era-section {
    position: relative;
    --spine-x: 50%;
  }
  .texture {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }

  /* sticky era header — full-width bar, flush with the top and sides */
  .era-sticky {
    position: sticky;
    top: 0;
    z-index: 20;
    pointer-events: none;
    height: 0;
  }
  .era-pill {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    display: flex;
    align-items: baseline;
    justify-content: center;
    gap: 1.35rem;
    padding: 1.05rem 1.9rem;
    background: rgba(8, 7, 6, 0.78);
    backdrop-filter: blur(8px);
    box-shadow: 0 6px 22px rgba(0, 0, 0, 0.55);
    white-space: nowrap;
    /* hidden on initial load — only revealed once the reader actually starts
     scrolling (see .scrolled toggled on <body> in app.vue, rule below) */
    opacity: 0;
    transform: translateY(-100%);
    transition:
      opacity 0.4s ease,
      transform 0.4s ease;
  }
  .es-name {
    font-family: var(--font-display);
    font-size: 1.875rem;
    font-weight: 700;
    color: var(--era-text);
    letter-spacing: 0.03em;
  }
  .es-dates {
    font-family: var(--font-ui);
    font-size: 1.2rem;
    font-weight: 700;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--era-accent);
  }

  .era-body {
    position: relative;
    max-width: 72rem;
    margin: 0 auto;
    padding: 1rem 1.25rem 4rem;
  }
  .spine {
    position: absolute;
    left: var(--spine-x);
    top: 0;
    bottom: 0;
    width: 5px;
    transform: translateX(-50%);
    border-radius: 3px;
    opacity: 0.9;
    z-index: 0;
  }

  /* ── forked layout ── */
  .spine-world {
    left: 30%;
  }
  .spine-america {
    left: 70%;
  }
  .spine-mobile {
    display: none;
  }

  .fork-start .spine-lane {
    top: calc(1rem + 190px + 0.5rem);
  }

  .fork-split {
    position: relative;
    height: 190px;
    margin: 0 0 0.5rem;
  }
  .fork-split svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    opacity: 0.9;
  }
  .fork-caption {
    position: absolute;
    top: 46%;
    left: 50%;
    transform: translateX(-50%);
    margin: 0;
    font-family: var(--font-ui);
    font-size: 0.68rem;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--era-muted);
    white-space: nowrap;
  }

  .lane-heads {
    position: sticky;
    top: 5.2rem;
    z-index: 5;
    display: flex;
    justify-content: space-between;
    pointer-events: none;
    padding: 0.1rem 0 0.6rem;
  }
  .lane-head {
    font-family: var(--font-ui);
    font-size: 0.68rem;
    font-weight: 700;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--era-muted);
    background: rgba(0, 0, 0, 0.45);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 999px;
    padding: 0.3rem 0.85rem;
    backdrop-filter: blur(4px);
  }
  .lh-world {
    margin-left: calc(30% - 4.5rem);
  }
  .lh-america {
    margin-right: calc(30% - 4.5rem);
  }

  @media (max-width: 760px) {
    .era-section {
      --spine-x: 1.4rem;
    }
    .era-body {
      padding-bottom: 3rem;
    }
    .spine-lane {
      display: none;
    }
    .spine-mobile {
      display: block;
      left: var(--spine-x);
    }
    .fork-split {
      display: none;
    }
    .fork-start .spine-mobile {
      top: 0;
    }
    .lane-heads {
      display: none;
    }
  }
</style>

<!-- unscoped: toggles the sticky era-pill's visibility based on <body class="scrolled">
     which is set once the reader actually starts scrolling (see app.vue) -->
<style>
  body.scrolled .era-pill {
    opacity: 1;
    transform: none;
  }
</style>
