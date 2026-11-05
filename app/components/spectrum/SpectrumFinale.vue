<script setup lang="ts">
  import { acts, spending, steps } from '~/data/spectrum'
  import { typo } from '~/utils/typo'

  /**
   * THE SPECTRUM — the finale.
   *
   * The chart is pinned; the story scrolls past it as ordinary blocks of text.
   * Whichever block has reached the reading line is the current step, and the
   * stage draws that step. Nothing is keyed to scroll distance, so the story
   * can be read at any pace, backwards, or entered half-way.
   *
   * Before the page is interactive the stage shows the LAST step — the whole
   * finished chart — so a reader without scripts still gets the graphic.
   */
  const step = ref(steps.length - 1)
  /** the reader may pin the whole chart instead of following the camera */
  const whole = ref(false)
  const storyEl = ref<HTMLElement | null>(null)
  const stageEl = ref<HTMLElement | null>(null)

  /** where on the screen a block has to arrive to become the current step */
  function readingLine(): number {
    const stage = stageEl.value?.getBoundingClientRect()
    const h = window.innerHeight
    // side by side: a little below the middle. stacked: in the middle of the
    // space the pinned stage leaves underneath itself.
    const stacked = stage && stage.width > window.innerWidth * 0.8
    return stacked ? stage.bottom + (h - stage.bottom) * 0.55 : h * 0.6
  }

  let ticking = false
  function onScroll() {
    if (ticking) return
    ticking = true
    requestAnimationFrame(() => {
      ticking = false
      const els = storyEl.value?.querySelectorAll<HTMLElement>('.step')
      if (!els) return
      const line = readingLine()
      let current = 0
      els.forEach((el, i) => {
        if (el.getBoundingClientRect().top <= line) current = i
      })
      step.value = current
    })
  }

  onMounted(() => {
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    onScroll()
  })
  onUnmounted(() => {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
  })

  const act = computed(() => steps[step.value]!.act)
  const numerals = ['I', 'II', 'III', 'IV', 'V', 'VI']

  /* ── the bill: one number under each step of Act VI, and where it sits on
        the long line. The line is drawn once; each step lights its own part. ── */
  const SPARK = { w: 240, h: 54, pad: 5 }
  const sx = (year: number) =>
    SPARK.pad +
    ((year - spending[0]![0]) / (spending.at(-1)![0] - spending[0]![0])) *
      (SPARK.w - 2 * SPARK.pad)
  const sy = (pct: number) =>
    SPARK.h - SPARK.pad - (pct / 45) * (SPARK.h - 2 * SPARK.pad)
  const path = (pts: typeof spending) =>
    pts
      .map(
        ([y, p], i) => `${i ? 'L' : 'M'}${sx(y).toFixed(1)} ${sy(p).toFixed(1)}`
      )
      .join(' ')
  const sparkAll = path(spending)
  function bill(year: number) {
    const upTo = spending.filter(([y]) => y <= year)
    const [, pct] = upTo.at(-1)!
    return {
      year,
      pct,
      said: `${pct < 10 ? '≈ ' : ''}${pct}%`,
      soFar: path(upTo),
      x: sx(year),
      y: sy(pct),
    }
  }

  function goToAct(a: number) {
    const i = steps.findIndex((s) => s.act === a)
    storyEl.value
      ?.querySelectorAll<HTMLElement>('.step')
      [i]?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }
</script>

