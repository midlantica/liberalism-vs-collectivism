<script setup lang="ts">
  import { images } from '~/data/images'
  import { tyrants, heroes, type Face, type Side } from '~/data/axisPeople'
  import { eras } from '~/data/eras'

  /**
   * THE INTRODUCTION — the whole of recorded history in one band.
   *
   * Red where someone else ruled, a flicker of blue at Athens and Rome, and
   * liberty itself a sliver at the very end, already turning purple. Under
   * it, the two answers to "who rules?", with the people who gave them: click
   * a face for their words.
   *
   * The motion is CSS, so it starts with the first paint and needs no script;
   * the two counts read the band's own animation clock, so they always keep
   * pace with it. Without motion (or without scripts) the finished picture is
   * simply there.
   */
  defineProps<{ moments: number }>()

  const START = -3500
  const TODAY = new Date().getFullYear()
  const FOUNDING = 1776
  /** a year's place along the band, 0–100 */
  const at = (year: number) => ((year - START) / (TODAY - START)) * 100

  /* there is no year zero: 3500 BC to AD 1776 is 5,275 years */
  const someoneElse = FOUNDING - START - 1
  const ours = TODAY - FOUNDING

  /* ── the clock: the band fills left to right at an even pace, as the years
        pass; everything else is timed off it ── */
  const WIPE_DELAY = 600
  const WIPE_DUR = 2400
  const reach = (year: number) => WIPE_DELAY + (WIPE_DUR * at(year)) / 100
  const OURS_DUR = 900
  const FACES_AT = reach(FOUNDING) + 350
  const ms = (n: number) => `${Math.round(n)}ms`

  const flickers = [
    {
      name: 'the Roman Republic, 509–27 BC',
      from: -509,
      to: -27,
      kind: 'rome',
    },
    { name: 'Athens, 508–322 BC', from: -508, to: -322, kind: 'athens' },
    { name: 'Magna Carta, 1215', from: 1215, kind: 'mark' },
    { name: 'the English Bill of Rights, 1689', from: 1689, kind: 'mark' },
  ].map((s) => ({
    ...s,
    style: {
      left: `${at(s.from)}%`,
      width: s.to ? `${at(s.to) - at(s.from)}%` : undefined,
      animationDelay: ms(reach(s.from)),
    },
  }))
  const ticks = [
    { label: '3500 BC', pos: 0, edge: 'start' },
    { label: 'Athens · Rome', pos: (at(-509) + at(-27)) / 2 },
    { label: '1215', pos: at(1215), wide: true },
    {
      label: `${FOUNDING} → today`,
      short: String(FOUNDING),
      pos: 100,
      edge: 'end',
    },
  ].map((t) => ({
    ...t,
    style: {
      left: t.edge === 'end' ? undefined : `${t.pos}%`,
      animationDelay: ms(
        reach(Math.min(TODAY, START + ((TODAY - START) * t.pos) / 100))
      ),
    },
  }))
  /** the clock's moments, for the CSS: set on the whole intro, since the
      counts and labels outside the band keep time with it too */
  const clock = {
    '--wipe-delay': ms(WIPE_DELAY),
    '--wipe-dur': ms(WIPE_DUR),
    '--ours-at': ms(reach(FOUNDING)),
    '--ours-left': `${at(FOUNDING)}%`,
  }

  /* ── the faces: tyrants under the red count, liberty's people under the
        blue. A phone shows five of each. ── */
  const ON_PHONE = new Set([
    'p-louis',
    'p-marx',
    'p-lenin',
    'p-stalin',
    'p-hitler',
    'p-locke',
    'p-washington',
    'p-jefferson',
    'p-lincoln',
    'p-douglass',
  ])
  const TYRANT_ORDER = [
    'p-louis',
    'p-robespierre',
    'p-napoleon',
    'p-marx',
    'p-lenin',
    'p-stalin',
    'p-mussolini',
    'p-hitler',
    'p-mao',
    'p-polpot',
  ]
  function faces(list: typeof tyrants, order?: string[]) {
    const people = order
      ? order.map((k) => list.find((p) => p.key === k)!).filter(Boolean)
      : list
    return people
      .filter((p) => images[p.key])
      .map((p) => ({
        ...p,
        src: images[p.key]!.src,
        phone: ON_PHONE.has(p.key),
      }))
  }
  const stateFaces = faces(tyrants, TYRANT_ORDER)
  const libertyFaces = faces(heroes)
  const popIn = (i: number) => ({ animationDelay: ms(FACES_AT + i * 45) })

  const card = ref<{ open: (face: Face, side: Side) => void } | null>(null)

  /* ── the counts ── */
  const wipeEl = ref<HTMLElement | null>(null)
  const shownElse = ref(someoneElse)
  const shownOurs = ref(ours)
  const fmt = (n: number) => n.toLocaleString('en-US')
  let raf = 0
  onMounted(() => {
    const clock = wipeEl.value?.getAnimations()[0]
    if (!clock) return
    const tick = () => {
      // time since the band's animation began, by the page's own clock: the
      // wipe itself stops at its end, before the blue count has finished
      const t =
        clock.startTime != null && document.timeline.currentTime != null
          ? Number(document.timeline.currentTime) - Number(clock.startTime)
          : Number(clock.currentTime ?? Infinity)
      const p1 = Math.min(
        1,
        Math.max(0, (t - WIPE_DELAY) / (reach(FOUNDING) - WIPE_DELAY))
      )
      const p2 = Math.min(1, Math.max(0, (t - reach(FOUNDING)) / OURS_DUR))
      shownElse.value = Math.round(someoneElse * p1)
      shownOurs.value = Math.round(ours * (1 - (1 - p2) ** 3))
      if (p2 < 1) raf = requestAnimationFrame(tick)
    }
    tick()
  })
  onUnmounted(() => cancelAnimationFrame(raf))

  const { $track } = useNuxtApp()
  function begin() {
    $track?.('act', 'begin')
    document
      .getElementById(`era-${eras[0]!.id}`)
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
</script>

<template>
  <header class="intro" :style="clock">
    <div class="intro-inner">
      <p class="kicker">
        3500 BC to today<span class="wide"> · {{ moments }} moments</span>
      </p>
      <h1 class="title">
        <span class="t1">The West’s long road to Freedom…</span>
        <span class="t2">…and the slow slide back</span>
      </h1>

      <!-- ═════════ the band ═════════ -->
      <div class="band-block">
        <div class="band-heads" aria-hidden="true">
          <p class="who who-else">
            Someone else<span class="wide"> rules</span>
            <span class="who-sub">pharaohs, emperors, kings, the state</span>
          </p>
          <p class="who who-you">You<span class="wide"> rule yourself</span></p>
        </div>
        <div
          class="band"
          role="img"
          :aria-label="`Recorded history from 3500 BC to today. For ${fmt(someoneElse)} years someone else ruled, with brief flickers of liberty at Athens and Rome. Liberty itself begins in ${FOUNDING}: ${ours} years.`"
        >
          <span class="band-leader" aria-hidden="true" />
          <div ref="wipeEl" class="band-wipe">
            <span
              v-for="s in flickers"
              :key="s.name"
              class="seg"
              :class="`seg-${s.kind}`"
              :title="s.name"
              :style="s.style"
            />
            <span class="seg seg-ours" title="1776 to today" />
          </div>
          <span class="band-flare" aria-hidden="true" />
        </div>
        <div class="ticks" aria-hidden="true">
          <span
            v-for="t in ticks"
            :key="t.label"
            class="tick"
            :class="[t.edge && `tick-${t.edge}`, { wide: t.wide }]"
            :style="t.style"
          >
            <template v-if="t.short"
              ><span class="wide">{{ t.label }}</span
              ><span class="narrow">{{ t.short }}</span></template
            >
            <template v-else>{{ t.label }}</template>
          </span>
        </div>
      </div>

      <!-- ═════════ the two answers ═════════ -->
      <div class="answers">
        <div class="side side-state">
          <p class="count">
            <b>{{ fmt(shownElse) }}<span class="wide"> years</span></b>
            <span><span class="narrow">years </span>of someone else</span>
          </p>
          <div class="faces">
            <button
              v-for="(f, i) in stateFaces"
              :key="f.key"
              type="button"
              class="face"
              :class="{ extra: !f.phone }"
              :style="popIn(i)"
              @click="card?.open(f, 'state')"
            >
              <span class="disc"><img :src="f.src" alt="" /></span>
              <span class="name">{{ f.name }}</span>
            </button>
          </div>
        </div>

        <div class="words">
          <p class="lede">
            For nearly all of recorded history, the question "who rules?" had
            one answer: someone else. Then, for one brief moment, a whole nation
            was founded on the opposite answer: you rule yourself. This is how
            long that took, and how quickly the old answer is creeping back.
          </p>
          <button type="button" class="begin" @click="begin">
            Begin at 3500 BC ↓
          </button>
        </div>

        <div class="side side-liberty">
          <p class="count">
            <b>{{ fmt(shownOurs) }}<span class="wide"> years</span></b>
            <span><span class="narrow">years </span>of you</span>
          </p>
          <div class="faces">
            <button
              v-for="(f, i) in libertyFaces"
              :key="f.key"
              type="button"
              class="face"
              :class="{ extra: !f.phone }"
              :style="popIn(i + 3)"
              @click="card?.open(f, 'liberty')"
            >
              <span class="disc"><img :src="f.src" alt="" /></span>
              <span class="name">{{ f.name }}</span>
            </button>
          </div>
        </div>
      </div>

      <p class="aside">
        The West's story, told from the West: Athens and Rome, England,
        Philadelphia. Other civilizations have their own roads.
      </p>
    </div>

    <VoiceCard ref="card" />
  </header>
</template>

<style scoped>
  .intro {
    --else: #e98080;
    --you: #8fb4f0;
    --muted: #bfb7a5;
    --face: clamp(1.9rem, min(2.9vw, 5vh), 2.7rem);
    --face-gap: 0.4rem;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
    min-height: 100svh;
    padding: clamp(1.4rem, 5vh, 3.4rem) clamp(1.4rem, 5vw, 4.4rem)
      clamp(1rem, 3vh, 2rem);
    background:
      radial-gradient(
        ellipse 55% 50% at 10% 92%,
        rgba(163, 32, 32, 0.34),
        transparent 70%
      ),
      radial-gradient(
        ellipse 45% 55% at 88% 14%,
        rgba(43, 95, 208, 0.3),
        transparent 70%
      ),
      linear-gradient(180deg, #16141a 0%, #171412 100%);
    text-align: center;
  }
  .intro-inner {
    width: 100%;
    max-width: 68rem;
  }
  p {
    margin: 0;
  }
  .narrow {
    display: none;
  }

  /* ═════════ the headline ═════════ */
  .kicker {
    font-family: var(--font-ui);
    font-size: clamp(0.85rem, 2.2vh, 1.04rem);
    font-weight: 600;
    letter-spacing: 0.3em;
    text-transform: uppercase;
    color: #c9aa68;
    animation: rise 0.7s ease-out 0.1s both;
  }
  .title {
    margin: 0.3em 0 0;
    font-family: var(--font-headline);
    font-weight: 600;
    line-height: 0.95;
    color: #ece5d3;
  }
  .title {
    --t1: clamp(2.4rem, min(5.6vw, 8.8vh), 4.4rem);
  }
  .t1,
  .t2 {
    display: block;
    text-wrap: balance;
  }
  .t1 {
    font-size: var(--t1);
    animation: rise 0.8s ease-out both;
  }
  /* the slide, from liberty's blue down to the state's red: nearly as big as
     the road itself */
  .t2 {
    margin-top: 0.08em;
    font-size: calc(var(--t1) * 0.86);
    font-weight: 500;
    line-height: 1.05;
    background: linear-gradient(180deg, #6f9cf0 10%, #e0605a 95%);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    animation: rise 0.8s ease-out 0.25s both;
  }

  /* ═════════ the band ═════════ */
  .band-block {
    margin-top: clamp(1.4rem, 6vh, 3.4rem);
  }
  .band-heads {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 1rem;
    font-family: var(--font-ui);
    text-transform: uppercase;
  }
  .who {
    font-size: clamp(1rem, 2.8vh, 1.3rem);
    font-weight: 700;
    letter-spacing: 0.14em;
    text-align: left;
  }
  .who-else {
    color: var(--else);
    animation: fade 0.6s ease-out var(--wipe-delay) both;
  }
  .who-sub {
    margin-left: 0.5em;
    font-size: 0.85em;
    font-weight: 500;
    color: #a9a191;
  }
  .who-you {
    color: var(--you);
    text-align: right;
    animation: fade 0.6s ease-out var(--ours-at) both;
  }
  .band {
    position: relative;
    height: clamp(2.4rem, 7.8vh, 3.65rem);
    margin-top: 0.55rem;
  }
  /* the line from "you rule yourself" down to where it starts */
  .band-leader {
    position: absolute;
    left: var(--ours-left);
    bottom: 100%;
    width: 2px;
    height: 0.6rem;
    background: var(--you);
    animation: fade 0.6s ease-out var(--ours-at) both;
  }
  .band-wipe {
    position: absolute;
    inset: 0;
    overflow: hidden;
    border-radius: 8px;
    background: linear-gradient(90deg, #3d0d0d 0%, #5e1414 60%, #781a1a 100%);
    box-shadow: 0 0 30px rgba(120, 20, 20, 0.35);
    animation: wipe var(--wipe-dur) linear var(--wipe-delay) both;
  }
  .seg {
    position: absolute;
    top: 0;
    bottom: 0;
  }
  .seg-rome {
    background: rgba(59, 111, 208, 0.34);
    animation: flicker 1s ease-out both;
  }
  .seg-athens {
    background: rgba(91, 143, 240, 0.55);
    animation: flicker 1s ease-out both;
  }
  .seg-mark {
    width: 2px;
    background: rgba(111, 156, 240, 0.7);
    animation: flicker 0.6s ease-out both;
  }
  /* liberty: it flares blue as the years reach 1776, then starts to sour */
  .seg-ours {
    left: var(--ours-left);
    right: 0;
    background: #2f73e0;
    animation: flare 1.4s ease-out var(--ours-at) both;
  }
  .seg-ours::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(
      90deg,
      rgba(47, 115, 224, 0) 0%,
      rgba(61, 99, 208, 0.6) 55%,
      #7a3a8a 100%
    );
    animation: fade 2.4s ease-in-out calc(var(--ours-at) + 1.1s) both;
  }
  .band-flare {
    position: absolute;
    top: 0;
    bottom: 0;
    left: var(--ours-left);
    right: 0;
    border-radius: 0 8px 8px 0;
    box-shadow:
      0 0 18px 4px rgba(76, 134, 224, 0.9),
      0 0 46px 10px rgba(76, 134, 224, 0.45);
    opacity: 0;
    animation: glow 2.6s ease-out var(--ours-at) both;
    pointer-events: none;
  }
  .ticks {
    position: relative;
    height: 1.7em;
    margin-top: 0.5rem;
    font-family: var(--font-ui);
    font-size: clamp(0.82rem, 2.3vh, 1.1rem);
    font-weight: 500;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .tick {
    position: absolute;
    top: 0;
    translate: -50% 0;
    white-space: nowrap;
    animation: fade 0.5s ease-out both;
  }
  .tick-start {
    translate: none;
  }
  .tick-end {
    right: 0;
    translate: none;
  }

  /* ═════════ the two answers ═════════ */
  .answers {
    display: grid;
    grid-template-columns:
      minmax(calc(5 * var(--face) + 4 * var(--face-gap)), 1fr)
      minmax(0, 30rem)
      minmax(calc(5 * var(--face) + 4 * var(--face-gap)), 1fr);
    gap: clamp(1.2rem, 3vw, 2.6rem);
    align-items: start;
    margin-top: clamp(1.1rem, 4.5vh, 2.6rem);
  }
  .side-state {
    --ring: #b23a3a;
    --tint: #d42a2a;
    text-align: left;
  }
  .side-liberty {
    --ring: #4c86e0;
    --tint: #2b6fd6;
    text-align: right;
  }
  .count {
    font-family: var(--font-ui);
  }
  .count b {
    display: block;
    font-size: clamp(1.7rem, 5vh, 2.25rem);
    font-weight: 700;
    line-height: 1;
    font-variant-numeric: tabular-nums;
  }
  .count > span {
    display: block;
    margin-top: 0.2em;
    font-size: clamp(0.85rem, 2.5vh, 1.2rem);
    font-weight: 500;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .side-state .count {
    animation: fade 0.5s ease-out var(--wipe-delay) both;
  }
  .side-state .count b {
    color: var(--else);
  }
  .side-liberty .count {
    animation: fade 0.5s ease-out var(--ours-at) both;
  }
  .side-liberty .count b {
    color: var(--you);
  }
  .faces {
    display: grid;
    grid-template-columns: repeat(5, var(--face));
    gap: var(--face-gap);
    margin-top: clamp(0.6rem, 2vh, 1rem);
  }
  .side-liberty .faces {
    justify-content: end;
  }
  .words {
    padding-top: 0.2rem;
    animation: fade 0.8s ease-out 0.5s both;
  }
  .lede {
    font-family: var(--font-body);
    font-size: clamp(0.92rem, 2.35vh, 1.1rem);
    line-height: 1.58;
    color: #e6dfcf;
    text-wrap: pretty;
  }
  .begin {
    margin-top: clamp(0.9rem, 2.6vh, 1.3rem);
    padding: 0.62em 1.25em 0.55em;
    border: 0;
    border-radius: 999px;
    background: #e8d9a8;
    color: #14120f;
    font-family: var(--font-ui);
    font-size: clamp(0.8rem, 2.1vh, 0.94rem);
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    cursor: pointer;
    transition:
      background 0.2s ease,
      box-shadow 0.2s ease;
  }
  .begin:hover,
  .begin:focus-visible {
    background: #f3e6bd;
    box-shadow: 0 0 22px rgba(232, 217, 168, 0.45);
    outline: none;
  }
  .aside {
    max-width: 50rem;
    margin: clamp(0.9rem, 4vh, 2.4rem) auto 0;
    font-family: var(--font-body);
    font-size: clamp(0.82rem, 2.2vh, 1.04rem);
    line-height: 1.5;
    color: #c2bbad;
    text-wrap: balance;
    animation: fade 0.8s ease-out 1s both;
  }

  /* ═════════ a face ═════════ */
  .face {
    position: relative;
    display: block;
    padding: 0;
    border: 0;
    background: none;
    color: inherit;
    font: inherit;
    cursor: pointer;
    animation: pop 0.45s cubic-bezier(0.3, 1.4, 0.5, 1) both;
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
  /* the name: a quick label just under the face */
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
  /* the outer columns keep their labels inside the page */
  .side-state .face:nth-child(5n + 1) .name {
    left: 0;
    translate: none;
  }
  .side-liberty .face:nth-child(5n) .name {
    left: auto;
    right: 0;
    translate: none;
  }

  /* ═════════ the motion ═════════ */
  @keyframes rise {
    from {
      opacity: 0;
      transform: translateY(0.4em);
    }
  }
  @keyframes fade {
    from {
      opacity: 0;
    }
  }
  @keyframes wipe {
    from {
      clip-path: inset(0 100% 0 0 round 8px);
    }
    to {
      clip-path: inset(0 0 0 0 round 8px);
    }
  }
  @keyframes flicker {
    0% {
      opacity: 0;
    }
    12% {
      opacity: 1;
      filter: brightness(2);
    }
    30% {
      opacity: 0.3;
    }
    50% {
      opacity: 1;
      filter: brightness(1.5);
    }
    100% {
      opacity: 1;
      filter: none;
    }
  }
  @keyframes flare {
    from {
      filter: brightness(1.75) saturate(1.2);
    }
  }
  @keyframes glow {
    15% {
      opacity: 1;
    }
    to {
      opacity: 0;
    }
  }
  @keyframes pop {
    from {
      opacity: 0;
      transform: scale(0.6);
    }
  }

  /* ═════════ a phone ═════════ */
  @media (max-width: 900px) {
    .intro {
      /* two rows of five, side by side, must fit across the screen */
      --face-gap: 0.25rem;
      --face: min(2rem, calc((100vw - 2.8rem - 8 * var(--face-gap)) / 10));
      align-items: flex-start;
      min-height: calc(100svh - var(--rail-h));
      padding: 2.2rem 1.1rem 1.6rem;
    }
    .wide,
    .who-sub,
    .face.extra {
      display: none;
    }
    .narrow {
      display: inline;
    }
    .kicker {
      font-size: 0.85rem;
    }
    .title {
      --t1: clamp(2.1rem, 11vw, 2.6rem);
    }
    .t1 {
      line-height: 1;
    }
    .band-block {
      margin-top: 2.4rem;
    }
    .who {
      font-size: 1.05rem;
    }
    .band {
      height: 2.9rem;
    }
    .ticks {
      font-size: 0.8rem;
      letter-spacing: 0.1em;
    }
    .answers {
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      grid-template-areas:
        'state liberty'
        'words words';
      gap: 1.2rem 0.6rem;
      margin-top: 1.1rem;
    }
    .side-state {
      grid-area: state;
    }
    .side-liberty {
      grid-area: liberty;
    }
    .words {
      grid-area: words;
      padding-top: 0.4rem;
    }
    .count b {
      font-size: 2.2rem;
    }
    .count > span {
      font-size: 0.7rem;
      letter-spacing: 0.12em;
    }
    .faces {
      margin-top: 0.7rem;
    }
    .lede {
      font-size: 1.02rem;
      line-height: 1.54;
    }
    .begin {
      font-size: 0.92rem;
    }
    .aside {
      font-size: 0.85rem;
    }
    /* on a phone each row of faces runs to the screen's edge: names open
       inward, away from it */
    .side-state .face .name {
      left: 0;
      translate: none;
    }
    .side-liberty .face .name {
      left: auto;
      right: 0;
      translate: none;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .intro *,
    .intro *::after {
      animation: none !important;
    }
    .band-flare {
      opacity: 0;
    }
    .disc,
    .disc::after,
    .name {
      transition: none;
    }
  }
</style>
