<script setup lang="ts">
  import {
    CITIZENS,
    DEBT,
    NEWCOMERS,
    QUOTE,
    stepIndex,
    steps,
  } from '~/data/leviathan'

  /**
   * THE LEVIATHAN'S STAGE — Hobbes's frontispiece, set in motion.
   *
   * A crowd of 200 citizens stands on the land. Behind the hills rises the
   * giant, and its body is made of the people it has absorbed: each figure
   * that leaves the crowd walks into a slot inside the giant's torso and arms.
   * Everything on the stage is a pure function of `step`, so scrolling back,
   * or landing in the middle of the story, always shows the right picture.
   *
   * The drawing is one SVG in its own units (1000 × 930), scaled to fit.
   */
  const props = defineProps<{ step: number }>()

  /* ── deterministic randomness: the server and the browser must agree ── */
  function rng(seed: number) {
    return () => {
      seed = (seed + 0x6d2b79f5) | 0
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296
    }
  }
  const rand = rng(1651)
  function shuffle<T>(list: T[]): T[] {
    const a = [...list]
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1))
      ;[a[i], a[j]] = [a[j]!, a[i]!]
    }
    return a
  }
  const range = (n: number) => Array.from({ length: n }, (_, i) => i)

  /* ── the land ── */
  const W = 1000
  const H = 930
  const HORIZON = 640
  /** the giant's waist, just behind the horizon */
  const BASE = { x: 500, y: 652 }

  /* ── the crowd: four rows, the back ones a little smaller ── */
  interface Slot {
    x: number
    y: number
    s: number
  }
  const ROWS = [
    { y: 690, s: 0.82 },
    { y: 724, s: 0.88 },
    { y: 758, s: 0.94 },
    { y: 792, s: 1 },
  ]
  const COLS = (CITIZENS + NEWCOMERS) / ROWS.length
  const crowdSlots: Slot[] = ROWS.flatMap((r, ri) =>
    range(COLS).map((c) => ({
      x: 36 + (c * 928) / (COLS - 1) + (ri % 2 ? 6 : -6),
      y: r.y,
      s: r.s,
    }))
  )

  /* ── the giant's body, in its own units: waist at 0, crown near -490 ── */
  const TORSO: Array<[number, number]> = [
    [-128, 0],
    [-150, -150],
    [-196, -282],
    [-172, -326],
    [-62, -340],
    [62, -340],
    [172, -326],
    [196, -282],
    [150, -150],
    [128, 0],
  ]
  /** upper arm and forearm, each side: shoulder → elbow → fist */
  const ARM = [
    [-180, -300],
    [-286, -186],
    [-330, -320],
  ] as const
  const FIST = { x: 330, y: -320 }
  const ARM_R = 31

  function inPoly(x: number, y: number, poly: Array<[number, number]>) {
    let inside = false
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, yi] = poly[i]!
      const [xj, yj] = poly[j]!
      if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi)
        inside = !inside
    }
    return inside
  }
  function nearSeg(
    px: number,
    py: number,
    [ax, ay]: readonly [number, number],
    [bx, by]: readonly [number, number],
    r: number
  ) {
    const dx = bx - ax
    const dy = by - ay
    const t = Math.max(
      0,
      Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy))
    )
    return Math.hypot(px - ax - t * dx, py - ay - t * dy) <= r
  }
  function inArm(x: number, y: number) {
    const ax = Math.abs(x) * -1 // both arms, by symmetry
    return (
      nearSeg(ax, y, ARM[0], ARM[1], ARM_R - 4) ||
      nearSeg(ax, y, ARM[1], ARM[2], ARM_R - 4)
    )
  }
  /** places for people inside the giant, filled from the heart outward */
  const giantSlots = (() => {
    const out: Array<{ x: number; y: number }> = []
    for (let row = 0; ; row++) {
      const y = -24 - row * 25
      if (y < -345) break
      for (let x = -380 + (row % 2) * 15; x <= 380; x += 30) {
        if (inPoly(x, y, TORSO) || inArm(x, y)) out.push({ x, y })
      }
    }
    return out.sort(
      (a, b) => Math.hypot(a.x, a.y + 150) - Math.hypot(b.x, b.y + 150)
    )
  })()

  const torsoPath = `M${TORSO.map(([x, y]) => `${x} ${y}`).join(' L')} Z`
  const armPath = (side: 1 | -1) =>
    `M${ARM.map(([x, y]) => `${x * -side} ${y}`).join(' L')}`

  /* ── the people ── */
  const IDX = stepIndex as Record<string, number>
  const DEMORALIZED = IDX.demoralized!
  const IMPORT = IDX.import!
  const COLLAPSE = IDX.collapse!
  const EXTINCTION = IDX.extinction!
  const UP = IDX.up!

  interface Person {
    key: string
    newcomer: boolean
    n: number
    home: Slot
    /** the first step at which the giant has taken this person */
    absorbedAt: number
    giantSlot: number
    tone: string
    tilt: number
    delay: number
    fall: { dx: number; dy: number; r: number }
  }

  const people: Person[] = (() => {
    const slotOrder = shuffle(range(crowdSlots.length))
    const tones = ['#eadfbe', '#dfd2ad', '#f1e8cf']
    const make = (newcomer: boolean, n: number, slot: number): Person => ({
      key: `${newcomer ? 'n' : 'c'}${n}`,
      newcomer,
      n,
      home: crowdSlots[slot]!,
      absorbedAt: Infinity,
      giantSlot: -1,
      tone: tones[Math.floor(rand() * tones.length)]!,
      tilt: (rand() - 0.5) * 14,
      delay: rand() * 0.55,
      fall: {
        dx: (rand() - 0.5) * 150,
        dy: 4 + rand() * 46,
        r: (rand() < 0.5 ? -1 : 1) * (70 + rand() * 40),
      },
    })
    const citizens = range(CITIZENS).map((n) => make(false, n, slotOrder[n]!))
    const newcomers = range(NEWCOMERS).map((n) =>
      make(true, n, slotOrder[CITIZENS + n]!)
    )
    // who is taken, and when: in a scattered order, step by step
    const cOrder = shuffle(range(CITIZENS))
    const nOrder = shuffle(range(NEWCOMERS))
    let k = 0
    let m = 0
    let seq = 0
    steps.forEach((st, i) => {
      if (i >= UP) return
      for (; k < st.scene.absorbed; k++) {
        const p = citizens[cOrder[k]!]!
        p.absorbedAt = i
        p.giantSlot = seq++
      }
      for (; m < st.scene.taken; m++) {
        const p = newcomers[nOrder[m]!]!
        p.absorbedAt = i
        p.giantSlot = seq++
      }
    })
    return [...citizens, ...newcomers]
  })()

  /** the dependent: never absorbed, but on strings from the giant's fists */
  const puppets = (() => {
    const free = people.filter((p) => !p.newcomer && p.absorbedAt === Infinity)
    const picked = shuffle(free).slice(0, 18)
    return picked.map((p) => {
      const left = p.home.x < BASE.x
      const fx = BASE.x + (left ? -FIST.x : FIST.x)
      const fy = BASE.y + FIST.y
      const hx = p.home.x
      const hy = p.home.y - 26 * p.home.s
      return {
        key: p.key,
        d: `M${fx} ${fy} Q ${(fx + hx) / 2} ${(fy + hy) / 2 - 40}, ${hx} ${hy}`,
        delay: rand() * 0.8,
      }
    })
  })()

  /* ── where everyone stands at this step ── */
  const s = computed(() => props.step)
  const g = computed(() => steps[s.value]!.scene.giant)
  const fallen = computed(() => s.value >= COLLAPSE && s.value < UP)
  const dawn = computed(() => s.value >= UP)
  const on = (id: string) => s.value >= IDX[id]!
  const at = (id: string) => s.value === IDX[id]!
  const between = (a: string, b: string) => on(a) && !on(b)

  function personStyle(p: Person) {
    const st = s.value
    let x = p.home.x
    let y = p.home.y
    let r = 0
    let sc = p.home.s
    let squash = 1
    let color = p.tone
    let opacity = 1
    let dur = 1.5
    let ease = 'cubic-bezier(0.45, 0, 0.2, 1)'
    let delay = p.delay

    if (dawn.value) {
      color = '#f4e7c0'
      dur = 1.8
    } else if (p.newcomer && st < IMPORT) {
      // still abroad, beyond the right edge
      x = W + 40 + p.n * 16
      opacity = 0
      dur = 0.6
    } else if (p.absorbedAt <= st) {
      const slot = giantSlots[p.giantSlot % giantSlots.length]!
      if (fallen.value) {
        x = BASE.x + slot.x + p.fall.dx
        y = BASE.y + p.fall.dy
        r = p.fall.r
        sc = 0.78
        color = '#9a5a4e'
        dur = 0.55 + (-slot.y / 345) * 0.9
        ease = 'cubic-bezier(0.55, 0, 0.95, 0.45)'
        delay = p.delay * 0.6
      } else {
        x = BASE.x + slot.x * g.value
        y = BASE.y + slot.y * g.value
        sc = 0.8 * g.value
        color = '#cf4a3c'
      }
    } else {
      // at home in the crowd
      const low = st >= DEMORALIZED && (!p.newcomer || fallen.value)
      if (low) {
        color = '#8d877c'
        squash = 0.86
        r = p.tilt
      }
      if (st === EXTINCTION) {
        // a people fading out of its own country: the first first, and then,
        // a while later, the newcomers too
        opacity = 0.14
        dur = 2.6
        ease = 'ease-in'
        delay = p.newcomer ? 1.6 + p.delay * 2 : p.delay * 2
      }
      if (p.newcomer && st >= IMPORT && st < IMPORT + 1) {
        // walking in from the right
        dur = 2.4
        ease = 'cubic-bezier(0.25, 0.6, 0.3, 1)'
        delay = p.n * 0.05
      }
    }
    return {
      transform: `translate(${x}px, ${y}px) rotate(${r}deg) scale(${sc}, ${sc * squash})`,
      color,
      opacity,
      transition: `transform ${dur}s ${ease} ${delay}s, color 0.9s ease ${delay}s, opacity 0.6s ease ${delay}s`,
    }
  }

  /* ── the giant itself, its crown, and the debt that lands on it ── */
  const giantStyle = computed(() =>
    fallen.value
      ? {
          transform: `translate(${BASE.x}px, ${BASE.y + 420}px) rotate(6deg) scale(1)`,
          opacity: 0,
          transition:
            'transform 2.2s cubic-bezier(0.6, 0, 0.9, 0.6) 0.5s, opacity 1.2s ease 1.4s',
        }
      : {
          transform: `translate(${BASE.x}px, ${BASE.y}px) scale(${g.value})`,
          opacity: 1,
          transition:
            'transform 1.6s cubic-bezier(0.45, 0, 0.2, 1), opacity 0.8s ease',
        }
  )
  /** the crown's own origin is its foot, so it can tumble on its own */
  const CROWN_FOOT = -436
  const crownStyle = computed(() =>
    fallen.value
      ? {
          transform: 'translate(600px, 676px) rotate(-104deg) scale(0.95)',
          transition: 'transform 1.5s cubic-bezier(0.55, 0, 0.9, 0.5) 0.2s',
        }
      : {
          transform: `translate(${BASE.x}px, ${BASE.y + CROWN_FOOT * g.value}px) scale(${g.value})`,
          transition: 'transform 1.6s cubic-bezier(0.45, 0, 0.2, 1)',
        }
  )
  const CROWN_TOP = BASE.y - 486
  const slabStyle = computed(() => {
    if (dawn.value)
      return {
        transform: `translate(${BASE.x}px, -260px)`,
        opacity: 0,
        transition: 'transform 2s ease-in, opacity 1.4s ease 0.4s',
      }
    if (fallen.value)
      return {
        // it comes to rest standing on the horizon, a headstone over the ruin
        transform: `translate(${BASE.x - 16}px, ${HORIZON + 2}px) rotate(-2.5deg)`,
        opacity: 1,
        transition: 'transform 1.1s cubic-bezier(0.6, 0, 1, 0.6) 0.15s',
      }
    if (on('weight'))
      return {
        transform: `translate(${BASE.x}px, ${CROWN_TOP}px)`,
        opacity: 1,
        transition:
          'transform 1.4s cubic-bezier(0.5, 0, 0.75, 0.2), opacity 0.4s',
      }
    return {
      transform: `translate(${BASE.x}px, -200px)`,
      opacity: 0,
      transition: 'transform 1s ease, opacity 0.5s ease',
    }
  })

  /* ── the debt, running: from Treasury's latest daily figure (/api/debt),
        at the past year's pace; the built-in figure if that can't be had ── */
  const debtBase = ref({ ...DEBT, live: false })
  const debtNow = ref<number | null>(null)
  let timer: ReturnType<typeof setInterval> | undefined
  onMounted(() => {
    const tick = () =>
      (debtNow.value =
        debtBase.value.dollars +
        ((Date.now() - debtBase.value.at) / 1000) * debtBase.value.perSecond)
    tick()
    timer = setInterval(tick, 120)
    $fetch<typeof DEBT>('/api/debt')
      .then((d) => {
        if (d && d.dollars > 1e13 && d.at > 0 && d.perSecond > 0)
          debtBase.value = { ...d, live: true }
      })
      .catch(() => {})
  })
  onUnmounted(() => clearInterval(timer))
  const debtText = computed(() =>
    debtNow.value === null
      ? '$40 TRILLION+'
      : `$${Math.round(debtNow.value).toLocaleString('en-US')}`
  )
  const perSecond = computed(
    () => Math.round(debtBase.value.perSecond / 1000) * 1000
  )
  /** "Nov 19", the day of the Treasury figure the counter runs on from */
  const debtDay = computed(() =>
    new Date(`${debtBase.value.date}T12:00:00Z`).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      timeZone: 'UTC',
    })
  )

  /* ── the Academy and the Media: free at first, then wired in ── */
  const captured = computed(() => between('priesthood', 'up'))
  const tethered = computed(() => between('priesthood', 'collapse'))
  const ACADEMY = { x: 104, y: 614 }
  const MEDIA = { x: 896, y: 614 }
  const fistL = { x: BASE.x - FIST.x, y: BASE.y + FIST.y }
  const fistR = { x: BASE.x + FIST.x, y: BASE.y + FIST.y }
  const tetherL = `M${fistL.x} ${fistL.y} C ${fistL.x - 30} ${fistL.y + 70}, ${ACADEMY.x - 40} ${ACADEMY.y - 150}, ${ACADEMY.x} ${ACADEMY.y - 104}`
  const tetherR = `M${fistR.x} ${fistR.y} C ${fistR.x + 30} ${fistR.y + 60}, ${MEDIA.x + 30} ${MEDIA.y - 190}, ${MEDIA.x} ${MEDIA.y - 140}`

  /* ── the cradles: twenty-one to replace a generation ── */
  const cradles = range(21).map((i) => ({ x: 500 + (i - 10) * 26, i }))
  const born = computed(() => (dawn.value ? 21 : 16))

  /* ── the inset for "who pays": workers per retiree, then and now ── */
  const inset = [
    { label: '1950', y: 50, workers: 16, last: 1 },
    { label: 'TODAY', y: 98, workers: 3, last: 0.7 },
  ]

  /* ── the sky ── */
  const sky = computed(() => {
    if (dawn.value) return 'dawn'
    if (on('priesthood')) return 'storm'
    if (on('dependent')) return 'dim'
    return 'calm'
  })

  const title = computed(() => steps[s.value]!.title)
