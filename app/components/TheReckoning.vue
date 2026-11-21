<script setup lang="ts">
  /**
   * THE RECKONING — what the total state cost, on one screen, before the
   * Spectrum. The figures are the ones printed on the graphic beside them
   * ("History's Deadliest Dictators"); the ledger sets out its top six and its
   * three totals. Edit the rows freely.
   *   dead   millions
   *   camp   which collectivism — drives the tag and the bar's colour
   */
  interface Row {
    who: string
    what: string
    when: string
    dead: number
    camp: 'communist' | 'fascist' | 'other'
  }
  const rows: Row[] = [
    {
      who: 'Mao Zedong',
      what: 'The Great Leap famine, the Cultural Revolution',
      when: '1949–1976',
      dead: 65,
      camp: 'communist',
    },
    {
      who: 'Stalin',
      what: 'The Holodomor, the Great Terror, the Gulag',
      when: '1924–1953',
      dead: 30,
      camp: 'communist',
    },
    {
      who: 'Hitler',
      what: 'The Holocaust; civilians and prisoners murdered',
      when: '1933–1945',
      dead: 20,
      camp: 'fascist',
    },
    {
      who: 'Hideki Tojo',
      what: 'Imperial Japan’s conquest of Asia',
      when: '1941–1944',
      dead: 6,
      camp: 'other',
    },
    {
      who: 'Lenin',
      what: 'The Red Terror, war communism, the famine of 1921',
      when: '1917–1924',
      dead: 4,
      camp: 'communist',
    },
    {
      who: 'Pol Pot',
      what: 'Year Zero — a quarter of Cambodia',
      when: '1975–1979',
      dead: 2.5,
      camp: 'communist',
    },
  ]
  const totals = [
    { camp: 'communist', label: 'Communism / Socialism', dead: 110 },
    { camp: 'fascist', label: 'Fascism', dead: 27 },
    { camp: 'other', label: 'Other dictatorships', dead: 10 },
  ]
  const campLabel = {
    communist: 'Communist',
    fascist: 'Fascist',
    other: 'Militarist',
  }
  const MAX = 65
  const pct = (n: number) => `${(n / MAX) * 100}%`

  const poster = '/images/history/reckoning.webp'
  const posterModal = ref<HTMLDialogElement | null>(null)

  const { $track } = useNuxtApp()
  function openPoster() {
    posterModal.value?.showModal()
    $track?.('act', 'poster')
  }

  function closePoster() {
    posterModal.value?.close()
  }

  function closeFromBackdrop(event: MouseEvent) {
    if (event.target === posterModal.value) closePoster()
  }
</script>

