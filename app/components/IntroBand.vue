<script setup lang="ts">
  import { images } from '~/data/images'
  import { tyrants, heroes } from '~/data/axisPeople'
  import { eras } from '~/data/eras'

  /**
   * THE INTRODUCTION — the whole of recorded history in one band.
   *
   * Red where someone else ruled, a flicker of blue at Athens and Rome, and
   * liberty itself a sliver at the very end, already turning purple. The whole
   * introduction is a blueprint ruled in years, brightest round the band and
   * melting away to the edges. The eight ages hang below the band, each
   * tied to its true span: point at one to light it here and on the era rail,
   * click to choose it, click again to go there. Under that, the two answers
   * to "who rules?", with the people who gave them: click a face for their
   * words.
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
  /* Athens and Rome, named on the band itself */
  const ATHENS_ROME = -268
  const noteStyle = {
    left: `${at(ATHENS_ROME)}%`,
    animationDelay: ms(reach(ATHENS_ROME)),
  }

  /* ── the blueprint: a line each century, a heavier one every five. It is
        three bands wide, centred on the band, so it covers the whole
        introduction and its lines still fall on their years. The ruler's years
        run along the top of the band (a phone has room for three) ── */
  const grid = Array.from({ length: 166 }, (_, i) => -9000 + i * 100).map(
    (y) => ({ y, x: `${(100 + at(y)) / 3}%`, major: y % 500 === 0 })
  )
  const ruler = [
    -3500, -3000, -2500, -2000, -1500, -1000, -500, 0, 500, 1000, 1500, 2000,
  ].map((y) => ({
    y,
    label: y < 0 ? `${-y} BC` : `${y || 1} AD`,
    left: `${at(y)}%`,
    // which marks give way as the screen narrows
    between: !(y === 0 || Math.abs(y % 1000) === 0),
    phone: [-3000, -1000, 1000].includes(y),
  }))

  /* ── the ages: where each truly lies on the band, and its key below ── */
  const KEY = 100 / eras.length
  const ages = eras.map((era, i) => {
    const from = at(era.start)
    const to = at(i === eras.length - 1 ? TODAY : era.end)
    return {
      id: era.id,
      label: era.short,
      dates: era.dates.replace(' – ', '–'),
      colour: era.theme.chromeAccent ?? era.theme.accent,
      span: { left: `${from}%`, width: `${to - from}%` },
      // the fan from the span on the band down to the key
      points: `${from},0 ${to},0 ${(i + 1) * KEY - 0.25},10 ${i * KEY + 0.25},10`,
    }
  })

  const { hovered, picked, picks, point, unpoint, choose, flash } = useEraPick()
  const keysEl = ref<HTMLElement | null>(null)
  watch(picks, async () => {
    await nextTick()
    const key = keysEl.value?.querySelector<HTMLElement>(
      `[data-key="${picked.value}"]`
    )
    flash(key, key?.style.getPropertyValue('--c') ?? '')
  })
  const marks = (id: string) => ({
    lit: hovered.value === id,
    picked: picked.value === id,
  })

  /** the clock's moments, for the CSS: set on the whole intro, since the
      counts and labels outside the band keep time with it too */
  const clock = {
    '--wipe-delay': ms(WIPE_DELAY),
    '--wipe-dur': ms(WIPE_DUR),
    '--ours-at': ms(reach(FOUNDING)),
    '--ours-left': `${at(FOUNDING)}%`,
  }

  /* ── the faces: the state's people under the red count, liberty's under
        the blue. Each side sets those who governed first, then the thinkers
        (a thinner ring), each in order of birth (see data/axisPeople.ts), so
        no thinker sits among the dictators. Seven to a row; a phone shows ten
        of each. ── */
  const ON_PHONE = new Set([
    'p-louis',
    'p-rousseau',
    'p-marx',
    'p-lenin',
    'p-stalin',
    'p-hitler',
    'p-gramsci',
    'p-mao',
    'p-marcuse',
    'p-polpot',
    'p-locke',
    'p-washington',
    'p-jefferson',
    'p-bastiat',
    'p-lincoln',
    'p-douglass',
    'p-hayek',
    'p-reagan',
    'p-friedman',
    'p-sowell',
  ])
  function faces(list: typeof tyrants) {
    return [
      ...list.filter((p) => p.governed),
      ...list.filter((p) => !p.governed),
    ]
      .filter((p) => images[p.key])
      .map((p) => ({
        ...p,
        src: images[p.key]!.src,
        phone: ON_PHONE.has(p.key),
      }))
  }
  const stateFaces = faces(tyrants)
  const libertyFaces = faces(heroes)
  const popIn = (i: number) => ({ animationDelay: ms(FACES_AT + i * 45) })

  const { openVoice } = useVoice()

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
        <div class="band-heads">
          <p class="who who-else" aria-hidden="true">
            <span>Someone</span> <span>else rules</span>
          </p>
          <p class="who-sub" aria-hidden="true">
            pharaohs, emperors,<br />kings, the state
          </p>
          <p class="who who-you" aria-hidden="true">
            <span>You rule</span> <span>yourself</span>
          </p>
        </div>
        <div class="plot">
          <div class="blueprint" aria-hidden="true">
            <svg>
              <line
                v-for="g in grid"
                :key="g.y"
                :class="{ major: g.major }"
                :x1="g.x"
                :x2="g.x"
                y1="0"
                y2="100%"
              />
            </svg>
          </div>
          <div class="ruler" aria-hidden="true">
            <span
              v-for="r in ruler"
              :key="r.y"
              :class="{ wide: !r.phone, between: r.between }"
              :style="{ left: r.left }"
              >{{ r.label }}</span
            >
          </div>

          <div class="band">
            <div
              class="band-art"
              role="img"
              :aria-label="`Recorded history from 3500 BC to today. For ${fmt(someoneElse)} years someone else ruled, with brief flickers of liberty at Athens and Rome. A nation founded on liberty begins in ${FOUNDING}: ${ours} years.`"
            >
              <div ref="wipeEl" class="band-wipe">
                <span
                  v-for="s in flickers"
                  :key="s.name"
                  class="seg"
                  :class="`seg-${s.kind}`"
                  :style="s.style"
                />
                <span class="seg seg-ours" />
              </div>
              <span class="band-flare" />
            </div>
            <!-- each age's true span, for a pointer; the keys below are the
                   controls -->
            <span
              v-for="a in ages"
              :key="a.id"
              class="span"
              :class="marks(a.id)"
              :style="{ ...a.span, '--c': a.colour }"
              :title="`${a.label}, ${a.dates}`"
              aria-hidden="true"
              @pointerenter="point(a.id, $event)"
              @pointerleave="unpoint"
              @click="choose(a.id)"
            />
            <span class="note" :style="noteStyle" aria-hidden="true"
              >Athens · Rome</span
            >
          </div>

          <svg
            class="fan"
            viewBox="0 0 100 10"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polygon
              v-for="a in ages"
              :key="a.id"
              :class="marks(a.id)"
              :style="{ '--c': a.colour }"
              :points="a.points"
              @pointerenter="point(a.id, $event)"
              @pointerleave="unpoint"
              @click="choose(a.id)"
            />
          </svg>

          <div
            ref="keysEl"
            class="keys"
            role="group"
            aria-label="The ages: choose one, then choose it again to go there"
          >
            <button
              v-for="a in ages"
              :key="a.id"
              type="button"
              class="key"
              :class="marks(a.id)"
              :data-key="a.id"
              :style="{ '--c': a.colour }"
              :aria-pressed="picked === a.id"
              @click="choose(a.id)"
              @pointerenter="point(a.id, $event)"
              @pointerleave="unpoint"
              @focus="point(a.id, $event)"
              @blur="unpoint"
            >
              <b>{{ a.label }}</b>
              <small>{{ picked === a.id ? 'Go there ↓' : a.dates }}</small>
            </button>
          </div>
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
              :class="{ extra: !f.phone, thinker: !f.governed }"
              :style="popIn(i)"
              @click="openVoice(f, 'state')"
            >
              <span class="disc"><img :src="f.src" alt="" /></span>
              <span class="name">{{ f.name }}</span>
            </button>
          </div>
          <p class="kind"><b>The rulers</b>, then <span>the thinkers</span></p>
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
              :class="{ extra: !f.phone, thinker: !f.governed }"
              :style="popIn(i + 3)"
              @click="openVoice(f, 'liberty')"
            >
              <span class="disc"><img :src="f.src" alt="" /></span>
              <span class="name">{{ f.name }}</span>
            </button>
          </div>
          <p class="kind"><b>The leaders</b>, then <span>the thinkers</span></p>
        </div>
      </div>

      <p class="aside">
        The West's story, told from the West: Athens and Rome, England,
        Philadelphia. Other civilizations have their own roads.
      </p>
    </div>
  </header>
