<script setup lang="ts">
  import {
    ARTBOARD,
    BALL_PATH,
    CARD,
    FLAG,
    WALL,
    flagLevels,
    layers,
    stepIndex,
    steps,
  } from '~/data/spectrum'
  import { programs } from '~/data/programs'

  /**
   * THE STAGE — one fixed artboard and a camera.
   *
   * The chart is drawn at 1080 × 1161 in Figma's own pixel coordinates and
   * then scaled as a single object to fit whatever box it is given. Where the
   * whole chart would come out too small to read (a phone), the camera frames
   * the current step's own region instead and moves between them.
   *
   * Everything on the chart is a pure function of `step`, so scrolling back,
   * or landing in the middle of the story, always shows the right picture.
   */
  const props = defineProps<{ step: number }>()

  const viewEl = ref<HTMLElement | null>(null)
  const view = reactive({ w: 0, h: 0 })
  let ro: ResizeObserver | null = null
  onMounted(() => {
    ro = new ResizeObserver(([e]) => {
      view.w = e!.contentRect.width
      view.h = e!.contentRect.height
    })
    if (viewEl.value) ro.observe(viewEl.value)
  })
  onUnmounted(() => ro?.disconnect())

  /**
   * The camera frames the current step's region on every screen: on a wide
   * one that fills the stage with the part of the chart being talked about
   * instead of leaving a small whole chart in a sea of margin. The last step
   * asks for the full board, so the story always ends on the whole graphic.
   */
  const MAX_ZOOM = 2

  const camera = computed(() => {
    if (!view.w || !view.h) return null
    const r = steps[props.step]!.cam
    const s = Math.min(view.w / r.w, view.h / r.h, MAX_ZOOM)
    // centre the region — but where the scaled chart is larger than the box,
    // never slide far enough to show empty space beyond its edge
    const place = (viewSize: number, boardSize: number, centre: number) => {
      const scaled = boardSize * s
      const t = viewSize / 2 - centre * s
      return scaled <= viewSize
        ? (viewSize - scaled) / 2
        : Math.min(0, Math.max(viewSize - scaled, t))
    }
    return {
      s,
      x: place(view.w, ARTBOARD.w, r.x + r.w / 2),
      y: place(view.h, ARTBOARD.h, r.y + r.h / 2),
    }
  })

  const boardStyle = computed(() => {
    const c = camera.value
    return {
      width: `${ARTBOARD.w}px`,
      height: `${ARTBOARD.h}px`,
      transform: c ? `translate(${c.x}px, ${c.y}px) scale(${c.s})` : undefined,
      // until the box has been measured there is nothing to scale to
      visibility: c ? ('visible' as const) : ('hidden' as const),
    }
  })

  function on(id: string): boolean {
    return props.step >= stepIndex[id]!
  }
  function at(id: string): boolean {
    return props.step === stepIndex[id]!
  }

  const px = (n: number) => `${n}px`
  const box = (r: { x: number; y: number; w: number; h: number }) => ({
    left: px(r.x),
    top: px(r.y),
    width: px(r.w),
    height: px(r.h),
  })

  const drawn = computed(() =>
    layers.map((l) => ({
      ...l,
      on: on(l.from) && !(l.until && on(l.until)),
      style: box(l),
    }))
  )

  /* ── the Liberalism card: opens on 1776, tucks shut when the parties arrive.
        null = follow the story; true/false = the reader has taken over. ── */
  const cardOverride = ref<boolean | null>(null)
  const cardOpen = computed(
    () => cardOverride.value ?? (on('spark') && !on('parties'))
  )
  watch(
    () => props.step,
    () => (cardOverride.value = null)
  )
  const cardStyle = computed(() => ({
    left: px(CARD.x),
    top: px(CARD.y),
    width: px(CARD.w),
    height: px(cardOpen.value ? CARD.hOpen : CARD.hClosed),
  }))

  /* ── the US flag, sinking down the freedom axis ── */
  const flagStyle = computed(() => {
    let top = flagLevels[0]![1]
    for (const [id, y] of flagLevels) if (on(id)) top = y
    return {
      left: px(FLAG.x),
      top: px(top),
      width: px(FLAG.w),
      height: px(FLAG.h),
    }
  })

  /* ── the wall: each brick knows its place in its own course, for the stagger ── */
  const bricks = (() => {
    const laid: Record<string, number> = {}
    return programs.map((p) => {
      const n = (laid[p.step] = (laid[p.step] ?? -1) + 1)
      return { ...p, n }
    })
  })()
