<script setup lang="ts">
  /**
   * THE RECKONING — what the total state cost, set down in one place before
   * the Spectrum. Figures are ranges because the historians give ranges; each
   * row names where its numbers come from. Edit the rows freely.
   *   low / high   millions of dead
   */
  interface Row {
    who: string
    what: string
    when: string
    wing: 'left' | 'right'
    low: number
    high: number
    said: string
    source: string
  }
  const rows: Row[] = [
    {
      who: "Mao's China",
      what: 'The Great Leap Forward — famine by collectivization',
      when: '1958–1962',
      wing: 'left',
      low: 30,
      high: 45,
      said: '30–45 million',
      source:
        "Yang Jisheng, Tombstone (36m); Frank Dikötter, Mao's Great Famine (45m)",
    },
    {
      who: 'National Socialist Germany',
      what: 'The Holocaust and the murder of civilians and prisoners',
      when: '1933–1945',
      wing: 'right',
      low: 17,
      high: 17,
      said: 'about 17 million, six million of them Jews',
      source: 'United States Holocaust Memorial Museum',
    },
    {
      who: "Stalin's Soviet Union",
      what: 'The Holodomor, the Great Terror, the Gulag',
      when: '1929–1953',
      wing: 'left',
      low: 6,
      high: 9,
      said: '6–9 million; older estimates run to 20 million',
      source: 'Timothy Snyder, Bloodlands; Robert Conquest, The Great Terror',
    },
    {
      who: 'The Khmer Rouge',
      what: 'Year Zero — a quarter of Cambodia',
      when: '1975–1979',
      wing: 'left',
      low: 1.5,
      high: 2,
      said: '1.5–2 million',
      source: 'Ben Kiernan, The Pol Pot Regime',
    },
    {
      who: "Mao's China, again",
      what: 'The Cultural Revolution',
      when: '1966–1976',
      wing: 'left',
      low: 0.5,
      high: 2,
      said: '500,000 to 2 million',
      source: "MacFarquhar & Schoenhals, Mao's Last Revolution",
    },
  ]
  const MAX = 45
  const sum = (key: 'low' | 'high') =>
    Math.round(rows.reduce((total, r) => total + r[key], 0))
  const pct = (n: number) => `${(n / MAX) * 100}%`
</script>

<template>
  <section id="reckoning" class="reckoning" data-era="now">
    <div class="rk-inner">
      <p class="rk-kicker">Before the last chapter</p>
      <h2 class="rk-title">The Reckoning</h2>
      <p class="rk-lede">
        What the total state cost, in its own century. Not the dead of war: the
        people killed by their own governments, in peacetime, on purpose or by
        policy.
      </p>

      <ol class="rk-rows">
        <li v-for="r in rows" :key="r.what" class="rk-row" :class="r.wing">
          <div class="rk-head">
            <span class="rk-who">{{ r.who }}</span>
            <span class="rk-when">{{ r.when }}</span>
          </div>
          <p class="rk-what">{{ r.what }}</p>
          <div class="rk-bar" aria-hidden="true">
            <span class="rk-high" :style="{ width: pct(r.high) }" />
            <span class="rk-low" :style="{ width: pct(r.low) }" />
          </div>
          <p class="rk-said">{{ r.said }}</p>
          <p class="rk-source">{{ r.source }}</p>
        </li>
      </ol>

      <div class="rk-total">
        <p class="rk-total-label">These five alone</p>
        <p class="rk-total-sum">
          {{ sum('low') }} to {{ sum('high') }} million
        </p>
        <p class="rk-total-wry">
          Every one of them was promised a paradise. Utopia, it turns out, has
          only ever been built one way — and it needs a great many graves.
        </p>
      </div>

      <p class="rk-verdict">
        The deadliest act of government in recorded history was carried out by
        the Left: Mao's Great Leap Forward. A Western ideology, exported, and
        followed to its conclusion.
      </p>
      <p class="rk-note">
        One row above is the national collective; the rest are the international
        one. Counts for communist regimes as a whole run from tens of millions
        to about a hundred million, depending on who is counting and what is
        counted (Valentino; Courtois). The famines were killing by policy rather
        than by race, so not every row is "genocide" in the legal sense. The
        dead do not draw the distinction.
      </p>
    </div>
  </section>
