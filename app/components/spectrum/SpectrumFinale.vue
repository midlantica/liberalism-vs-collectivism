<script setup lang="ts">
  import { acts, spending, steps } from '~/data/spectrum'
  import { typo } from '~/utils/typo'

  /** step copy may name the debt: {debt}, from Treasury's figure */
  const copy = useDebtCopy()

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
  /** the reader may pin the whole chart instead of following the camera */
  const whole = ref(false)
  const storyEl = ref<HTMLElement | null>(null)
  const stageEl = ref<HTMLElement | null>(null)
  const { step, goTo } = useScrollSteps(storyEl, stageEl, steps.length - 1)

  const act = computed(() => steps[step.value]!.act)
  const numerals = ['I', 'II', 'III', 'IV', 'V', 'VI']

  /* ── the bill: one number under each step of Act VI, read off the long
        line of federal spending. ── */
  function said(year: number) {
    const [, pct] = spending.filter(([y]) => y <= year).at(-1)!
    return `${pct < 10 ? '≈ ' : ''}${pct}%`
  }

  const { $track } = useNuxtApp()
  function toggleWhole() {
    whole.value = !whole.value
    if (whole.value) $track?.('act', 'whole-chart')
  }

  function goToAct(a: number) {
    goTo(steps.findIndex((s) => s.act === a))
  }

  /* ── the chart as one picture, to download or copy ── */
  const saveEl = ref<{ open: () => void } | null>(null)
  function onStageClick(event: MouseEvent) {
    if ((event.target as Element).closest('button, a')) return
    saveEl.value?.open()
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
      <!-- a click anywhere on the chart offers it as one picture to keep;
           its own controls (the Liberalism card) keep their clicks -->
      <div class="stage-box" @click="onStageClick">
        <SpectrumStage :step="step" :whole="whole" />
        <button
          type="button"
          class="save-chart"
          aria-haspopup="dialog"
          aria-label="Save the chart: download or copy it as a picture"
          @click.stop="saveEl?.open()"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" />
          </svg>
          <span>Save the chart</span>
        </button>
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
          @click="toggleWhole"
        >
          {{ whole ? 'Follow the story' : 'Whole chart' }}
        </button>
        <!-- where there is no hover to show the pill on the chart, the way to
             save it lives here instead -->
        <button
          type="button"
          class="act-save"
          aria-haspopup="dialog"
          aria-label="Save the chart: download or copy it as a picture"
          @click="saveEl?.open()"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" />
          </svg>
        </button>
      </nav>
    </div>

    <!-- ═════════ the story ═════════ -->
    <div ref="storyEl" class="story">
      <header class="story-head">
        <p class="story-kicker">Left to right</p>
        <h2 class="story-title">That line was never ours.</h2>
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
          <p class="step-text">{{ typo(copy(s.text)) }}</p>
          <StatSpark
            v-if="s.spend"
            label="Federal spending"
            :value="said(s.spend)"
            :unit="`of GDP in ${s.spend}`"
            :series="spending"
            :at="s.spend"
            :max="45"
          />
        </div>
      </article>
    </div>

    <SpectrumSave ref="saveEl" />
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
    cursor: zoom-in;
  }
  /* shown on hover; on a touch screen the acts row carries it instead */
  .save-chart {
    position: absolute;
    right: 0.6rem;
    bottom: 0.6rem;
    display: flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.38rem 0.75rem 0.34rem 0.6rem;
    border: 1px solid rgba(212, 161, 58, 0.45);
    border-radius: 999px;
    background: rgba(16, 15, 14, 0.82);
    color: var(--cream);
    font-family: var(--font-ui);
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    cursor: pointer;
    opacity: 0;
    transition:
      opacity 0.25s ease,
      background 0.2s ease,
      color 0.2s ease;
  }
  .save-chart svg,
  .act-save svg {
    width: 0.95rem;
    height: 0.95rem;
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .act-save {
    display: none;
    align-items: center;
    justify-content: center;
    margin-left: 0.35rem;
    padding: 0.28rem 0.6rem;
    border: 1px solid rgba(255, 255, 255, 0.35);
    border-radius: 999px;
    background: none;
    color: var(--cream);
    cursor: pointer;
  }
  .stage-box:hover .save-chart,
  .save-chart:focus-visible {
    opacity: 1;
  }
  .save-chart:hover,
  .save-chart:focus-visible {
    background: var(--gold);
    color: #14120f;
    outline: none;
  }
  @media (hover: none) {
    .save-chart {
      display: none;
    }
    .act-save {
      display: flex;
    }
  }
  /* sits at the end of the acts row, under the chart */
  .view-toggle {
    margin-left: 0.8rem;
    padding: 0.28rem 0.8rem;
    border: 1px solid rgba(255, 255, 255, 0.35);
    border-radius: 999px;
    background: none;
    color: var(--cream);
    font-family: var(--font-ui);
    font-size: 0.66rem;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    cursor: pointer;
  }
  .view-toggle:hover {
    background: var(--gold);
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
    color: #a7a59e;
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
    color: #dfddd6;
  }
  .act-chip.current {
    color: #14120f;
    background: var(--gold);
    border-color: var(--gold);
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
    color: var(--cream);
    text-wrap: balance;
  }
  .story-lede {
    margin: 1.2rem 0 0;
    font-size: 1.08rem;
    line-height: 1.65;
    font-style: italic;
    color: #cbc9c2;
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
    border-bottom: 1px solid rgba(212, 161, 58, 0.28);
    font-family: var(--font-ui);
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 0.24em;
    text-transform: uppercase;
    color: var(--gold);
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
    color: var(--cream);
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
    color: #dddbd4;
  }

  @media (min-width: 901px) {
    /* one line, so it can be no wider than the story column, which stays
       25rem however big the screen: past 2.3rem it ran under the chart */
    .story-title {
      font-size: clamp(2rem, 3vw, 2.3rem);
      white-space: nowrap;
    }
  }

  /* ═════════ stacked: the chart pinned on top, the story beneath it ═════════ */
  @media (max-width: 900px) {
    .finale {
      display: block;
    }
    /* the stage starts under the section's sticky header, not behind it:
       the header is its padding plus one line of a name set at
       clamp(1.3rem, 6vw, 1.85rem) (see EraStickyHeader) */
    .stage-col {
      height: 58vh;
      height: 58svh;
      padding: calc(2.55rem + 1.1 * clamp(1.3rem, 6vw, 1.85rem)) 0 0;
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
    .act-save {
      flex: none;
      margin: 0;
      padding: 0 0.7rem;
      border: none;
      border-left: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: 0;
    }
    .act-chip.current {
      background: var(--gold);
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
