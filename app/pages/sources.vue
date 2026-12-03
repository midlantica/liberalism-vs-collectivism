<script setup lang="ts">
  import { usEraSources as us } from '~/data/usEraSources'
  import { steps as leviathanSteps } from '~/data/leviathan'
  import { SPENDING_SOURCE } from '~/data/spectrum'
  import { events } from '~/data/events'
  import { typo } from '~/utils/typo'
  import { rulers, tollText } from '~/data/reckoning'
  import { marks } from '~/data/marks'

  /**
   * Every source the site leans on, in one place:
   *   the United States eras  — read from United-States-Eras-Sources.txt
   *   the Leviathan           — the source named on each statistic
   *   the Spectrum            — the spending line under Act VI
   *   the Reckoning           — all 22 rulers on the graphic
   *   the timeline            — each card's sources and notes, which the
   *                             card itself links to (#card-<event id>)
   *   the pictures            — the same credits as the foot of the main page
   */
  const { public: pub } = useRuntimeConfig()
  const title = 'Sources and notes — The Long Road to Freedom'
  const description =
    'Where every figure on The Long Road to Freedom comes from: federal spending, debt, payroll, war deaths, tax rates and more, checked against primary data.'
  useHead({
    link: [{ rel: 'canonical', href: `${pub.siteUrl}/sources` }],
  })
  // the link preview keeps the site's card (app.vue) but names this page
  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
  })

  const keys = new Set(us.keys.map((k) => k.key))
  const noKeys = new Set<string>()
  const leviathan = leviathanSteps.filter((s) => s.stat)
  const quoted = events.filter((e) => e.source).sort((a, b) => a.year - b.year)

  const markName: Record<string, string> = {
    '✓': 'Checked',
    '✎': 'Corrected',
    '○': 'Named, not re-checked',
  }
</script>

<template>
  <main class="sources">
    <NuxtLink to="/" class="back">← The Long Road to Freedom</NuxtLink>

    <header>
      <h1>Sources and notes</h1>
      <p class="lede">
        Where the figures on this site come from. Most are from the government’s
        own data: the budget office, the Treasury, the Census and the Bureau of
        Labor Statistics.
      </p>
      <nav aria-label="On this page">
        <a href="#leviathan">The Leviathan</a>
        <a href="#spectrum">The Spectrum</a>
        <a href="#reckoning">The Reckoning</a>
        <a href="#timeline">The timeline</a>
        <a href="#us-eras">United States eras</a>
        <a href="#pictures">Pictures</a>
      </nav>
    </header>

    <!-- ═════════ THE LEVIATHAN ═════════ -->
    <section id="leviathan">
      <h2>The Leviathan</h2>
      <p>
        The number under each step of the Leviathan, and its source. Every
        figure there is approximate and rounded.
      </p>
      <ul class="entries">
        <li v-for="s in leviathan" :key="s.id">
          <b>{{ s.stat!.label }}</b>, {{ s.stat!.value }}
          {{ typo(s.stat!.unit) }}.
          <span class="note">{{ typo(s.stat!.source) }}</span>
        </li>
        <li>
          <b>The debt</b>, the running counter on the stage: total public debt
          outstanding.
          <span class="note"
            >U.S. Treasury,
            <a
              href="https://fiscaldata.treasury.gov/datasets/debt-to-the-penny/debt-to-the-penny"
              target="_blank"
              rel="noopener"
              >Debt to the Penny</a
            >, read each day; between updates it runs on at the past year’s
            pace.</span
          >
        </li>
      </ul>
    </section>

    <!-- ═════════ THE SPECTRUM ═════════ -->
    <section id="spectrum">
      <h2>The Spectrum</h2>
      <ul class="entries">
        <li>{{ SPENDING_SOURCE }}</li>
      </ul>
    </section>

    <!-- ═════════ THE RECKONING ═════════ -->
    <section id="reckoning">
      <h2>The Reckoning</h2>
      <p>
        The 22 rulers on "History's Deadliest Dictators". The rule for counting:
        civilians and prisoners killed by the regime, including famines its
        policies caused, not soldiers killed in battle. Each figure is a middle
        estimate from published work, rounded. Historians disagree, on some by
        millions.
      </p>
      <ul class="entries">
        <li v-for="r in rulers" :key="r.who">
          <b>{{ r.who }}</b>, {{ tollText(r.dead) }}.
          <span class="note"
            >{{ r.note }}
            <a :href="r.url" target="_blank" rel="noopener">{{
              r.source
            }}</a></span
          >
        </li>
      </ul>
    </section>

    <!-- ═════════ THE TIMELINE ═════════ -->
    <section id="timeline">
      <h2>The timeline</h2>
      <p>
        The sources and notes behind the cards on the timeline, oldest first.
        Each card’s “Sources” link opens its entry here.
      </p>
      <ul class="entries">
        <li v-for="e in quoted" :id="`card-${e.id}`" :key="e.id">
          <b>{{ typo(e.title) }}</b> ({{ e.yearLabel }}).
          <span class="note"
            ><SourceText :text="e.source!" :keys="noKeys"
          /></span>
        </li>
      </ul>

      <h3>The ratchet and the torch</h3>
      <ul class="entries">
        <li v-for="m in marks" :key="m.title">
          <b>{{ m.title }}</b>
          <span v-for="s in m.sources" :key="s.url" class="note">
            <a :href="s.url" target="_blank" rel="noopener">{{ s.name }}</a>
          </span>
        </li>
      </ul>
    </section>

    <!-- ═════════ UNITED STATES ERAS ═════════ -->
    <section id="us-eras">
      <h2>United States eras</h2>
      <p>
        For a history of American government in twelve eras, from the founding
        to today, which is not yet on this site. Its figures were checked
        against primary data on {{ us.checked }}.
      </p>

      <ul class="legend">
        <li v-for="l in us.legend" :key="l.mark">
          <span class="mark" :data-mark="l.mark" aria-hidden="true">{{
            l.mark
          }}</span>
          {{ l.text }}
        </li>
      </ul>

      <details class="not-sourced">
        <summary>What is not sourced here</summary>
        <ul>
          <li v-for="(n, i) in us.notSourced" :key="i">{{ typo(n) }}</li>
        </ul>
      </details>

      <h3 id="us-eras-main-sources">Main sources</h3>
      <dl class="keys">
        <template v-for="k in us.keys" :key="k.key">
          <dt :id="'src-' + k.key.toLowerCase()">{{ k.key }}</dt>
          <dd><SourceText :text="k.text" :keys="keys" /></dd>
        </template>
      </dl>

      <template v-for="sec in [...us.eras, ...us.scoreboard]" :key="sec.id">
        <h3 :id="sec.id">
          <span v-if="sec.years" class="years">{{ sec.years }}</span>
          {{ sec.heading }}
        </h3>
        <ul class="entries">
          <li v-for="(e, i) in sec.entries" :key="i">
            <span
              v-if="e.mark"
              class="mark"
              :data-mark="e.mark"
              :title="markName[e.mark]"
              aria-hidden="true"
              >{{ e.mark }}</span
            >
            <span v-if="e.mark" class="sr-only">{{ markName[e.mark] }}: </span>
            <SourceText :text="e.text" :keys="keys" />
            <span v-for="(n, j) in e.notes" :key="j" class="note">{{
              typo(n)
            }}</span>
          </li>
        </ul>
      </template>
    </section>

    <!-- ═════════ PICTURES ═════════ -->
    <section id="pictures">
      <h2>Pictures</h2>
      <PictureCredits open />
    </section>
  </main>
