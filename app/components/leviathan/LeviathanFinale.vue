<script setup lang="ts">
  import { steps } from '~/data/leviathan'
  import { typo } from '~/utils/typo'

  /** step copy may name the debt: {debt}, from Treasury's figure */
  const copy = useDebtCopy()

  /**
   * THE LEVIATHAN — after the Spectrum shows how far the flag has slid, this
   * shows what the slide does to the people under it. The stage is pinned;
   * the story scrolls past it (see useScrollSteps).
   */
  const storyEl = ref<HTMLElement | null>(null)
  const stageEl = ref<HTMLElement | null>(null)
  const { step, goTo } = useScrollSteps(storyEl, stageEl, steps.length - 1)

  /** the word for each step on the tracker under the stage */
  const SHORT: Record<string, string> = {
    help: 'It helps',
    grows: 'It grows',
    corrupts: 'It corrupts',
    dependent: 'Dependence',
    demoralized: 'Demoralized',
    cradles: 'Empty cradles',
    whopays: 'Who pays?',
    import: 'Import the payers',
    priesthood: 'The new priesthood',
    weight: 'The debt',
    collapse: 'The fall',
    extinction: 'A people gone',
    quote: 'Gibbon',
    up: 'The way back',
  }
</script>

<template>
  <section id="leviathan" class="lev" data-era="leviathan">
    <EraStickyHeader
      class="lev-sticky"
      name="The Leviathan"
      detail="What the machine does to a people"
      accent="#e0703a"
    />

    <!-- ═════════ the pinned stage ═════════ -->
    <div ref="stageEl" class="stage-col">
      <div class="stage-box">
        <LeviathanStage :step="step" />
      </div>
      <nav class="track" aria-label="Steps of the Leviathan">
        <button
          v-for="(st, i) in steps"
          :key="st.id"
          class="tick"
          :class="{ current: i === step, done: i < step }"
          :aria-current="i === step ? 'step' : undefined"
          :aria-label="SHORT[st.id]"
          :title="SHORT[st.id]"
          @click="goTo(i)"
        />
        <span class="track-label">{{ SHORT[steps[step]!.id] }}</span>
      </nav>
    </div>

    <!-- ═════════ the story ═════════ -->
    <div ref="storyEl" class="story">
      <header class="story-head">
        <p class="story-kicker">After the slide</p>
        <h2 class="story-title">The giant, unchained.</h2>
        <p class="story-lede">
          In 1651 Thomas Hobbes drew the state as a giant crowned man whose body
          is made of his subjects. He called it Leviathan, and he meant it as a
          compliment. The Founders’ answer was to chain it. This is what happens
          when the chains come off and the giant is fed for a hundred years.
        </p>
      </header>

      <article
        v-for="(s, i) in steps"
        :key="s.id"
        class="step"
        :class="[{ current: i === step }, `step-${s.id}`]"
      >
        <div class="step-card">
          <p class="step-kicker">{{ typo(s.kicker) }}</p>
          <h3 class="step-title">{{ typo(s.title) }}</h3>
          <p class="step-text">{{ typo(copy(s.text)) }}</p>
          <StatSpark
            v-if="s.stat"
            :label="s.stat.label"
            :value="s.stat.value"
            :unit="s.stat.unit"
            :series="s.stat.series"
            :projected="s.stat.projected"
            :ref-line="s.stat.refLine"
            :max="s.stat.max"
            :source="s.stat.source"
          />
          <p v-if="s.links" class="step-links">
            <template v-for="(l, j) in s.links" :key="l.href">
              <span v-if="j" aria-hidden="true"> · </span>
              <a :href="l.href" target="_blank" rel="noopener">{{ l.label }}</a>
            </template>
          </p>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
  .lev {
    position: relative;
    display: grid;
    grid-template-columns: minmax(18rem, 25rem) minmax(0, 1fr);
    background:
      radial-gradient(
        ellipse 70% 40% at 70% 0%,
        rgba(150, 60, 20, 0.18),
        transparent 70%
      ),
      radial-gradient(
        ellipse 70% 35% at 70% 100%,
        rgba(150, 30, 20, 0.24),
        transparent 70%
      ),
      #0f0d0c;
  }
  .lev-sticky {
    grid-row: 1;
    grid-column: 1 / -1;
  }

  /* ═════════ the pinned stage ═════════ */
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
    gap: 0.6rem;
  }
  .stage-box {
    position: relative;
    flex: 1;
    min-height: 0;
  }

  /* the tracker: a tick per step, and the current one's name */
  .track {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.3rem;
    min-height: 1.6rem;
  }
  .tick {
    width: 0.62rem;
    height: 0.62rem;
    padding: 0;
    border: 1px solid rgba(255, 255, 255, 0.3);
    border-radius: 50%;
    background: none;
    cursor: pointer;
    transition:
      background 0.3s ease,
      border-color 0.3s ease,
      transform 0.3s ease;
  }
  .tick:hover {
    border-color: #e0703a;
  }
  .tick.done {
    background: rgba(224, 112, 58, 0.45);
    border-color: transparent;
  }
  .tick.current {
    background: #e0703a;
    border-color: #e0703a;
    transform: scale(1.35);
  }
  .track-label {
    min-width: 9.5rem;
    margin-left: 0.6rem;
    font-family: var(--font-ui);
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--cream);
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
    color: #e0703a;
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
    min-height: 88vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 1rem 0;
  }
  .step:last-child {
    min-height: 100vh;
  }
  .step-card {
    opacity: 0.5;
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
    line-height: 1.1;
    color: var(--cream);
  }
  .step-title {
    margin: 0 0 0.45rem;
    font-family: var(--font-ui);
    font-size: 1.1rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #f08a5a;
    line-height: 1.15;
  }
  .step-text {
    margin: 0;
    font-size: 1rem;
    line-height: 1.66;
    color: #dddbd4;
  }
  .step-links {
    margin: 0.9rem 0 0;
    font-family: var(--font-ui);
    font-size: 0.86rem;
    letter-spacing: 0.03em;
    line-height: 1.5;
    color: #8f887a;
  }
  .step-links a {
    color: #e0703a;
    text-decoration: underline;
    text-decoration-color: rgba(224, 112, 58, 0.45);
    text-underline-offset: 0.18em;
  }
  .step-links a:hover {
    color: #f0905a;
    text-decoration-color: currentColor;
  }
  /* the hopeful turn reads in the colour of the top of the freedom axis */
  .step-up .step-title {
    color: #7aa8f0;
  }

  @media (min-width: 901px) {
    .story-title {
      font-size: clamp(2rem, 3vw, 2.7rem);
    }
  }

  /* ═════════ stacked: the stage pinned on top, the story beneath it ═════════ */
  @media (max-width: 900px) {
    .lev {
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
      background: #0f0d0c;
      box-shadow: 0 8px 22px rgba(0, 0, 0, 0.6);
    }
    .stage-box :deep(.lev-stage) {
      border-radius: 0;
    }
    .track {
      gap: 0.22rem;
      padding: 0.25rem 0.5rem;
      background: #0b0a09;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
    }
    .tick {
      width: 0.5rem;
      height: 0.5rem;
    }
    .track-label {
      min-width: 0;
      font-size: 0.64rem;
    }
    .story {
      padding: 0 1.25rem;
    }
    .story-head {
      min-height: 36vh;
      padding: 2.5rem 0 1rem;
    }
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
