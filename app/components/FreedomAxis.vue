<script setup lang="ts">
  import { images } from '~/data/images'
  import { tyrants, heroes, type AxisPerson } from '~/data/axisPeople'

  /**
   * THE AXIS — total state at one end, liberty at the other. Labels sit above
   * the bar; with `medley`, the people who stood at each end hang from it in
   * strings, and whatever is passed as the default slot sits between them.
   * Hover a face for the name; click it for a small card with their words.
   * The people, their order and their quotes live in data/axisPeople.ts.
   */
  defineProps<{ medley?: boolean; note?: string }>()

  type Side = 'state' | 'liberty'
  type Face = AxisPerson & { src: string }

  /** deal the faces into strings: each string hangs from the bar */
  function strings(list: AxisPerson[], count: number) {
    const faces: Face[] = list
      .filter((p) => images[p.key])
      .map((p) => ({ ...p, src: images[p.key]!.src }))
    const out: Face[][] = Array.from({ length: count }, () => [])
    faces.forEach((f, i) => out[i % count]!.push(f))
    return out
  }
  const tyrantStrings = strings(tyrants, 3)
  const heroStrings = strings(heroes, 4)
  /** how far each string drops before its first face — never a tidy row */
  const drops = [0.55, 1.5, 0.2, 1.1]

  /* ── the quote card ── */
  const card = ref<HTMLDialogElement | null>(null)
  const shown = ref<{ face: Face; side: Side } | null>(null)
  const nameId = useId()

  function openCard(face: Face, side: Side) {
    shown.value = { face, side }
    card.value?.showModal()
  }
  function closeCard() {
    card.value?.close()
  }
  /** the dialog itself is only ever the target when the click lands outside the card */
  function closeFromBackdrop(event: MouseEvent) {
    if (event.target === card.value) closeCard()
  }
</script>

<template>
  <div class="axis" :class="{ medley }">
    <p v-if="note" class="axis-note">{{ note }}</p>

    <div class="axis-labels">
      <p class="end end-state">
        <b>Total State</b>
        <span>tyranny · collectivism</span>
      </p>
      <p class="end end-liberty">
        <b>Liberty</b>
        <span>small government · big individual</span>
      </p>
    </div>

    <div class="axis-bar" aria-hidden="true" />

    <div v-if="medley" class="axis-hang">
      <div class="hang hang-state">
        <div
          v-for="(str, i) in tyrantStrings"
          :key="i"
          class="string"
          :style="{ '--drop': `${drops[i]}rem` }"
        >
          <button
            v-for="f in str"
            :key="f.key"
            type="button"
            class="face"
            @click="openCard(f, 'state')"
          >
            <span class="disc"><img :src="f.src" alt="" /></span>
            <span class="name">{{ f.name }}</span>
          </button>
        </div>
      </div>

      <div class="axis-between"><slot /></div>

      <div class="hang hang-liberty">
        <div
          v-for="(str, i) in heroStrings"
          :key="i"
          class="string"
          :style="{ '--drop': `${drops[i]}rem` }"
        >
          <button
            v-for="f in str"
            :key="f.key"
            type="button"
            class="face"
            @click="openCard(f, 'liberty')"
          >
            <span class="disc"><img :src="f.src" alt="" /></span>
            <span class="name">{{ f.name }}</span>
          </button>
        </div>
      </div>
    </div>

    <dialog
      ref="card"
      class="voice"
      :class="shown?.side === 'liberty' ? 'is-liberty' : 'is-state'"
      :aria-labelledby="nameId"
      @click="closeFromBackdrop"
    >
      <div v-if="shown" class="voice-card">
        <button
          type="button"
          class="voice-close"
          aria-label="Close"
          @click="closeCard"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6 18 18M18 6 6 18" />
          </svg>
        </button>
        <span class="voice-disc">
          <img :src="shown.face.src" :alt="shown.face.name" />
        </span>
        <h3 :id="nameId" class="voice-name">{{ shown.face.name }}</h3>
        <p class="voice-life">{{ shown.face.life }}</p>
        <blockquote class="voice-quote">
          <p :class="{ long: shown.face.quote.length > 170 }">
            "{{ shown.face.quote }}"
          </p>
        </blockquote>
        <p class="voice-source">{{ shown.face.source }}</p>
      </div>
    </dialog>
  </div>
</template>

