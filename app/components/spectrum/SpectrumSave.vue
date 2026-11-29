<script setup lang="ts">
  /**
   * SAVE THE CHART — the finished Spectrum as one picture, to download or
   * copy. The chart on the page is a stack of live layers; this is the same
   * chart flattened to a single PNG by scripts/render-spectrum.mjs.
   */
  const SRC = '/political-spectrum.png'
  const FILE = 'political-spectrum.png'

  const dialog = ref<HTMLDialogElement | null>(null)
  const titleId = useId()
  const copied = ref<'idle' | 'done' | 'failed'>('idle')
  /* copying an image needs the async clipboard; without it, Download remains */
  const canCopy = ref(false)
  let timer: ReturnType<typeof setTimeout> | undefined

  onMounted(() => {
    canCopy.value =
      !!navigator.clipboard?.write && typeof ClipboardItem !== 'undefined'
  })
  onUnmounted(() => clearTimeout(timer))

  const { $track } = useNuxtApp()
  function open() {
    copied.value = 'idle'
    dialog.value?.showModal()
    $track?.('act', 'save-open')
  }
  function close() {
    dialog.value?.close()
  }
  function closeFromBackdrop(event: MouseEvent) {
    if (event.target === dialog.value) close()
  }

  async function copy() {
    clearTimeout(timer)
    try {
      // the picture is handed over as a promise, so Safari still counts the
      // write as part of the click
      const png = fetch(SRC)
        .then((r) => r.blob())
        .then((b) =>
          b.type === 'image/png' ? b : new Blob([b], { type: 'image/png' })
        )
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': png })])
      copied.value = 'done'
      $track?.('act', 'save-copy')
    } catch {
      copied.value = 'failed'
    }
    timer = setTimeout(() => (copied.value = 'idle'), 2600)
  }

  defineExpose({ open })
</script>

<template>
  <dialog
    ref="dialog"
    class="save"
    :aria-labelledby="titleId"
    @click="closeFromBackdrop"
  >
    <div class="save-card">
      <button
        type="button"
        class="save-close"
        aria-label="Close"
        @click="close"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 6 18 18M18 6 6 18" />
        </svg>
      </button>
      <h3 :id="titleId" class="save-title">The Political Spectrum</h3>
      <img
        class="save-art"
        :src="SRC"
        width="1080"
        height="1161"
        loading="lazy"
        alt="The Political Spectrum. Along the floor runs the left–right line, from International Socialism and Communism on the left to National Socialism and Fascism on the right, all of it 100% government, with Monarchy at its centre. Straight up from the crown runs the freedom axis, to 0% government at the top. The US parties sit along it: the Founders, the original liberals, and the libertarians near the top; then Republicans and conservatives; the uniparty in the mixed middle; Democrats and progressives near the bottom."
      />
      <div class="save-actions">
        <a
          class="save-btn"
          :href="SRC"
          :download="FILE"
          @click="$track?.('act', 'save-download')"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" />
          </svg>
          Download
        </a>
        <button
          v-if="canCopy"
          type="button"
          class="save-btn"
          :class="copied"
          @click="copy"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path v-if="copied === 'done'" d="M5 12.5l4.5 4.5L19 7.5" />
            <path v-else d="M9 9h10v10H9zM15 9V5H5v10h4" />
          </svg>
          <span aria-live="polite">{{
            copied === 'done'
              ? 'Copied'
              : copied === 'failed'
                ? 'Could not copy'
                : 'Copy image'
          }}</span>
        </button>
      </div>
      <p class="save-note">PNG · 2160 × 2322</p>
    </div>
  </dialog>
</template>

<style scoped>
  .save {
    --glow: #f2c46b;
    max-width: 96vw;
    max-height: 96vh;
    margin: auto;
    padding: 0;
    overflow: visible;
    border: 0;
    background: transparent;
    color: var(--cream);
  }
  .save::backdrop {
    background: radial-gradient(
      circle at 50% 50%,
      rgba(30, 24, 14, 0.6),
      rgba(4, 3, 3, 0.88) 70%
    );
    backdrop-filter: blur(4px);
  }
  .save-card {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 1.1rem 1.25rem 1rem;
    border: 1px solid rgba(212, 161, 58, 0.22);
    border-radius: 14px;
    background: linear-gradient(165deg, #23201b 0%, #12100d 100%);
    box-shadow: 0 1.5rem 4rem rgba(0, 0, 0, 0.7);
    animation: save-in 0.2s ease-out;
  }
  .save-title {
    margin: 0 2.4rem 0.8rem;
    font-family: var(--font-ui);
    font-size: 0.95rem;
    font-weight: 700;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--cream);
  }
  /* as large as the screen allows, leaving room for the title and buttons */
  .save-art {
    display: block;
    width: auto;
    height: auto;
    max-width: min(88vw, 1080px);
    max-height: calc(96vh - 9.5rem);
    max-height: calc(96dvh - 9.5rem);
    border-radius: 3px;
    background: #fff;
    box-shadow: 0 0.4rem 1.6rem rgba(0, 0, 0, 0.55);
  }
  .save-actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.6rem;
    margin-top: 0.9rem;
  }
  .save-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0.5rem 1rem 0.45rem;
    border: 1px solid rgba(212, 161, 58, 0.45);
    border-radius: 999px;
    background: none;
    color: var(--cream);
    font-family: var(--font-ui);
    font-size: 0.8rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    text-decoration: none;
    cursor: pointer;
    transition:
      background 0.2s ease,
      color 0.2s ease,
      border-color 0.2s ease;
  }
  .save-btn svg {
    width: 1.05rem;
    height: 1.05rem;
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .save-btn:hover,
  .save-btn:focus-visible {
    background: var(--gold);
    border-color: var(--gold);
    color: #14120f;
    outline: none;
  }
  .save-btn.done {
    border-color: #8fd18f;
    color: #b9f0b9;
  }
  .save-btn.failed {
    border-color: #e48a8a;
    color: #f2b4b4;
  }
  .save-note {
    margin: 0.55rem 0 0;
    font-family: var(--font-ui);
    font-size: 0.7rem;
    letter-spacing: 0.12em;
    color: #8f887a;
  }

  /* the close X, as on the quote cards: quiet until touched, then it glows */
  .save-close {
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
  .save-close svg {
    width: 1.2rem;
    height: 1.2rem;
    overflow: visible;
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
  }
  .save-close:hover,
  .save-close:focus-visible,
  .save-close:active {
    color: var(--cream);
    outline: none;
    filter: drop-shadow(0 0 3px var(--glow)) drop-shadow(0 0 9px var(--glow));
  }

  @keyframes save-in {
    from {
      opacity: 0;
      transform: translateY(6px) scale(0.97);
    }
  }
  @media (max-width: 900px) {
    .save-card {
      padding: 0.9rem 0.7rem 0.8rem;
    }
    .save-art {
      max-width: calc(96vw - 1.4rem);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .save-card {
      animation: none;
    }
  }
</style>
