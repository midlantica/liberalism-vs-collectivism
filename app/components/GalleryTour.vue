<script setup lang="ts">
  /**
   * THE WALK THROUGH a card's gallery (data/galleries.ts): one picture at a
   * time, with a title and a sentence or two. Arrows, the arrow keys or a
   * swipe move on; Escape, the cross or a tap outside closes it. The last
   * picture hands the reader back to the timeline. Mounted once, in the
   * page; open it with useTour().openTour.
   */
  import { galleries } from '~/data/galleries'
  import { images } from '~/data/images'

  const dlg = ref<HTMLDialogElement | null>(null)
  const shown = ref<{ id: string; title: string } | null>(null)
  const at = ref(0)
  const title = computed(() => shown.value?.title ?? '')

  /** each slide with its picture: the large copy where there is one */
  const slides = computed(() =>
    (galleries[shown.value?.id ?? '']?.slides ?? []).flatMap((s) => {
      const img = images[s.image]
      if (!img) return []
      const big = img.full ?? img
      return [
        {
          ...s,
          src: big.src,
          w: big.w,
          h: big.h,
          credit: `${img.title} — ${img.artist} · ${img.license}`,
          page: img.page,
        },
      ]
    })
  )
  const slide = computed(() => slides.value[at.value])
  const last = computed(() => at.value === slides.value.length - 1)

  const { $track } = useNuxtApp()
  const { request } = useTour()
  watch(request, (r) => {
    if (!r) return
    shown.value = { id: r.id, title: r.title }
    at.value = 0
    preload(1)
    if (!dlg.value?.open) dlg.value?.showModal()
    $track?.('act', `tour-${r.id}`)
  })
  function close() {
    dlg.value?.close()
  }

  /** the next picture is fetched while this one is read */
  function preload(i: number) {
    const next = slides.value[i]
    if (next && import.meta.client) new Image().src = next.src
  }
  watch(at, (i) => preload(i + 1))

  function go(step: number) {
    const i = at.value + step
    if (i < 0) return
    if (i >= slides.value.length) return close()
    at.value = i
  }

  function onKey(e: KeyboardEvent) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    go(e.key === 'ArrowRight' ? 1 : -1)
  }

  /* a swipe across the picture moves on or back */
  let downX: number | null = null
  function onDown(e: PointerEvent) {
    downX = e.clientX
  }
  function onUp(e: PointerEvent) {
    if (downX === null) return
    const dx = e.clientX - downX
    downX = null
    if (Math.abs(dx) > 48) go(dx < 0 ? 1 : -1)
  }
  function onCancel() {
    downX = null
  }

  /** the dialog itself is only ever the target when the click lands outside it */
  function fromBackdrop(e: MouseEvent) {
    if (e.target === dlg.value) close()
  }
</script>

<template>
  <dialog
    ref="dlg"
    class="tour"
    :aria-label="title"
    @click="fromBackdrop"
    @keydown="onKey"
  >
    <div v-if="slide" class="t-inner">
      <header class="t-head">
        <p class="t-kicker">
          {{ title }}
          <span>{{ at + 1 }} / {{ slides.length }}</span>
        </p>
        <button type="button" class="t-close" aria-label="Close" @click="close">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </header>

      <figure
        class="t-figure"
        @pointerdown="onDown"
        @pointerup="onUp"
        @pointercancel="onCancel"
      >
        <img
          :key="slide.src"
          :src="slide.src"
          :width="slide.w"
          :height="slide.h"
          :alt="slide.title"
          :title="slide.credit"
          draggable="false"
        />
      </figure>

      <div class="t-words" aria-live="polite">
        <h3 class="t-title">{{ slide.title }}</h3>
        <p class="t-text">{{ slide.text }}</p>
        <p class="t-credit">
          <a :href="slide.page" target="_blank" rel="noopener">{{
            slide.credit
          }}</a>
        </p>
      </div>

      <nav class="t-nav" aria-label="Pictures">
        <button
          type="button"
          class="t-arrow"
          :disabled="at === 0"
          aria-label="Previous picture"
          @click="go(-1)"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        <div class="t-dots">
          <button
            v-for="(s, i) in slides"
            :key="s.image"
            type="button"
            :class="{ on: i === at }"
            :aria-label="`${i + 1}: ${s.title}`"
            :aria-current="i === at ? 'step' : undefined"
            @click="at = i"
          />
        </div>
        <button
          type="button"
          class="t-arrow"
          :class="{ done: last }"
          :aria-label="last ? 'Back to the timeline' : 'Next picture'"
          @click="go(1)"
        >
          <span v-if="last" class="t-back"></span>
          <svg v-else viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </nav>
    </div>
  </dialog>
</template>

