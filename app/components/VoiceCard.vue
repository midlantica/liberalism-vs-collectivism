<script setup lang="ts">
  import type { Face, Side } from '~/data/axisPeople'

  /**
   * THE QUOTE CARD — a face, a name, and the person's own words, in a small
   * modal: dark red for the collectivists, dark blue for liberty. Close with
   * the X, Escape, or a click anywhere off the card. The people and their
   * quotes live in data/axisPeople.ts. Mounted once, in the page; open it
   * with useVoice().openVoice.
   */

  const card = ref<HTMLDialogElement | null>(null)
  const shown = ref<{ face: Face; side: Side } | null>(null)
  const nameId = useId()

  const { $track } = useNuxtApp()
  function open(face: Face, side: Side) {
    shown.value = { face, side }
    card.value?.showModal()
    $track?.('person', face.name)
  }
  function close() {
    card.value?.close()
  }
  /** the dialog itself is only ever the target when the click lands outside the card */
  function closeFromBackdrop(event: MouseEvent) {
    if (event.target === card.value) close()
  }

  const { request } = useVoice()
  watch(request, (r) => r && open(r.face, r.side))
</script>

<template>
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
        @click="close"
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
</template>

<style scoped>
  .voice {
    width: min(92vw, 25rem);
    max-height: 92vh;
    margin: auto;
    padding: 0;
    overflow: visible;
    border: 0;
    background: transparent;
    color: var(--cream);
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
    color: #a4a29b;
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
    color: var(--cream);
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
    color: #a4a29b;
  }

  /* the close X: quiet until touched, then it glows in the side's colour */
  .voice-close {
    position: absolute;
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
    color: rgba(243, 239, 228, 0.55);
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
    color: var(--cream);
    outline: none;
    filter: drop-shadow(0 0 3px var(--glow)) drop-shadow(0 0 9px var(--glow));
  }

  @keyframes voice-in {
    from {
      opacity: 0;
      transform: translateY(6px) scale(0.97);
    }
  }
  @media (max-width: 900px) {
    .voice-card {
      padding: 1.8rem 1.25rem 1.4rem;
    }
    .voice-disc {
      width: 6.5rem;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .voice-card {
      animation: none;
    }
  }
</style>
