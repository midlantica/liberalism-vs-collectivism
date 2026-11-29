<script setup lang="ts">
  import type { Mark } from '~/data/marks'

  /**
   * The ratchet or torch on a timeline card: a round button on the card's
   * outer corner, and the pop-up it opens. Close with the X, Escape, or a
   * click anywhere off the panel. The words live in data/marks.ts.
   */
  const props = defineProps<{ mark: Mark; corner: 'left' | 'right' }>()

  const pop = ref<HTMLDialogElement | null>(null)
  const titleId = useId()
  const name = computed(() =>
    props.mark.kind === 'ratchet'
      ? 'The ratchet: what never came back'
      : 'The torch: what this lit'
  )

  const { $track } = useNuxtApp()
  function open() {
    pop.value?.showModal()
    $track?.('act', props.mark.kind)
  }
  function close() {
    pop.value?.close()
  }
  /** the dialog itself is only ever the target when the click lands outside */
  function closeFromBackdrop(event: MouseEvent) {
    if (event.target === pop.value) close()
  }
</script>

<template>
  <button
    type="button"
    class="mark-button"
    :class="[`is-${mark.kind}`, `at-${corner}`]"
    :aria-label="name"
    :title="name"
    aria-haspopup="dialog"
    @click="open"
  >
    <MarkIcon :kind="mark.kind" />
  </button>

  <dialog
    ref="pop"
    class="mark-pop"
    :class="`is-${mark.kind}`"
    :aria-labelledby="titleId"
    @click="closeFromBackdrop"
  >
    <!-- outside the scrolling panel, so it stays in reach -->
    <button type="button" class="mark-close" aria-label="Close" @click="close">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 6 18 18M18 6 6 18" />
      </svg>
    </button>
    <div class="mark-panel">
      <header class="mark-head">
        <MarkIcon :kind="mark.kind" />
        <h3 :id="titleId">{{ mark.title }}</h3>
      </header>
      <dl>
        <div v-for="row in mark.rows" :key="row.label" class="mark-row">
          <dt>{{ row.label }}</dt>
          <dd v-for="line in row.text" :key="line">{{ line }}</dd>
        </div>
      </dl>
      <p class="mark-sources">
        <span>Sources:</span>
        <a
          v-for="s in mark.sources"
          :key="s.url"
          :href="s.url"
          target="_blank"
          rel="noopener"
          >{{ s.name }}</a
        >
      </p>
    </div>
  </dialog>
</template>

<style scoped>
  .is-ratchet {
    --face: #1c1f24;
    --ring: #8a9099;
    --accent: #c4cad3;
  }
  .is-torch {
    --face: #14120f;
    --ring: #e0703a;
    --accent: #f6c453;
  }

  /* ── on the card: centred on its outer corner, away from the road ── */
  .mark-button {
    position: absolute;
    top: -1.5rem;
    width: 3rem;
    height: 3rem;
    display: grid;
    place-items: center;
    padding: 0;
    border: 2px solid var(--ring);
    border-radius: 50%;
    background: var(--face);
    box-shadow: 0 0.35rem 0.9rem rgba(0, 0, 0, 0.45);
    cursor: pointer;
    z-index: 2;
    transition: transform 160ms ease;
  }
  .mark-button.at-left {
    left: -1.5rem;
  }
  .mark-button.at-right {
    right: -1.5rem;
  }
  .mark-button svg {
    width: 74%;
    height: 74%;
  }
  .mark-button:hover {
    transform: scale(1.12);
  }
  .mark-button:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
    transform: scale(1.12);
  }
  /* a phone hangs every card right of the road, close to the screen's edge */
  @media (max-width: 760px) {
    .mark-button.at-left,
    .mark-button.at-right {
      left: auto;
      right: -0.25rem;
    }
  }

  /* ── the pop-up ── */
  .mark-pop {
    width: min(94vw, 33rem);
    max-height: 92vh;
    max-height: 92dvh;
    margin: auto;
    padding: 0;
    overflow: hidden;
    border: 2px solid var(--ring);
    border-radius: 12px;
    background: #17130f;
    color: var(--cream);
    text-align: left;
    box-shadow: 0 1.5rem 4rem rgba(0, 0, 0, 0.7);
  }
  .mark-pop::backdrop {
    background: rgba(4, 3, 3, 0.82);
    backdrop-filter: blur(4px);
  }
  .mark-panel {
    max-height: calc(92vh - 4px);
    max-height: calc(92dvh - 4px);
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 1.4rem 1.6rem 1.3rem;
  }
  .mark-head {
    display: flex;
    align-items: center;
    gap: 0.9rem;
    padding: 0 2rem 0.9rem 0;
  }
  .mark-head svg {
    flex: none;
    width: 3rem;
    height: 3rem;
  }
  .mark-head h3 {
    margin: 0;
    font-family: var(--font-headline);
    font-size: 1.55rem;
    font-weight: 700;
    line-height: 1.1;
    color: var(--cream);
  }
  dl {
    margin: 0;
  }
  .mark-row {
    padding: 0.8rem 0;
    border-top: 1px solid rgba(255, 255, 255, 0.16);
  }
  dt {
    font-family: var(--font-ui);
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--accent);
  }
  dd {
    margin: 0.3rem 0 0;
    font-family: var(--font-body);
    font-size: 0.95rem;
    line-height: 1.5;
    color: var(--cream);
    text-wrap: pretty;
  }
  .mark-sources {
    display: flex;
    flex-wrap: wrap;
    gap: 0.2rem 0.9rem;
    margin: 0.2rem 0 0;
    font-family: var(--font-ui);
    font-size: 0.8rem;
    color: #a4a29b;
  }
  .mark-sources a {
    color: #cbc9c2;
  }
  .mark-close {
    position: absolute;
    top: 0.4rem;
    right: 0.4rem;
    width: 2.6rem;
    height: 2.6rem;
    display: grid;
    place-items: center;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: #17130f;
    color: rgba(243, 239, 228, 0.6);
    cursor: pointer;
  }
  .mark-close svg {
    width: 1.2rem;
    height: 1.2rem;
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
  }
  .mark-close:hover,
  .mark-close:focus-visible {
    color: var(--cream);
    outline: 1px solid var(--accent);
  }

  @media (prefers-reduced-motion: reduce) {
    .mark-button {
      transition: none;
    }
  }
</style>
