<script setup lang="ts">
  import type { TimelineEvent } from '~/data/events'
  import { freedomColor } from '~/utils/freedom'
  import { images } from '~/data/images'
  import { marks } from '~/data/marks'
  import { typo } from '~/utils/typo'

  const props = defineProps<{
    event: TimelineEvent
    side: 'left' | 'right'
    /** When set, the row belongs to a lane in a forked (dual-spine) era */
    lane?: 'world' | 'america' | null
    /** Dim this row because the reader is focusing the other lane */
    dimmed?: boolean
  }>()

  /**
   * The event's picture. Before the fork there is open ground on the far side
   * of the road from every card, and the picture hangs there as a framed
   * plate. After the fork, and on a phone, it sits inside the card instead.
   */
  const picture = computed(() => {
    const known = images[props.event.id]
    const src = props.event.image ?? known?.src
    if (!src) return null
    return {
      src,
      w: known?.w,
      h: known?.h,
      credit: known
        ? `${known.title} — ${known.artist} (${known.license})`
        : '',
    }
  })

  // the ratchet or torch, on the cards that carry one
  const mark = computed(() => marks[props.event.id])

  const dotColor = computed(() => freedomColor(props.event.freedom))

  const categoryLabel: Record<string, string> = {
    tyranny: 'Concentrated Power',
    liberty: 'Liberty Milestone',
    collectivist: 'Collectivism',
    war: 'War & Catastrophe',
    idea: 'Idea',
    civilization: 'Civilization',
  }

  const hasSplat = computed(
    () => props.event.category === 'collectivist' && props.event.magnitude >= 2
  )

  // Reveal-on-scroll handled as component state so re-renders (e.g. lane-focus
  // toggling) can never wipe the visibility class.
  const rootEl = ref<HTMLElement | null>(null)
  const revealed = ref(false)
  onMounted(() => {
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          revealed.value = true
          io.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    if (rootEl.value) io.observe(rootEl.value)
  })
</script>

<template>
  <div
    ref="rootEl"
    :data-year="event.year"
    class="event-row reveal"
    :class="[
      `side-${side}`,
      `cat-${event.category}`,
      lane ? `lane-${lane}` : '',
      { dimmed, visible: revealed, 'has-plate': picture && !lane },
    ]"
  >
    <!-- red blob splat for collectivist events -->
    <span
      v-if="hasSplat"
      class="splat"
      :class="`m${event.magnitude}`"
      aria-hidden="true"
    />
    <!-- spine dot -->
    <div class="dot-wrap">
      <span
        class="dot"
        :class="{ 'dot-blob': event.category === 'collectivist' }"
        :style="{
          background: dotColor,
          boxShadow: `0 0 14px 2px ${freedomColor(event.freedom, 0.55)}`,
        }"
      />
    </div>
    <!-- connector -->
    <div
      class="connector"
      :style="{ background: freedomColor(event.freedom, 0.45) }"
    />
    <!-- the picture, across the road from the card -->
    <figure v-if="picture && !lane" class="plate">
      <img
        :src="picture.src"
        :width="picture.w"
        :height="picture.h"
        :alt="event.title"
        :title="picture.credit"
        loading="lazy"
      />
    </figure>
    <!-- card -->
    <article class="card">
      <CardMark v-if="mark" :mark="mark" :corner="side" />
      <header class="card-head">
        <span class="icon" aria-hidden="true">{{ event.icon }}</span>
        <div class="head-text">
          <div class="meta">
            <span class="year">{{ event.yearLabel }}</span>
            <span class="cat">{{ categoryLabel[event.category] }}</span>
            <span
              v-if="event.track === 'america' && !lane"
              class="track-flag"
              title="American track"
              >🇺🇸</span
            >
          </div>
          <h3 class="title">{{ typo(event.title) }}</h3>
        </div>
      </header>
      <img
        v-if="picture"
        class="card-img"
        :src="picture.src"
        :width="picture.w"
        :height="picture.h"
        :alt="event.title"
        :title="picture.credit"
        loading="lazy"
      />
      <blockquote v-if="event.quote" class="pull">
        <p>"{{ event.quote.text }}"</p>
        <cite>{{ event.quote.who }}</cite>
      </blockquote>
      <p class="blurb">{{ typo(event.blurb) }}</p>
      <p v-if="event.source" class="source">{{ typo(event.source) }}</p>
    </article>
  </div>
</template>

