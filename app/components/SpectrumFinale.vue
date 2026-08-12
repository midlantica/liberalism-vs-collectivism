<script setup lang="ts">
  /**
   * THE SPECTRUM — a scroll-driven animated finale.
   *
   * The stage is pinned (position: sticky) while a tall scroll track drives a
   * sequence of "beats". Every beat is a scene; heavier beats get longer
   * scroll spans (pregnant pauses) so the reader has time to read — and since
   * everything is keyed purely to scroll position, back-scrolling replays any
   * moment in reverse.
   *
   * The freedom axis + red base are ONE exported asset
   * (/freedom-vertical-with-base-red-spread.svg, 652×748). It is drawn twice
   * and clipped: the column (top 88.8%) rises on the `axis` beat, the red
   * base spread (bottom 11.2%) flares on the `fatten` beat. Same file, two
   * independently-timed layers, pixel-perfect registration.
   */

  interface Beat {
    id: string
    /** scroll-span weight — bigger = longer dwell */
    w: number
    kicker: string
    text: string
  }

  const beats: Beat[] = [
    {
      id: 'monarchy',
      w: 1.4,
      kicker: 'For five thousand years',
      text: 'Monarchy. Absolute rule was the gold standard — the system that "stood the test of time." One crown, total power. Everyone else: a subject.',
    },
    {
      id: 'spark',
      w: 1.2,
      kicker: '1776',
      text: 'Thirteen British colonies — steeped in the Enlightenment liberalism of Hobbes, Locke, and Montesquieu — do the unthinkable. They revolt.',
    },
    {
      id: 'axis',
      w: 1.3,
      kicker: 'A new axis of history',
      text: 'Straight up out of Monarchy, a new direction appears: FREEDOM. Rights come before rulers — and the state exists only to protect them.',
    },
    {
      id: 'rights',
      w: 1.6,
      kicker: 'The rights to be protected',
      text: 'Free speech. Free press. Free religion & conscience. Free petition. Free gathering. All subject to the rule of law and the common sense of voters. This is Liberalism.',
    },
    {
      id: 'republic',
      w: 1.3,
      kicker: 'A Republic…',
      text: '"…if you can keep it." A new nation founded on self-rule. A golden age for freedom — blue sky, a few clouds. They ended Monarchy.',
    },
    {
      id: 'slavery',
      w: 1.2,
      kicker: 'But not all were free',
      text: 'Slavery persisted. Not everyone received what the Constitution promised. That fight would come — and it would cost 600,000 lives.',
    },
    {
      id: 'franceload',
      w: 1.1,
      kicker: '1789 · France',
      text: "Most of the world is still in Monarchy. Then France, following in the American wake, revolts against the Sun King's absolutism. Liberté! Égalité! Fraternité!",
    },
    {
      id: 'franceflight',
      w: 2.0,
      kicker: 'The revolution cannon fires',
      text: 'France launches up and out of Monarchy… but it never built the restraints. It didn\'t dissolve absolute power — it transferred it, from the crown to "the Nation, entire and indivisible."',
    },
    {
      id: 'francefall',
      w: 1.3,
      kicker: 'Égalité over Liberté',
      text: 'Under Marx & Co., the dream drifts: state-run, not-so-free, socialism-lite. The ball bounces down the freedom axis — and rolls off to the Left.',
    },
    {
      id: 'fatten',
      w: 1.1,
      kicker: 'Government grows',
      text: 'And at the foot of the freedom axis, the base of state power spreads — wide, red, and heavy.',
    },
    {
      id: 'trueleft',
      w: 1.1,
      kicker: 'A second spectrum appears',
      text: 'The TRUE LEFT: international collectivism. Not "up" toward liberty — sideways, toward the total state.',
    },
    {
      id: 'trueright',
      w: 1.1,
      kicker: '…and its mirror',
      text: "The collectivist TRUE RIGHT: national collectivism. Two wings of the same big-government bird — both a stone's throw from 100% GOVT.",
    },
    {
      id: 'lefticons',
      w: 1.2,
      kicker: 'The Left wing lands',
      text: 'Socialism. Communism. The international collective — France, the USSR, Mao, the CCP. A hundred million dead in peacetime.',
    },
    {
      id: 'righticons',
      w: 1.2,
      kicker: 'The Right wing lands',
      text: 'Fascism. Nazism. The national collective — Italy, Germany. The Left calls everyone else "far right" — but this is the far right, and it\'s their neighbour, not ours.',
    },
    {
      id: 'tyranny',
      w: 1.3,
      kicker: '100% GOVT',
      text: 'Totalitarianism. Dictatorship. Tyranny. Every horizontal road leads here — the only escape is UP.',
    },
    {
      id: 'usspectrum',
      w: 1.4,
      kicker: 'The actual US political spectrum',
      text: "It isn't left vs. right. It's vertical: liberty at the top, tyranny at the bottom. Here's where the American factions actually sit.",
    },
    {
      id: 'usstart',
      w: 1.4,
      kicker: "America's marker",
      text: 'The United States starts here — Republic Liberalism. Small government, big individual, free market. Watch the flag.',
    },
    {
      id: 'industrial',
      w: 1.4,
      kicker: 'The Industrial Age',
      text: 'Freedom pays. Railroads, steel, invention — the freest large nation in history becomes the fastest-growing one.',
    },
    {
      id: 'gilded',
      w: 1.4,
      kicker: 'The Gilded Age',
      text: 'GDP explodes. GDP per capita explodes. A powerhouse of freedom — immigrants pour in from every monarchy on Earth.',
    },
    {
      id: 'progressive',
      w: 1.4,
      kicker: 'Then… the Progressive Era',
      text: 'A new idea creeps in from Europe: the state should engineer society. Watch the bottom of the chart.',
    },
    {
      id: 'incometax',
      w: 1.7,
      kicker: '1913 · The Income Tax',
      text: "It begins at the bottom, where the collectivist bar is. The federal government claims a permanent share of every American's labor — and the flag starts to sink.",
    },
    {
      id: 'fdr',
      w: 1.7,
      kicker: "1933 · FDR's New Deal",
      text: 'Alphabet agencies, price controls, cartels. The biggest peacetime expansion of government in American history. The mass at the bottom swells.',
    },
    {
      id: 'lbj',
      w: 1.7,
      kicker: "1965 · LBJ's Great Society",
      text: 'The welfare state goes permanent — over $22 trillion spent on the War on Poverty since 1964. Poverty won. The mass swells again.',
    },
    {
      id: 'edpause',
      w: 1.2,
      kicker: '1979',
      text: 'Washington decides education needs a federal department…',
    },
    {
      id: 'edsplat',
      w: 1.7,
      kicker: 'Dept. of Education',
      text: '$10 billion a year at birth — roughly $80 billion now. Test scores: flat for 45 years. And still it grows.',
    },
    {
      id: 'debt20',
      w: 1.6,
      kicker: '2017',
      text: '$20 trillion in national debt. Borrowed against your children.',
    },
    {
      id: 'debt23',
      w: 1.6,
      kicker: '2019',
      text: '$23 trillion. The separate messes are no longer separate — they are merging into one body.',
    },
    {
      id: 'debt30',
      w: 1.7,
      kicker: '2022',
      text: '$30+ trillion. More than the entire economy produces in a year. It has mass now. It has weight. It has appetite.',
    },
    {
      id: 'monster',
      w: 1.7,
      kicker: 'The thing they built',
      text: 'Every program, every trillion, fused into one mass at the foot of the chart. It consumes a fifth of everything America makes — and what it is really taking is your freedom.',
    },
    {
      id: 'roar',
      w: 1.4,
      kicker: 'And it has momentum',
      text: 'Nobody voted for this weight, and no single election can lift it. It has a steam-train momentum of its own — dragging the flag down the freedom axis year after year.',
    },
    {
      id: 'climb',
      w: 1.8,
      kicker: 'The top of the axis still glows',
      text: "This slide is not gravity. It's policy — and policy can be reversed. Smaller government, freer people. We need to climb back up.",
    },
  ]

  /**
   * The head speaks BEFORE the chart moves. Each beat carries a short cue that
   * says, in plain words, what the animation underneath is about to do — so the
   * reader knows where to look before it happens rather than after.
   */
  const cues: Record<string, string> = {
    monarchy: 'the crown lights up at the foot of the chart',
    spark: 'the Liberalism card opens — this is the idea that does it',
    axis: 'now the freedom axis rises straight up out of Monarchy',
    rights:
      'read the card: these are the rights the new axis exists to protect',
    republic: 'the flags of the new Republic run up',
    slavery: 'the flags go grey',
    franceload: 'France loads itself into the cannon',
    franceflight: 'watch the ball fly — and watch where it lands',
    francefall: 'it bounces down and rolls off to the Left',
    fatten: 'the red base spreads out along the floor',
    trueleft: 'an arrow drives out to the left',
    trueright: 'and its mirror drives out to the right',
    lefticons: 'the far-left camp lands in the left corner',
    righticons: 'the far-right camp lands in the right corner',
    tyranny:
      'the line under the bar names where both roads end — and the card tucks away',
    usspectrum: 'the American parties take their places beside the axis',
    usstart: 'the flag pins itself near the top of the axis',
    industrial: 'the growth line starts climbing',
    gilded: 'the growth line goes vertical',
    progressive: 'the first brick is laid at the foot of the axis',
    incometax: 'two more bricks — and the flag starts to sink',
    fdr: 'ten bricks in one course, the wall starts to rise',
    lbj: 'six more, and the wall is over the flag',
    edpause: 'wait for it',
    edsplat: 'five more bricks, course on course',
    debt20: 'two more — the wall reaches the base of the axis',
    debt23: 'the last brick goes in',
    debt30: 'every brick, priced — read the wall',
    monster: 'the whole wall sets into one body',
    roar: 'the chart itself starts to shake',
    climb: 'the top of the axis lights up again',
  }

  const idx: Record<string, number> = {}

  beats.forEach((b, i) => (idx[b.id] = i))
  const totalW = beats.reduce((s, b) => s + b.w, 0)

  /** cumulative weight fraction at the START of each beat */
  const cum: number[] = []
  {
    let run = 0
    for (const b of beats) {
      cum.push(run / totalW)
      run += b.w
    }
  }

  const beat = ref(0)
  const t = ref(0) // progress 0–1 within the current beat
  const trackEl = ref<HTMLElement | null>(null)

  /**
   * The head speaks first. The chart is gated on a beat that LAGS the caption by
   * the first third of every scroll span — so the reader gets the line, and its
   * cue, and only then does the thing it describes happen underneath.
   */
  const LEAD = 0.34
  const vbeat = computed(() => (t.value < LEAD ? beat.value - 1 : beat.value))

  function on(id: string): boolean {
    return vbeat.value >= idx[id]!
  }
  function at(id: string): boolean {
    return vbeat.value === idx[id]!
  }

  let ticking = false
  function onScroll() {
    if (ticking) return
    ticking = true
    requestAnimationFrame(() => {
      ticking = false
      const el = trackEl.value
      if (!el) return
      const rect = el.getBoundingClientRect()
      const span = rect.height - window.innerHeight
      if (span <= 0) return
      const p = Math.min(1, Math.max(0, -rect.top / span))
      // map progress → beat + local t
      let bi = beats.length - 1
      for (let i = beats.length - 1; i >= 0; i--) {
        if (p >= cum[i]!) {
          bi = i
          break
        }
      }
      const bw = beats[bi]!.w / totalW
      beat.value = bi
      t.value = bw > 0 ? Math.min(1, (p - cum[bi]!) / bw) : 1
    })
  }

  onMounted(() => {
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    onScroll()
  })
  onUnmounted(() => {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
  })

  /* ── the French cannonball ─────────────────────────────────────────────── */
  interface BallKey {
    t: number
    x: number
    y: number
  }
  const BALL_PATH: BallKey[] = [
    { t: 0.0, x: 50, y: 80 }, // in the cannon, on the crown
    { t: 0.16, x: 48.5, y: 52 }, // rocketing up
    { t: 0.34, x: 46.5, y: 27 }, // apex — just shy of Republic Liberalism
    { t: 0.4, x: 46, y: 27.5 }, // hang time
    { t: 0.54, x: 42, y: 58 }, // falling
    { t: 0.62, x: 40, y: 75 }, // first floor hit
    { t: 0.72, x: 35.5, y: 56 }, // bounce 1 apex
    { t: 0.8, x: 32, y: 75 }, // down
    { t: 0.87, x: 29, y: 65 }, // bounce 2
    { t: 0.93, x: 26, y: 77 }, // down
    { t: 1.0, x: 22, y: 78 }, // rolling left…
  ]

  function ballAt(tt: number): { x: number; y: number } {
    for (let i = 1; i < BALL_PATH.length; i++) {
      const a = BALL_PATH[i - 1]!
      const b = BALL_PATH[i]!
      if (tt <= b.t) {
        const f = (tt - a.t) / (b.t - a.t || 1)
        return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f }
      }
    }
    const last = BALL_PATH[BALL_PATH.length - 1]!
    return { x: last.x, y: last.y }
  }

  const ball = computed(() => {
    const flightIdx = idx.franceflight!
    if (beat.value < idx.franceload!) return null
    if (beat.value === idx.franceload!) {
      return { x: 50, y: 80, rot: 0, face: '😄', flying: false }
    }
    if (beat.value === flightIdx) {
      const p = ballAt(t.value)
      const face = t.value < 0.42 ? '😄' : t.value < 0.62 ? '😬' : '😟'
      return { x: p.x, y: p.y, rot: t.value * 540, face, flying: true }
    }
    // after the flight: rolled off to the left, deflated — and parked directly
    // ABOVE the SOCIALISM column it turns into, so France, its name and the
    // far-left camp read as one vertical stack down the left edge
    return { x: 5, y: 51, rot: 660, face: '🙁', flying: false }
  })

  const ballStyle = computed(() => {
    if (!ball.value) return {}
    return {
      left: `${ball.value.x}%`,
      top: `${ball.value.y}%`,
      transform: `translate(-50%, -50%) rotate(${ball.value.rot}deg)`,
    }
  })

  /* ── the US flag pin's altitude on the freedom axis ────────────────────── */
  /* the axis column now tops out at ~26.4% and foots at 81.6%, so the flag
   rides that shorter run: high and free at the start, hauled down into the
   splat mass at the end. */
  const US_LEVELS: Array<[string, number]> = [
    ['usstart', 30],
    ['industrial', 28.5],
    ['gilded', 27.5],
    ['progressive', 30],
    ['incometax', 35],
    ['fdr', 40],
    ['lbj', 45],
    ['edsplat', 50],
    ['debt20', 54],
    ['debt23', 58],
    ['debt30', 62],
    ['monster', 66],
    ['roar', 70],
  ]
  const usPinTop = computed(() => {
    let top = 28
    for (const [id, level] of US_LEVELS) {
      if (vbeat.value >= idx[id]!) top = level
    }
    return `${top}%`
  })

  /* ── the date scale, ON the freedom bar ────────────────────────────────── */
  /**
   * The dates are set white down the middle of the freedom column itself, and
   * they use the WHOLE of its height: 1776 at the head of the shaft, right
   * under the arrowhead, 2026 at its foot where the red base takes over — in
   * even fifty-year steps. Even steps matter: a scale that stretches where
   * the story is busy is not a scale, and the reader has to be able to take
   * the spacing at face value.
   *
   * Each tick only carries its FRACTION of that run; the two ends live in CSS
   * (--scale-top / --scale-bottom), because the head of the run has to duck
   * under the axis labels on a short viewport and sit right on the shaft's
   * head on a tall one — and only CSS knows how tall the viewport is.
   */
  const SCALE_FIRST = 1776
  const SCALE_LAST = 2026
  const SCALE_STEP = 50

  const yearTicks = (() => {
    const span = SCALE_LAST - SCALE_FIRST
    const out: Array<{ year: number; f: number }> = []
    for (let y = SCALE_FIRST; y <= SCALE_LAST; y += SCALE_STEP) {
      out.push({ year: y, f: (y - SCALE_FIRST) / span })
    }
    return out
  })()

  /* ── the wall ──────────────────────────────────────────────────────────── */
  /**
   * The splats are gone — big red blobs could neither be read nor be fitted.
   * What the state actually built is a WALL, and every program is a brick in
   * it: name, year, annual cost, all legible. The courses lay bottom-up
   * (flex-wrap: wrap-reverse) out of the collectivist bar, and each brick is
   * only as wide as its own text, so they fit loosely — a real bond, not a
   * grid. Another brick in the wall, every one of them priced.
   */
  const PROGRAMS = [
    {
      year: 1906,
      abbr: 'FDA',
      name: 'Pure Food and Drug Act / FDA',
      cost: '~$7B',
      beat: 'progressive',
    },
    {
      year: 1913,
      abbr: 'Fed',
      name: 'Federal Reserve System',
      cost: 'self-funded',
      beat: 'incometax',
    },
    {
      year: 1914,
      abbr: 'FTC',
      name: 'Federal Trade Commission',
      cost: '~$400M',
      beat: 'incometax',
    },
    {
      year: 1933,
      abbr: 'TVA',
      name: 'Tennessee Valley Authority',
      cost: 'self-funded',
      beat: 'fdr',
    },
    {
      year: 1933,
      abbr: 'FDIC',
      name: 'Federal Deposit Insurance Corporation',
      cost: 'premium-funded',
      beat: 'fdr',
    },
    {
      year: 1934,
      abbr: 'SEC',
      name: 'Securities and Exchange Commission',
      cost: '~$2.4B',
      beat: 'fdr',
    },
    {
      year: 1934,
      abbr: 'FCC',
      name: 'Federal Communications Commission',
      cost: '~$400M',
      beat: 'fdr',
    },
    {
      year: 1934,
      abbr: 'FHA',
      name: 'Federal Housing Administration',
      cost: 'part of HUD',
      beat: 'fdr',
    },
    {
      year: 1935,
      abbr: 'SSA',
      name: 'Social Security (OASDI)',
      cost: '~$1.58T',
      beat: 'fdr',
    },
    {
      year: 1935,
      abbr: 'UI',
      name: 'Unemployment Insurance',
      cost: 'tens of $B',
      beat: 'fdr',
    },
    {
      year: 1935,
      abbr: 'NLRB',
      name: 'National Labor Relations Board',
      cost: '~$300M',
      beat: 'fdr',
    },
    {
      year: 1938,
      abbr: 'FLSA',
      name: 'Fair Labor Standards Act',
      cost: 'regulatory',
      beat: 'fdr',
    },
    {
      year: 1944,
      abbr: 'GI Bill',
      name: "Servicemen's Readjustment Act (GI Bill)",
      cost: 'via the VA',
      beat: 'fdr',
    },
    {
      year: 1964,
      abbr: 'SNAP',
      name: 'Food Stamp Act / SNAP',
      cost: '~$106B',
      beat: 'lbj',
    },
    {
      year: 1965,
      abbr: 'Medicare',
      name: 'Medicare',
      cost: '~$997B',
      beat: 'lbj',
    },
    {
      year: 1965,
      abbr: 'Medicaid',
      name: 'Medicaid (federal share)',
      cost: '~$668B',
      beat: 'lbj',
    },
    {
      year: 1965,
      abbr: 'ESEA',
      name: 'Elementary and Secondary Education Act',
      cost: 'part of ED',
      beat: 'lbj',
    },
    {
      year: 1965,
      abbr: 'HUD',
      name: 'Department of Housing and Urban Development',
      cost: '~$60B+',
      beat: 'lbj',
    },
    {
      year: 1965,
      abbr: 'Head Start',
      name: 'Head Start',
      cost: '~$12B',
      beat: 'lbj',
    },
    {
      year: 1970,
      abbr: 'EPA',
      name: 'Environmental Protection Agency',
      cost: '~$10B',
      beat: 'edsplat',
    },
    {
      year: 1974,
      abbr: 'SSI',
      name: 'Supplemental Security Income',
      cost: '~$67B',
      beat: 'edsplat',
    },
    {
      year: 1975,
      abbr: 'EITC',
      name: 'Earned Income Tax Credit',
      cost: '~$65B',
      beat: 'edsplat',
    },
    {
      year: 1977,
      abbr: 'DOE',
      name: 'Department of Energy',
      cost: '~$45B',
      beat: 'edsplat',
    },
    {
      year: 1979,
      abbr: 'ED',
      name: 'Department of Education',
      cost: '~$80B+',
      beat: 'edsplat',
    },
    {
      year: 1997,
      abbr: 'CHIP',
      name: "Children's Health Insurance Program",
      cost: '~$18B',
      beat: 'debt20',
    },
    {
      year: 2002,
      abbr: 'DHS',
      name: 'Department of Homeland Security',
      cost: '~$60B+',
      beat: 'debt20',
    },
    {
      year: 2010,
      abbr: 'ACA',
      name: 'Affordable Care Act subsidies',
      cost: '~$120B',
      beat: 'debt23',
    },
  ]

  /** each brick also carries its place within its own course, for the stagger */
  const bricks = (() => {
    const laid: Record<string, number> = {}
    return PROGRAMS.map((p) => {
      const n = (laid[p.beat] = (laid[p.beat] ?? -1) + 1)
      return { ...p, n }
    })
  })()

  /* ── the Liberalism card ───────────────────────────────────────────────────
   * Straight off the Figma board, as two exported artboards:
   *   /Liberalism-card-closed.svg  249×115  — the head and the shut drawer
   *   /Liberalism-card-open.svg    248×281  — the whole bill of rights
   * Nothing here is rebuilt in HTML: the card IS the design. The two are
   * stacked, top-aligned, and cross-faded, and the wrapper's height animates
   * between the two aspect ratios so the head stays put and the body grows
   * downward — which is how a drawer opens.
   */

  /**
   * Timing: the card OPENS on 1776, one beat before the freedom axis rises —
   * because it was Liberalism that made the axis possible, and the reader has
   * to have read the idea before they watch it built. It stays open all the
   * way through the founding and the collectivist detour, then tucks itself
   * shut on the tyranny beat, clearing the deck just before the American
   * parties take their places.
   *
   * null = follow the story; true/false = the reader has taken over.
   */
  const rightsOverride = ref<boolean | null>(null)
  const rightsShow = computed(() => on('spark'))
  const rightsOpen = computed(
    () => rightsOverride.value ?? (on('spark') && !on('tyranny'))
  )

  function toggleRights() {
    rightsOverride.value = !rightsOpen.value
  }

  /* ── the US party ladder ───────────────────────────────────────────────── */
  /* The ladder stands to the LEFT of the freedom bar now, not on it — the bar
   itself is left clear for the American flag to slide down. Each name is set
   centred *under* its own symbol, so every rung needs room beneath it.
   The Founders ride up, the Democrats ride down, and the RINOs sit exactly
   halfway between the two parties they are the blend of. */
  /**
   * The rungs are hung off the SAME scale as the dates (--scale-top /
   * --scale-bottom), by a fraction of it — so the ladder always registers
   * against the bar it is measured on, at any viewport height, and the top
   * rung lands dead on 1776, where the Founders belong. The fractions step
   * evenly, and the last one stops short of the wall's top course.
   */
  const ladder = [
    /* the Founders rung is the paired Betsy Ross + Gadsden export, so it is
     twice as wide as a party symbol and needs its own width */
    { img: '/us-founders-flags.svg', lines: ['US FOUNDERS'], f: 0, wide: true },
    {
      img: '/republican-elephant.svg',
      lines: ['REPUBLICANS,', 'CONSERVATIVES'],
      f: 0.23,
    },
    { img: '/uniparty-symbol.svg', lines: ['UNIPARTY', 'RINOs'], f: 0.45 },
    {
      img: '/democrat-donkey.svg',
      lines: ['DEMOCRATS,', 'PROGRESSIVES'],
      f: 0.68,
    },
  ]

  /* ── collectivist camps: ideology + the flags that flew it ─────────────── */
  interface Ideology {
    symbol: string
    label: string
    flags: string[]
  }
  const leftCamp: Ideology[] = [
    {
      symbol: '/socialist-symbol.svg',
      label: 'SOCIALISM',
      flags: ['/france-flag.svg', '/eu-flag-square.svg'],
    },
    {
      symbol: '/communst-symbol.svg',
      label: 'COMMUNISM',
      flags: ['/russia-flag.svg', '/mao-flag.png', '/ccp-flag.png'],
    },
  ]
  const rightCamp: Ideology[] = [
    {
      symbol: '/nazi-symbol.svg',
      label: 'NAZISM',
      flags: ['/german-flag.svg'],
    },
    {
      symbol: '/fascist-symbol.svg',
      label: 'FASCISM',
      flags: ['/italy-flag.svg'],
    },
  ]

  const cap = computed(() => beats[beat.value]!)
  /** the line that says what is about to happen underneath */
  const capCue = computed(() => cues[cap.value.id] ?? '')

  const trackStyle = { height: `${Math.round(totalW * 55 + 100)}vh` }
