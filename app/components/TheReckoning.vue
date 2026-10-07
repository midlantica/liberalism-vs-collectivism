<script setup lang="ts">
  import { images } from '~/data/images'

  /**
   * THE RECKONING — what the total state cost, on one screen, before the
   * Spectrum. Figures are ranges because the historians give ranges; the
   * numbered notes at the foot say where each comes from. Edit the rows freely.
   *   low / high   millions of dead
   */
  interface Row {
    who: string
    what: string
    when: string
    low: number
    high: number
    said: string
  }
  const rows: Row[] = [
    {
      who: 'Mao’s Communist China',
      what: 'The Great Leap famine, the Cultural Revolution',
      when: '1949–1976',
      low: 30.5,
      high: 47,
      said: '30–47 million',
    },
    {
      who: 'National Socialist Germany',
      what: 'The Holocaust; civilians and prisoners murdered',
      when: '1933–1945',
      low: 17,
      high: 17,
      said: '17 million',
    },
    {
      who: 'Stalin’s Soviet Union',
      what: 'The Holodomor, the Great Terror, the Gulag',
      when: '1929–1953',
      low: 6,
      high: 9,
      said: '6–9 million',
    },
    {
      who: 'The Khmer Rouge',
      what: 'Year Zero — a quarter of Cambodia',
      when: '1975–1979',
      low: 1.5,
      high: 2,
      said: '1.5–2 million',
    },
  ]
  const MAX = 47
  const pct = (n: number) => `${(n / MAX) * 100}%`
  const sum = (key: 'low' | 'high') =>
    Math.round(rows.reduce((total, r) => total + r[key], 0))

  const photo = images.reckoning
</script>

<template>
  <section id="reckoning" class="reckoning" data-era="reckoning">
    <header class="rk-head">
      <h2 class="rk-title">The Reckoning</h2>
      <p class="rk-sub">
        What the total state cost — its own people, in peacetime
      </p>
    </header>

    <div class="rk-body">
      <div class="rk-ledger">
        <ol class="rk-rows">
          <li v-for="(r, i) in rows" :key="r.who" class="rk-row">
            <div class="rk-line">
              <span class="rk-who"
                >{{ r.who }}<sup>{{ i + 1 }}</sup></span
              >
              <span class="rk-when">{{ r.when }}</span>
            </div>
            <div class="rk-bar" aria-hidden="true">
              <span class="rk-high" :style="{ width: pct(r.high) }" />
              <span class="rk-low" :style="{ width: pct(r.low) }" />
            </div>
            <div class="rk-line">
              <span class="rk-what">{{ r.what }}</span>
              <span class="rk-said">{{ r.said }}</span>
            </div>
          </li>
        </ol>

        <div class="rk-total">
          <p class="rk-total-label">These four alone</p>
          <p class="rk-total-sum">
            {{ sum('low') }} to {{ sum('high') }} million
          </p>
        </div>
      </div>

      <div class="rk-side">
        <figure v-if="photo" class="rk-photo">
          <img
            :src="photo.src"
            :width="photo.w"
            :height="photo.h"
            alt="Red Guards waving the Little Red Book in Tiananmen Square, 1966"
            :title="`${photo.title} — ${photo.artist} (${photo.license})`"
            loading="lazy"
          />
          <figcaption>
            Red Guards with the Little Red Book, Peking, 1966
          </figcaption>
        </figure>
        <p class="rk-verdict">
          The deadliest government in recorded history was a government of the
          Left: a Western ideology, exported, and followed to its conclusion.
        </p>
        <p class="rk-wry">
          Every one of them was promised a paradise. Utopia has only ever been
          built one way, and it needs a great many graves.
        </p>
      </div>
    </div>

    <p class="rk-notes">
      <b>1</b> Yang, <i>Tombstone</i>; Dikötter, <i>Mao’s Great Famine</i>;
      MacFarquhar &amp; Schoenhals. <b>2</b> US Holocaust Memorial Museum; six
      million were Jews. <b>3</b> Snyder, <i>Bloodlands</i>; Conquest put it
      nearer 20 million. <b>4</b> Kiernan, <i>The Pol Pot Regime</i>. Solid bar:
      low estimate; faint: high. The famines were killing by policy, so not
      every row is “genocide” in the legal sense. Tallies for all communist
      regimes run to about 100 million (Courtois).
    </p>
  </section>
</template>