<style scoped>
  .event-row {
    position: relative;
    display: flex;
    align-items: flex-start;
    padding: clamp(1.4rem, 3vh, 2.6rem) 0;
    transition:
      opacity 0.45s ease,
      filter 0.45s ease;
  }

  /* lane focus dimming */
  .event-row.dimmed {
    opacity: 0.14;
    filter: grayscale(0.9);
  }

  /* dual-lane positioning (desktop only; mobile falls back to section default) */
  @media (min-width: 761px) {
    /* the two roads run side by side down the middle (--lane-gap apart, set
     on the section); each one's cards hang off its outer side */
    .lane-world {
      --spine-x: calc(50% - var(--lane-gap) / 2);
      --card-cap: calc(
        50% - var(--lane-gap) / 2 - var(--connector-w, 3.2rem) - 0.75rem
      );
    }
    .lane-america {
      --spine-x: calc(50% + var(--lane-gap) / 2);
      --card-cap: calc(
        50% - var(--lane-gap) / 2 - var(--connector-w, 3.2rem) - 0.75rem
      );
    }
  }

  /* spine dot centred on the spine */
  .dot-wrap {
    position: absolute;
    left: var(--spine-x);
    top: calc(clamp(1.4rem, 3vh, 2.6rem) + 1.1rem);
    transform: translateX(-50%);
    z-index: 2;
  }
  .dot {
    display: block;
    width: 15px;
    height: 15px;
    border-radius: 50%;
    border: 2px solid rgba(255, 255, 255, 0.55);
  }
  .dot-blob {
    border-radius: 58% 42% 55% 45% / 45% 58% 42% 55%;
    transform: scale(1.35);
    border-color: rgba(255, 120, 120, 0.6);
  }

  /* red blob splat behind collectivist events */
  .splat {
    position: absolute;
    left: var(--spine-x);
    top: calc(clamp(1.4rem, 3vh, 2.6rem) + 1.5rem);
    width: 150px;
    height: 120px;
    transform: translate(-50%, -50%) rotate(-8deg);
    background: radial-gradient(
      closest-side,
      rgba(190, 30, 30, 0.42),
      rgba(150, 20, 20, 0.2) 48%,
      transparent 76%
    );
    border-radius: 63% 37% 54% 46% / 55% 48% 52% 45%;
    filter: blur(7px);
    pointer-events: none;
    z-index: 0;
  }
  .splat.m3 {
    width: 250px;
    height: 210px;
    transform: translate(-50%, -50%) rotate(11deg);
    border-radius: 42% 58% 47% 53% / 58% 41% 59% 42%;
  }

  /* connector from spine to card */
  .connector {
    position: absolute;
    top: calc(clamp(1.4rem, 3vh, 2.6rem) + 1.5rem);
    height: 1px;
    width: var(--connector-w, 3.2rem);
    z-index: 1;
  }
  .side-right .connector {
    left: var(--spine-x);
  }
  .side-left .connector {
    right: calc(100% - var(--spine-x));
  }

  .card {
    width: min(
      var(--card-w, 27rem),
      var(--card-cap, calc(50% - var(--connector-w, 3.2rem) - 1rem))
    );
    background: var(--era-surface, rgba(0, 0, 0, 0.34));
    border: 1px solid color-mix(in srgb, var(--era-accent) 22%, transparent);
    border-radius: 10px;
    padding: 1rem 1.15rem 1.05rem;
    backdrop-filter: blur(2px);
    position: relative;
    z-index: 1;
  }
  .side-right .card {
    margin-left: calc(var(--spine-x) + var(--connector-w, 3.2rem));
  }
  .side-left .card {
    margin-left: auto;
    margin-right: calc(100% - var(--spine-x) + var(--connector-w, 3.2rem));
  }

  .cat-collectivist .card {
    border-color: rgba(190, 60, 60, 0.45);
    background:
      radial-gradient(
        ellipse 130% 90% at 15% 0%,
        rgba(150, 30, 30, 0.28),
        transparent 60%
      ),
      var(--era-surface, rgba(0, 0, 0, 0.36));
  }
  .cat-liberty .card {
    border-color: rgba(80, 130, 220, 0.45);
    background:
      radial-gradient(
        ellipse 130% 90% at 15% 0%,
        rgba(40, 85, 180, 0.22),
        transparent 60%
      ),
      var(--era-surface, rgba(0, 0, 0, 0.36));
  }

  .card-head {
    display: flex;
    align-items: center;
    gap: 1rem;
  }
  /* as tall as the year and title together, in a box of its own */
  .icon {
    flex: none;
    width: 2.65rem;
    font-size: 2.5rem;
    line-height: 1;
    text-align: center;
    /* glyphs with no colour emoji (cuneiform 𒀭) are drawn in the text colour:
       give them the era's ink, not the page's pale default */
    color: var(--era-text);
  }
  .meta {
    display: flex;
    align-items: baseline;
    gap: 0.6rem;
    flex-wrap: wrap;
  }
  .year {
    font-family: var(--font-ui);
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: var(--era-accent);
  }
  .cat {
    font-family: var(--font-ui);
    font-size: 0.66rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--era-muted);
  }
  .track-flag {
    font-size: 0.75rem;
  }
  .title {
    margin: 0.15rem 0 0;
    font-family: var(--font-headline);
    font-size: 1rem;
    font-weight: 650;
    line-height: 1.25;
    color: var(--era-text);
  }
  .card-img {
    display: block;
    width: 100%;
    height: auto;
    max-height: 15rem;
    object-fit: cover;
    object-position: center 25%;
    margin-top: 0.7rem;
    border-radius: 4px;
    border: 1px solid color-mix(in srgb, var(--era-accent) 30%, transparent);
    /* a common tone, so pictures from forty centuries sit together */
    filter: sepia(0.08);
  }

  /* ── the plate: a framed picture on the open side of the road ── */
  .plate {
    position: absolute;
    top: clamp(1.4rem, 3vh, 2.6rem);
    margin: 0;
    width: min(23rem, calc(50% - var(--connector-w, 3.2rem) - 1.5rem));
    display: flex;
    z-index: 1;
  }
  .side-right .plate {
    right: calc(100% - var(--spine-x) + var(--connector-w, 3.2rem));
    justify-content: flex-end;
  }
  .side-left .plate {
    left: calc(var(--spine-x) + var(--connector-w, 3.2rem));
    justify-content: flex-start;
  }
  .plate img {
    display: block;
    width: auto;
    height: auto;
    max-width: 100%;
    max-height: 19rem;
    padding: 0.4rem;
    background: var(--era-surface, rgba(0, 0, 0, 0.4));
    border: 1px solid color-mix(in srgb, var(--era-accent) 45%, transparent);
    border-radius: 3px;
    box-shadow: 0 10px 26px rgba(0, 0, 0, 0.38);
    filter: sepia(0.08);
  }
  /* hung by hand: never quite square */
  .side-right .plate img {
    transform: rotate(-1.2deg);
  }
  .side-left .plate img {
    transform: rotate(1deg);
  }
  /* a row with a plate is at least as tall as the plate */
  .has-plate {
    min-height: 23rem;
  }
  /* where the plate hangs, the card does not repeat the picture */
  @media (min-width: 761px) {
    .has-plate .card-img {
      display: none;
    }
  }
  .blurb {
    margin: 0.65rem 0 0;
    font-size: 0.8rem;
    line-height: 1.55;
    color: var(--era-text);
    letter-spacing: -0.01em;
    /* no last line left with a single word on it */
    text-wrap: pretty;
  }

  /* the words that make a card a headline (straight quotes: the face draws
     curly ones like accents) */
  .pull {
    margin: 0.9rem 0 0.2rem;
    padding-left: 0.85rem;
    border-left: 3px solid var(--era-accent);
  }
  .pull p {
    margin: 0;
    font-family: var(--font-headline);
    font-size: 1.4rem;
    font-weight: 600;
    line-height: 1.2;
    color: var(--era-text);
    text-wrap: balance;
  }
  .pull cite {
    display: block;
    margin-top: 0.35rem;
    font-family: var(--font-ui);
    font-size: 0.7rem;
    font-style: normal;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--era-muted);
  }

  .source {
    margin: 0.6rem 0 0;
    padding-top: 0.5rem;
    border-top: 1px solid color-mix(in srgb, var(--era-accent) 16%, transparent);
    font-family: var(--font-ui);
    font-size: 0.74rem;
    line-height: 1.4;
    letter-spacing: 0.02em;
    color: var(--era-muted);
  }

  /* reveal animation */
  .reveal {
    opacity: 0;
    transform: translateY(26px);
    transition:
      opacity 0.7s ease,
      transform 0.7s ease;
  }
  .reveal.visible {
    opacity: 1;
    transform: none;
  }
  .reveal.visible.dimmed {
    opacity: 0.14;
  }

  /* ── mobile: spine hugs the left, all cards to the right ── */
  @media (max-width: 760px) {
    .card,
    .side-left .card,
    .side-right .card {
      width: auto;
      margin-left: calc(var(--spine-x) + 1.6rem);
      margin-right: 0.25rem;
    }
    .side-left .connector,
    .side-right .connector {
      left: var(--spine-x);
      right: auto;
      width: 1.6rem;
    }
    .splat {
      display: none;
    }
    .plate {
      display: none;
    }
    .has-plate {
      min-height: 0;
    }
  }
</style>