<template>
  <section id="spectrum" class="finale" data-era="spectrum">
    <EraStickyHeader
      class="finale-sticky"
      name="Dueling Spectrums"
      detail="The political map redrawn"
      accent="#e05252"
    />

    <!-- ═════════ the pinned chart ═════════ -->
    <div ref="stageEl" class="stage-col">
      <div class="stage-box">
        <SpectrumStage :step="step" :whole="whole" />
      </div>
      <nav class="acts" aria-label="Acts of the Spectrum">
        <button
          v-for="(name, a) in acts"
          :key="name"
          class="act-chip"
          :class="{ current: a === act, done: a < act }"
          :aria-current="a === act ? 'step' : undefined"
          :title="name"
          @click="goToAct(a)"
        >
          <b>{{ numerals[a] }}</b>
          <span>{{ name }}</span>
        </button>

        <button
          class="view-toggle"
          :aria-pressed="whole"
          :title="
            whole
              ? 'Follow the story: zoom to the part being discussed'
              : 'Hold the whole chart in view'
          "
          @click="whole = !whole"
        >
          {{ whole ? 'Follow the story' : 'Whole chart' }}
        </button>
      </nav>
    </div>

    <!-- ═════════ the story ═════════ -->
    <div ref="storyEl" class="story">
      <header class="story-head">
        <p class="story-kicker">The finale</p>
        <h2 class="story-title">Dueling Spectrums</h2>
        <p class="story-lede">
          You have been told politics runs from left to right. There are two
          spectrums, and they run across each other. We are not on the Left's
          line at all — and we want our word back.
        </p>
      </header>

      <article
        v-for="(s, i) in steps"
        :key="s.id"
        class="step"
        :class="{ current: i === step }"
      >
        <p v-if="i === 0 || steps[i - 1]!.act !== s.act" class="step-act">
          <b>{{ numerals[s.act] }}</b> {{ acts[s.act] }}
        </p>
        <div class="step-card">
          <p class="step-kicker">{{ typo(s.kicker) }}</p>
          <h3 class="step-title">{{ typo(s.title) }}</h3>
          <p class="step-text">{{ typo(s.text) }}</p>
          <figure v-if="s.spend" class="bill">
            <figcaption>
              <span class="bill-label">Federal spending</span>
              <b class="bill-num">{{ bill(s.spend).said }}</b>
              <span class="bill-unit">of GDP in {{ s.spend }}</span>
            </figcaption>
            <svg
              class="bill-spark"
              :viewBox="`0 0 ${SPARK.w} ${SPARK.h}`"
              role="img"
              :aria-label="`Federal spending as a share of GDP, 1792 to 2024. In ${s.spend}: about ${bill(s.spend).pct} percent.`"
            >
              <line
                class="bill-base"
                :x1="SPARK.pad"
                :x2="SPARK.w - SPARK.pad"
                :y1="sy(0)"
                :y2="sy(0)"
              />
              <path class="bill-all" :d="sparkAll" />
              <path class="bill-sofar" :d="bill(s.spend).soFar" />
              <circle
                class="bill-dot"
                :cx="bill(s.spend).x"
                :cy="bill(s.spend).y"
                r="4.5"
              />
            </svg>
          </figure>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
  .finale {
    position: relative;
    display: grid;
    grid-template-columns: minmax(18rem, 25rem) minmax(0, 1fr);
    background:
      radial-gradient(
        ellipse 70% 40% at 70% 0%,
        rgba(40, 70, 150, 0.22),
        transparent 70%
      ),
      radial-gradient(
        ellipse 70% 35% at 70% 100%,
        rgba(150, 30, 20, 0.22),
        transparent 70%
      ),
      #100f0e;
  }
  .finale-sticky {
    grid-row: 1;
    grid-column: 1 / -1;
  }

  /* ═════════ the pinned chart ═════════ */
  .stage-col {
    grid-column: 2;
    grid-row: 1;
    position: sticky;
    top: 0;
    align-self: start;
    height: 100vh;
    height: 100dvh;
    display: flex;
    flex-direction: column;
    padding: clamp(7.5rem, 14vh, 9rem) 0.9rem 0.7rem 0.4rem;
    gap: 0.7rem;
  }
  .stage-box {
    position: relative;
    flex: 1;
    min-height: 0;
  }
  /* sits at the end of the acts row, under the chart */
  .view-toggle {
    margin-left: 0.8rem;
    padding: 0.28rem 0.8rem;
    border: 1px solid rgba(255, 255, 255, 0.35);
    border-radius: 999px;
    background: none;
    color: #e9e2d4;
    font-family: var(--font-ui);
    font-size: 0.66rem;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    cursor: pointer;
  }
  .view-toggle:hover {
    background: #e8d9a8;
    color: #14120f;
  }

  .acts {
    display: flex;
    justify-content: center;
    gap: 0.35rem;
    flex-wrap: wrap;
  }
  .act-chip {
    display: flex;
    align-items: baseline;
    gap: 0.4rem;
    padding: 0.28rem 0.7rem;
    border: 1px solid rgba(255, 255, 255, 0.14);
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.04);
    color: #aca594;
    font-family: var(--font-ui);
    font-size: 0.66rem;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    cursor: pointer;
    transition:
      color 0.3s ease,
      border-color 0.3s ease,
      background 0.3s ease;
  }
  .act-chip b {
    font-family: var(--font-display);
    font-size: 0.72rem;
    letter-spacing: 0;
  }
  /* only the act being read spells out its name; the rest are numerals */
  .act-chip:not(.current) span {
    display: none;
  }
  .act-chip:hover,
  .act-chip.done {
    color: #e4ddcb;
  }
  .act-chip.current {
    color: #14120f;
    background: #e8d9a8;
    border-color: #e8d9a8;
  }

  /* ═════════ the story ═════════ */
  .story {
    grid-column: 1;
    grid-row: 1;
    padding: 0 1.2rem 0 2rem;
  }
  .story-head {
    min-height: 62vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: clamp(7.5rem, 14vh, 9rem) 0 2rem;
  }
  .story-kicker {
    margin: 0 0 0.8rem;
    font-family: var(--font-ui);
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.32em;
    text-transform: uppercase;
    color: #e05252;
  }
  .story-title {
    margin: 0;
    font-family: var(--font-display);
    font-size: clamp(2.2rem, 4.2vw, 3.4rem);
    line-height: 1.05;
    color: #ece5d3;
  }
  .story-lede {
    margin: 1.2rem 0 0;
    font-size: 1.08rem;
    line-height: 1.65;
    font-style: italic;
    color: #d0c9b8;
  }

  .step {
    min-height: 82vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 1rem 0;
  }
  .step:last-child {
    min-height: 100vh;
  }
  .step-act {
    margin: 0 0 1.2rem;
    padding-bottom: 0.5rem;
    border-bottom: 1px solid rgba(232, 217, 168, 0.28);
    font-family: var(--font-ui);
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 0.24em;
    text-transform: uppercase;
    color: #e8d9a8;
  }
  .step-act b {
    display: inline-block;
    min-width: 1.6rem;
    font-family: var(--font-display);
    font-size: 1rem;
    letter-spacing: 0;
  }
  .step-card {
    opacity: 0.55;
    transition: opacity 0.5s ease;
  }
  .step.current .step-card {
    opacity: 1;
  }
  .step-kicker {
    margin: 0 0 0.6rem;
    font-family: var(--font-display);
    font-size: clamp(1.0875rem, 1.725vw, 1.425rem);
    font-style: italic;
    font-weight: 700;
    line-height: 1;
    color: #ece5d3;
  }
  .step-title {
    margin: 0 0 0.45rem;
    font-family: var(--font-ui);
    font-size: 1.1rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #7aa3e8;
    line-height: 1.15;
  }
  .step-text {
    margin: 0;
    font-size: 1.02rem;
    line-height: 1.7;
    color: #e2dbcb;
  }

  /* ── the bill: a headline number and the line it sits on ── */
  .bill {
    display: flex;
    align-items: flex-end;
    gap: 1rem;
    margin: 1.1rem 0 0;
    padding-top: 0.8rem;
    border-top: 1px solid rgba(232, 217, 168, 0.22);
  }
  .bill figcaption {
    flex: none;
    display: flex;
    flex-direction: column;
    font-family: var(--font-ui);
    line-height: 1.1;
  }
  .bill-label,
  .bill-unit {
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: #bfb7a5;
  }
  .bill-num {
    margin: 0.1rem 0;
    font-size: 2.5rem;
    font-weight: 800;
    letter-spacing: 0.01em;
    line-height: 1;
    font-variant-numeric: tabular-nums;
    color: #ece5d3;
  }
  .bill-spark {
    flex: 1;
    min-width: 0;
    max-width: 15rem;
    height: auto;
    overflow: visible;
  }
  .bill-base {
    stroke: rgba(255, 255, 255, 0.16);
    stroke-width: 1;
  }
  .bill-all,
  .bill-sofar {
    fill: none;
    stroke-width: 2;
    stroke-linejoin: round;
    stroke-linecap: round;
    vector-effect: non-scaling-stroke;
  }
  .bill-all {
    stroke: rgba(255, 255, 255, 0.2);
  }
  .bill-sofar {
    stroke: #e2574c;
  }
  .bill-dot {
    fill: #e2574c;
    stroke: #100f0e;
    stroke-width: 2;
  }

  @media (min-width: 901px) {
    .story-title {
      font-size: clamp(2rem, 3vw, 2.7rem);
      white-space: nowrap;
    }
  }

  /* ═════════ stacked: the chart pinned on top, the story beneath it ═════════ */
  @media (max-width: 900px) {
    .finale {
      display: block;
    }
    .stage-col {
      height: 54vh;
      height: 54svh;
      padding: 0;
      gap: 0;
      z-index: 5;
      background: #100f0e;
      box-shadow: 0 8px 22px rgba(0, 0, 0, 0.6);
    }
    .acts {
      flex-wrap: nowrap;
      gap: 0;
      background: #0b0a09;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
    }
    .act-chip {
      flex: 1;
      justify-content: center;
      padding: 0.3rem 0;
      border: none;
      border-radius: 0;
      background: none;
    }
    .act-chip span {
      display: none;
    }
    .view-toggle {
      flex: none;
      margin: 0;
      border: none;
      border-left: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: 0;
      font-size: 0.6rem;
    }
    .act-chip.current {
      background: #e8d9a8;
    }
    .story {
      padding: 0 1.25rem;
    }
    .story-head {
      min-height: 36vh;
      padding: 2.5rem 0 1rem;
    }
    /* each block is tall enough that only one sits under the chart at a time */
    .step {
      min-height: 62vh;
      min-height: 62svh;
      justify-content: flex-start;
      padding-top: 1.4rem;
    }
    .step:last-child {
      min-height: 80vh;
    }
    .step-text {
      font-size: 0.98rem;
      line-height: 1.6;
    }
  }
</style>