</script>

<template>
  <section
    id="spectrum"
    ref="trackEl"
    class="finale"
    data-era="spectrum"
    :style="trackStyle"
  >
    <div class="stage" :class="{ quaking: on('roar') && !on('climb') }">
      <!-- ═════════ atmosphere layers ═════════ -->
      <div
        class="sky sky-day"
        :class="{ show: on('axis') && !on('progressive') }"
      />
      <div
        class="sky sky-dusk"
        :class="{ show: on('progressive') && !on('monster') }"
      />
      <div
        class="sky sky-doom"
        :class="{ show: on('monster') && !on('climb') }"
      />
      <div class="sky sky-dawn" :class="{ show: on('climb') }" />

      <!-- a real sky across the top third, dissolving into the white page -->
      <div
        class="skyart"
        :class="{ show: on('axis') && !on('monster') }"
        aria-hidden="true"
      />

      <!-- and the fire that eats the bottom fifth once tyranny is named -->
      <div
        class="fireart"
        :class="{ raging: on('tyranny') }"
        aria-hidden="true"
      />

      <!-- ═════════ the chart ═════════ -->
      <div class="chart">
        <!-- the collectivist spectrum bar: spreads out of the crown, left and right -->
        <img
          class="spreadbar"
          :class="{ half: on('trueleft') }"
          src="/arrow-bar-bottom.svg"
          alt=""
          aria-hidden="true"
        />
        <div class="govbar-label" :class="{ show: on('trueleft') }">
          100% GOVT
        </div>

        <!-- horizontal collectivist arrows -->
        <div class="harrow harrow-left" :class="{ show: on('trueleft') }">
          <span class="harrow-text">TRUE LEFT</span>
        </div>
        <div class="harrow harrow-right" :class="{ show: on('trueright') }">
          <span class="harrow-text">TRUE RIGHT</span>
        </div>

        <!-- collectivist camps, pinned in the corners like the original chart -->
        <div class="camp camp-left" :class="{ show: on('lefticons') }">
          <span class="camp-label"
            ><span>FAR LEFT</span><span>NOT LIBERALS!</span
            ><span class="camp-sub">Internationalism</span></span
          >
          <div class="ideo-row">
            <div v-for="i in leftCamp" :key="i.label" class="ideo">
              <span class="ideo-badge">
                <img class="ideo-symbol" :src="i.symbol" alt="" />
                <span class="ideo-flags">
                  <img
                    v-for="f in i.flags"
                    :key="f"
                    class="ideo-flag"
                    :src="f"
                    alt=""
                  />
                </span>
              </span>
              <span class="ideo-label">{{ i.label }}</span>
            </div>
          </div>
        </div>
        <div class="camp camp-right" :class="{ show: on('righticons') }">
          <span class="camp-label"
            ><span>FAR RIGHT</span><span>NOT LIBERALS!</span
            ><span class="camp-sub">Nationalism</span></span
          >
          <div class="ideo-row">
            <div v-for="i in rightCamp" :key="i.label" class="ideo">
              <span class="ideo-badge">
                <img class="ideo-symbol" :src="i.symbol" alt="" />
                <span class="ideo-flags">
                  <img
                    v-for="f in i.flags"
                    :key="f"
                    class="ideo-flag"
                    :src="f"
                    alt=""
                  />
                </span>
              </span>
              <span class="ideo-label">{{ i.label }}</span>
            </div>
          </div>
        </div>

        <!-- the EU sits with the Democrats, as on the original chart -->
        <img
          class="eupin"
          :class="{ show: on('lefticons') }"
          src="/eu-flag-square.svg"
          alt="EU"
        />

        <!-- tyranny banner -->
        <div class="tyranny" :class="{ show: on('tyranny') }">
          TOTALITARIANISM / DICTATORSHIP / TYRANNY
        </div>

        <!-- the crown: Monarchy -->
        <div
          class="crown"
          :class="{ show: on('monarchy'), sparked: at('spark') }"
        >
          <img class="crown-img" src="/monarchy-symbol.svg" alt="Monarchy" />
          <span class="crown-label">MONARCHY</span>
          <span class="fuse" aria-hidden="true">🔥</span>
        </div>

        <!-- ══ the freedom axis + its red base: ONE asset, two clipped layers ══ -->
        <img
          class="axisimg axis-base"
          :class="{ show: on('fatten') }"
          src="/freedom-vertical-with-base-red-spread.svg"
          alt=""
          aria-hidden="true"
        />
        <img
          class="axisimg axis-col"
          :class="{ up: on('axis') }"
          src="/freedom-vertical-with-base-red-spread.svg"
          alt=""
          aria-hidden="true"
        />

        <!-- the axis head reads top-down as the eye climbs: the destination
             first, then the measure. FREEDOM / LIBERTY crowns the arrow, and
             the 0% GOVT bubble sits on the arrowhead beneath it — which
             leaves the shaft itself completely clear for the date scale. -->
        <div class="axis-top" :class="{ show: on('axis') }">
          <span class="axis-freedom">FREEDOM / LIBERTY</span>
          <span class="axis-zero"
            >0% GOVT<img
              class="zero-star"
              src="/libertarian-porcupine.svg"
              alt="Libertarians"
          /></span>
        </div>

        <!-- ══ the date scale: set white down the middle of the freedom bar ══ -->
        <div
          class="yearscale"
          :class="{ show: on('usstart') }"
          aria-hidden="true"
        >
          <div
            v-for="(tk, i) in yearTicks"
            :key="tk.year"
            class="ytick"
            :style="{
              '--f': tk.f,
              transitionDelay: on('usstart') ? `${i * 0.07}s` : '0s',
            }"
          >
            <span class="ytick-rule" />
            <span class="ytick-year">{{ tk.year }}</span>
            <span class="ytick-rule" />
          </div>
        </div>

        <!-- the Liberalism card, straight off the Figma board: two artboards
             stacked and cross-faded, the wrapper growing downward as it opens -->
        <button
          class="rights"
          :class="{ show: rightsShow, open: rightsOpen }"
          :aria-expanded="rightsOpen"
          :aria-label="
            rightsOpen
              ? 'Tuck away the Liberalism card'
              : 'Open the full Liberalism card'
          "
          @click="toggleRights"
        >
          <img
            class="rights-art art-closed"
            src="/Liberalism-card-closed.svg"
            alt=""
            aria-hidden="true"
          />
          <img
            class="rights-art art-open"
            src="/Liberalism-card-open.svg"
            alt="Liberalism — small government, big individual and free market: free speech, free press, free religion and conscience, free petition, free gathering, all subject to the rule of law and the common sense of voters, plus free markets and free enterprise."
          />
        </button>

        <!-- the new Republic's flags -->
        <div
          class="flags"
          :class="{
            show: on('republic') && !on('usspectrum'),
            sober: at('slavery'),
          }"
        >
          <div class="flag-row">
            <img
              class="flag-img"
              src="/betsy-ross-US-flag.svg"
              alt="Betsy Ross flag"
            />
            <img class="flag-img" src="/gadsden-flag.png" alt="Gadsden flag" />
          </div>
          <span class="flags-note">"…if you can keep it"</span>
        </div>

        <!-- slavery sober note -->
        <div class="sober-note" :class="{ show: at('slavery') }">
          but slavery persisted — not all were free
        </div>

        <!-- the French cannonball -->
        <div
          v-if="ball"
          class="ball"
          :class="{ gliding: !ball.flying }"
          :style="ballStyle"
        >
          <img class="ball-img" src="/france-flag.svg" alt="" />
          <span
            class="ball-face"
            :style="{ transform: `rotate(${-ball.rot}deg)` }"
            >{{ ball.face }}</span
          >
        </div>
        <div class="ball-label" :class="{ show: on('francefall') }">
          🇫🇷 FRANCE · "socialism-lite"
        </div>

        <!-- US party ladder -->
        <div class="ladder" :class="{ show: on('usspectrum') }">
          <div
            v-for="(item, i) in ladder"
            :key="item.img"
            class="ladder-item"
            :style="{
              '--f': item.f,
              transitionDelay: on('usspectrum') ? `${i * 0.18}s` : '0s',
            }"
          >
            <img
              class="ladder-img"
              :class="{ wide: item.wide }"
              :src="item.img"
              alt=""
            />
            <span class="ladder-label">
              <span v-for="l in item.lines" :key="l" class="ladder-line">{{
                l
              }}</span>
            </span>
          </div>
        </div>

        <!-- GDP sparkline (Industrial / Gilded age) -->
        <svg
          class="gdp"
          :class="{ show: on('industrial') && !on('incometax') }"
          viewBox="0 0 120 60"
          aria-hidden="true"
        >
          <polyline
            class="gdp-line"
            points="0,55 20,52 40,46 60,36 80,22 100,10 118,3"
            fill="none"
            stroke="#1e7a44"
            stroke-width="3"
            stroke-linecap="round"
            pathLength="1"
          />
        </svg>
        <div
          class="gdp-label"
          :class="{ show: on('gilded') && !on('incometax') }"
        >
          GDP ↑ · GDP per capita ↑↑
        </div>

        <!-- ══ the wall: every program a brick, courses laid bottom-up ══ -->
        <div class="wall" :class="{ set: on('monster') }">
          <div
            v-for="b in bricks"
            :key="b.abbr"
            class="brick"
            :class="{ laid: on(b.beat) }"
            :title="`${b.name} (${b.year}) — ${b.cost}`"
            :style="{ transitionDelay: on(b.beat) ? `${b.n * 0.07}s` : '0s' }"
          >
            <span class="brick-head">
              <i class="brick-year">{{ b.year }}</i> {{ b.abbr }}
            </span>
            <span class="brick-cost">{{ b.cost }}</span>
          </div>
        </div>

        <!-- ══ the weight of the thing they built ══ -->
        <div
          class="dread"
          :class="{ show: on('monster') && !on('climb') }"
          aria-hidden="true"
        />

        <!-- the US flag pin, dragged down the axis -->
        <div
          class="uspin"
          :class="{
            show: on('usstart'),
            dragging: on('incometax'),
            hauled: on('roar'),
          }"
          :style="{ top: usPinTop }"
        >
          <span class="uspin-trail" />
          <img class="uspin-flag" src="/usa-flag.svg" alt="United States" />
        </div>

        <!-- climb-back glow -->
        <div
          class="climb-glow"
          :class="{ show: on('climb') }"
          aria-hidden="true"
        />
        <div class="climb-note" :class="{ show: on('climb') }">
          ⬆ the way back is up
        </div>
      </div>

      <!-- ═════════ the beat head (the era head, set smaller) ═════════ -->
      <div class="caption-zone">
        <Transition name="cap" mode="out-in">
          <div :key="beat" class="caption">
            <div class="cap-kicker">{{ cap.kicker }}</div>
            <div class="cap-rule" />
            <p class="cap-text">{{ cap.text }}</p>
            <p v-if="capCue" class="cap-cue">▼ {{ capCue }}</p>
          </div>
        </Transition>
      </div>

      <!-- beat progress -->
      <div class="beatbar" aria-hidden="true">
        <div
          class="beatbar-fill"
          :style="{ width: `${((beat + t) / beats.length) * 100}%` }"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
  /* ═════════ track + stage ═════════ */
  .finale {
    position: relative;
    background: #fff;
  }
  /* the chart is drawn on white, as the original infographic is — the mood of
   each act is carried by a faint wash over that white, never by darkness */
  .stage {
    position: sticky;
    top: 0;
    height: 100vh;
    overflow: hidden;
    background:
      radial-gradient(
        ellipse 100% 45% at 50% 108%,
        rgba(200, 60, 40, 0.12),
        transparent 70%
      ),
      #fff;
  }
  /* heavy, slow — footsteps, not comedy */
  .stage.quaking {
    animation: quake 3.4s ease-in-out infinite;
  }
  @keyframes quake {
    0%,
    100% {
      transform: translate(0, 0);
    }
    46% {
      transform: translate(-2px, 1px);
    }
    50% {
      transform: translate(2px, -1px);
    }
    54% {
      transform: translate(-1px, 1px);
    }
  }

  /* ═════════ atmosphere ═════════ */
  .sky {
    position: absolute;
    inset: 0;
    opacity: 0;
    transition: opacity 1.4s ease;
    pointer-events: none;
  }
  .sky.show {
    opacity: 1;
  }
  /* the golden age: a clear, bright morning */
  .sky-day {
    background: linear-gradient(180deg, #e6eefb 0%, #f2f7fd 55%, #fff 100%);
  }
  /* the Progressive era: the light goes warm and a little uneasy */
  .sky-dusk {
    background: linear-gradient(180deg, #fbf0e6 0%, #fdf4ef 55%, #fff 100%);
  }
  /* the thing they built: the whole page flushes red */
  .sky-doom {
    background: linear-gradient(180deg, #fdeceb 0%, #fadfdb 60%, #f5cec9 100%);
  }
  /* the way back up: cool, clean first light */
  .sky-dawn {
    background: linear-gradient(180deg, #e4eefc 0%, #f0f6ff 50%, #fff 100%);
  }

  /* A real sky, not emoji: a painted, layered SVG covering the top third and
   dissolving into the white page at its own halfway mark, so there is never
   a visible seam between the artwork and the ground the chart is drawn on. */
  .skyart {
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    height: 38%;
    background: url('/sky-blue.svg') center top / cover no-repeat;
    opacity: 0;
    transition: opacity 1.6s ease;
    pointer-events: none;
    z-index: 1;
  }
  .skyart.show {
    opacity: 1;
  }

  /* and its opposite number: the bottom fifth of the frame burning, faint from
   the start and roaring once tyranny has been named */
  .fireart {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 20%;
    background: url('/fire-bottom.svg') center bottom / cover no-repeat;
    opacity: 0.42;
    transition: opacity 1.2s ease;
    pointer-events: none;
    z-index: 1;
  }
  .fireart.raging {
    opacity: 1;
    animation: flicker 2.2s ease-in-out infinite;
  }
  @keyframes flicker {
    0%,
    100% {
      filter: brightness(1);
    }
    50% {
      filter: brightness(1.45);
    }
  }

  /* ═════════ chart ═════════ */
  .chart {
    position: absolute;
    inset: 0;
    font-family: var(--font-ui);
    /* the line the axis head hangs from — shared by the 0% GOVT group and the
     Liberalism card, and used as the floor the date scale has to clear on a
     viewport too short to fit the head above the shaft */
    --axis-head-top: max(20%, 13rem);
    /* ── the shaft's own run ────────────────────────────────────────────────
     The two ends of the freedom bar, and the ONE scale everything measured
     against it hangs from: the dates AND the party ladder. The asset is
     55vh tall with its foot at 18.4%, and the column layer clips the bottom
     11.2% of it — so the visible shaft runs 26.6% → 75.4%. 1776 sits just
     under the arrowhead's shoulders, 2026 at the last of the shaft the eye
     can still see before the wall's top course covers it.
     The max() only bites on a viewport too short to fit the axis head above
     the shaft — there the run starts below the head instead of on it. */
    --scale-top: max(28.5%, calc(var(--axis-head-top) + 5.2rem));
    --scale-bottom: 71%;
  }

  /* ── the bottom collectivist bar ──────────────────────────────────────── */
  /* the exported double arrow IS the bar — it runs the full width, arrowheads
   pointing right at the far-left and far-right camps. No flat red band. */
  .spreadbar {
    position: absolute;
    /* runs right out to the camps — each arrowhead points at the ideology
     icons it names, close enough to read as one gesture */
    left: 9.5%;
    width: 81%;
    /* a lean bar, roughly half its old depth — a printed rule, not a slab.
     Its top edge is held at 81.6% so the red spread base still lands square
     on it; everything that hangs off the bar is measured from here. */
    top: 80.5%;
    height: 6.5%;
    object-fit: fill;
    clip-path: inset(0 50% 0 50%);
    transition: clip-path 1.3s cubic-bezier(0.3, 0.9, 0.3, 1);
    /* flat colour, no glow — the artwork is drawn on white, and a soft red
     halo only smears it */
    filter: saturate(1.25);

    /* the red spread base stands ON this bar, so the bar sits a layer below it */
    z-index: 31;
  }
  .spreadbar.half {
    clip-path: inset(0 0 0 0);
  }
  /* hung off the bottom edge of the bar, clear of the tyranny line beneath */
  .govbar-label {
    position: absolute;
    left: 50%;
    /* re-hung off the thinned bar: the shaft now bottoms out near 86%, so the
     bubble tucks in just beneath it */
    top: 85.8%;
    transform: translateX(-50%);
    font-size: 1.55rem;
    font-weight: 700;
    letter-spacing: 0.22em;
    color: #fff;
    background: rgba(24, 4, 4, 0.85);
    border-radius: 999px;
    padding: 0.12rem 1rem;
    opacity: 0;
    transition: opacity 0.8s ease;
    white-space: nowrap;
    z-index: 34;
  }
  .govbar-label.show {
    opacity: 1;
  }

  /* TRUE LEFT / TRUE RIGHT, black on the red bar as on the original */
  .harrow {
    position: absolute;
    top: 82%;
    display: flex;
    flex-direction: column;
    align-items: center;
    line-height: 1.05;
    color: #fff;
    white-space: nowrap;
    opacity: 0;
    transition:
      opacity 0.9s ease,
      transform 0.9s cubic-bezier(0.2, 0.9, 0.3, 1.2);
    z-index: 33;
  }
  .harrow-text {
    font-size: 1.75rem;
    font-weight: 800;
    letter-spacing: 0.08em;
  }
  /* the names ride out at the sharp end of their own arrow, near the heads —
   the bar runs 9.5%→90.5%, and the camps start at ~6.6% / ~94%, so 13% and
   87% put each name right on the point without touching the icons */
  .harrow-left {
    left: 20%;
    transform: translateX(calc(-50% + 30px));
  }
  .harrow-left.show {
    opacity: 1;
    transform: translateX(-50%);
  }
  .harrow-right {
    right: 20%;
    transform: translateX(calc(50% - 30px));
  }
  .harrow-right.show {
    opacity: 1;
    transform: translateX(50%);
  }

  /* camps, in the bottom corners as on the original chart */
  .camp {
    position: absolute;
    bottom: 9.5%;
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    opacity: 0;
    transform: scale(0.5);
    transition:
      opacity 0.5s ease,
      transform 0.5s cubic-bezier(0.2, 1.4, 0.4, 1);
    z-index: 35;
  }
  .camp.show {
    opacity: 1;
    transform: scale(1);
  }
  .camp-left {
    left: 1.5%;
    align-items: flex-start;
    transform-origin: left bottom;
  }
  /* the finale hands the right edge back — on the spectrum the history rail is
   a small corner button, so the camp sits in the corner, mirroring the left */
  .camp-right {
    right: 1.5%;
    align-items: flex-end;
    transform-origin: right bottom;
  }
  /* the two camps are mirror images: each faces the centre, symbols outboard
   where the arrowhead points at them, names reading back in toward the axis */
  .camp-right .camp-label {
    text-align: right;
  }
  .camp-right .ideo-flags {
    right: auto;
    left: -13px;
  }
  .camp-label {
    display: flex;
    flex-direction: column;
    font-size: 1rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    /* the camps are read straight off the white ground now, so the head is
     near-black and the halo is white — the same shape of contrast as before,
     simply inverted. */
    color: #17120f;
    text-shadow: 0 1px 0 rgba(255, 255, 255, 0.9);
    white-space: nowrap;
  }
  .camp-sub {
    font-weight: 400;
    font-size: 0.9em;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    /* a mid brown vanished once the dread flush turns the ground pink — this
     is darkened and haloed so the sub-head survives the late beats too */
    color: #4a2a1b;
    text-shadow: 0 1px 0 rgba(255, 255, 255, 0.9);
  }

  .ideo-row {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }
  /* the name sits centred UNDER its own symbol, as on the original chart —
   so both camps read the same way round and nothing has to mirror */
  .ideo {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.2rem;
  }
  /* the ideology symbol, with the flags that flew it as corner superscripts */
  .ideo-badge {
    position: relative;
    display: block;
  }
  .ideo-symbol {
    width: clamp(42px, 4vw, 60px);
    height: auto;
    border-radius: 3px;
  }
  .ideo-flags {
    position: absolute;
    top: -7px;
    right: -13px;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .ideo-flag {
    width: clamp(19px, 1.7vw, 24px);
    height: auto;
    /* a white keyline disappears on a white ground — the flags are edged in
     ink now so each one still reads as its own chip */
    border: 1px solid rgba(30, 22, 18, 0.55);
    border-radius: 2px;
  }
  .ideo-label {
    font-size: 0.92rem;
    font-weight: 800;
    letter-spacing: 0.12em;
    color: #9a1f1f;
    text-shadow: 0 1px 0 rgba(255, 255, 255, 0.85);
  }

  /* the EU, parked out to the side of the Democrats — far enough left that the
   Democrats' own centred name has the room it needs */
  .eupin {
    position: absolute;
    left: 12%;
    top: 67%;

    width: clamp(34px, 3.2vw, 44px);
    opacity: 0;
    transform: scale(0.4);
    transition:
      opacity 0.5s ease,
      transform 0.5s cubic-bezier(0.2, 1.4, 0.4, 1);
    filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.7));
    z-index: 22;
  }
  .eupin.show {
    opacity: 1;
    transform: scale(1);
  }

  /* tyranny banner */
  /* nestled right up under the collectivist bar, and set to the scale of the
   arrow itself — so it grows and shrinks with the viewport, as the bar does.
   It hangs off the 100% GOVT bubble's own top (85.8%) plus that bubble's
   height, rather than off a percentage of its own — because the bubble is
   set in rem and so keeps its height on a short viewport, where a straight
   percentage would let the two collide. */
  .tyranny {
    position: absolute;
    left: 50%;
    top: calc(85.8% + 2.4rem);
    transform: translateX(-50%) scale(0.8);
    font-size: clamp(0.95rem, 2.2vw, 2.2rem);
    font-weight: 900;
    letter-spacing: 0.18em;
    /* the loudest line on the chart, so on white it goes to arterial red with
     a white halo to hold it off the red wash of the doom sky behind it */
    color: #8e1414;
    text-shadow:
      0 0 10px rgba(255, 255, 255, 0.95),
      0 2px 4px rgba(255, 255, 255, 1);
    white-space: nowrap;
    opacity: 0;
    transition:
      opacity 0.8s ease,
      transform 0.8s cubic-bezier(0.2, 1.3, 0.4, 1);
    z-index: 34;
  }
  .tyranny.show {
    opacity: 1;
    transform: translateX(-50%) scale(1);
  }

  /* crown — sits on the bar, dead centre, label above */
  .crown {
    position: absolute;
    left: 50%;
    /* re-centred on the thinned bar's shaft */
    top: 77.4%;
    transform: translateX(-50%);
    display: flex;
    flex-direction: column-reverse;
    align-items: center;
    gap: 0.25rem;
    opacity: 0;
    transition: opacity 1s ease;
    z-index: 33;
  }
  .crown.show {
    opacity: 1;
  }
  .crown-img {
    width: clamp(46px, 4.6vw, 62px);
    height: auto;
  }
  /* this label has two grounds to survive: white while the bar is still
   clipped shut, and the red spread base once it flares. Neither a light nor
   a dark ink works on both — so it wears its own dark pill, exactly as the
   100% GOVT bubble does, and keeps its gold. */
  .crown-label {
    font-size: 0.98rem;
    font-weight: 800;
    letter-spacing: 0.26em;
    color: #ffd76b;
    background: rgba(24, 4, 4, 0.85);
    border-radius: 999px;
    padding: 0.08rem 0.7rem;
  }
  .fuse {
    position: absolute;
    top: -1.1rem;
    right: -1.2rem;
    font-size: 1.1rem;
    opacity: 0;
    transition: opacity 0.4s ease;
  }
  .crown.sparked .fuse {
    opacity: 1;
    animation: sputter 0.5s ease-in-out infinite;
  }
  @keyframes sputter {
    0%,
    100% {
      transform: scale(1) rotate(-6deg);
    }
    50% {
      transform: scale(1.25) rotate(8deg);
    }
  }

  /* ── the freedom axis + red base: one asset, two clipped layers ───────── */
  .axisimg {
    position: absolute;
    left: 50%;
    /* the red spread base stands ON TOP of the collectivist bar, so the whole
     asset is lifted to rest on the bar's top edge — which shortens the
     freedom column above it by the same amount */
    bottom: 18.4%;
    height: 55%;
    width: auto;
    pointer-events: none;
    /* the column's centre sits at 49.3% of the artwork's width */
    transform: translateX(-49.3%);
  }
  .axis-col {
    clip-path: inset(0 0 11.2% 0);
    transform-origin: 50% 88.8%;
    transform: translateX(-49.3%) scaleY(0);
    transition: transform 1.6s cubic-bezier(0.25, 0.9, 0.3, 1);
    /* ALWAYS in front of the spending mass */
    z-index: 25;
  }
  .axis-col.up {
    transform: translateX(-49.3%) scaleY(1);
  }
  .axis-base {
    clip-path: inset(88.8% 0 0 0);
    transform-origin: 50% 100%;
    transform: translateX(-49.3%) scaleX(0.5);
    opacity: 0;
    transition:
      opacity 1s ease,
      transform 1.3s cubic-bezier(0.25, 1, 0.35, 1);
    /* over the bar it stands on, under the crown that rises out of it */
    z-index: 32;
  }
  .axis-base.show {
    opacity: 1;
    transform: translateX(-49.3%) scaleX(1);
  }

  /* the axis's own head. It rides high, because the FOUNDERS rung — the top of
   the party ladder — now sits at 25% with its name centred beneath it, and
   the two would otherwise sit on the same line. The max() keeps the 0% GOVT
   bubble from ever sliding up under the beat head on a short viewport, where
   a bare percentage would put it behind the caption bar. */
  .axis-top {
    position: absolute;
    left: 50%;
    /* the whole head group — FREEDOM / LIBERTY over the 0% GOVT bubble — hangs
     ABOVE the shaft, so the column itself is left clear for the date scale */
    top: var(--axis-head-top);
    transform: translateX(-50%);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.15rem;
    opacity: 0;
    transition: opacity 1s ease 0.9s;
    z-index: 45;
  }
  .axis-top.show {
    opacity: 1;
  }
  /* set to exactly the same size as its opposite number at the foot of the
   chart — 0% GOVT and 100% GOVT are a matched pair, and the bigger of the
   two sizes wins */
  .axis-zero {
    position: relative;
    font-size: 1.55rem;
    font-weight: 800;
    letter-spacing: 0.22em;
    color: #dce8ff;
    background: #1d4fa8;
    border-radius: 999px;
    padding: 0.22rem 1rem;
    box-shadow: 0 0 14px rgba(60, 110, 220, 0.6);
  }
  .zero-star {
    position: absolute;
    top: -0.55rem;
    right: -0.85rem;
    width: 1.35rem;
    height: auto;
    filter: drop-shadow(0 1px 3px rgba(0, 0, 0, 0.8));
  }
  /* the head of the axis is a matched pair with the line at its foot: FREEDOM
   / LIBERTY and TOTALITARIANISM / DICTATORSHIP / TYRANNY are set to exactly
   the same size, the two ends of the same argument — and at normal tracking,
   so the words read as words rather than as a strap-line */
  .axis-freedom {
    font-size: clamp(0.95rem, 2.2vw, 2.2rem);
    font-weight: 900;
    letter-spacing: normal;
    color: #1d4fa8;
    text-shadow:
      0 0 6px #fff,
      0 0 16px rgba(255, 255, 255, 0.95);
    white-space: nowrap;
  }

  /* US double arrow on the axis */
  .us-arrow.show {
    opacity: 1;
  }

  /* ── the date scale ───────────────────────────────────────────────────────
   The dates are set IN the freedom bar, white, centred on its own axis, each
   one flanked by a short rule so the row reads as a graduation and not as a
   caption. The bar's width is derived, not guessed: the asset is 652×748
   drawn at height 55vh, so it is 47.9vh wide, and the column runs from
   x=265.2 to x=377.5 of 652 — 17.2% of that, or 8.25vh, centred on the
   stage. Each row is given exactly that width, so the rules always stop at
   the bar's own edges. */
  .yearscale {
    position: absolute;
    left: 50%;
    top: 0;
    bottom: 0;
    width: 0;
    pointer-events: none;
    /* the run itself is declared on .chart, because the party ladder is hung
     off exactly the same two ends */
    /* over the column it is printed on, under the flag pin that rides it */
    z-index: 26;
  }
  .ytick {
    position: absolute;
    left: 0;
    /* even steps, from the head of the shaft to its foot */
    top: calc(
      var(--scale-top) + (var(--scale-bottom) - var(--scale-top)) * var(--f)
    );
    width: 8.25vh;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.3vh;
    transform: translate(-50%, -50%);
    opacity: 0;
    transition: opacity 0.6s ease;
  }
  .yearscale.show .ytick {
    opacity: 1;
  }
  /* the graduation either side of the number, filling out the bar's width */
  .ytick-rule {
    flex: 1;
    height: 1px;
    background: rgba(255, 255, 255, 0.55);
  }
  .ytick-year {
    font-family: 'Barlow Condensed', var(--font-ui);
    font-size: clamp(0.58rem, 1.55vh, 0.86rem);
    font-weight: 700;
    letter-spacing: 0.06em;
    color: #fff;
    /* the bar runs blue at the top and red at the foot, so the halo is dark:
     one ink that holds on both ends of the gradient */
    text-shadow: 0 1px 3px rgba(0, 0, 0, 0.75);
    white-space: nowrap;
  }

  /* ── the Liberalism card ──────────────────────────────────────────────────
   The card IS the Figma export — two artboards, closed (249×115) and open
   (248×281), stacked top-aligned in one button and cross-faded. Only the
   wrapper's HEIGHT animates, between the two aspect ratios, so the header
   stays exactly where it is and the body grows downward: a drawer opening.
   (aspect-ratio can't be transitioned, hence the explicit calc heights.)
   It sits where the design puts it — upper right, beside LIBERTARIANS. */
  .rights {
    --cw: clamp(15rem, 22vw, 19.5rem);
    position: absolute;
    left: 77%;
    /* it hangs from the same line as the axis head, so the taller beat head
     can never crop its top edge */
    top: var(--axis-head-top);
    width: var(--cw);
    height: calc(var(--cw) * 0.4618);
    padding: 0;
    border: none;
    background: none;
    opacity: 0;
    transform: translate(-50%, 18px);
    pointer-events: none;
    cursor: pointer;
    transition:
      opacity 0.7s ease,
      transform 0.7s ease,
      height 0.75s cubic-bezier(0.3, 0.9, 0.3, 1);
    z-index: 28;
  }
  .rights.show {
    opacity: 1;
    transform: translate(-50%, 0);
    pointer-events: auto;
  }
  .rights.open {
    height: calc(var(--cw) * 1.1331);
  }

  /* both artboards hang from the same top-left corner, so the header registers
   pixel-for-pixel across the cross-fade */
  .rights-art {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: auto;
    display: block;
    filter: drop-shadow(0 8px 26px rgba(0, 0, 0, 0.4));
    transition: opacity 0.45s ease;
  }
  .art-closed {
    opacity: 1;
  }
  .art-open {
    opacity: 0;
  }
  .rights.open .art-closed {
    opacity: 0;
  }
  .rights.open .art-open {
    opacity: 1;
  }

  /* flags of the new Republic */
  .flags {
    position: absolute;
    left: 20%;
    top: 27%;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.4rem;
    opacity: 0;
    transform: scale(0.3);
    transition:
      opacity 0.5s ease,
      transform 0.55s cubic-bezier(0.2, 1.5, 0.4, 1);
    z-index: 26;
  }
  .flags.show {
    opacity: 1;
    transform: scale(1);
  }
  .flags.sober {
    filter: saturate(0.55) brightness(0.82);
  }
  .flag-row {
    display: flex;
    align-items: center;
    gap: 0.7rem;
  }
  .flag-img {
    width: clamp(64px, 7vw, 96px);
    height: auto;
    border-radius: 4px;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.5);
  }
  .flags-note {
    font-family: var(--font-display);
    font-style: italic;
    font-size: 1.05rem;
    color: #4a4335;
    text-shadow: 0 1px 0 rgba(255, 255, 255, 0.9);
  }
  .sober-note {
    position: absolute;
    left: 20%;
    top: 40%;
    font-family: var(--font-display);
    font-style: italic;
    font-size: 1.05rem;
    color: #6a4636;
    text-shadow: 0 1px 0 rgba(255, 255, 255, 0.9);
    opacity: 0;
    transition: opacity 0.9s ease;
    z-index: 26;
  }
  .sober-note.show {
    opacity: 1;
  }

  /* the French cannonball */
  .ball {
    position: absolute;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    overflow: hidden;
    border: 2px solid rgba(255, 255, 255, 0.7);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.55);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 26;
  }
  .ball-img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .ball-face {
    position: relative;
    z-index: 1;
    font-size: 1.15rem;
    line-height: 1;
  }
  .ball.gliding {
    transition:
      left 1.2s ease,
      top 1.2s ease,
      transform 1.2s ease;
  }
  /* France is stacked directly ABOVE the SOCIALISM column it turned into —
   ball on top, name under it, and the far-left camp beneath them both, so
   the eye reads the whole descent in one vertical run down the left edge. */
  .ball-label {
    position: absolute;
    left: 1.5%;
    top: 58%;
    font-size: 0.92rem;
    font-weight: 800;
    letter-spacing: 0.12em;
    color: #8e2b2b;
    text-shadow: 0 1px 0 rgba(255, 255, 255, 0.9);
    white-space: nowrap;
    opacity: 0;
    transition: opacity 0.9s ease 0.4s;
    z-index: 26;
  }
  .ball-label.show {
    opacity: 1;
  }

  /* US party ladder — the symbols stand OFF the freedom bar now, in their own
   column to its left, leaving the bar itself clear for the American flag to
   ride down. Each name is still centred beneath its own symbol. */

  .ladder {
    position: absolute;
    /* Hard up against the freedom bar — the parties belong beside the axis
     they are measured on. This is DERIVED, not guessed: the bar's left edge
     sits at 50% − 4.125vh (half of the column's 8.25vh width), and the
     widest rung — the Founders' paired flags — is 4.5rem to either side of
     its own centre. So the column is set exactly that far off the bar's
     edge, and the gap stays the same at every viewport size, which a
     percentage of the WIDTH could never do. */
    left: calc(50% - 4.125vh - 4.5rem);
    top: 0;
    bottom: 0;
    width: 0;
    pointer-events: none;
    /* above the flag pin's leader line, so a name is never struck through as
     the flag rides past it */
    z-index: 31;
  }
  .ladder-item {
    position: absolute;
    left: 0;
    /* every rung is a fraction of the SAME run the dates use, so the top rung
     lands dead on 1776 — where the Founders belong — and the fan below it
     always keeps its proportions against the bar */
    top: calc(
      var(--scale-top) + (var(--scale-bottom) - var(--scale-top)) * var(--f)
    );
    width: 0;
    height: 0;
    opacity: 0;
    transform: translateY(10px);
    transition:
      opacity 0.6s ease,
      transform 0.6s ease;
  }
  .ladder.show .ladder-item {
    opacity: 1;
    transform: none;
  }
  .ladder-img {
    position: absolute;
    left: 0;
    top: 0;
    transform: translate(-50%, -50%);
    /* the party symbols carry the point here, so they are set 15% larger */
    width: clamp(34.5px, 3.22vw, 46px);
    height: auto;
    filter: drop-shadow(0 2px 5px rgba(0, 0, 0, 0.75));
  }
  /* the name sits centred under its own symbol — so its offset is half the
   symbol's own height, and it tracks the symbol at every viewport size */
  .ladder-label {
    position: absolute;
    left: 0;
    /* the symbols are WIDER than they are tall (the elephant and the donkey
     run about 0.6:1), so the name hangs off a fraction of the symbol's
     width that matches its real half-HEIGHT — hung off half the width it
     would float a clear finger's breadth too low and run into the rung
     below it */
    top: calc(clamp(34.5px, 3.22vw, 46px) * 0.32 + 6px);
    transform: translateX(-50%);
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    /* set tight: a two-line name has to finish inside its own rung's gap */
    line-height: 1;
    font-family: 'Barlow Condensed', var(--font-ui);
    font-weight: 700;
    font-size: 0.85rem;

    letter-spacing: 0.075em;
    color: #000;
  }
  /* the Founders rung is a PAIR of flags (137×58), so it needs roughly twice
   the width of a single party symbol — and its name has to clear the taller
   box that follows from it */
  .ladder-img.wide {
    width: clamp(86px, 8vw, 118px);
  }
  .ladder-item:has(.ladder-img.wide) .ladder-label {
    top: calc(clamp(86px, 8vw, 118px) * 0.212 + 6px);
  }
  .ladder-line {
    white-space: nowrap;
  }
  /* On a short viewport the rungs close up — their gaps are a fraction of the
   shaft, which shrinks with the height, while a name set in rem does not.
   So the names are set smaller there, tight enough that a two-line one
   still finishes above the shoulders of the symbol below it. */
  @media (max-height: 900px) {
    .ladder-label {
      top: calc(clamp(34.5px, 3.22vw, 46px) * 0.32 + 2px);
      font-size: 0.72rem;
      letter-spacing: 0.04em;
    }
    .ladder-item:has(.ladder-img.wide) .ladder-label {
      top: calc(clamp(86px, 8vw, 118px) * 0.212 + 2px);
    }
  }

  /* GDP sparkline — parked in the open left field */
  .gdp {
    position: absolute;
    left: 7%;
    top: 24%;
    width: 130px;
    height: 66px;
    opacity: 0;
    transition: opacity 0.6s ease;
    z-index: 22;
  }
  .gdp.show {
    opacity: 1;
  }
  .gdp-line {
    stroke-dasharray: 1;
    stroke-dashoffset: 1;
    transition: stroke-dashoffset 1.6s ease 0.2s;
  }
  .gdp.show .gdp-line {
    stroke-dashoffset: 0;
  }
  .gdp-label {
    position: absolute;
    left: 7%;
    top: 33%;
    font-size: 0.9rem;
    font-weight: 800;
    letter-spacing: 0.12em;
    color: #1e7a44;
    text-shadow: 0 1px 0 rgba(255, 255, 255, 0.9);
    opacity: 0;
    transition: opacity 0.7s ease;
    white-space: nowrap;
    z-index: 22;
  }
  .gdp-label.show {
    opacity: 1;
  }

  /* ── the wall ─────────────────────────────────────────────────────────────
   Not blobs any more: a WALL. The courses lay bottom-up out of the
   collectivist bar (wrap-reverse), each brick only as wide as its own text
   so the bond is loose and irregular the way real brickwork is — and every
   brick stays readable: year, agency, annual cost. Another brick in the
   wall, and the reader can price each one. */
  .wall {
    position: absolute;
    left: 39%;
    transform: translateX(-50%);
    /* stands on the collectivist bar, but clear of the MONARCHY pill that
     rises out of the middle of it — no brick is ever half-covered */
    bottom: 20%;
    width: min(58%, 800px);
    display: flex;
    flex-wrap: wrap-reverse;
    justify-content: center;
    align-content: flex-end;
    gap: 3px 2px;
    pointer-events: none;
    /* in FRONT of the freedom column — the wall is burying the axis, and no
     brick may be struck through by it — but still under the flag pin and
     the crown, which have to read over the top of the courses */
    z-index: 32;
    transition: filter 1.2s ease;
  }
  /* once it is all in, the courses set into one body */
  .wall.set {
    filter: drop-shadow(0 6px 18px rgba(90, 0, 0, 0.45));
  }
  .brick {
    display: flex;
    flex-direction: column;
    align-items: center;
    line-height: 1.05;
    padding: 3px 8px;
    border-radius: 2px;
    background: linear-gradient(180deg, #c8342b, #a4231c);
    border-top: 1px solid rgba(255, 255, 255, 0.28);
    box-shadow: 0 1px 0 rgba(70, 4, 0, 0.55);
    white-space: nowrap;
    opacity: 0;
    transform: translateY(16px) scale(0.9);
    transition:
      opacity 0.4s ease,
      transform 0.45s cubic-bezier(0.2, 1.5, 0.35, 1);
  }
  .brick.laid {
    opacity: 1;
    transform: none;
  }
  .brick-head {
    font-size: 0.76rem;
    font-weight: 800;
    letter-spacing: 0.04em;
    color: #fff;
  }
  .brick-year {
    font-style: normal;
    font-weight: 600;
    opacity: 0.72;
  }
  .brick-cost {
    font-size: 0.64rem;
    font-weight: 700;
    letter-spacing: 0.02em;
    color: #ffd9d3;
  }

  /* ── the weight of the thing they built ───────────────────────────────── */
  .dread {
    position: absolute;
    inset: 0;
    /* the dread used to be darkness closing in; on white it is a red flush
     rising off the floor instead — the same squeeze, painted in blood
     rather than in shadow, and light enough that the labels survive it */
    background: radial-gradient(
      ellipse 78% 62% at 50% 92%,
      transparent 30%,
      rgba(190, 40, 30, 0.34) 100%
    );
    opacity: 0;
    transition: opacity 1.6s ease;
    pointer-events: none;
    z-index: 23;
  }
  .dread.show {
    opacity: 1;
  }

  /* the US flag pin — it rides IN the middle of the freedom bar itself, dead
   centre, sliding down it. Nothing tethers it out to the side any more,
   because the party ladder has vacated the bar. */
  .uspin {
    position: absolute;
    left: 50%;
    display: flex;
    align-items: center;
    opacity: 0;
    transform: translate(-50%, -50%);
    /* accelerating, not easing — it is being dragged */
    transition:
      top 1.7s cubic-bezier(0.55, 0.02, 0.75, 0.3),
      opacity 0.7s ease;
    z-index: 30;
  }
  .uspin.show {
    opacity: 1;
  }
  .uspin.hauled {
    animation: judder 2.8s ease-in-out infinite;
  }
  @keyframes judder {
    0%,
    100% {
      margin-top: 0;
    }
    50% {
      margin-top: 3px;
    }
  }
  .uspin-trail {
    position: absolute;
    /* straight down the middle of the bar, out of the flag's own belly */
    left: 50%;
    transform: translateX(-50%);
    bottom: 55%;
    width: 5px;
    height: 0;
    border-radius: 3px;
    background: linear-gradient(180deg, transparent, rgba(235, 70, 40, 0.9));
    opacity: 0;
    transition:
      height 1.7s ease,
      opacity 0.9s ease;
  }
  .uspin.dragging .uspin-trail {
    height: 26vh;
    opacity: 0.9;
  }
  .uspin-flag {
    width: clamp(38px, 3.6vw, 52px);
    height: auto;
    filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.7));
  }

  /* climb-back */
  .climb-glow {
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    height: 42%;
    background: radial-gradient(
      ellipse 70% 90% at 50% -15%,
      rgba(60, 120, 245, 0.22),
      transparent 75%
    );
    opacity: 0;
    transition: opacity 1.6s ease;
    pointer-events: none;
    z-index: 27;
  }
  .climb-glow.show {
    opacity: 1;
  }
  .climb-note {
    position: absolute;
    left: 5%;
    top: 21%;
    font-size: 0.98rem;
    font-weight: 800;
    letter-spacing: 0.16em;
    color: #dbe8ff;
    background: rgba(8, 14, 30, 0.6);
    border-radius: 999px;
    padding: 0.18rem 0.9rem;
    text-shadow: 0 0 14px rgba(80, 140, 255, 0.9);
    white-space: nowrap;
    opacity: 0;
    transition: opacity 1.2s ease 0.5s;
    z-index: 27;
  }
  .climb-note.show {
    opacity: 1;
  }

  /* ═════════ the beat head ═════════
   The same head every era wears — a full-width bar flush with the top and
   sides, name and dates on one baseline — only set smaller, because this one
   changes with every beat and must never crowd the chart. */
  .caption-zone {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    /* the right pad keeps the line clear of the Back to History corner */
    padding: 1.15rem 6.75rem;
    background: rgba(8, 7, 6, 0.78);
    backdrop-filter: blur(8px);
    box-shadow: 0 6px 22px rgba(0, 0, 0, 0.55);
    pointer-events: none;
    z-index: 40;
  }
  .caption {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: center;
    gap: 0.15rem 1.05rem;
    max-width: 74rem;
    margin: 0 auto;
    text-align: center;
  }
  .cap-kicker {
    font-family: var(--font-ui);
    font-size: 1.35rem;
    font-weight: 700;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: #d8b96b;
    white-space: nowrap;
  }
  /* the era heads' rule, stood on its end to divide head from line */
  .cap-rule {
    align-self: center;
    width: 1px;
    height: 1.7rem;
    background: #d8b96b;
    opacity: 0.5;
  }
  .cap-text {
    margin: 0;
    font-family: var(--font-display);
    font-size: 1.95rem;
    line-height: 1.3;
    color: #ece5d4;
    text-shadow: 0 2px 8px rgba(0, 0, 0, 0.7);
  }
  /* the cue: what the chart is ABOUT to do, on its own line under the line */
  .cap-cue {
    flex-basis: 100%;
    margin: 0.25rem 0 0;
    font-family: var(--font-ui);
    font-size: 1.05rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    color: #9fb6d8;
    opacity: 0.9;
  }
  .cap-enter-active,
  .cap-leave-active {
    transition:
      opacity 0.28s ease,
      transform 0.28s ease;
  }
  .cap-enter-from {
    opacity: 0;
    transform: translateY(10px);
  }
  .cap-leave-to {
    opacity: 0;
    transform: translateY(-8px);
  }

  /* beat progress */
  .beatbar {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 3px;
    background: rgba(20, 16, 12, 0.12);
    z-index: 41;
  }
  .beatbar-fill {
    height: 100%;
    background: linear-gradient(90deg, #2b6fd6, #b73a3a);
    transition: width 0.15s linear;
  }

  /* ═════════ mobile ═════════ */
  @media (max-width: 760px) {
    .flags {
      left: 6%;
      top: 26%;
    }
    .sober-note {
      left: 6%;
    }
    .ladder-label {
      /* stays centred under its symbol — no horizontal offset here */
      font-size: 0.74rem;
      letter-spacing: 0.04em;
    }
    .rights {
      /* the card's height is derived from --cw, so override the token, not width */
      --cw: min(20rem, 92vw);
      left: 50%;
      top: 30%;
    }
    .chart {
      --axis-head-top: max(16%, 8.5rem);
    }
    .gdp,
    .gdp-label {
      left: 4%;
    }
    .camp-left {
      left: 2%;
    }
    .camp-right {
      right: 2%;
    }
    /* narrow screens: the camps stack above the bar so the arrow can run wide */
    .camp {
      bottom: 18.5%;
    }
    .camp-label {
      font-size: 0.76rem;
      letter-spacing: 0.04em;
    }
    .ideo-label {
      font-size: 0.68rem;
      letter-spacing: 0.02em;
    }
    .spreadbar {
      left: 4%;
      width: 92%;
    }
    .tyranny {
      letter-spacing: 0.04em;
    }
    .govbar-label,
    .axis-zero {
      font-size: 1.2rem;
    }
    .ideo-row {
      gap: 0.6rem;
    }
    .harrow-text {
      font-size: 1.35rem;
    }
    /* the wall takes the full width on a phone and sets its bricks smaller,
     so the courses still fit between the ladder and the bar */
    .wall {
      width: 94%;
      bottom: 26%;
      gap: 3px 3px;
    }
    .brick {
      padding: 2px 5px;
    }
    .brick-head {
      font-size: 0.58rem;
    }
    .brick-cost {
      font-size: 0.5rem;
    }
    .caption-zone {
      padding: 0.85rem 5rem;
    }
    .caption {
      gap: 0.1rem 0.7rem;
    }
    .cap-kicker {
      font-size: 0.95rem;
      letter-spacing: 0.12em;
    }
    .cap-text {
      font-size: 1.25rem;
    }
    .cap-cue {
      font-size: 0.8rem;
    }
    .cap-rule {
      display: none;
    }
    .us-arrow {
      display: none;
    }
  }

  /* ═════════ reduced motion ═════════ */
  @media (prefers-reduced-motion: reduce) {
    .stage.quaking,
    .uspin.hauled,
    .crown.sparked .fuse,
    .fireart.raging {
      animation: none;
    }
    .axisimg,
    .brick,
    .uspin,
    .ball.gliding {
      transition-duration: 0.01s;
    }
  }
</style>