</template>

<style scoped>
  .reckoning {
    padding: 7rem 1.5rem 7rem;
    background:
      radial-gradient(
        ellipse 90% 50% at 50% 100%,
        rgba(140, 25, 25, 0.28),
        transparent 70%
      ),
      linear-gradient(180deg, #100f0e 0%, #130d0d 100%);
    color: #ddd6c8;
  }
  .rk-inner {
    max-width: 44rem;
    margin: 0 auto;
  }
  .rk-kicker {
    margin: 0 0 0.8rem;
    font-family: var(--font-ui);
    font-size: 0.85rem;
    font-weight: 700;
    letter-spacing: 0.32em;
    text-transform: uppercase;
    color: #d97070;
  }
  .rk-title {
    margin: 0;
    font-family: var(--font-display);
    font-size: clamp(1.8rem, 4vw, 2.85rem);
    line-height: 1.05;
    color: #ece5d3;
  }
  .rk-lede {
    max-width: 30em;
    margin: 1.3rem 0 0;
    font-size: 1.25rem;
    line-height: 1.6;
    color: #c8c0ae;
  }
  .rk-rows {
    margin: 3rem 0 0;
    padding: 0;
    list-style: none;
  }
  .rk-row {
    padding: 1.4rem 0 1.5rem;
    border-top: 1px solid rgba(255, 255, 255, 0.12);
  }
  .rk-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 1rem;
  }
  .rk-who {
    font-family: var(--font-display);
    font-size: 1.12rem;
    font-weight: 700;
    color: #ece5d3;
  }
  .rk-when {
    font-family: var(--font-ui);
    font-size: 1rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    color: #a39b8a;
  }
  .rk-what {
    margin: 0.2rem 0 0.8rem;
    font-size: 1.05rem;
    font-style: italic;
    color: #b5ad9b;
  }
  /* the solid bar is the low estimate; the faint one behind it, the high */
  .rk-bar {
    position: relative;
    height: 20px;
    background: rgba(255, 255, 255, 0.05);
    border-radius: 3px;
    overflow: hidden;
  }
  .rk-bar span {
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    min-width: 4px;
  }
  .rk-low {
    background: #b3261e;
  }
  .rk-high {
    background: rgba(179, 38, 30, 0.42);
  }
  .rk-said {
    margin: 0.6rem 0 0;
    font-family: var(--font-ui);
    font-size: 1.2rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    color: #e89a92;
  }
  .rk-source {
    margin: 0.15rem 0 0;
    font-family: var(--font-ui);
    font-size: 0.82rem;
    letter-spacing: 0.02em;
    color: #8d8778;
  }
  .rk-total {
    margin-top: 1rem;
    padding: 1.8rem 0 0;
    border-top: 3px solid #b3261e;
  }
  .rk-total-label {
    margin: 0;
    font-family: var(--font-ui);
    font-size: 0.9rem;
    font-weight: 700;
    letter-spacing: 0.28em;
    text-transform: uppercase;
    color: #a39b8a;
  }
  .rk-total-sum {
    margin: 0.2rem 0 0;
    font-family: var(--font-ui);
    font-size: clamp(2.4rem, 6vw, 4rem);
    font-weight: 800;
    letter-spacing: 0.03em;
    line-height: 1.05;
    color: #e2574c;
  }
  .rk-total-wry {
    max-width: 28em;
    margin: 0.9rem 0 0;
    font-size: 1.2rem;
    font-style: italic;
    line-height: 1.5;
    color: #cfc7b4;
  }
  .rk-verdict {
    max-width: 28em;
    margin: 2.6rem 0 0;
    padding-top: 0;
    font-family: var(--font-display);
    font-size: 1.5rem;
    line-height: 1.45;
    color: #ece5d3;
  }
  .rk-note {
    max-width: 36em;
    margin: 1.4rem 0 0;
    font-size: 0.98rem;
    line-height: 1.65;
    color: #a39b8a;
  }
</style>