<style scoped>
  /* Built to fit ONE screen, down to a 14-inch laptop: every size follows the
     height of the window as well as its width. */
  .reckoning {
    min-height: 100vh;
    min-height: 100svh;
    display: flex;
    flex-direction: column;
    padding: 0 clamp(1.2rem, 3.4vw, 3rem) clamp(0.5rem, 1.6vh, 1.2rem);
    background:
      radial-gradient(
        ellipse 90% 55% at 50% 100%,
        rgba(140, 25, 25, 0.3),
        transparent 70%
      ),
      linear-gradient(180deg, #100f0e 0%, #150d0d 100%);
    color: #ddd6c8;
  }

  /* ── the head: set like an era's masthead ── */
  /* a real masthead: pinned, full width, and above the last era's own (which
     would otherwise hang down over the top of this section) */
  .rk-head {
    position: sticky;
    top: 0;
    z-index: 21;
    margin: 0 calc(-1 * clamp(1.2rem, 3.4vw, 3rem));
    padding: clamp(0.5rem, 1.8vh, 0.9rem) 1.2rem clamp(0.45rem, 1.6vh, 0.85rem)
      1.9rem;
    text-align: center;
    /* opaque: nothing of the era above may show through */
    background: #0b0a09;
    box-shadow: 0 6px 22px rgba(0, 0, 0, 0.55);
  }
  .rk-title {
    margin: 0;
    font-family: var(--font-headline);
    font-weight: 400;
    font-size: clamp(1.9rem, min(3.6vw, 6.6vh), 3rem);
    line-height: 1;
    color: #ece5d3;
  }
  .rk-sub {
    margin: 0.35em 0 0;
    font-family: var(--font-ui);
    font-size: clamp(0.8rem, 2.1vh, 1.05rem);
    font-weight: 700;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: #d97070;
  }

  .rk-body {
    flex: 1;
    display: grid;
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
    align-items: center;
    gap: clamp(1.4rem, 4vw, 3.6rem);
    width: 100%;
    max-width: 74rem;
    margin: clamp(0.6rem, 2.4vh, 1.6rem) auto 0;
  }

  /* ── the ledger ── */
  .rk-rows {
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .rk-row {
    padding: clamp(0.35rem, 1.5vh, 0.9rem) 0;
    border-top: 1px solid rgba(255, 255, 255, 0.12);
  }
  .rk-line {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 1rem;
  }
  .rk-who {
    font-family: var(--font-display);
    font-size: clamp(1.02rem, 2.9vh, 1.4rem);
    font-weight: 700;
    color: #ece5d3;
  }
  .rk-who sup {
    margin-left: 0.2em;
    font-family: var(--font-ui);
    font-size: 0.6em;
    color: #a39b8a;
  }
  .rk-when {
    font-family: var(--font-ui);
    font-size: clamp(0.8rem, 2.1vh, 1rem);
    font-weight: 600;
    letter-spacing: 0.14em;
    color: #a39b8a;
  }
  /* the solid bar is the low estimate; the faint one behind it, the high */
  .rk-bar {
    position: relative;
    height: clamp(10px, 2.2vh, 18px);
    margin: 0.3rem 0;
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
  .rk-what {
    font-style: italic;
    font-size: clamp(0.85rem, 2.2vh, 1.05rem);
    color: #b5ad9b;
  }
  .rk-said {
    flex: none;
    font-family: var(--font-ui);
    font-size: clamp(0.95rem, 2.6vh, 1.25rem);
    font-weight: 700;
    letter-spacing: 0.05em;
    color: #e89a92;
  }
  .rk-total {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 1rem;
    padding-top: clamp(0.4rem, 1.6vh, 0.9rem);
    border-top: 3px solid #b3261e;
  }
  .rk-total-label {
    margin: 0;
    font-family: var(--font-ui);
    font-size: clamp(0.8rem, 2.1vh, 1rem);
    font-weight: 700;
    letter-spacing: 0.24em;
    text-transform: uppercase;
    color: #a39b8a;
  }
  .rk-total-sum {
    margin: 0;
    font-family: var(--font-ui);
    font-size: clamp(1.8rem, min(4.2vw, 7.4vh), 3.6rem);
    font-weight: 800;
    letter-spacing: 0.02em;
    line-height: 1;
    color: #e2574c;
  }

  /* ── the photograph and the verdict ── */
  .rk-photo {
    margin: 0;
  }
  .rk-photo img {
    display: block;
    width: 100%;
    height: clamp(8rem, 30vh, 17rem);
    object-fit: cover;
    object-position: center 60%;
    border: 1px solid rgba(232, 154, 146, 0.4);
    border-radius: 3px;
    box-shadow: 0 10px 28px rgba(0, 0, 0, 0.5);
    filter: saturate(0.9) contrast(1.05);
  }
  .rk-photo figcaption {
    margin-top: 0.35rem;
    font-family: var(--font-ui);
    font-size: clamp(0.72rem, 1.9vh, 0.88rem);
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #8d8778;
  }
  .rk-verdict {
    margin: clamp(0.5rem, 2vh, 1.1rem) 0 0;
    font-family: var(--font-display);
    font-size: clamp(1rem, 2.9vh, 1.4rem);
    line-height: 1.32;
    color: #ece5d3;
  }
  .rk-wry {
    margin: clamp(0.3rem, 1.4vh, 0.8rem) 0 0;
    font-style: italic;
    font-size: clamp(0.92rem, 2.5vh, 1.15rem);
    line-height: 1.35;
    color: #cfc7b4;
  }

  /* ── the notes ── */
  .rk-notes {
    max-width: 74rem;
    margin: clamp(0.4rem, 1.6vh, 1rem) auto 0;
    font-family: var(--font-ui);
    font-size: clamp(0.68rem, 1.75vh, 0.8rem);
    line-height: 1.4;
    letter-spacing: 0.02em;
    color: #8d8778;
  }
  .rk-notes b {
    color: #b5ad9b;
  }

  @media (max-width: 900px) {
    .rk-body {
      grid-template-columns: 1fr;
    }
    .rk-line {
      flex-wrap: wrap;
      gap: 0 1rem;
    }
  }
</style>