</script>

<template>
  <div ref="viewEl" class="stage-view">
    <div class="board" :style="boardStyle">
      <!-- ═════════ the chart itself: Figma layers at Figma coordinates ═════════ -->
      <img
        v-for="l in drawn"
        :key="l.id"
        class="layer"
        :class="[
          `fx-${l.fx ?? 'fade'}`,
          `l-${l.id}`,
          {
            on: l.on,
            half: l.id === 'arrowbar' && !on('trueright'),
            sober: l.id === 'founders' && at('slavery'),
          },
        ]"
        :style="l.style"
        :src="l.src"
        :alt="l.alt ?? ''"
        :aria-hidden="l.alt ? undefined : 'true'"
        draggable="false"
      />

      <!-- ═════════ the Liberalism card: two artboards, cross-faded ═════════ -->
      <button
        class="card"
        :class="{ on: on('spark'), open: cardOpen }"
        :style="cardStyle"
        :aria-expanded="cardOpen"
        :aria-label="
          cardOpen
            ? 'Tuck away the Liberalism card'
            : 'Open the Liberalism card'
        "
        @click="cardOverride = !cardOpen"
      >
        <img
          class="card-art closed"
          src="/spectrum-art/cardclosed.svg"
          alt=""
        />
        <img
          class="card-art open"
          src="/Liberalism-card-open.svg"
          alt="Liberalism — small government, big individual and free market: free speech, free press, free religion and conscience, free petition, free gathering, all subject to the rule of law and the common sense of voters, plus free markets and free enterprise."
        />
      </button>

      <!-- the note's emoji is live type: Figma exports an emoji as an empty box -->
      <div class="note-emoji" :class="{ on: on('smear') }" aria-hidden="true">
        🤣
      </div>

      <!-- ═════════ not all were free ═════════ -->
      <div class="sober-note" :class="{ on: at('slavery') }">
        …but not all were free
      </div>

      <!-- ═════════ the French cannonball ═════════ -->
      <div
        class="ball"
        :class="{ flown: on('france'), landed: on('leftcamp') }"
        :style="{ offsetPath: `path('${BALL_PATH}')` }"
        aria-hidden="true"
      />

      <!-- ═════════ the stolen word ═════════ -->
      <div class="tag tag-classical" :class="{ on: on('stolen') }">
        “classical” liberal
      </div>
      <div
        class="tag tag-liberal"
        :class="{ on: on('liberal'), moved: on('stolen') }"
      >
        LIBERAL
      </div>

      <!-- ═════════ the wall: every program a brick, courses laid bottom-up ═════════ -->
      <div class="wall" :class="{ gone: on('whole') }" :style="box(WALL)">
        <div
          v-for="b in bricks"
          :key="b.abbr"
          class="brick"
          :class="{ laid: on(b.step) }"
          :title="`${b.name} (${b.year}) — ${b.cost}`"
          :style="{ transitionDelay: on(b.step) ? `${b.n * 0.06}s` : '0s' }"
        >
          <i>{{ b.year }}</i> {{ b.abbr }}
        </div>
      </div>

      <!-- ═════════ the US flag on the axis ═════════ -->
      <img
        class="usflag"
        :class="{
          on: on('republic'),
          sinking: on('progressive') && !on('climb'),
        }"
        :style="flagStyle"
        src="/spectrum-art/usflag.svg"
        alt="The United States"
        draggable="false"
      />

      <!-- ═════════ the way back up ═════════ -->
      <div class="climb-glow" :class="{ on: on('climb') }" aria-hidden="true" />
    </div>
  </div>
</template>