</template>

<style scoped>
  .sources {
    max-width: 46rem;
    margin: 0 auto;
    padding: 2.5rem 1rem 6rem;
    line-height: 1.6;
  }
  .back {
    font-family: var(--font-ui);
    font-size: 0.85rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #a7a59e;
    text-decoration: none;
  }
  .back:hover {
    color: var(--gold);
  }
  h1 {
    margin: 1.5rem 0 0.5rem;
    font-size: clamp(2.6rem, 9vw, 4rem);
    line-height: 1;
    color: var(--cream);
  }
  .lede {
    margin: 0 0 1.5rem;
    color: #d1cfc8;
  }
  nav {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem 1.2rem;
    padding-bottom: 1.5rem;
    border-bottom: 1px solid #3a352c;
    font-family: var(--font-ui);
    font-size: 0.95rem;
  }
  nav a {
    color: #cbc9c2;
  }
  section {
    padding-top: 2.5rem;
    scroll-margin-top: 1rem;
  }
  h2 {
    margin: 0 0 0.6rem;
    font-size: 2rem;
    line-height: 1.1;
    color: var(--cream);
  }
  h3 {
    margin: 2.2rem 0 0.6rem;
    font-size: 1.35rem;
    line-height: 1.2;
    color: var(--cream-text);
    scroll-margin-top: 1rem;
  }
  .years {
    display: block;
    font-size: 0.85rem;
    letter-spacing: 0.12em;
    color: #a7a59e;
  }
  .legend {
    display: flex;
    flex-wrap: wrap;
    gap: 0.3rem 1.4rem;
    margin: 1rem 0;
    padding: 0;
    list-style: none;
    font-size: 0.9rem;
    color: #a7a59e;
  }
  .not-sourced {
    margin: 0 0 1rem;
    font-size: 0.92rem;
    color: #a7a59e;
  }
  .not-sourced summary {
    cursor: pointer;
    font-family: var(--font-ui);
    font-weight: 600;
    color: #cbc9c2;
  }
  .not-sourced ul {
    margin: 0.5rem 0 0;
    padding-left: 1.2rem;
  }
  .keys {
    display: grid;
    grid-template-columns: max-content 1fr;
    gap: 0.5rem 1rem;
    margin: 0;
    font-size: 0.92rem;
  }
  .keys dt {
    font-family: var(--font-ui);
    font-weight: 700;
    color: var(--gold);
    scroll-margin-top: 1rem;
  }
  .keys dd {
    margin: 0;
    color: #d1cfc8;
  }
  .entries {
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .entries li {
    position: relative;
    margin: 0 0 0.75rem;
    padding-left: 1.6rem;
    color: var(--cream-text);
    scroll-margin-top: 2rem;
  }
  /* the entry a card's "Sources" link opened */
  .entries li:target {
    margin-left: -0.8rem;
    padding: 0.5rem 0.8rem 0.5rem 2.4rem;
    border-left: 3px solid var(--gold);
    background: rgba(255, 255, 255, 0.05);
    border-radius: 2px;
  }
  .entries .mark {
    position: absolute;
    left: 0;
  }
  .mark {
    font-family: var(--font-ui);
    font-weight: 700;
  }
  .mark[data-mark='✓'] {
    color: #6fbf73;
  }
  .mark[data-mark='✎'] {
    color: #e6b450;
  }
  .mark[data-mark='○'] {
    color: #8f8878;
  }
  .note {
    display: block;
    font-size: 0.88rem;
    color: #a7a59e;
  }
  .note a {
    color: #cbc9c2;
  }
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }
  /* the picture credits component brings its own layout; seat it in the column */
  #pictures :deep(.credits) {
    margin-top: 0;
  }
  @media (max-width: 560px) {
    .keys {
      grid-template-columns: 1fr;
      gap: 0.1rem;
    }
    .keys dd {
      margin-bottom: 0.6rem;
    }
  }
</style>