<style scoped>
  .axis {
    width: 100%;
    --face: clamp(2.3rem, 6.4vh, 3.4rem);
  }
  .axis-note {
    margin: 0 0 0.7em;
    text-align: center;
    font-style: italic;
    font-size: clamp(0.95rem, 2.3vh, 1.15rem);
    color: #bfb7a5;
  }
  .axis-labels {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 1rem;
  }
  .end {
    margin: 0;
    font-family: var(--font-ui);
    text-transform: uppercase;
    line-height: 1.15;
  }
  .end b {
    display: block;
    font-size: clamp(1.25rem, 3.6vh, 1.9rem);
    font-weight: 700;
    letter-spacing: 0.12em;
  }
  .end span {
    font-size: clamp(0.72rem, 1.9vh, 0.95rem);
    font-weight: 500;
    letter-spacing: 0.1em;
    color: #bfb7a5;
  }
  .end-state b {
    color: #d97070;
  }
  .end-liberty {
    text-align: right;
  }
  .end-liberty b {
    color: #7aa8f0;
  }
  .axis-bar {
    position: relative;
    z-index: 1;
    height: clamp(12px, 2.2vh, 18px);
    margin-top: 0.5rem;
    border-radius: 9px;
    background: linear-gradient(
      to right,
      #a32626 0%,
      #7a2f7a 50%,
      #2b6fd6 100%
    );
    box-shadow: 0 0 26px rgba(120, 70, 140, 0.45);
  }

  /* ── what hangs from the bar ── */
  .axis-hang {
    display: flex;
    align-items: flex-start;
    gap: clamp(1rem, 3vw, 2.6rem);
  }
  .hang {
    flex: none;
    display: flex;
    gap: 0.45rem;
    /* tucked up under the bar, so the strings start from it */
    margin-top: -4px;
  }
  .hang-state {
    --ring: #b23a3a;
    --tint: #d42a2a;
  }
  .hang-liberty {
    --ring: #4c86e0;
    --tint: #2b6fd6;
  }
  .string {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.45rem;
    padding-top: var(--drop);
  }
  /* the thread */
  .string::before {
    content: '';
    position: absolute;
    top: 0;
    bottom: calc(var(--face) / 2);
    left: 50%;
    width: 1.5px;
    margin-left: -0.75px;
    background: rgba(232, 217, 168, 0.4);
  }

  .face {
    position: relative;
    display: block;
    flex: none;
    padding: 0;
    border: 0;
    background: none;
    color: inherit;
    font: inherit;
    cursor: pointer;
  }
  .face:hover,
  .face:focus-visible {
    z-index: 3;
    outline: none;
  }
  .disc {
    position: relative;
    display: block;
    width: var(--face);
    aspect-ratio: 1;
    border-radius: 50%;
    overflow: hidden;
    isolation: isolate;
    border: 2px solid var(--ring);
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.5);
    transition:
      transform 0.25s ease,
      box-shadow 0.25s ease;
  }
  .disc img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  /* (the portraits are black and white, toned alike, in the files themselves) */
  /* the side's colour, washed over the portrait on hover */
  .disc::after {
    content: '';
    position: absolute;
    inset: 0;
    background: var(--tint);
    mix-blend-mode: color;
    opacity: 0;
    transition: opacity 0.25s ease;
    pointer-events: none;
  }
  .face:hover .disc,
  .face:focus-visible .disc {
    transform: scale(1.2);
    box-shadow:
      0 3px 10px rgba(0, 0, 0, 0.5),
      0 0 16px var(--tint);
  }
  .face:hover .disc::after,
  .face:focus-visible .disc::after {
    opacity: 1;
  }

  /* the name: a quick label just under the face, instead of the slow
     browser tooltip */
  .name {
    position: absolute;
    top: calc(100% + var(--face) * 0.1 + 0.3rem);
    left: 50%;
    translate: -50% 0;
    padding: 0.1rem 0.5rem 0.05rem;
    border: 1px solid var(--ring);
    border-radius: 4px;
    background: rgba(12, 10, 9, 0.94);
    font-family: var(--font-ui);
    font-size: 0.8rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    line-height: 1.4;
    text-transform: uppercase;
    white-space: nowrap;
    color: #efe6d2;
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.1s ease;
  }
  .face:hover .name,
  .face:focus-visible .name {
    opacity: 1;
  }
  /* the outer strings keep their labels inside the page */
  .hang-state .string:first-child .name {
    left: 0;
    translate: none;
  }
  .hang-liberty .string:last-child .name {
    left: auto;
    right: 0;
    translate: none;
  }

  .axis-between {
    flex: 1;
    min-width: 0;
    padding-top: 1.5rem;
  }

  /* ── the quote card ── */
  .voice {
    width: min(92vw, 25rem);
    max-height: 92vh;
    margin: auto;
    padding: 0;
    overflow: visible;
    border: 0;
    background: transparent;
    color: #efe6d2;
  }
  .voice.is-state {
    --ring: #b23a3a;
    --accent: #e48a8a;
    --glow: #ff5a5a;
    --card: linear-gradient(165deg, #3a1111 0%, #1d0808 100%);
    --edge: rgba(214, 80, 80, 0.32);
  }
  .voice.is-liberty {
    --ring: #4c86e0;
    --accent: #9dbff5;
    --glow: #5c9dff;
    --card: linear-gradient(165deg, #12244c 0%, #08112a 100%);
    --edge: rgba(100, 150, 235, 0.32);
  }
  /* the page behind takes on the side's colour too (set per side: older
     browsers don't pass custom properties into ::backdrop) */
  .voice::backdrop {
    backdrop-filter: blur(4px);
  }
  .voice.is-state::backdrop {
    background: radial-gradient(
      circle at 50% 50%,
      rgba(60, 8, 8, 0.6),
      rgba(4, 3, 3, 0.86) 70%
    );
  }
  .voice.is-liberty::backdrop {
    background: radial-gradient(
      circle at 50% 50%,
      rgba(8, 22, 60, 0.6),
      rgba(4, 3, 3, 0.86) 70%
    );
  }
  .voice-card {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 2rem 1.75rem 1.6rem;
    border: 1px solid var(--edge);
    border-radius: 14px;
    background: var(--card);
    box-shadow: 0 1.5rem 4rem rgba(0, 0, 0, 0.7);
    text-align: center;
    animation: voice-in 0.2s ease-out;
  }
  .voice-disc {
    display: block;
    width: 7.5rem;
    aspect-ratio: 1;
    border-radius: 50%;
    overflow: hidden;
    border: 2px solid var(--ring);
    box-shadow:
      0 0.5rem 1.5rem rgba(0, 0, 0, 0.55),
      0 0 1.6rem color-mix(in srgb, var(--ring) 45%, transparent);
  }
  .voice-disc img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .voice-name {
    margin: 1rem 0 0;
    font-family: var(--font-ui);
    font-size: 1.4rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    line-height: 1.1;
    text-transform: uppercase;
    color: var(--accent);
  }
  .voice-life {
    margin: 0.2rem 0 0;
    font-family: var(--font-ui);
    font-size: 0.85rem;
    letter-spacing: 0.1em;
    color: #a9a191;
  }
  .voice-quote {
    margin: 1.1rem 0 0;
    padding: 0;
  }
  .voice-quote p {
    margin: 0;
    font-family: var(--font-body);
    font-size: 1.05rem;
    line-height: 1.5;
    color: #efe6d2;
    /* no widows: even out the lines of a short quote… */
    text-wrap: balance;
  }
  /* …but Chrome only balances up to six lines, so a long quote just keeps
     its last line from being a single word */
  .voice-quote p.long {
    text-wrap: pretty;
  }
  .voice-source {
    margin: 0.85rem 0 0;
    text-wrap: balance;
    font-family: var(--font-ui);
    font-size: 0.78rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #a9a191;
  }

  /* the close X: quiet until touched, then it glows in the side's colour */
  .voice-close {
    position: absolute;
    /* 15% up on the old 2.25rem button, its X centre 3.5px further up and right */
    top: 0.15rem;
    right: 0.15rem;
    width: 2.6rem;
    height: 2.6rem;
    display: grid;
    place-items: center;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: transparent;
    color: rgba(239, 230, 210, 0.55);
    cursor: pointer;
    transition:
      color 0.2s ease,
      filter 0.2s ease;
  }
  .voice-close svg {
    width: 1.2rem;
    height: 1.2rem;
    overflow: visible;
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
  }
  .voice-close:hover,
  .voice-close:focus-visible,
  .voice-close:active {
    color: #fff;
    outline: none;
    filter: drop-shadow(0 0 3px var(--glow)) drop-shadow(0 0 9px var(--glow));
  }

  @keyframes voice-in {
    from {
      opacity: 0;
      transform: translateY(6px) scale(0.97);
    }
  }

  /* a phone: the words first, then the two sets of strings side by side */
  @media (max-width: 900px) {
    .axis {
      --face: 2.3rem;
    }
    .axis-hang {
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 0;
    }
    .axis-between {
      order: 3;
      flex: 0 0 100%;
      padding-top: 1.4rem;
    }
    .hang {
      gap: 0.25rem;
    }
    .string {
      gap: 0.25rem;
    }
    .voice-card {
      padding: 1.8rem 1.25rem 1.4rem;
    }
    .voice-disc {
      width: 6.5rem;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .disc,
    .disc::after,
    .name {
      transition: none;
    }
    .voice-card {
      animation: none;
    }
  }
</style>