<style scoped>
  .tour {
    width: min(64rem, calc(100vw - 2rem));
    max-width: none;
    max-height: none;
    margin: auto;
    overflow: hidden;
    /* the frame is its own outline; the buttons inside keep theirs */
    outline: none;
    padding: 0;
    border: 1px solid #6b5a34;
    border-radius: 10px;
    background: #14110f;
    color: #f3f0e8;
    box-shadow: 0 30px 80px rgba(0, 0, 0, 0.7);
  }
  .tour::backdrop {
    background: rgba(6, 5, 4, 0.86);
    backdrop-filter: blur(4px);
  }
  /* one height for every slide, always inside the window: the picture takes
     what the words and the arrows leave, so the arrows never move or fall
     off the bottom */
  .t-inner {
    display: flex;
    flex-direction: column;
    gap: 0.9rem;
    box-sizing: border-box;
    height: min(calc(100dvh - 2rem), 54rem);
    padding: 1rem 1.25rem 1.1rem;
  }
  .t-head,
  .t-words,
  .t-nav {
    flex: none;
  }

  .t-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
  }
  .t-kicker {
    margin: 0;
    font-family: var(--font-ui);
    font-size: 0.74rem;
    font-weight: 700;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: #e0b04a;
  }
  .t-kicker span {
    margin-left: 0.8rem;
    color: #a8a49a;
    letter-spacing: 0.12em;
  }
  .t-close {
    flex: none;
    width: 2.4rem;
    height: 2.4rem;
    padding: 0.55rem;
    border: 1px solid #3a3530;
    border-radius: 50%;
    background: none;
    cursor: pointer;
  }
  .t-close svg,
  .t-arrow svg {
    width: 100%;
    height: 100%;
    fill: none;
    stroke: #f3f0e8;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .t-close:hover,
  .t-close:focus-visible {
    border-color: #e0b04a;
  }

  /* the picture: as large as the screen allows, the whole of it */
  .t-figure {
    display: flex;
    justify-content: center;
    align-items: center;
    flex: 1 1 0;
    min-height: 0;
    margin: 0;
    touch-action: pan-y;
    user-select: none;
  }
  .t-figure img {
    display: block;
    max-width: 100%;
    max-height: 100%;
    width: auto;
    height: auto;
    border-radius: 3px;
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.55);
    animation: t-in 0.45s ease both;
  }
  @keyframes t-in {
    from {
      opacity: 0;
    }
  }

  .t-words {
    max-width: 44rem;
    margin: 0 auto;
    text-align: center;
  }
  .t-title {
    margin: 0;
    font-family: var(--font-headline);
    font-size: 1.5rem;
    font-weight: 700;
    line-height: 1.15;
    color: #f3f0e8;
  }
  .t-text {
    margin: 0.45rem 0 0;
    font-family: var(--font-body);
    font-size: 1rem;
    line-height: 1.55;
    color: #dfddd6;
    text-wrap: pretty;
  }
  .t-credit {
    margin: 0.45rem 0 0;
    font-family: var(--font-ui);
    font-size: 0.66rem;
    letter-spacing: 0.06em;
    color: #8f8b82;
  }
  .t-credit a {
    color: inherit;
    text-decoration: none;
  }
  .t-credit a:hover,
  .t-credit a:focus-visible {
    text-decoration: underline;
  }

  .t-nav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
  }
  .t-arrow {
    flex: none;
    height: 2.8rem;
    min-width: 2.8rem;
    padding: 0.6rem;
    border: 1px solid #6b5a34;
    border-radius: 999px;
    background: none;
    font-family: var(--font-ui);
    font-size: 0.74rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #e0b04a;
    cursor: pointer;
  }
  .t-arrow:hover:not(:disabled),
  .t-arrow:focus-visible {
    background: #2a241d;
  }
  .t-arrow:disabled {
    opacity: 0.3;
    cursor: default;
  }
  .t-arrow.done,
  .t-arrow.done:hover,
  .t-arrow.done:focus-visible {
    padding: 0.6rem 1.1rem;
    background: #e0b04a;
    color: #14110f;
  }
  .t-arrow.done:hover {
    background: #f0c45e;
  }
  .t-back::after {
    content: 'Back to the timeline';
  }
  .t-dots {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.45rem;
  }
  .t-dots button {
    width: 0.6rem;
    height: 0.6rem;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: #4a443c;
    cursor: pointer;
  }
  .t-dots button.on {
    background: #e0b04a;
    transform: scale(1.25);
  }

  /* a wide but short window (a laptop with its toolbars, a phone on its
     side): the words and arrows move beside the picture, so it keeps the
     full height */
  @media (min-width: 761px) and (max-height: 760px) {
    .t-inner {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 21rem;
      grid-template-rows: auto minmax(0, 1fr) auto;
      gap: 0.8rem 1.5rem;
    }
    .t-head {
      grid-column: 1 / -1;
    }
    .t-figure {
      grid-column: 1;
      grid-row: 2 / 4;
    }
    .t-words {
      grid-column: 2;
      grid-row: 2;
      align-self: center;
      max-width: none;
      margin: 0;
      overflow-y: auto;
      text-align: left;
    }
    .t-nav {
      grid-column: 2;
      grid-row: 3;
      gap: 0.6rem;
    }
    .t-dots {
      gap: 0.4rem;
    }
    .t-back::after {
      content: 'Done';
    }
  }
  @media (max-width: 760px) {
    .tour {
      width: 100vw;
      height: 100dvh;
      border: 0;
      border-radius: 0;
    }
    .t-inner {
      height: 100%;
      padding: 0.8rem 0.9rem calc(0.9rem + env(safe-area-inset-bottom));
    }
    .t-title {
      font-size: 1.25rem;
    }
    .t-text {
      font-size: 0.95rem;
    }
    .t-dots {
      gap: 0.35rem;
    }
    .t-back::after {
      content: 'Done';
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .t-figure img {
      animation: none;
    }
  }
</style>
