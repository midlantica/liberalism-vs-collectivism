<script setup lang="ts">
  import {
    ARTBOARD,
    FULL,
    TAUGHT_Y,
    taughtTags,
    SHOT,
    CARD,
    FLAG,
    WALL,
    cardEmoji,
    eraNotes,
    flagLevels,
    flagNames,
    layers,
    stepIndex,
    steps,
  } from '~/data/spectrum'
  import { programs } from '~/data/programs'
  import { planShot } from '~/utils/cannonShot'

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
  const props = defineProps<{
    step: number
    /** show the whole chart and hold the camera still */
    whole?: boolean
  }>()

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
    const r = props.whole ? FULL : steps[props.step]!.cam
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

  /** is the camera showing only part of the board? */
  const cropped = computed(() => {
    const c = camera.value
    if (!c) return false
    return ARTBOARD.w * c.s > view.w + 1 || ARTBOARD.h * c.s > view.h + 1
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
      on: (on(l.from) && !(l.until && on(l.until))) || (!!l.back && on(l.back)),
      style: box(l),
    }))
  )

  /* ── the Liberalism card: opens on 1776, tucks shut when the parties arrive,
        and opens again for the finished chart.
        null = follow the story; true/false = the reader has taken over. ── */
  const cardOverride = ref<boolean | null>(null)
  const cardOpen = computed(
    () => cardOverride.value ?? ((on('spark') && !on('parties')) || on('whole'))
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
  const flagTop = computed(() => {
    let top = flagLevels[0]![1]
    for (const [id, y] of flagLevels) if (on(id)) top = y
    return top
  })
  const flagStyle = computed(() => ({
    left: px(FLAG.x),
    top: px(flagTop.value),
    width: px(FLAG.w),
    height: px(FLAG.h),
  }))
  /** what the flag's cargo is called at this point in the story */
  const flagName = computed(() => {
    let current = flagNames[0]!
    for (const n of flagNames) if (on(n[0])) current = n
    return { text: current[1], colour: current[2] }
  })
  /* the finished chart is the Figma frame itself: the flag has made its point… */
  const flagOn = computed(
    () =>
      on('republic') &&
      !on('whole') &&
      // …and it stands aside while the axis is spelling out its own name
      !(on('parties') && !on('growth'))
  )

  /** the caption beside the flag while it holds its ground */
  const eraNote = computed(() => eraNotes[steps[props.step]!.id] ?? null)
  /* keep the last caption's words while it fades out */
  const eraNoteShown = ref(eraNote.value)
  watch(eraNote, (n) => n && (eraNoteShown.value = n))

  /* ── the wall: each brick knows its place in its own course, for the stagger ── */
  const bricks = (() => {
    const laid: Record<string, number> = {}
    return programs.map((p) => {
      const n = (laid[p.step] = (laid[p.step] ?? -1) + 1)
      return { ...p, n }
    })
  })()

  /* ── the French cannonball ──
     Fired when the story arrives at 1789 from before it. Reached any other
     way (landing on the step, or scrolling back from a later one) the ball is
     simply at rest on France's flag, as it would be by then. It moves by the
     Web Animations API, on keyframes worked out once from real ballistics. */
  const boardEl = ref<HTMLElement | null>(null)
  const shotEl = ref<HTMLElement | null>(null)
  const ballEl = ref<HTMLElement | null>(null)
  const faceEl = ref<HTMLElement | null>(null)
  const shadowEl = ref<HTMLElement | null>(null)
  const flashEl = ref<HTMLElement | null>(null)
  const puffEls = ref<HTMLElement[]>([])

  const shot = planShot(SHOT)
  const R = SHOT.radius
  const MUZZLE = { x: SHOT.from[0], y: 960 } // the top of the crown
  /** the camera needs a moment to arrive at the shot */
  const LAUNCH_DELAY = 450
  /** the ball's contact shadow, under it on the floor */
  const SHADOW = { w: 40, h: 9 }

  const restFrame = shot.frames[shot.frames.length - 1]!
  const ballAt = (x: number, y: number, squash = 0) =>
    `translate(${x - R}px, ${y - R}px) scale(${1 + squash * 0.7}, ${1 - squash})`
  const shadowAt = (x: number, spread = 1) =>
    `translate(${x - SHADOW.w / 2}px, ${SHOT.floor + R - SHADOW.h / 2}px) scale(${spread})`
  const restStyle = {
    ball: { transform: ballAt(SHOT.rest, SHOT.floor) },
    face: { transform: `rotate(${restFrame.turn}deg)` },
    shadow: { transform: shadowAt(SHOT.rest) },
  }

  /* smoke: [x, y, size, delay s, life s, drift x, drift y, final scale, alpha] */
  type Puff = [
    number,
    number,
    number,
    number,
    number,
    number,
    number,
    number,
    number,
  ]
  const puffs: Puff[] = [
    // the cloud out of the muzzle, billowing up and out and slow to clear.
    // (A solid shot leaves no trail of its own: the smoke is all here.)
    [MUZZLE.x, MUZZLE.y - 8, 60, 0, 3.2, -24, -90, 2.8, 0.95],
    [MUZZLE.x - 6, MUZZLE.y - 2, 52, 0.02, 2.8, 34, -60, 2.6, 0.9],
    [MUZZLE.x + 4, MUZZLE.y - 18, 48, 0.04, 3.4, -46, -130, 3, 0.75],
    [MUZZLE.x, MUZZLE.y + 4, 44, 0, 2.2, 70, -16, 2.4, 0.85],
    [MUZZLE.x, MUZZLE.y + 4, 44, 0, 2.2, -72, -12, 2.4, 0.85],
    [MUZZLE.x + 2, MUZZLE.y - 26, 40, 0.07, 3, 14, -170, 2.8, 0.6],
    [MUZZLE.x - 2, MUZZLE.y - 4, 36, 0.03, 2.5, -20, -40, 3.2, 0.7],
    // dust kicked up where it first hits the floor
    ...[-1, 1].map((side): Puff => {
      const hit = shot.impacts[0]!
      return [
        hit.x + side * 8,
        SHOT.floor + R - 6,
        20,
        hit.t,
        0.9,
        side * 30,
        -12,
        1.9,
        0.6,
      ]
    }),
  ]
  const puffStyle = ([, , size]: Puff) => ({
    width: `${size}px`,
    height: `${size}px`,
  })

  const ballKeys: Keyframe[] = shot.frames.map((f) => ({
    offset: f.t / shot.duration,
    transform: ballAt(f.x, f.y, f.squash),
    opacity: Math.min(1, f.t / 0.03),
  }))
  const faceKeys: Keyframe[] = shot.frames.map((f) => ({
    offset: f.t / shot.duration,
    transform: `rotate(${f.turn}deg)`,
  }))
  const shadowKeys: Keyframe[] = shot.frames.map((f) => {
    const up = Math.min(1, f.height / 170)
    return {
      offset: f.t / shot.duration,
      transform: shadowAt(f.x, (1 - 0.55 * up) * (1 + f.squash)),
      opacity: (1 - up) * Math.min(1, f.t / 0.03),
    }
  })

  let anims: Animation[] = []
  function clearShot() {
    for (const a of anims) a.cancel()
    anims = []
  }
  function fire() {
    clearShot()
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const time = (delay: number, life: number, easing = 'linear') => ({
      delay: LAUNCH_DELAY + delay * 1000,
      duration: life * 1000,
      easing,
      fill: 'backwards' as const,
    })
    const run = (
      el: Element | null | undefined,
      keys: Keyframe[],
      t: KeyframeAnimationOptions
    ) => el && anims.push(el.animate(keys, t))

    run(ballEl.value, ballKeys, time(0, shot.duration))
    run(faceEl.value, faceKeys, time(0, shot.duration))
    run(shadowEl.value, shadowKeys, time(0, shot.duration))
    // the flash at the muzzle
    run(
      flashEl.value,
      [
        { transform: 'scale(0.3)', opacity: 0 },
        { transform: 'scale(1)', opacity: 1, offset: 0.14 },
        { transform: 'scale(1.5)', opacity: 0 },
      ],
      time(0, 0.34, 'ease-out')
    )
    // the crown kicks with the recoil
    run(
      boardEl.value?.querySelector('.l-crown'),
      [
        { transform: 'none' },
        { transform: 'translateY(6px) scale(1.05, 0.93)', offset: 0.12 },
        { transform: 'none' },
      ],
      time(0, 0.5, 'ease-out')
    )
    puffs.forEach(([x, y, size, delay, life, dx, dy, grow, alpha], i) => {
      const from = `translate(${x - size / 2}px, ${y - size / 2}px)`
      const to = `translate(${x - size / 2 + dx}px, ${y - size / 2 + dy}px)`
      run(
        puffEls.value[i],
        [
          { transform: `${from} scale(0.35)`, opacity: 0 },
          { opacity: alpha, offset: 0.06 },
          { transform: `${to} scale(${grow})`, opacity: 0 },
        ],
        time(delay, life, 'cubic-bezier(0.1, 0.7, 0.3, 1)')
      )
    })
  }

  const shotState = computed(() =>
    on('flare') ? 'gone' : on('france') ? 'here' : 'before'
  )
  watch(shotState, (now, was) => {
    if (now === 'here' && was === 'before') return fire()
    if (now === 'here') return clearShot()
    // leaving while it is still in the air: it fades out where it is
    if (anims.some((a) => a.playState === 'running') && shotEl.value) {
      for (const a of anims) a.pause()
      anims.push(
        shotEl.value.animate(
          { opacity: [1, 0] },
          { duration: 250, fill: 'forwards' }
        )
      )
    } else clearShot()
  })
  onUnmounted(clearShot)
</script>

<template>
  <div ref="viewEl" class="stage-view">
    <div ref="boardEl" class="board" :style="boardStyle">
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
            sober: l.id === 'founders' && at('slavery'),
            named: l.id === 'founders' && at('liberal'),
            plain: l.id === 'republic' && !on('stolen'),
            marked: l.id === 'democrats' && at('stolen'),
          },
        ]"
        :style="l.style"
        :src="l.src"
        :alt="l.alt ?? ''"
        :aria-hidden="l.alt ? undefined : 'true'"
        draggable="false"
      />

      <!-- ═════════ Act I: the line the reader was taught ═════════
           It is drawn across the middle of the board, shown to end in the same
           place at both ends, and then dropped to the floor — where the real
           collectivist bar takes over from it. -->
      <div
        class="taught"
        :class="{
          on: !on('crown'),
          ends: on('ends'),
          dropped: on('floor'),
        }"
        :style="{ top: `${TAUGHT_Y}px` }"
      >
        <p class="taught-title">The spectrum you were taught</p>
        <div class="taught-line">
          <span class="taught-side side-l">LEFT</span>
          <span class="taught-side side-r">RIGHT</span>
        </div>
        <span
          v-for="t in taughtTags"
          :key="t.label"
          class="taught-tag"
          :class="{ end: t.end, orphan: t.orphan }"
          :style="{ left: `${t.x}px` }"
        >
          {{ t.label }}
          <i v-if="t.end">total state</i>
        </span>
        <p class="taught-same">the same thing</p>
        <p class="taught-ask">…so where do these people go?</p>
      </div>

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
          src="/spectrum-art/cardopen.svg"
          alt="Liberalism — small government, big individual: free speech, free press, free religion and conscience, free petition, free gathering, all subject to the rule of law and the common sense of voters, plus free markets and free enterprise."
        />
        <span
          v-for="([e, x, y], i) in cardEmoji"
          :key="i"
          class="card-emoji"
          :class="{ first: i === 0 }"
          :style="{ left: px(x), top: px(y) }"
          aria-hidden="true"
          >{{ e }}</span
        >
      </button>

      <!-- the note's emoji is live type: Figma exports an emoji as an empty box -->
      <div
        class="note-emoji"
        :class="{ on: on('smear') && !(on('growth') && !on('whole')) }"
        aria-hidden="true"
      >
        🤣
      </div>

      <!-- ═════════ not all were free ═════════ -->
      <div class="sober-note" :class="{ on: at('slavery') }">
        …but not all were free
      </div>

      <!-- ═════════ the French cannonball ═════════ -->
      <div ref="shotEl" class="shot" :class="shotState" aria-hidden="true">
        <span
          ref="flashEl"
          class="shot-flash"
          :style="{ left: px(MUZZLE.x - 55), top: px(MUZZLE.y - 55) }"
        />
        <span
          v-for="(p, i) in puffs"
          :key="i"
          ref="puffEls"
          class="shot-puff"
          :style="puffStyle(p)"
        />
        <span ref="shadowEl" class="ball-shadow" :style="restStyle.shadow" />
        <span ref="ballEl" class="ball" :style="restStyle.ball">
          <span ref="faceEl" class="ball-face" :style="restStyle.face" />
        </span>
      </div>

      <!-- ═════════ the long years the flag held its ground ═════════ -->
      <div class="era-note" :class="{ on: !!eraNote }">
        <template v-if="eraNoteShown">
          <b>{{ eraNoteShown.head }}</b>
          <span v-for="l in eraNoteShown.lines" :key="l">{{ l }}</span>
        </template>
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
          on: flagOn,
          sinking: on('progressive'),
        }"
        :style="flagStyle"
        src="/spectrum-art/usflag.svg"
        alt="The United States"
        draggable="false"
      />

      <!-- the name it sails under, renamed as it sinks -->
      <div
        class="flagname"
        :class="{ on: flagOn && on('progressive') }"
        :style="{
          top: `${flagTop + FLAG.h + 5}px`,
          left: `${FLAG.x + FLAG.w / 2}px`,
          background: flagName.colour,
        }"
      >
        {{ flagName.text }}
      </div>
    </div>
    <!-- soft edges: where the camera crops the board, the crop fades out
         instead of slicing a word in half -->
    <div class="stage-edge" :class="{ on: cropped }" aria-hidden="true" />
  </div>