<style scoped>
  .stage-view {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
  }
  .board {
    position: absolute;
    left: 0;
    top: 0;
    transform-origin: 0 0;
    background: #fff;
    box-shadow: 0 10px 50px rgba(0, 0, 0, 0.6);
    transition: transform 1.1s cubic-bezier(0.65, 0, 0.25, 1);
    overflow: hidden;
    user-select: none;
  }

  /* ═════════ layers ═════════ */
  .layer {
    position: absolute;
    display: block;
    max-width: none;
    opacity: 0;
    pointer-events: none;
    transition:
      opacity 0.8s ease,
      transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1),
      clip-path 1.2s cubic-bezier(0.5, 0, 0.2, 1),
      filter 0.8s ease;
  }
  .layer.on {
    opacity: 1;
  }

  .fx-drop {
    transform: translateY(-18px);
  }
  .fx-drop.on {
    transform: none;
  }

  /* the freedom axis rises out of the crown */
  .fx-rise {
    opacity: 1;
    clip-path: inset(100% 0 0 0);
    transition-duration: 0.8s, 0.8s, 1.8s, 0.8s;
  }
  .fx-rise.on {
    clip-path: inset(0 0 0 0);
  }

  /* the red base flares out along the floor */
  .fx-spread {
    transform: scaleX(0);
    transition-duration: 0.5s, 1.3s, 1.2s, 0.8s;
  }
  .fx-spread.on {
    transform: none;
  }

  /* stamped on */
  .fx-slam {
    transform: scale(2.6) rotate(-16deg);
    transition:
      opacity 0.18s ease-in,
      transform 0.32s cubic-bezier(0.5, 0, 0.9, 0.4);
  }
  .fx-slam.on {
    transform: none;
  }

  /* the dashed arrow runs from the stamp down to the real far right */
  .fx-draw {
    opacity: 1;
    clip-path: inset(0 100% 100% 0);
    transition-duration: 0.8s, 0.8s, 1.5s, 0.8s;
  }
  .fx-draw.on {
    clip-path: inset(0 0 0 0);
  }

  /* the collectivist bar drives out of the crown: left first, then right */
  .l-arrowbar {
    opacity: 1;
    clip-path: inset(0 50% 0 50%);
  }
  .l-arrowbar.on.half {
    clip-path: inset(0 50% 0 0);
  }
  .l-arrowbar.on {
    clip-path: inset(0 0 0 0);
  }

  .l-fire {
    transition-duration: 2s;
  }
  .l-founders.sober {
    filter: grayscale(1) brightness(0.85);
  }

  /* ═════════ the Liberalism card ═════════ */
  .card {
    position: absolute;
    padding: 0;
    border: none;
    background: none;
    cursor: pointer;
    opacity: 0;
    transform: translateY(-14px);
    transition:
      opacity 0.7s ease,
      transform 0.7s ease,
      height 0.7s cubic-bezier(0.5, 0, 0.2, 1);
    pointer-events: none;
    overflow: hidden;
  }
  .card.on {
    opacity: 1;
    transform: none;
    pointer-events: auto;
  }
  .card-art {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    display: block;
    transition: opacity 0.5s ease;
  }
  .card-art.open,
  .card.open .card-art.closed {
    opacity: 0;
  }
  .card.open .card-art.open {
    opacity: 1;
  }

  .note-emoji {
    position: absolute;
    left: 103px;
    top: 546px;
    width: 58px;
    font-size: 50px;
    line-height: 58px;
    text-align: center;
    transform: rotate(-1.1deg);
    opacity: 0;
    transition: opacity 0.8s ease 0.3s;
    pointer-events: none;
  }
  .note-emoji.on {
    opacity: 1;
  }

  /* ═════════ not all were free ═════════ */
  .sober-note {
    position: absolute;
    left: 318px;
    top: 362px;
    width: 196px;
    text-align: center;
    font-family: var(--font-display);
    font-style: italic;
    font-size: 19px;
    line-height: 1.2;
    color: #3a3a3a;
    opacity: 0;
    transition: opacity 0.8s ease;
    pointer-events: none;
  }
  .sober-note.on {
    opacity: 1;
  }

  /* ═════════ the French cannonball ═════════ */
  .ball {
    position: absolute;
    left: 0;
    top: 0;
    width: 46px;
    height: 46px;
    border-radius: 50%;
    background: url('/france-flag.svg') center / cover;
    box-shadow:
      0 0 0 2px #fff,
      0 3px 8px rgba(0, 0, 0, 0.45);
    offset-rotate: 0deg;
    offset-distance: 0%;
    opacity: 0;
    transition:
      offset-distance 4.2s cubic-bezier(0.3, 0.1, 0.5, 1),
      opacity 0.4s ease;
    pointer-events: none;
  }
  .ball.flown {
    offset-distance: 100%;
    opacity: 1;
  }
  /* once the far-left camp has landed, France is the flag in its corner */
  .ball.landed {
    opacity: 0;
    transition-delay: 0s, 0.5s;
  }

  /* ═════════ the stolen word ═════════ */
  .tag {
    position: absolute;
    left: 336px;
    top: 234px;
    padding: 3px 14px 2px;
    font-family: var(--font-ui);
    font-weight: 800;
    font-size: 27px;
    line-height: 1.1;
    letter-spacing: 0.06em;
    white-space: nowrap;
    border-radius: 4px;
    opacity: 0;
    pointer-events: none;
  }
  .tag-liberal {
    color: #fff;
    background: #0b00d8;
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.35);
    transform: translateY(-10px);
    transition:
      opacity 0.6s ease,
      transform 2.6s cubic-bezier(0.6, 0, 0.3, 1),
      background 2.6s ease;
  }
  .tag-liberal.on {
    opacity: 1;
    transform: none;
  }
  /* peeled off the Founders and stuck, crooked, on the Democrats */
  .tag-liberal.moved {
    transform: translate(10px, 520px) rotate(-7deg);
    background: #ca1c10;
  }
  .tag-classical {
    left: 326px;
    padding: 2px 8px 1px;
    font-size: 20px;
    font-weight: 600;
    letter-spacing: 0.02em;
    color: #0b00d8;
    border: 2px dashed #0b00d8;
    background: rgba(255, 255, 255, 0.7);
    transition: opacity 0.8s ease 1.6s;
  }
  .tag-classical.on {
    opacity: 1;
  }

  /* ═════════ the wall ═════════ */
  .wall {
    position: absolute;
    display: flex;
    flex-wrap: wrap-reverse;
    align-content: flex-start;
    justify-content: center;
    gap: 3px;
    transition: opacity 1s ease;
    pointer-events: none;
  }
  .wall.gone {
    opacity: 0;
  }
  .brick {
    flex: 1 0 auto;
    padding: 2px 7px 1px;
    font-family: var(--font-ui);
    font-size: 15px;
    font-weight: 700;
    line-height: 1.25;
    letter-spacing: 0.02em;
    text-align: center;
    white-space: nowrap;
    color: #fff;
    background: linear-gradient(180deg, #c8281c, #9d1810);
    border: 1px solid #6e0f09;
    border-radius: 2px;
    opacity: 0;
    transform: translateY(-26px);
    transition:
      opacity 0.35s ease,
      transform 0.45s cubic-bezier(0.3, 1.3, 0.5, 1);
    pointer-events: auto;
  }
  .brick.laid {
    opacity: 1;
    transform: none;
  }
  .brick i {
    font-style: normal;
    font-weight: 500;
    font-size: 11px;
    opacity: 0.75;
  }

  /* ═════════ the US flag ═════════ */
  .usflag {
    position: absolute;
    display: block;
    opacity: 0;
    filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.4));
    transition:
      opacity 0.7s ease,
      top 1.6s cubic-bezier(0.5, 0, 0.3, 1);
    pointer-events: none;
  }
  .usflag.on {
    opacity: 1;
  }
  .usflag.sinking {
    animation: strain 2.8s ease-in-out infinite;
  }
  @keyframes strain {
    0%,
    100% {
      transform: none;
    }
    50% {
      transform: translateY(3px) rotate(2deg);
    }
  }

  /* ═════════ the way back up ═════════ */
  .climb-glow {
    position: absolute;
    left: 396px;
    top: 150px;
    width: 312px;
    height: 330px;
    border-radius: 50%;
    background: radial-gradient(
      closest-side,
      rgba(255, 244, 190, 0.85),
      rgba(120, 170, 255, 0.35) 55%,
      transparent
    );
    mix-blend-mode: screen;
    opacity: 0;
    transition: opacity 1.6s ease;
    pointer-events: none;
  }
  .climb-glow.on {
    opacity: 1;
    animation: breathe 3.6s ease-in-out infinite;
  }
  @keyframes breathe {
    50% {
      transform: scale(1.08);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .board,
    .layer,
    .card,
    .ball,
    .tag,
    .brick,
    .usflag {
      transition-duration: 0.01s !important;
      transition-delay: 0s !important;
    }
    .usflag.sinking,
    .climb-glow.on {
      animation: none;
    }
  }
</style>
