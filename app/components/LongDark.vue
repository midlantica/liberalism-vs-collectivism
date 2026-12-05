<script setup lang="ts">
  /**
   * THE LONG DARK (decided December 4): the road between two events is as
   * long as the years between them, half a screen a century, the same pace
   * in every era. So the millennia take the room they took, and the modern
   * eras, where every few years matter, come crowded. The longer the stretch,
   * the lower the light.
   *
   * Only the centuries go by, marked on the road (each mark carries its year,
   * so the year at the head of the rail turns with them). Where a stretch
   * runs a hundred years or more the page says how long, and a picture of
   * the age, hung at its own date, fades up out of the dark as it passes and
   * fades away again (data/darkArt.ts).
   */
  import type { Standing } from '~/data/march'
  import type { DarkArt } from '~/data/darkArt'
  import { images } from '~/data/images'

  const props = defineProps<{
    from: number
    to: number
    index: number
    man: Standing
    art?: DarkArt[]
    /** in an era that starts before Christ, the years after him say AD */
    bc?: boolean
  }>()

  const years = computed(() => Math.max(0, props.to - props.from))

  /** each new century inside the stretch, placed by its year */
  const centuries = computed(() => {
    const out: { y: number; at: number }[] = []
    for (
      let c = Math.floor(props.from / 100) * 100 + 100;
      c < props.to;
      c += 100
    ) {
      // there is no year 0: the road goes from 1 BC to AD 1 unmarked
      if (c !== 0)
        out.push({ y: c, at: ((c - props.from) / years.value) * 100 })
    }
    return out
  })

  /** a year as the rail says it: 2500 BC, 100 AD (where BC is near), 700 */
  const yearSaid = (y: number) =>
    y < 0 ? `${-y} BC` : props.bc ? `${y} AD` : String(y)

  /** the words go in the widest space between the century marks */
  const wordsAt = computed(() => {
    const stops = [0, ...centuries.value.map((c) => c.at), 100]
    let a = 0
    let b = 100
    let widest = -1
    for (let i = 1; i < stops.length; i++) {
      if (stops[i]! - stops[i - 1]! > widest) {
        widest = stops[i]! - stops[i - 1]!
        a = stops[i - 1]!
        b = stops[i]!
      }
    }
    return (a + b) / 2
  })

  /**
   * The pictures, each at its own date, but never closer than seventy years
   * to the cards at either end, so it has dark to fade in and out of.
   */
  const pictures = computed(() =>
    (props.art ?? []).flatMap((a) => {
      const img = images[a.id]
      if (!img || !years.value) return []
      const margin = Math.min(50, (70 / years.value) * 100)
      const at = ((a.year - props.from) / years.value) * 100
      return [
        {
          ...a,
          img,
          at: Math.min(100 - margin, Math.max(margin, at)),
          credit: `${img.title} — ${img.artist} (${img.license})`,
        },
      ]
    })
  )

  const dim = computed(() => Math.min(0.55, years.value / 500))

  /** round to something a person would say: 1,346 → "1,350" */
  const said = computed(() => {
    const y = years.value
    const step = y >= 1000 ? 50 : y >= 300 ? 10 : 5
    return (Math.round(y / step) * step).toLocaleString('en-US')
  })
  const generations = computed(() => Math.round(years.value / 25))
  const lines = [
    'Nothing changes for the man in the field.',
    'Kings come and go. The plough stays where it is.',
    'The names of the masters change. The work does not.',
    'Born bound, died bound, and their children after them.',
  ]
  const line = computed(() => lines[props.index % lines.length])
</script>

<template>
  <div class="stretch" :style="{ '--years': years, '--dim': dim }">
    <figure
      v-for="p in pictures"
      :key="p.id"
      class="art"
      :style="{ top: `${p.at}%` }"
    >
      <img
        :src="p.img.src"
        :width="p.img.w"
        :height="p.img.h"
        :title="p.credit"
        alt=""
        loading="lazy"
        decoding="async"
      />
      <figcaption>{{ p.caption }}</figcaption>
    </figure>
    <span
      v-for="c in centuries"
      :key="c.y"
      class="century"
      :style="{ top: `${c.at}%` }"
      :data-year="c.y"
      aria-hidden="true"
      ><i /><b>{{ yearSaid(c.y) }}</b></span
    >
    <div v-if="years >= 100" class="words" :style="{ top: `${wordsAt}%` }">
      <p class="w-years">{{ said }} years pass</p>
      <p class="w-line">{{ generations }} generations. {{ line }}</p>
      <div class="w-gens" aria-hidden="true">
        <ManFigure v-for="g in generations" :key="g" :is="man" />
      </div>
    </div>
  </div>
</template>