<template>
  <section id="reckoning" class="reckoning" data-era="reckoning">
    <header class="rk-head">
      <h2 class="rk-title">The Reckoning</h2>
      <p class="rk-sub">
        <span>We’ve been down this road before.</span>{{ ' ' }}
        <span>Many have tried; millions have died.</span>
      </p>
    </header>

    <div class="rk-body">
      <div class="rk-ledger">
        <ol class="rk-rows">
          <li
            v-for="r in rows"
            :key="r.who"
            class="rk-row"
            :class="`camp-${r.camp}`"
          >
            <div class="rk-line">
              <span class="rk-who"
                >{{ r.who }}
                <i class="rk-camp">{{ campLabel[r.camp] }}</i></span
              >
              <span class="rk-said">{{ r.dead }} million</span>
            </div>
            <div class="rk-bar" aria-hidden="true">
              <span :style="{ width: pct(r.dead) }" />
            </div>
            <div class="rk-line">
              <span class="rk-what">{{ r.what }}</span>
              <span class="rk-when">{{ r.when }}</span>
            </div>
          </li>
        </ol>

        <dl class="rk-totals">
          <div
            v-for="t in totals"
            :key="t.camp"
            class="rk-total"
            :class="`camp-${t.camp}`"
          >
            <dt>{{ t.label }}</dt>
            <dd>≈ {{ t.dead }} million</dd>
          </div>
        </dl>
      </div>

      <div class="rk-side">
        <button
          type="button"
          class="rk-photo"
          title="Enlarge the graphic"
          aria-label="Enlarge History’s Deadliest Dictators graphic"
          @click="openPoster"
        >
          <img
            :src="poster"
            width="1126"
            height="1397"
            alt="History’s Deadliest Dictators: a pyramid of twenty-one portraits, each with a death toll, from Mao Zedong (65 million), Stalin (30 million) and Hitler (20 million) at the top down to Hoxha and Ceaușescu. Totals: Communism and Socialism about 110 million, Fascism about 27 million, other dictatorships about 10 million."
            loading="lazy"
          />
        </button>
        <p class="rk-verdict">
          The deadliest government in recorded history was a government of the
          Left: a Western ideology, exported, and followed to its conclusion.
        </p>
        <p class="rk-wry">
          A record like this should have left collectivism on the ash heap of
          history. It survives on one pitch, made to decent people again and
          again: we only want to help. Whoopsie, another million poor. Whoopsie,
          another million dead.
        </p>
      </div>
    </div>

    <p class="rk-notes">
      Figures as printed on the graphic, which takes the upper estimates. Mao’s
      65 million and the communist total of about 100 million follow Courtois,
      <i>The Black Book of Communism</i>; archive-based counts run lower for
      some (Mao 30–47 million: Yang, Dikötter; Stalin 6–20 million: Snyder,
      Conquest) and no two historians agree. Famine deaths by policy are counted
      alongside executions and camps.
    </p>

    <dialog
      ref="posterModal"
      class="poster-modal"
      aria-label="History’s Deadliest Dictators, enlarged"
      @click="closeFromBackdrop"
    >
      <button
        type="button"
        class="poster-close"
        aria-label="Close enlarged graphic"
        @click="closePoster"
      >
        <span aria-hidden="true">×</span>
      </button>
      <img
        :src="poster"
        width="1122"
        height="1402"
        alt="History’s Deadliest Dictators: a pyramid of twenty-one portraits and their attributed death tolls."
      />
    </dialog>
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
    color: #ece6d9;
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
  /* type as every other section's header (EraStickyHeader) */
  .rk-title {
    margin: 0;
    font-family: var(--font-headline);
    font-weight: 700;
    font-size: clamp(1.9rem, 3.2vw, 2.6rem);
    line-height: 1.1;
    letter-spacing: 0.03em;
    color: #ece5d3;
  }
  .rk-sub {
    margin: 0.3rem 0 0;
    font-family: var(--font-ui);
    font-size: 1.05rem;
    font-weight: 500;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: #d97070;
  }
  /* where it wraps, it wraps between the two sentences */
  .rk-sub span {
    display: inline-block;
  }
  @media (max-width: 900px) {
    .rk-title {
      font-size: clamp(1.3rem, 6vw, 1.85rem);
    }
    .rk-sub {
      font-size: 0.72rem;
    }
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
    padding: clamp(0.2rem, 0.9vh, 0.6rem) 0;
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
    font-size: clamp(0.95rem, 2.3vh, 1.2rem);
    font-weight: 700;
    line-height: 1.15;
    color: #ece5d3;
  }
  /* which collectivism: a small tag after the name */
  .rk-camp {
    margin-left: 0.35em;
    padding: 0.1em 0.5em 0.05em;
    font-family: var(--font-ui);
    font-style: normal;
    font-size: 0.56em;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    vertical-align: 0.2em;
    color: #14120f;
    background: var(--camp);
    border-radius: 2px;
  }
  .camp-communist {
    --camp: #d5352b;
  }
  .camp-fascist {
    --camp: #c98a2b;
  }
  .camp-other {
    --camp: #8f8a80;
  }
  .rk-when {
    font-family: var(--font-ui);
    font-size: clamp(0.8rem, 2.1vh, 1rem);
    font-weight: 600;
    letter-spacing: 0.14em;
    color: #bfb7a5;
  }
  .rk-bar {
    position: relative;
    height: clamp(8px, 1.5vh, 14px);
    margin: 0.15rem 0;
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
    background: var(--camp);
  }
  .rk-what {
    font-style: italic;
    font-size: clamp(0.74rem, 1.7vh, 0.9rem);
    line-height: 1.2;
    color: #d0c9b8;
  }
  .rk-said {
    flex: none;
    font-family: var(--font-ui);
    font-size: clamp(0.95rem, 2.4vh, 1.2rem);
    font-weight: 700;
    letter-spacing: 0.05em;
    color: #e89a92;
  }
  /* the three totals: one cell each, under a heavy rule */
  .rk-totals {
    display: grid;
    grid-template-columns: 1.3fr 1fr 1fr;
    gap: 0 clamp(0.8rem, 2vw, 1.6rem);
    margin: 0;
    padding-top: clamp(0.4rem, 1.6vh, 0.9rem);
    border-top: 3px solid #b3261e;
  }
  .rk-total dt {
    font-family: var(--font-ui);
    font-size: clamp(0.72rem, 1.9vh, 0.9rem);
    font-weight: 700;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: #bfb7a5;
  }
  .rk-total dd {
    margin: 0.15em 0 0;
    font-family: var(--font-ui);
    font-size: clamp(1.25rem, min(2.5vw, 4.6vh), 2.1rem);
    font-weight: 800;
    letter-spacing: 0.02em;
    line-height: 1;
    white-space: nowrap;
    color: color-mix(in srgb, var(--camp) 70%, #fff);
  }
  .rk-total.camp-communist dd {
    font-size: clamp(1.7rem, min(3.6vw, 6.4vh), 3.1rem);
    color: #e2574c;
  }

  /* ── the photograph and the verdict ── */
  .rk-side {
    text-align: center;
  }
  /* the whole poster, never cropped: it carries its own figures */
  .rk-photo {
    display: inline-block;
    max-width: 100%;
    padding: 0;
    border: 0;
    background: transparent;
    cursor: zoom-in;
  }
  .rk-photo img {
    display: block;
    width: auto;
    height: auto;
    max-width: 100%;
    max-height: clamp(13rem, 52vh, 34rem);
    border: 1px solid rgba(232, 154, 146, 0.4);
    border-radius: 3px;
    box-shadow: 0 10px 28px rgba(0, 0, 0, 0.5);
    transition:
      transform 180ms ease,
      border-color 180ms ease;
  }
  .rk-photo:hover img,
  .rk-photo:focus-visible img {
    transform: scale(1.012);
    border-color: rgba(232, 154, 146, 0.85);
  }
  .rk-photo:focus-visible {
    outline: 2px solid #e89a92;
    outline-offset: 5px;
  }

  /* ── full-size poster lightbox ── */
  .poster-modal {
    width: auto;
    max-width: min(94vw, 58rem);
    height: auto;
    max-height: 94vh;
    margin: auto;
    padding: 0;
    overflow: visible;
    border: 0;
    background: transparent;
    color: #fff;
  }
  .poster-modal::backdrop {
    background: rgba(3, 3, 3, 0.88);
    backdrop-filter: blur(5px);
  }
  .poster-modal img {
    display: block;
    width: auto;
    max-width: min(90vw, 58rem);
    height: auto;
    max-height: 90vh;
    margin: auto;
    object-fit: contain;
    box-shadow: 0 1.5rem 5rem rgba(0, 0, 0, 0.75);
  }
  .poster-close {
    position: absolute;
    z-index: 1;
    top: -1.1rem;
    right: -1.1rem;
    width: 2.65rem;
    height: 2.65rem;
    display: grid;
    place-items: center;
    padding: 0;
    border: 1px solid rgba(255, 255, 255, 0.36);
    border-radius: 50%;
    background: #171514;
    color: #f6efe3;
    font-family: Arial, sans-serif;
    font-size: 2rem;
    font-weight: 300;
    line-height: 1;
    cursor: pointer;
    box-shadow: 0 0.5rem 1.5rem rgba(0, 0, 0, 0.55);
  }
  .poster-close:hover,
  .poster-close:focus-visible {
    border-color: #e89a92;
    background: #8f211d;
    outline: none;
  }
  .poster-close span {
    transform: translateY(-0.06em);
  }
  .rk-verdict {
    margin: clamp(0.5rem, 2vh, 1.1rem) 0 0;
    font-family: var(--font-display);
    font-size: clamp(0.85rem, 2.1vh, 1.05rem);
    line-height: 1.32;
    text-align: left;
    color: #ece5d3;
  }
  .rk-wry {
    margin: clamp(0.3rem, 1.4vh, 0.8rem) 0 0;
    font-style: italic;
    font-size: clamp(0.78rem, 1.8vh, 0.92rem);
    line-height: 1.35;
    text-align: left;
    color: #e4ddcb;
  }

  /* ── the notes ── */
  .rk-notes {
    max-width: 74rem;
    margin: clamp(0.4rem, 1.6vh, 1rem) auto 0;
    font-family: var(--font-ui);
    font-size: clamp(0.68rem, 1.75vh, 0.8rem);
    line-height: 1.4;
    letter-spacing: 0.02em;
    color: #aca594;
  }
  .rk-notes b {
    color: #d0c9b8;
  }

  @media (max-width: 900px) {
    .rk-body {
      grid-template-columns: 1fr;
    }
    .rk-photo img {
      max-height: none;
    }
    .rk-totals {
      grid-template-columns: 1fr;
      gap: 0.6rem;
    }
    .rk-line {
      flex-wrap: wrap;
      gap: 0 1rem;
    }
    .poster-close {
      top: 0.45rem;
      right: 0.45rem;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .rk-photo img {
      transition: none;
    }
  }
</style>