</template>

<style scoped>
  .stage-view {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
  }
  .stage-edge {
    position: absolute;
    inset: 0;
    pointer-events: none;
    opacity: 0;
    box-shadow: inset 0 0 18px 6px rgba(16, 15, 14, 0.85);
    transition: opacity 0.8s ease;
  }
  .stage-edge.on {
    opacity: 1;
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

  /* the collectivist bar opens out from the middle as the taught line lands */
  .l-arrowbar {
    opacity: 1;
    clip-path: inset(0 50% 0 50%);
    transition-delay: 0.5s;
  }
  .l-arrowbar.on {
    clip-path: inset(0 0 0 0);
  }

  /* ═════════ Act I: the line the reader was taught ═════════ */
  .taught {
    position: absolute;
    left: 0;
    width: 1080px;
    height: 0;
    opacity: 0;
    pointer-events: none;
    font-family: var(--font-ui);
    transition:
      opacity 0.7s ease,
      transform 1.3s cubic-bezier(0.6, 0, 0.3, 1);
  }
  .taught.on {
    opacity: 1;
  }
  /* it falls to the floor, where the collectivist bar is drawn */
  .taught.dropped {
    transform: translateY(520px);
  }
  .taught-title {
    position: absolute;
    left: 0;
    right: 0;
    top: -150px;
    margin: 0;
    text-align: center;
    font-size: 34px;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #1d1d1d;
    transition: opacity 0.5s ease;
  }
  .taught-line {
    position: absolute;
    left: 70px;
    right: 70px;
    top: -5px;
    height: 10px;
    border-radius: 5px;
    background: linear-gradient(
      90deg,
      #c8281c,
      #9a9a9a 35%,
      #9a9a9a 65%,
      #1c1c1c
    );
    transition:
      background 0.8s ease,
      opacity 0.6s ease 0.5s;
  }
  .taught-side {
    position: absolute;
    top: -72px;
    font-size: 54px;
    font-weight: 800;
    letter-spacing: 0.06em;
    line-height: 1;
    transition: opacity 0.5s ease;
  }
  .side-l {
    left: 0;
    color: #c8281c;
  }
  .side-r {
    right: 0;
    color: #1c1c1c;
  }
  .taught-tag {
    position: absolute;
    top: 22px;
    transform: translateX(-50%);
    padding: 4px 12px 3px;
    font-size: 30px;
    font-weight: 700;
    letter-spacing: 0.04em;
    line-height: 1.1;
    text-transform: uppercase;
    text-align: center;
    white-space: nowrap;
    color: #fff;
    background: #555;
    border-radius: 4px;
    transition:
      background 0.7s ease,
      opacity 0.6s ease,
      transform 1.3s cubic-bezier(0.6, 0, 0.3, 1);
  }
  .taught-tag::before {
    content: '';
    position: absolute;
    left: 50%;
    top: -22px;
    width: 3px;
    height: 22px;
    margin-left: -1.5px;
    background: inherit;
  }
  /* two rows, alternating, so the names can be large enough to read on a phone */
  .taught-tag:nth-of-type(even) {
    top: 84px;
  }
  .taught-tag:nth-of-type(even)::before {
    top: -84px;
    height: 84px;
  }
  .taught-tag i {
    display: block;
    max-height: 0;
    overflow: hidden;
    font-style: normal;
    font-size: 17px;
    font-weight: 600;
    letter-spacing: 0.14em;
    color: #ffe500;
    transition: max-height 0.6s ease;
  }
  .taught-same,
  .taught-ask {
    position: absolute;
    left: 0;
    right: 0;
    margin: 0;
    text-align: center;
    font-family: var(--font-display);
    font-style: italic;
    font-size: 36px;
    color: #a31a12;
    opacity: 0;
    transition: opacity 0.7s ease;
  }
  .taught-same {
    top: 168px;
  }
  .taught-ask {
    top: -112px;
    color: #1d1d1d;
  }

  /* step two: the ends are shown for what they are */
  .taught.ends .taught-tag.end {
    background: #a31a12;
  }
  .taught.ends .taught-tag.end i {
    max-height: 30px;
  }
  .taught.ends .taught-line {
    background: linear-gradient(
      90deg,
      #a31a12,
      #9a9a9a 35%,
      #9a9a9a 65%,
      #a31a12
    );
  }
  .taught.ends .side-r {
    color: #a31a12;
  }
  .taught.ends:not(.dropped) .taught-same {
    opacity: 1;
  }

  /* step three: the line has landed. Its ends become the real camps, and the
     people in the middle are left hanging where the line used to be. */
  .taught.dropped .taught-title,
  .taught.dropped .taught-side,
  .taught.dropped .taught-line,
  .taught.dropped .taught-tag:not(.orphan) {
    opacity: 0;
  }
  .taught.dropped .taught-tag.orphan {
    transform: translateX(-50%) translateY(-520px);
    background: #2a5fd0;
  }
  .taught.dropped .taught-tag.orphan::before {
    display: none;
  }
  .taught.dropped .taught-ask {
    opacity: 1;
    transform: translateY(-520px);
  }

  /* the fire's own smoke climbs well up behind the floor's labels; cut it to
     white in a short band just above the flames, under INTERNATIONAL and
     NATIONAL (the layer is 402px tall, starting at y 759) */
  .l-fire {
    transition-duration: 2s;
    mask-image: linear-gradient(to bottom, transparent 135px, #000 170px);
  }
  .l-anarband {
    mix-blend-mode: soft-light;
  }
  .l-bluewash {
    mix-blend-mode: hard-light;
  }
  .l-founders.sober {
    filter: grayscale(1) brightness(0.85);
  }
  /* "Liberal": the word, where it lived */
  .l-founders.named {
    animation: named 2.4s ease-in-out infinite;
  }
  @keyframes named {
    50% {
      filter: drop-shadow(0 0 10px rgba(0, 58, 255, 0.75));
      transform: scale(1.05);
    }
  }
  /* the Republic's plate carries its "relabeled" footer only once the word
     has been taken */
  .l-republic {
    clip-path: inset(0 0 0 0 round 7px);
  }
  .l-republic.plain {
    clip-path: inset(0 0 48px 0 round 7px);
  }
  /* …and the people who took it say so themselves */
  .l-democrats.marked {
    animation: marked 2.4s ease-in-out infinite;
  }
  @keyframes marked {
    50% {
      filter: drop-shadow(0 0 9px rgba(217, 27, 18, 0.7));
    }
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
  .card-emoji {
    position: absolute;
    width: 14px;
    font-size: 11.5px;
    line-height: 14px;
    text-align: center;
    opacity: 0;
    transition: opacity 0.5s ease;
  }
  .card-emoji.first,
  .card.open .card-emoji {
    opacity: 1;
  }

  .note-emoji {
    position: absolute;
    left: 211px;
    top: 393px;
    width: 58px;
    font-size: 53px;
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
    left: 283px;
    top: 387px;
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

  /* ═════════ the French cannonball ═════════
     Everything here sits at the board's origin and is placed by transform:
     at rest by the inline style, in flight by the keyframes. */
  .shot {
    position: absolute;
    left: 0;
    top: 0;
    pointer-events: none;
  }
  .ball,
  .ball-shadow,
  .shot-puff {
    position: absolute;
    left: 0;
    top: 0;
  }
  /* a sphere: the tricolour turns as it rolls, the light stays put */
  .ball {
    width: 46px;
    height: 46px;
    border-radius: 50%;
    overflow: hidden;
    transform-origin: 50% 100%;
    filter: drop-shadow(0 2px 2px rgba(0, 0, 0, 0.35));
    opacity: 0;
    transition: opacity 0.4s ease;
  }
  .ball-face {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: linear-gradient(
      90deg,
      #002495 0 33.4%,
      #f8f8f8 33.4% 66.6%,
      #ed2939 66.6%
    );
  }
  .ball::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background:
      radial-gradient(
        circle at 33% 27%,
        rgba(255, 255, 255, 0.9) 0,
        rgba(255, 255, 255, 0.35) 13%,
        rgba(255, 255, 255, 0) 32%
      ),
      radial-gradient(
        circle at 40% 36%,
        rgba(0, 0, 0, 0) 45%,
        rgba(0, 0, 0, 0.5) 100%
      );
  }
  .ball-shadow {
    width: 40px;
    height: 9px;
    border-radius: 50%;
    background: radial-gradient(
      closest-side,
      rgba(40, 0, 0, 0.5),
      rgba(40, 0, 0, 0)
    );
    opacity: 0;
    transition: opacity 0.4s ease;
  }
  .shot.here .ball,
  .shot.here .ball-shadow {
    opacity: 1;
  }
  /* once the far-left camp has landed, France is the flag in its corner */
  .shot.gone .ball,
  .shot.gone .ball-shadow {
    transition-delay: 0.5s;
  }
  .shot-flash {
    position: absolute;
    width: 110px;
    height: 110px;
    border-radius: 50%;
    background: radial-gradient(
      circle,
      #fff 0,
      #fff4c2 16%,
      #ffc845 32%,
      rgba(255, 120, 20, 0.55) 48%,
      rgba(255, 80, 0, 0) 68%
    );
    opacity: 0;
  }
  /* black-powder smoke: a warm grey that shows against the white sky as well
     as the red, soft-edged and slow to clear */
  .shot-puff {
    border-radius: 50%;
    background: radial-gradient(
      circle,
      rgba(170, 164, 157, 0.92) 0,
      rgba(152, 146, 140, 0.62) 38%,
      rgba(140, 135, 130, 0) 70%
    );
    filter: blur(2.5px);
    opacity: 0;
  }

  /* ═════════ the long years ═════════ */
  .era-note {
    position: absolute;
    left: 622px;
    top: 404px;
    width: 300px;
    padding: 9px 14px 10px;
    font-family: var(--font-ui);
    color: #001c3e;
    background: rgba(255, 255, 255, 0.86);
    border-left: 5px solid #003aff;
    border-radius: 0 6px 6px 0;
    box-shadow: 0 3px 10px rgba(0, 20, 80, 0.18);
    opacity: 0;
    transform: translateX(-12px);
    transition:
      opacity 0.6s ease,
      transform 0.6s ease;
    pointer-events: none;
  }
  .era-note.on {
    opacity: 1;
    transform: none;
  }
  .era-note b {
    display: block;
    margin-bottom: 3px;
    font-size: 19px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #002ec8;
  }
  .era-note span {
    display: block;
    font-size: 21px;
    font-weight: 600;
    line-height: 1.22;
  }

  /* ═════════ the wall ═════════ */
  .wall {
    position: absolute;
    display: flex;
    flex-wrap: wrap-reverse;
    align-content: flex-start;
    justify-content: center;
    gap: 4px;
    transition: opacity 1s ease;
    pointer-events: none;
  }
  .wall.gone {
    opacity: 0;
  }
  .brick {
    flex: 1 0 auto;
    padding: 3px 9px 2px;
    font-family: var(--font-ui);
    font-size: 20px;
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
    font-size: 14px;
    opacity: 0.8;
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

  .flagname {
    position: absolute;
    width: 110px;
    margin-left: -55px;
    padding: 4px 3px 3px;
    font-family: var(--font-ui);
    font-size: 17px;
    font-weight: 700;
    line-height: 1.05;
    letter-spacing: 0.03em;
    text-align: center;
    text-transform: uppercase;
    color: #fff;
    border-radius: 4px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.35);
    opacity: 0;
    transition:
      opacity 0.7s ease,
      top 1.6s cubic-bezier(0.5, 0, 0.3, 1),
      background 1.6s ease;
    pointer-events: none;
  }
  .flagname.on {
    opacity: 1;
  }

  @media (prefers-reduced-motion: reduce) {
    .board,
    .layer,
    .card,
    .ball,
    .ball-shadow,
    .era-note,
    .brick,
    .usflag {
      transition-duration: 0.01s !important;
      transition-delay: 0s !important;
    }
    .usflag.sinking,
    .l-founders.named,
    .l-democrats.marked {
      animation: none;
    }
  }
</style>