</script>

<template>
  <div class="lev-stage">
    <svg
      class="lev-svg"
      :viewBox="`0 0 ${W} ${H}`"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      :aria-label="`The Leviathan: ${title}`"
    >
      <defs>
        <g id="lev-p">
          <circle cx="0" cy="-21" r="4.6" fill="currentColor" />
          <path
            d="M-6 0 V-9.5 Q-6 -15.5 0 -15.5 Q6 -15.5 6 -9.5 V0 Z"
            fill="currentColor"
          />
        </g>
        <linearGradient id="lev-sky-calm" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#18213b" />
          <stop offset="0.62" stop-color="#3b3446" />
          <stop offset="0.7" stop-color="#7b5340" />
        </linearGradient>
        <linearGradient id="lev-sky-dim" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#121219" />
          <stop offset="0.62" stop-color="#2a2027" />
          <stop offset="0.7" stop-color="#5a2d24" />
        </linearGradient>
        <linearGradient id="lev-sky-storm" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#0a0809" />
          <stop offset="0.55" stop-color="#2a0f0d" />
          <stop offset="0.7" stop-color="#8a2614" />
        </linearGradient>
        <linearGradient id="lev-sky-dawn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#1f3a6e" />
          <stop offset="0.45" stop-color="#5a7fb8" />
          <stop offset="0.7" stop-color="#f0c27a" />
        </linearGradient>
        <radialGradient id="lev-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="#fff2c4" stop-opacity="0.95" />
          <stop offset="0.4" stop-color="#ffd27a" stop-opacity="0.55" />
          <stop offset="1" stop-color="#ffb04a" stop-opacity="0" />
        </radialGradient>
        <radialGradient id="lev-fire" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="#ff5a2a" stop-opacity="0.55" />
          <stop offset="1" stop-color="#ff5a2a" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="lev-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#1d1915" />
          <stop offset="1" stop-color="#0d0b0a" />
        </linearGradient>
      </defs>

      <!-- ═════════ sky ═════════ -->
      <rect
        v-for="k in ['calm', 'dim', 'storm', 'dawn']"
        :key="k"
        class="sky"
        :class="{ on: sky === k }"
        x="0"
        y="0"
        :width="W"
        :height="H"
        :fill="`url(#lev-sky-${k})`"
      />
      <ellipse
        class="fire"
        :class="{ on: sky === 'storm' }"
        :cx="BASE.x"
        :cy="HORIZON"
        rx="560"
        ry="170"
        fill="url(#lev-fire)"
      />
      <circle
        class="sun"
        :class="{ on: dawn }"
        :cx="BASE.x"
        :cy="HORIZON"
        r="260"
        fill="url(#lev-sun)"
      />

      <!-- ═════════ the giant, rising behind the land ═════════ -->
      <g class="giant" :style="giantStyle">
        <!-- the crozier in the left fist, the sword in the right -->
        <g class="crozier">
          <line x1="-330" y1="-200" x2="-330" y2="-458" />
          <path
            d="M-330 -458 C -332 -506, -268 -510, -270 -468 C -271 -446, -294 -446, -297 -460"
          />
        </g>
        <g class="sword">
          <path d="M323 -350 L337 -350 L337 -470 L330 -494 L323 -470 Z" />
          <rect x="300" y="-356" width="60" height="9" rx="2" />
        </g>
        <path class="g-arm-edge" :d="armPath(-1)" />
        <path class="g-arm-edge" :d="armPath(1)" />
        <path class="g-arm" :d="armPath(-1)" />
        <path class="g-arm" :d="armPath(1)" />
        <path class="g-body" :d="torsoPath" />
        <rect class="g-body" x="-26" y="-352" width="52" height="20" />
        <circle class="g-body" cx="0" cy="-392" r="52" />
        <circle class="g-fist" :cx="-FIST.x" :cy="FIST.y" r="27" />
        <circle class="g-fist" :cx="FIST.x" :cy="FIST.y" r="27" />
        <g class="eyes" :class="{ on: between('priesthood', 'collapse') }">
          <ellipse cx="-19" cy="-398" rx="8" ry="3.4" />
          <ellipse cx="19" cy="-398" rx="8" ry="3.4" />
        </g>
      </g>

      <!-- ═════════ the land: hills in front of the giant, as in Hobbes ═════════ -->
      <path
        class="land"
        :d="`M0 ${HORIZON + 8} C 90 590, 230 600, 330 ${HORIZON + 2} L 670 ${HORIZON + 2} C 770 600, 910 590, ${W} ${HORIZON + 8} L ${W} ${H} L 0 ${H} Z`"
        fill="url(#lev-ground)"
      />

      <!-- ═════════ the Academy and the Media ═════════ -->
      <path
        class="tether"
        :class="{ on: tethered }"
        :d="tetherL"
        pathLength="1"
      />
      <path
        class="tether"
        :class="{ on: tethered }"
        :d="tetherR"
        pathLength="1"
      />
      <g
        class="inst"
        :class="{ captured, toppled: fallen }"
        :style="{
          transform: `translate(${ACADEMY.x}px, ${ACADEMY.y}px) rotate(${fallen ? -13 : 0}deg)`,
        }"
      >
        <g class="waves" :class="{ on: captured && !fallen }">
          <circle v-for="w in 3" :key="w" cx="0" cy="-60" r="90" />
        </g>
        <rect x="-56" y="-10" width="112" height="10" />
        <rect
          v-for="c in 4"
          :key="c"
          :x="-46 + (c - 1) * 26"
          y="-68"
          width="14"
          height="58"
        />
        <rect x="-54" y="-80" width="108" height="12" />
        <path d="M-60 -80 L0 -106 L60 -80 Z" />
        <text class="inst-label" x="0" y="34">THE ACADEMY</text>
      </g>
      <g
        class="inst"
        :class="{ captured, toppled: fallen }"
        :style="{
          transform: `translate(${MEDIA.x}px, ${MEDIA.y}px) rotate(${fallen ? 11 : 0}deg)`,
        }"
      >
        <g class="waves" :class="{ on: captured && !fallen }">
          <circle v-for="w in 3" :key="w" cx="0" cy="-140" r="90" />
        </g>
        <path
          class="mast"
          d="M-34 0 L0 -132 L34 0 M-25 -34 L25 -34 M-16 -70 L16 -70 M-9 -100 L9 -100 M-25 -34 L16 -70 M25 -34 L-16 -70 M-16 -70 L9 -100 M16 -70 L-9 -100"
        />
        <circle cx="0" cy="-140" r="9" />
        <text class="inst-label" x="0" y="34">THE MEDIA</text>
      </g>

      <!-- ═════════ the Beltway: the money that pools around the capital ═════════ -->
      <g class="beltway" :class="{ on: between('corrupts', 'collapse') }">
        <path class="flow" d="M250 700 C 290 610, 380 600, 432 566" />
        <path class="flow" d="M750 700 C 710 610, 620 600, 568 566" />
        <ellipse :cx="BASE.x" :cy="BASE.y + 2" rx="205" ry="24" />
        <text x="318" y="606">THE BELTWAY</text>
      </g>

      <!-- ═════════ strings: the dependent, tied to the giant's fists ═════════ -->
      <g class="strings" :class="{ on: between('dependent', 'collapse') }">
        <path
          v-for="pp in puppets"
          :key="pp.key"
          :d="pp.d"
          pathLength="1"
          :style="{ transitionDelay: `${pp.delay}s` }"
        />
      </g>

      <!-- ═════════ the debt (behind the people: when it falls, the fallen lie in front of it) ═════════ -->
      <g class="slab" :style="slabStyle">
        <rect x="-226" y="-118" width="452" height="118" rx="4" />
        <text class="slab-head" x="0" y="-84">THE DEBT</text>
        <text class="slab-num" x="0" y="-40">{{ debtText }}</text>
        <text class="slab-note" x="0" y="-14">
          Treasury, {{ debtDay }} · about ${{
            perSecond.toLocaleString('en-US')
          }}
          more every second
        </text>
      </g>

      <!-- ═════════ the people ═════════ -->
      <g class="people">
        <g
          v-for="p in people"
          :key="p.key"
          class="person"
          :style="personStyle(p)"
        >
          <use href="#lev-p" />
        </g>
      </g>

      <!-- the crown is drawn over the people: when the giant falls it lands on
           top of the pile, not behind the land -->
      <g class="crown" :style="crownStyle">
        <path
          d="M-58 0 L-58 -34 L-36 -16 L-18 -50 L0 -22 L18 -50 L36 -16 L58 -34 L58 0 Z"
        />
      </g>

      <!-- ═════════ the cradles ═════════ -->
      <g class="cradles" :class="{ on: between('cradles', 'import') || dawn }">
        <g
          v-for="c in cradles"
          :key="c.i"
          class="cradle"
          :class="{ empty: c.i >= born }"
          :style="{
            transform: `translate(${c.x}px, 874px) scale(0.66)`,
            transitionDelay: `${c.i * 0.04}s`,
          }"
        >
          <use href="#lev-p" />
        </g>
        <text class="cradle-note" :class="{ on: !dawn }" :x="BASE.x" y="912">
          21 children to replace a generation · 16 born
        </text>
      </g>

      <!-- ═════════ who pays: workers per retiree, then and now ═════════ -->
      <g class="inset" :class="{ on: at('whopays') }">
        <g v-for="row in inset" :key="row.label">
          <text class="inset-year" x="26" :y="row.y">{{ row.label }}</text>
          <g
            v-for="w in row.workers"
            :key="w"
            :style="{
              transform: `translate(${130 + (w - 1) * 15}px, ${row.y + 4}px) scale(0.82)`,
              opacity: w === row.workers ? row.last : 1,
            }"
            class="worker"
          >
            <use href="#lev-p" />
          </g>
          <text class="inset-arrow" :x="row.workers > 3 ? 378 : 190" :y="row.y">
            →
          </text>
          <g
            class="retiree"
            :style="{
              transform: `translate(${row.workers > 3 ? 414 : 226}px, ${row.y + 4}px) scale(0.82)`,
            }"
          >
            <use href="#lev-p" />
          </g>
        </g>
        <text class="inset-note" x="26" y="132">
          workers paying in for each retiree
        </text>
      </g>

      <!-- ═════════ newcomers ═════════ -->
      <text
        class="label import-note"
        :class="{ on: at('import') }"
        x="984"
        y="840"
      >
        ← 42 million more since 1970
      </text>

      <!-- ═════════ the chain: the giant put back in its place ═════════ -->
      <g class="chain" :class="{ on: dawn }">
        <ellipse :cx="BASE.x" cy="574" rx="138" ry="96" />
        <text :x="BASE.x" y="462">THE CONSTITUTION</text>
      </g>
    </svg>

    <!-- ═════════ after Gibbon ═════════ -->
    <div class="quote" :class="{ on: at('quote') }" aria-hidden="true">
      <blockquote>
        <span v-for="l in QUOTE.lines" :key="l">{{ l }}</span>
      </blockquote>
      <cite>– {{ QUOTE.cite }}</cite>
    </div>
  </div>
