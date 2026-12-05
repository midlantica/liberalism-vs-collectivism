<script setup lang="ts">
  /**
   * THE RECKONING — what the total state cost, on one screen, before the
   * Spectrum. The ledger sets out the top seven of the 22 faces on the graphic
   * beside it, and the three totals. Figures, ranges and sources all live in
   * data/reckoning.ts, which the Sources page reads too.
   */
  import {
    rulers,
    totals as sums,
    type Camp,
    type Ruler,
  } from '~/data/reckoning'

  const rows = rulers.slice(0, 7) as Required<Ruler>[]
  const totals = [
    { camp: 'communist', label: 'Communism / Socialism', dead: sums.communist },
    { camp: 'fascist', label: 'Fascism', dead: sums.fascist },
    { camp: 'other', label: 'Other dictatorships', dead: sums.other },
  ]
  const campLabel: Record<Camp, string> = {
    communist: 'Communist',
    fascist: 'Fascist',
    colonial: 'Colonial',
    other: 'Militarist',
  }
  const MAX = rows[0]!.dead
  const pct = (n: number) => `${(n / MAX) * 100}%`
  const alt = `History’s Deadliest Dictators: a pyramid of ${rulers.length} portraits, each with a death toll, from Mao Zedong (40 million), Hitler (17 million) and Stalin (9 million) at the top down to Gaddafi, Hoxha and Ceaușescu. Totals: Communism and Socialism ${sums.communist} million, Fascism ${sums.fascist} million, other dictatorships about ${sums.other} million.`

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

  /** Up the page to a card (each EventCard carries id card-<event id>),
      opened: the reader was sent there to read the whole of it. */
  function toCard(id: string) {
    const card = document.getElementById(`card-${id}`)
    card
      ?.querySelector<HTMLButtonElement>('.more[aria-expanded="false"]')
      ?.click()
    card?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    $track?.('act', `to-${id}`)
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
              <span class="rk-said"
                ><i class="rk-range"
                  ><span class="rk-sr">estimates range </span>{{ r.range }}</i
                >
                {{ r.dead }} million</span
              >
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
            width="1122"
            height="1402"
            :alt="alt"
            loading="lazy"
          />
        </button>
        <p class="rk-verdict">
          The deadliest government in recorded history was a government of the
          Left: a Western ideology, exported, and followed to its conclusion.
        </p>
        <p class="rk-wry">
          A record like this should have left Collectivism on the ash heap of
          history. It survives on one pitch, made to decent people again and
          again: we only want to help. The ledger counts the dead. It cannot
          count the living it kept poor. At its height a third of humanity lived
          under Communism, and when China alone let markets back in after 1978,
          some 800 million people climbed out of extreme poverty. The poverty
          comes first. Most of the dead starved in famines the planners made, or
          were shot as the kulaks, wreckers and class enemies blamed for the
          shortages.
        </p>
      </div>

      <!-- under the totals on a wide screen; last of all on a phone -->
      <p class="rk-notes">
        Middle estimates, with the range in grey: civilians and prisoners
        killed, policy famines included, battle dead not. Leopold’s is lost
        population, much of it to disease. Every ruler in the Communism /
        Socialism total led a Communist party, and the states they built called
        themselves Socialist: the Union of Soviet Socialist Republics, the
        Socialist Republic of Romania, the People’s Socialist Republic of
        Albania. Denmark and Sweden are neither: see
        <a href="#card-denmark" @click.prevent="toCard('denmark')"
          >What About Denmark, Indeed?</a
        >
        These are 22 rulers, not every regime:
        <i>The Black Book of Communism</i> puts Communism worldwide near 100
        million.
        <NuxtLink to="/sources#reckoning">Sources for all 22</NuxtLink>
      </p>
    </div>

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
        alt="History’s Deadliest Dictators: a pyramid of twenty-two portraits and their attributed death tolls."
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
    color: var(--cream-text);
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
    color: var(--cream);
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

  /* Ledger and notes stack on the left, level with the top of the poster;
     the poster and verdict take the right. The block sits in the middle of
     whatever height the window leaves below the masthead. */
  .rk-body {
    display: grid;
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
    grid-template-rows: auto 1fr;
    grid-template-areas:
      'ledger side'
      'notes side';
    align-items: start;
    gap: clamp(0.5rem, 1.8vh, 1.1rem) clamp(1.4rem, 4vw, 3.6rem);
    width: 100%;
    max-width: 74rem;
    margin: auto;
    padding-top: clamp(0.6rem, 2.4vh, 1.6rem);
  }
  .rk-ledger {
    grid-area: ledger;
  }
  .rk-side {
    grid-area: side;
  }
  .rk-notes {
    grid-area: notes;
  }

  /* ── the ledger ── */
  .rk-rows {
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .rk-row {
    padding: clamp(0.1rem, 0.4vh, 0.4rem) 0;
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
    font-size: clamp(0.9rem, 1.95vh, 1.2rem);
    font-weight: 700;
    line-height: 1.1;
    color: var(--cream);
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
  .camp-colonial,
  .camp-other {
    --camp: #8f8a80;
  }
  .rk-when {
    font-family: var(--font-ui);
    font-size: clamp(0.75rem, 1.7vh, 1rem);
    font-weight: 600;
    letter-spacing: 0.14em;
    color: #b9b7b0;
  }
  .rk-bar {
    position: relative;
    height: clamp(4px, 0.75vh, 9px);
    margin: 0.1rem 0;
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
    font-size: clamp(0.72rem, 1.55vh, 0.9rem);
    line-height: 1.15;
    color: #cbc9c2;
  }
  .rk-said {
    flex: none;
    font-family: var(--font-ui);
    font-size: clamp(0.9rem, 1.95vh, 1.2rem);
    font-weight: 700;
    line-height: 1.1;
    letter-spacing: 0.05em;
    color: #e89a92;
  }
  .rk-range {
    margin-right: 0.7em;
    font-style: normal;
    font-size: 0.72em;
    font-weight: 600;
    color: #8f8878;
  }
  .rk-sr {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }
  /* the three totals: one cell each, under a heavy rule */
  /* Two shared rows: the labels on one line, the numbers on the next, even
     when a label ("Other dictatorships") wraps. Each column is as wide as
     its number, and the space left over goes between them. */
  .rk-totals {
    display: grid;
    grid-template-columns: repeat(3, auto);
    grid-template-rows: auto auto;
    justify-content: space-between;
    gap: 0 clamp(0.8rem, 2vw, 1.6rem);
    margin: 0;
    padding-top: clamp(0.4rem, 1.6vh, 0.9rem);
    border-top: 3px solid #b3261e;
  }
  .rk-total {
    display: grid;
    grid-row: span 2;
    grid-template-rows: subgrid;
    row-gap: 0;
  }
  .rk-total dt {
    align-self: end;
    font-family: var(--font-ui);
    font-size: clamp(0.72rem, 1.9vh, 0.9rem);
    font-weight: 700;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: #b9b7b0;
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
  /* side by side, the three numbers must fit the ledger's width: past that,
     they shrink with it (the big one stays about 1.5 times the others) */
  @media (min-width: 901px) {
    .rk-ledger {
      container-type: inline-size;
    }
    .rk-total dd {
      align-self: end;
      font-size: min(
        clamp(1.25rem, min(2.5vw, 4.6vh), 2.1rem),
        calc((100cqi - 3.4rem) / 19)
      );
    }
    .rk-total.camp-communist dd {
      font-size: min(
        clamp(1.7rem, min(3.6vw, 6.4vh), 3.1rem),
        calc((100cqi - 3.4rem) / 12.8)
      );
    }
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
    color: var(--cream);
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
    color: var(--cream);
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
    color: var(--cream);
  }
  .rk-wry {
    margin: clamp(0.3rem, 1.4vh, 0.8rem) 0 0;
    font-style: italic;
    font-size: clamp(0.78rem, 1.8vh, 0.92rem);
    line-height: 1.35;
    text-align: left;
    color: #dfddd6;
  }

  /* ── the notes ── */
  .rk-notes {
    margin: 0;
    font-family: var(--font-ui);
    font-size: clamp(0.68rem, 1.75vh, 0.8rem);
    line-height: 1.4;
    letter-spacing: 0.02em;
    color: #a7a59e;
  }
  .rk-notes a {
    color: #cbc9c2;
  }

  @media (max-width: 900px) {
    .rk-body {
      grid-template-columns: 1fr;
      grid-template-rows: auto;
      grid-template-areas: 'ledger' 'side' 'notes';
      row-gap: clamp(1.4rem, 4vw, 3.6rem);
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