<style scoped>
  .stretch {
    position: relative;
    height: calc(var(--years) * 0.5vh);
  }
  /* the light dims across the whole width of the page, road and all */
  .stretch::before {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    left: 50%;
    width: calc(100vw - var(--rail-w, 0px));
    transform: translateX(-50%);
    background: linear-gradient(
      180deg,
      transparent,
      rgba(0, 0, 0, var(--dim)) 25%,
      rgba(0, 0, 0, var(--dim)) 75%,
      transparent
    );
    pointer-events: none;
  }

  /* a century: a notch across the road and its year beside it */
  .century {
    position: absolute;
    z-index: 1;
    left: calc(var(--spine-x) - 11px);
    translate: 0 -50%;
    display: flex;
    align-items: center;
    gap: 0.7rem;
    font-family: var(--font-ui);
    font-size: 0.78rem;
    font-weight: 600;
    letter-spacing: 0.2em;
    white-space: nowrap;
  }
  /* light on a dark chip, so it reads on every era's ground, sand or stone */
  .century i {
    width: 22px;
    height: 3px;
    border-radius: 2px;
    background: #e8dcc0;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
  }
  .century b {
    padding: 0.12rem 0.55rem 0.1rem 0.75rem;
    border-radius: 999px;
    background: rgba(12, 11, 10, 0.55);
    font-weight: inherit;
    color: #e8dcc0;
  }

  .words {
    position: absolute;
    z-index: 1;
    right: calc(100% - var(--spine-x) + 2.4rem);
    width: min(23rem, 40%);
    translate: 0 -50%;
    text-align: right;
  }
  .w-years {
    margin: 0;
    font-family: var(--font-ui);
    font-size: 1.15rem;
    font-weight: 700;
    letter-spacing: 0.24em;
    text-transform: uppercase;
    color: #e8cf8a;
  }
  .w-line {
    margin: 0.35rem 0 0;
    font-family: var(--font-body);
    font-size: 0.98rem;
    line-height: 1.5;
    color: #dfddd6;
  }
  .w-gens {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    row-gap: 0.3rem;
    margin-top: 0.75rem;
    color: #e8cf8a;
    opacity: 0.85;
  }
  .w-gens > * {
    height: 1.1rem;
    margin-right: -0.22rem;
  }

  /* ── a picture of the age, across the road from the words: no frame, its
     edges lost in the dark, and it comes and goes as it passes ── */
  .art {
    position: absolute;
    z-index: 0;
    left: calc(var(--spine-x) + 6.5rem);
    width: min(30rem, calc(100% - var(--spine-x) - 8rem));
    display: flex;
    flex-direction: column;
    align-items: center;
    margin: 0;
    translate: 0 -50%;
    pointer-events: none;
    opacity: 0.7;
  }
  /* sized to the picture itself, so the soft edge falls on its own edge */
  .art img {
    display: block;
    width: auto;
    height: auto;
    max-width: 100%;
    max-height: 56vh;
    filter: sepia(0.3) saturate(0.75) brightness(0.9);
    -webkit-mask-image: radial-gradient(
      closest-side,
      #000 70%,
      transparent 100%
    );
    mask-image: radial-gradient(closest-side, #000 70%, transparent 100%);
  }
  .art figcaption {
    margin-top: 0.1rem;
    padding: 0.2rem 0.7rem;
    border-radius: 999px;
    background: rgba(12, 11, 10, 0.55);
    font-family: var(--font-ui);
    font-size: 0.68rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-align: center;
    text-transform: uppercase;
    color: #e8dcc0;
  }
  @supports (animation-timeline: view()) {
    .art {
      animation: art-pass linear both;
      animation-timeline: view();
    }
  }
  @keyframes art-pass {
    0% {
      opacity: 0;
    }
    38%,
    62% {
      opacity: 0.85;
    }
    100% {
      opacity: 0;
    }
  }

  @media (max-width: 760px) {
    .century {
      font-size: 0.72rem;
      gap: 0.5rem;
    }
    .words {
      left: calc(var(--spine-x) + 1.6rem);
      right: 0.5rem;
      width: auto;
      text-align: left;
    }
    .w-gens {
      justify-content: flex-start;
    }
    .w-years {
      font-size: 1rem;
      letter-spacing: 0.16em;
    }
    /* on a phone the picture hangs behind the words, fainter */
    .art {
      left: calc(var(--spine-x) + 1.2rem);
      right: 0.25rem;
      width: auto;
    }
    @keyframes art-pass {
      0% {
        opacity: 0;
      }
      38%,
      62% {
        opacity: 0.55;
      }
      100% {
        opacity: 0;
      }
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .art {
      animation: none;
    }
  }
</style>