</template>

<style scoped>
  .intro {
    /* the blueprint is drawn behind everything here, and stops at the edges */
    position: relative;
    isolation: isolate;
    overflow: clip;
    --else: #e98080;
    --you: #8fb4f0;
    --muted: #b9b7b0;
    /* seven faces to a row, three rows a side */
    --face: clamp(1.6rem, min(2.75vw, 4.7vh), 2.8rem);
    --face-gap: clamp(0.3rem, 0.5vw, 0.5rem);
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
    min-height: 100svh;
    padding: clamp(1.2rem, 3.4vh, 3rem) clamp(1.4rem, 5vw, 4.4rem)
      clamp(0.5rem, 1.6vh, 1.6rem);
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
    color: var(--gold);
    animation: rise 0.7s ease-out 0.1s both;
  }
  .title {
    margin: 0.3em 0 0;
    font-family: var(--font-headline);
    font-weight: 600;
    line-height: 0.95;
    color: var(--cream);
  }
  .title {
    --t1: clamp(2.4rem, min(5.3vw, 7.9vh), 4.4rem);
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
    margin-top: clamp(0.7rem, 2.2vh, 2.2rem);
  }
  /* the two answers, stacked, at either end of the band; the note on who
     "someone else" was stands beside its own */
  .band-heads {
    display: grid;
    grid-template-columns: auto auto 1fr auto;
    align-items: end;
    gap: 0 clamp(0.8rem, 1.6vw, 1.4rem);
  }
  .who-else {
    grid-area: 1 / 1;
  }
  .who-sub {
    grid-area: 1 / 2;
  }
  .who-you {
    grid-area: 1 / 4;
  }
  .who {
    font-family: var(--font-ui);
    font-size: clamp(1rem, 2.8vh, 1.3rem);
    font-weight: 700;
    line-height: 1.12;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    text-align: left;
  }
  .who > span {
    display: block;
  }
  .who-else {
    color: var(--else);
    animation: fade 0.6s ease-out var(--wipe-delay) both;
  }
  .who-sub {
    margin-bottom: 0.2em;
    font-family: var(--font-ui);
    font-size: clamp(0.66rem, 1.85vh, 0.86rem);
    font-weight: 500;
    line-height: 1.3;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    text-align: left;
    color: #a4a29b;
    animation: fade 0.6s ease-out var(--wipe-delay) both;
  }
  .who-you {
    color: var(--you);
    text-align: right;
    animation: fade 0.6s ease-out var(--ours-at) both;
  }

  /* ── the blueprint: no panel of its own, just ruled lines on the
        introduction's red-to-blue ground, bright round the band ── */
  .plot {
    position: relative;
    margin-top: 0.5rem;
  }
  .blueprint {
    position: absolute;
    z-index: -1;
    left: -100%;
    top: 50%;
    width: 300%;
    height: 300vh;
    translate: 0 -50%;
    pointer-events: none;
    background:
      radial-gradient(
        ellipse 44rem 17rem at 50% 50%,
        rgba(140, 150, 235, 0.09),
        transparent 100%
      ),
      repeating-linear-gradient(
        0deg,
        rgba(190, 200, 255, 0.12) 0 1px,
        transparent 1px 5rem
      ),
      repeating-linear-gradient(
        0deg,
        rgba(190, 200, 255, 0.05) 0 1px,
        transparent 1px 1rem
      );
    -webkit-mask-image: radial-gradient(
      ellipse 54vw 56vh at 50% 50%,
      #000 25%,
      rgba(0, 0, 0, 0.55) 55%,
      transparent 100%
    );
    mask-image: radial-gradient(
      ellipse 54vw 56vh at 50% 50%,
      #000 25%,
      rgba(0, 0, 0, 0.55) 55%,
      transparent 100%
    );
  }
  .blueprint svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }
  .blueprint line {
    stroke: rgba(190, 200, 255, 0.06);
    shape-rendering: crispEdges;
  }
  .blueprint line.major {
    stroke: rgba(190, 200, 255, 0.16);
  }
  .ruler {
    position: relative;
    height: 1.25rem;
    font-family: var(--font-ui);
    font-size: clamp(0.62rem, 1.6vh, 0.76rem);
    font-weight: 500;
    letter-spacing: 0.08em;
    color: #9fbcf0;
  }
  /* each year is written just to the right of its line, so no line crosses
     the figures */
  .ruler span {
    position: absolute;
    top: 0;
    padding-left: 0.3rem;
    white-space: nowrap;
  }
  .band {
    position: relative;
    height: clamp(2.2rem, 6.2vh, 3.1rem);
  }
  .band-art {
    position: absolute;
    inset: 0;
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
  /* an age's true span on the band: clear until pointed at or chosen, and
     standing a little proud of it so the slivers can be seen */
  .span {
    position: absolute;
    top: 0;
    bottom: 0;
    cursor: pointer;
  }
  .span.lit,
  .span.picked {
    top: -4px;
    bottom: -4px;
    background: color-mix(in srgb, var(--c) 32%, transparent);
    box-shadow:
      inset 0 0 0 2px var(--c),
      0 0 12px color-mix(in srgb, var(--c) 60%, transparent);
  }
  .note {
    position: absolute;
    top: 50%;
    translate: -50% -50%;
    font-family: var(--font-ui);
    font-size: clamp(0.66rem, 1.7vh, 0.84rem);
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    white-space: nowrap;
    color: var(--cream);
    text-shadow: 0 1px 3px rgba(0, 0, 0, 0.9);
    pointer-events: none;
    animation: fade 0.5s ease-out both;
  }

  /* from each span down to its key: time to scale above, equal ages below */
  .fan {
    position: relative;
    display: block;
    width: 100%;
    height: clamp(1.1rem, 3.4vh, 1.9rem);
  }
  .fan polygon {
    fill: color-mix(in srgb, var(--c) 7%, transparent);
    stroke: rgba(150, 185, 255, 0.45);
    stroke-width: 1;
    vector-effect: non-scaling-stroke;
    cursor: pointer;
    transition: fill 0.2s ease;
  }
  .fan polygon.picked {
    fill: color-mix(in srgb, var(--c) 28%, transparent);
    stroke: var(--c);
  }
  .fan polygon.lit {
    fill: color-mix(in srgb, var(--c) 42%, transparent);
    stroke: var(--c);
  }
  .keys {
    position: relative;
    display: grid;
    grid-template-columns: repeat(8, minmax(0, 1fr));
  }
  .key {
    min-width: 0;
    margin: 0 2px;
    padding: 0.3rem 0 0.26rem;
    border: 1px solid rgba(150, 185, 255, 0.35);
    border-top: 3px solid var(--c);
    border-radius: 0 0 6px 6px;
    background: rgba(14, 14, 30, 0.66);
    font-family: var(--font-ui);
    line-height: 1.15;
    color: #e9eefb;
    cursor: pointer;
    transition:
      background 0.2s ease,
      box-shadow 0.2s ease;
  }
  .key b {
    display: block;
    font-size: clamp(0.66rem, min(1.9vh, 1.05vw), 0.92rem);
    font-weight: 600;
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }
  .key small {
    display: block;
    font-size: clamp(0.58rem, min(1.45vh, 0.82vw), 0.7rem);
    letter-spacing: 0.03em;
    white-space: nowrap;
    opacity: 0.72;
  }
  /* chosen, not yet gone to: half-selected (as on the rail) */
  .key.picked {
    background: color-mix(in srgb, var(--c) 22%, #14121c);
    box-shadow: inset 0 0 0 2px var(--c);
  }
  .key.picked small {
    font-weight: 700;
    opacity: 1;
  }
  .key.lit {
    background: color-mix(in srgb, var(--c) 36%, #14121c);
    color: var(--cream);
  }
  .key:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 1px;
  }

  /* ═════════ the two answers ═════════ */
  .answers {
    display: grid;
    grid-template-columns:
      minmax(calc(7 * var(--face) + 6 * var(--face-gap)), 1fr)
      minmax(0, 30rem)
      minmax(calc(7 * var(--face) + 6 * var(--face-gap)), 1fr);
    gap: clamp(1.2rem, 3vw, 2.6rem);
    align-items: start;
    margin-top: clamp(0.8rem, 2vh, 1.8rem);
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
    grid-template-columns: repeat(7, var(--face));
    gap: var(--face-gap);
    margin-top: clamp(0.5rem, 1.6vh, 1rem);
  }
  .side-liberty .faces {
    justify-content: end;
  }
  /* what the two kinds of ring mean */
  .kind {
    margin-top: clamp(0.45rem, 1.3vh, 0.75rem);
    font-family: var(--font-ui);
    font-size: 0.72rem;
    font-weight: 500;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--muted);
    animation: fade 0.6s ease-out var(--ours-at) both;
  }
  .side-liberty .kind {
    text-align: right;
  }
  /* set like the rings: the governed bold in the side's colour, the thinkers
     lighter, in its quieter tint */
  .kind b {
    font-weight: 700;
    color: var(--ring);
  }
  .kind span {
    color: color-mix(in srgb, var(--ring) 70%, var(--cream));
  }
  .words {
    padding-top: 0.2rem;
    animation: fade 0.8s ease-out 0.5s both;
  }
  .lede {
    font-family: var(--font-body);
    font-size: clamp(0.92rem, 2.35vh, 1.1rem);
    line-height: 1.5;
    color: var(--cream-text);
    text-wrap: pretty;
  }
  /* a cast brass plaque: matte metal with a little grain, a raised rim,
     a screw at each end, and the lettering cut into it */
  .begin {
    position: relative;
    margin-top: clamp(0.9rem, 2.6vh, 1.3rem);
    padding: 0.8em 2.4em 0.72em;
    border: 1px solid #4a340d;
    border-radius: 3px;
    background:
      url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' seed='3'/%3E%3CfeColorMatrix values='0 0 0 0 .22 0 0 0 0 .14 0 0 0 0 .03 0 0 0 .32 0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E"),
      repeating-linear-gradient(
        0deg,
        rgba(255, 236, 190, 0.05) 0 1px,
        transparent 1px 3px
      ),
      linear-gradient(180deg, #c29848 0%, #ad8337 55%, #977030 100%);
    box-shadow:
      inset 0 0 0 4px rgba(212, 176, 102, 0.5),
      inset 0 0 0 5px rgba(66, 44, 9, 0.55),
      inset 0 1px 0 rgba(255, 236, 190, 0.45),
      0 1px 0 #3a290a,
      0 5px 12px rgba(0, 0, 0, 0.5);
    color: #36250a;
    text-shadow:
      0 1px 0 rgba(236, 206, 140, 0.55),
      0 -1px 0 rgba(38, 24, 4, 0.3);
    font-family: var(--font-ui);
    font-size: clamp(0.8rem, 2.1vh, 0.94rem);
    font-weight: 700;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    cursor: pointer;
    transition:
      filter 0.2s ease,
      box-shadow 0.2s ease,
      translate 0.1s ease;
  }
  /* the screws, slotted */
  .begin::before,
  .begin::after {
    content: '';
    position: absolute;
    top: 50%;
    width: 0.5em;
    height: 0.5em;
    margin-top: -0.25em;
    border-radius: 50%;
    background:
      linear-gradient(
        45deg,
        transparent 42%,
        rgba(58, 38, 8, 0.75) 43% 57%,
        transparent 58%
      ),
      radial-gradient(circle at 35% 30%, #e6cc8c 0 15%, #a98340 60%, #6a4b17);
    box-shadow:
      0 1px 0 rgba(255, 236, 190, 0.35),
      inset 0 0 0 1px rgba(58, 38, 8, 0.5);
  }
  .begin::before {
    left: 0.9em;
  }
  .begin::after {
    right: 0.9em;
  }
  .begin:hover,
  .begin:focus-visible {
    filter: brightness(1.08);
    box-shadow:
      inset 0 0 0 4px rgba(212, 176, 102, 0.5),
      inset 0 0 0 5px rgba(66, 44, 9, 0.55),
      inset 0 1px 0 rgba(255, 236, 190, 0.45),
      0 1px 0 #3a290a,
      0 5px 12px rgba(0, 0, 0, 0.5),
      0 0 18px rgba(212, 161, 58, 0.28);
    outline: none;
  }
  .begin:active {
    translate: 0 1px;
  }
  .aside {
    max-width: 60rem;
    margin: clamp(0.6rem, 2.4vh, 1.8rem) auto 0;
    font-family: var(--font-body);
    font-size: clamp(0.82rem, 2.2vh, 1.04rem);
    line-height: 1.5;
    color: #bdbbb4;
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
  /* a thinker: a thinner ring, in the side's colour but quieter */
  .thinker .disc {
    border-width: 1px;
    border-color: color-mix(in srgb, var(--ring) 70%, var(--cream));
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
    color: var(--cream);
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.1s ease;
  }
  .face:hover .name,
  .face:focus-visible .name {
    opacity: 1;
  }
  /* the outer columns keep their labels inside the page */
  .side-state .face:nth-child(7n + 1) .name {
    left: 0;
    translate: none;
  }
  .side-liberty .face:nth-child(7n) .name {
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

  /* a narrower window: the ruler counts in thousands, and the heads stay on
     one line */
  @media (max-width: 1180px) {
    .ruler .between,
    .who-sub {
      display: none;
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
      margin-top: 1.8rem;
    }
    .who {
      font-size: 1.05rem;
    }
    .band-heads {
      row-gap: 1.3rem;
    }
    /* a narrow band: a line every five centuries is plenty */
    .blueprint {
      -webkit-mask-image: radial-gradient(
        ellipse 90vw 52vh at 50% 50%,
        #000 25%,
        rgba(0, 0, 0, 0.55) 55%,
        transparent 100%
      );
      mask-image: radial-gradient(
        ellipse 90vw 52vh at 50% 50%,
        #000 25%,
        rgba(0, 0, 0, 0.55) 55%,
        transparent 100%
      );
    }
    .blueprint line:not(.major) {
      display: none;
    }
    .ruler {
      font-size: 0.66rem;
    }
    .band {
      height: 2.9rem;
    }
    .note {
      font-size: 0.66rem;
      letter-spacing: 0.06em;
    }
    /* no room to fan out: the keys sit in two rows of four */
    .fan {
      display: none;
    }
    .keys {
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 4px 0;
      margin-top: 0.6rem;
    }
    .key {
      border-radius: 6px;
      padding: 0.42rem 0 0.36rem;
    }
    .key b {
      font-size: 0.66rem;
      letter-spacing: 0;
    }
    .key small {
      font-size: 0.6rem;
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
      padding-top: 0.2rem;
    }
    .count b {
      font-size: 2.2rem;
    }
    .count > span {
      font-size: 0.7rem;
      letter-spacing: 0.12em;
    }
    .faces {
      grid-template-columns: repeat(5, var(--face));
      margin-top: 0.7rem;
    }
    .kind {
      font-size: 0.6rem;
      letter-spacing: 0.1em;
      line-height: 1.5;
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

  /* the smallest phones: two keys to a row, so the long names fit */
  @media (max-width: 360px) {
    .keys {
      grid-template-columns: repeat(2, minmax(0, 1fr));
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