</template>

<style scoped>
  .lev-stage {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
    border-radius: 4px;
    background: #0d0b0a;
    box-shadow: 0 10px 50px rgba(0, 0, 0, 0.6);
  }
  .lev-svg {
    display: block;
    width: 100%;
    height: 100%;
    font-family: var(--font-ui);
    user-select: none;
  }
  /* every moving part is placed by a transform in the SVG's own units */
  .lev-svg g {
    transform-box: view-box;
    transform-origin: 0 0;
  }

  /* ── sky ── */
  .sky,
  .fire,
  .sun {
    opacity: 0;
    transition: opacity 1.6s ease;
  }
  .sky.on,
  .fire.on,
  .sun.on {
    opacity: 1;
  }
  .fire.on {
    animation: smoulder 4s ease-in-out infinite;
  }
  @keyframes smoulder {
    50% {
      opacity: 0.7;
    }
  }

  /* ── the giant ── */
  .g-body,
  .g-fist {
    fill: #2b0e0c;
    stroke: #7d2a21;
    stroke-width: 3;
  }
  .g-arm-edge {
    fill: none;
    stroke: #7d2a21;
    stroke-width: 68;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .g-arm {
    fill: none;
    stroke: #2b0e0c;
    stroke-width: 62;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .crozier line,
  .crozier path {
    fill: none;
    stroke: #c9a24a;
    stroke-width: 9;
    stroke-linecap: round;
  }
  .sword path,
  .sword rect {
    fill: #b9bfc8;
  }
  .sword rect {
    fill: #c9a24a;
  }
  .eyes ellipse {
    fill: #ff5a3c;
    opacity: 0;
    transition: opacity 1.2s ease;
  }
  .eyes.on ellipse {
    opacity: 1;
  }
  .crown path {
    fill: #d9b04a;
    stroke: #7a5a12;
    stroke-width: 3;
    stroke-linejoin: round;
  }

  /* ── the Academy and the Media ── */
  .inst {
    fill: #d8ccaa;
    transition:
      transform 1.4s cubic-bezier(0.55, 0, 0.9, 0.5) 0.4s,
      fill 1s ease;
  }
  .inst.captured {
    fill: #c0392b;
  }
  .inst.toppled {
    fill: #5a3d38;
  }
  .mast {
    fill: none;
    stroke: currentColor;
    color: #d8ccaa;
    stroke-width: 5;
    stroke-linejoin: round;
    transition: color 1s ease;
  }
  .inst.captured .mast {
    color: #c0392b;
  }
  .inst.toppled .mast {
    color: #5a3d38;
  }
  .inst-label {
    fill: #d8ccaa;
    font-size: 25px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-anchor: middle;
    transition: fill 1s ease;
  }
  .inst.captured .inst-label {
    fill: #ff8a78;
  }
  .waves circle {
    fill: none;
    stroke: #ff5a3c;
    stroke-width: 3;
    opacity: 0;
    transform-box: fill-box;
    transform-origin: center;
  }
  .waves.on circle {
    animation: broadcast 3.6s ease-out infinite;
  }
  .waves.on circle:nth-child(2) {
    animation-delay: 1.2s;
  }
  .waves.on circle:nth-child(3) {
    animation-delay: 2.4s;
  }
  @keyframes broadcast {
    0% {
      transform: scale(0.1);
      opacity: 0.85;
    }
    100% {
      transform: scale(2.2);
      opacity: 0;
    }
  }
  .tether {
    fill: none;
    stroke: #c0392b;
    stroke-width: 9;
    stroke-linecap: round;
    stroke-dasharray: 1;
    stroke-dashoffset: 1;
    transition: stroke-dashoffset 1.2s ease 0.3s;
  }
  .tether.on {
    stroke-dashoffset: 0;
  }

  /* ── the Beltway ── */
  .beltway {
    opacity: 0;
    transition: opacity 1s ease;
  }
  .beltway.on {
    opacity: 1;
  }
  .beltway ellipse {
    fill: none;
    stroke: #e8b84a;
    stroke-width: 6;
    filter: drop-shadow(0 0 8px rgba(232, 184, 74, 0.9));
  }
  .beltway text {
    fill: #e8b84a;
    font-size: 21px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-anchor: end;
  }
  .flow {
    fill: none;
    stroke: #e8b84a;
    stroke-width: 6;
    stroke-linecap: round;
    stroke-dasharray: 0.1 16;
    animation: flow 0.9s linear infinite;
  }
  @keyframes flow {
    to {
      stroke-dashoffset: -16.1;
    }
  }

  /* ── strings ── */
  .strings path {
    fill: none;
    stroke: rgba(240, 200, 170, 0.5);
    stroke-width: 1.6;
    stroke-dasharray: 1;
    stroke-dashoffset: 1;
    transition: stroke-dashoffset 1.4s ease;
  }
  .strings.on path {
    stroke-dashoffset: 0;
  }

  /* ── people ── */
  .person {
    will-change: transform;
  }

  /* ── cradles ── */
  .cradle {
    color: #f1e8cf;
    opacity: 0;
    transition:
      opacity 0.6s ease,
      color 0.6s ease;
  }
  .cradles.on .cradle {
    opacity: 1;
  }
  .cradle.empty {
    color: transparent;
  }
  .cradle.empty use {
    stroke: #ff6a52;
    stroke-width: 2.4;
    stroke-dasharray: 3 3;
  }
  .cradle-note {
    fill: #f1e8cf;
    font-size: 25px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-anchor: middle;
    opacity: 0;
    transition: opacity 0.6s ease;
  }
  .cradles.on .cradle-note.on {
    opacity: 1;
  }

  /* ── who pays ── */
  .inset {
    opacity: 0;
    transition: opacity 0.8s ease;
  }
  .inset.on {
    opacity: 1;
  }
  .inset-year {
    fill: #f1e8cf;
    font-size: 30px;
    font-weight: 700;
    letter-spacing: 0.06em;
  }
  .inset-arrow {
    fill: #bfb7a5;
    font-size: 30px;
  }
  .worker {
    color: #f1e8cf;
  }
  .retiree {
    color: #7aa8f0;
  }
  .inset-note {
    fill: #bfb7a5;
    font-size: 21px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  .label {
    fill: #f1e8cf;
    font-size: 26px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-anchor: end;
    opacity: 0;
    transition: opacity 0.8s ease;
  }
  .label.on {
    opacity: 1;
  }

  /* ── the debt ── */
  .slab rect {
    fill: #17110f;
    stroke: #c0392b;
    stroke-width: 4;
    filter: drop-shadow(0 8px 14px rgba(0, 0, 0, 0.7));
  }
  .slab text {
    text-anchor: middle;
  }
  .slab-head {
    fill: #ff8a78;
    font-size: 24px;
    font-weight: 700;
    letter-spacing: 0.36em;
  }
  .slab-num {
    fill: #fff;
    font-size: 42px;
    font-weight: 800;
    letter-spacing: 0.02em;
    font-variant-numeric: tabular-nums;
  }
  .slab-note {
    fill: #bfb7a5;
    font-size: 17px;
    letter-spacing: 0.06em;
  }

  /* ── the chain ── */
  .chain {
    opacity: 0;
    transition: opacity 1.4s ease 1.2s;
  }
  .chain.on {
    opacity: 1;
  }
  .chain ellipse {
    fill: none;
    stroke: #e8c25a;
    stroke-width: 9;
    stroke-dasharray: 22 10;
    filter: drop-shadow(0 0 6px rgba(255, 220, 140, 0.8));
  }
  .chain text {
    fill: #fff4d0;
    font-size: 27px;
    font-weight: 700;
    letter-spacing: 0.22em;
    text-anchor: middle;
  }

  /* ═════════ after Gibbon ═════════ */
  .quote {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 1.5rem;
    background: radial-gradient(
      ellipse 80% 70% at 50% 50%,
      rgba(8, 6, 6, 0.9),
      rgba(8, 6, 6, 0.72)
    );
    opacity: 0;
    transition: opacity 1s ease;
    pointer-events: none;
  }
  .quote.on {
    opacity: 1;
  }
  .quote blockquote {
    margin: 0;
    font-family: var(--font-display);
    font-size: clamp(1.3rem, min(3vw, 4.6vh), 2.6rem);
    line-height: 1.15;
    text-align: center;
    color: #f1e8cf;
  }
  .quote blockquote span {
    display: block;
  }
  .quote blockquote span:first-child {
    color: #ff8a78;
  }
  .quote cite {
    margin-top: 1rem;
    font-family: var(--font-ui);
    font-size: clamp(0.85rem, 1.6vh, 1.05rem);
    font-style: normal;
    font-weight: 700;
    letter-spacing: 0.24em;
    text-transform: uppercase;
    color: #bfb7a5;
  }

  @media (prefers-reduced-motion: reduce) {
    .person,
    .giant,
    .crown,
    .slab,
    .inst {
      transition-duration: 0.01s !important;
      transition-delay: 0s !important;
    }
    .fire.on,
    .waves.on circle,
    .flow {
      animation: none;
    }
  }
</style>
