<script setup lang="ts">
  /**
   * A stretch of the road where nothing is marked — because, for the man in
   * the field, nothing changed. Placed between two events that lie centuries
   * apart, so the reader feels the distance instead of skipping it.
   *
   * The panel looks the same in every era on purpose: it is the page speaking,
   * not the age, and the hourglass on it never stops. Only the men in it
   * change: one figure from THE MARCH per generation, all of them the same.
   */
  import type { Standing } from '~/data/march'

  const props = defineProps<{ years: number; index: number; man: Standing }>()

  /** round to something a person would say: 1,346 → "1,350" */
  const said = computed(() => {
    const y = props.years
    const step = y >= 1000 ? 50 : y >= 300 ? 10 : 5
    return (Math.round(y / step) * step).toLocaleString('en-US')
  })

  const generations = computed(() => Math.round(props.years / 25))

  const lines = [
    'Nothing changes for the man in the field.',
    'Kings come and go. The plough stays where it is.',
    'The names of the masters change. The work does not.',
    'Born bound, died bound, and their children after them.',
  ]
  const line = computed(() => lines[props.index % lines.length])
</script>

<template>
  <div class="time-gap" aria-label="Time passes">
    <div class="tg-panel">
      <!-- the hourglass: sand drains, the glass turns over, and it starts again -->
      <svg class="tg-glass" viewBox="0 0 48 64" aria-hidden="true">
        <g class="glass-turn">
          <path
            class="glass-frame"
            d="M8 4h32M8 60h32M12 4c0 14 12 20 12 28S12 46 12 60M36 4c0 14-12 20-12 28s12 14 12 28"
          />
          <clipPath :id="`tg-top-${index}`">
            <path
              d="M13.5 6h21c-.6 12-10.5 18-10.5 25C24 24 14.100 18 13.500 6z"
            />
          </clipPath>
          <clipPath :id="`tg-bot-${index}`">
            <path
              d="M24 33c0 7 9.900 13 10.500 25h-21C14.100 46 24 40 24 33z"
            />
          </clipPath>
          <g :clip-path="`url(#tg-top-${index})`">
            <rect class="sand sand-top" x="10" y="6" width="28" height="26" />
          </g>
          <g :clip-path="`url(#tg-bot-${index})`">
            <rect class="sand sand-bot" x="10" y="32" width="28" height="26" />
          </g>
          <line class="sand-stream" x1="24" y1="31" x2="24" y2="57" />
        </g>
      </svg>
      <div class="tg-words">
        <p class="tg-years">{{ said }} years pass</p>
        <p class="tg-line">{{ generations }} generations. {{ line }}</p>
        <div class="tg-gens" aria-hidden="true">
          <ManFigure v-for="g in generations" :key="g" :is="man" />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
  .time-gap {
    position: relative;
    z-index: 1;
    display: flex;
    justify-content: center;
    /* the gap itself is tall: the reader has to scroll through the centuries */
    padding: clamp(5rem, 16vh, 10rem) 1rem;
  }

  /* one panel, the same in every era */
  .tg-panel {
    display: flex;
    align-items: center;
    gap: 1.4rem;
    width: min(34rem, 100%);
    padding: 1.3rem 1.8rem 1.3rem 1.5rem;
    background: #14110f;
    border: 1px solid #6b5a34;
    border-radius: 8px;
    box-shadow:
      0 0 0 4px rgba(20, 17, 15, 0.55),
      0 14px 34px rgba(0, 0, 0, 0.45);
  }
  .tg-years {
    margin: 0;
    font-family: var(--font-ui);
    font-size: 1.25rem;
    font-weight: 700;
    letter-spacing: 0.24em;
    text-transform: uppercase;
    color: #e8cf8a;
  }
  .tg-line {
    margin: 0.4rem 0 0;
    font-family: var(--font-body);
    font-size: 1rem;
    line-height: 1.5;
    color: #dfddd6;
  }

  /* one man per generation, shoulder to shoulder */
  .tg-gens {
    display: flex;
    flex-wrap: wrap;
    row-gap: 0.3rem;
    margin-top: 0.85rem;
    color: #e8cf8a;
  }
  .tg-gens > * {
    height: 1.15rem;
    margin-right: -0.22rem;
  }

  /* ── the hourglass ── */
  .tg-glass {
    flex: none;
    width: 3.2rem;
    height: auto;
    overflow: visible;
  }
  .glass-frame {
    fill: none;
    stroke: #e8cf8a;
    stroke-width: 2.4;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .sand {
    fill: #e8cf8a;
  }
  .sand-stream {
    stroke: #e8cf8a;
    stroke-width: 1.4;
    stroke-dasharray: 2 2;
  }
  .glass-turn {
    transform-origin: 24px 32px;
    animation: glass-turn 6s ease-in-out infinite;
  }
  /* the top empties from above; the bottom fills from below */
  .sand-top {
    animation: sand-top 6s linear infinite;
  }
  .sand-bot {
    animation: sand-bot 6s linear infinite;
  }
  .sand-stream {
    animation:
      sand-fall 0.4s linear infinite,
      sand-run 6s linear infinite;
  }
  @keyframes sand-top {
    0% {
      transform: translateY(0);
    }
    80%,
    100% {
      transform: translateY(26px);
    }
  }
  @keyframes sand-bot {
    0% {
      transform: translateY(26px);
    }
    80%,
    100% {
      transform: translateY(0);
    }
  }
  @keyframes sand-fall {
    to {
      stroke-dashoffset: -4;
    }
  }
  @keyframes sand-run {
    0%,
    78% {
      opacity: 1;
    }
    80%,
    100% {
      opacity: 0;
    }
  }
  @keyframes glass-turn {
    0%,
    84% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(180deg);
    }
  }

  @media (max-width: 760px) {
    .time-gap {
      justify-content: flex-start;
      padding-left: 2.6rem;
      padding-right: 0.25rem;
    }
    .tg-panel {
      gap: 1rem;
      padding: 1rem 1.1rem;
    }
    .tg-years {
      font-size: 1.02rem;
      letter-spacing: 0.16em;
    }
    .tg-line {
      font-size: 0.98rem;
    }
    .tg-glass {
      width: 2.4rem;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .glass-turn,
    .sand,
    .sand-stream {
      animation: none;
    }
  }
</style>
