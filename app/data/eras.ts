// ─────────────────────────────────────────────────────────────────────────────
// ERAS — the great chapters of the timeline.
// Each era gets its own atmosphere: background treatment, accent colour,
// and a tagline shown on its full-screen "Era Gate".
// Years: negative = BC, positive = AD.
// ─────────────────────────────────────────────────────────────────────────────

import type { Standing } from './march'

export interface EraTheme {
  /** CSS background for the whole era section */
  bg: string
  /** Accent colour used for headings, rail dots, connectors */
  accent: string
  /** Main text colour within the era */
  text: string
  /** Muted / secondary text colour */
  muted: string
  /** Optional texture overlay (a full CSS `background` value: layers may carry their own position / size) */
  texture?: string
  // ── material (optional — an era without these keeps the plain dark look) ──
  /** What cards and plates are made of (CSS background) */
  surface?: string
  /** Ground for small labels that sit directly on the era background */
  chip?: string
  /** Heading typeface for this era */
  display?: string
  /** Accent as used on the dark page frame (rail, sticky header), where the
   *  era's own accent may not read. Defaults to `accent`. */
  chromeAccent?: string
  /** Optional hero image shown behind the Era Gate (path under /public) */
  heroImage?: string
}

export interface CommonMan {
  /** which road, in a forked era */
  lane?: 'world' | 'america'
  /** one or two words: his standing — shown in the sticky header too */
  status: string
  /** which figure in THE MARCH he is (see data/march.ts) */
  figure: Standing
  /** his standing is an open question: the figure is only half lit */
  doubt?: boolean
  /** who he is */
  who: string
  /** who rules his life (ask about freedom, not labour) */
  ruler: string
  /** Optional picture (path under /public) */
  image?: string
}

export interface Era {
  id: string
  /** Full display name */
  name: string
  /** Short name for the era rail */
  short: string
  /** e.g. "3500 BC – 800 BC" */
  dates: string
  start: number
  end: number
  /** Atmospheric line shown on the Era Gate */
  tagline: string
  /**
   * Set true on an era to split it into two parallel roads, World and America
   * (the layout still exists in EraSection). Currently no era uses it: the
   * timeline runs as ONE road and American events simply carry a flag.
   */
  forked?: boolean
  /** The ordinary person of the age. Forked eras carry two: the same man, two roads. */
  commonMan: CommonMan[]
  theme: EraTheme
}

export const eras: Era[] = [
  {
    id: 'ancient',
    name: 'The Ancient World',
    short: 'Ancient',
    dates: '3500 BC – 800 BC',
    start: -3500,
    end: -800,
    tagline:
      'The first cities rise from the river mud. With them rise the first kings, the first taxes — and the first slaves. Freedom is not yet a way of life. But here, in Sumer, it becomes a word.',
    commonMan: [
      {
        status: 'Drafted labourer',
        figure: 'slave',
        who: "A farmer, not owned but not free. He works land that belongs in the end to a god-king he will never see, pays him in grain, and is drafted to haul stone for that king's tomb.",
        ruler: 'Pharaoh and the temple',
      },
    ],
    // SUN-BAKED SANDSTONE — light ground, dark incised lettering, lapis accent.
    // The first era finished in its own material; the pattern for the rest.
    theme: {
      // eased in from the dark introduction above, and out to the next era below
      bg: 'linear-gradient(180deg, #171412 0, #b08a52 13rem, #c8a568 32rem, #c29d60 60%, #b28c54 calc(100% - 16rem), #d9d5cc 100%)',
      accent: '#1c4a86',
      chromeAccent: '#d4a13a',
      text: '#1c1105',
      muted: '#49340f',
      surface: 'linear-gradient(175deg, #e6cf9e 0%, #d9bd85 100%)',
      chip: '#e6cf9e',
      display: "'Cinzel', 'Palatino', Georgia, serif",
      // grain, then the joints between courses of cut stone
      texture:
        "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='320'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' seed='7'/%3E%3CfeColorMatrix values='0 0 0 0 .22 0 0 0 0 .13 0 0 0 0 .04 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='320' height='320' filter='url(%23n)'/%3E%3C/svg%3E\"), repeating-linear-gradient(0deg, rgba(70,40,10,0.22) 0px, rgba(255,240,200,0.18) 2px, transparent 3px, transparent 150px), repeating-linear-gradient(90deg, rgba(70,40,10,0.14) 0px, transparent 2px, transparent 260px)",
    },
  },
  {
    id: 'classical',
    name: 'The Classical Age',
    short: 'Classical',
    dates: '800 BC – 476 AD',
    start: -800,
    end: 476,
    tagline:
      'Bronze gives way to iron. In a few small city-states on the Aegean, men begin to ask a dangerous question: by what right does one man rule another?',
    commonMan: [
      {
        status: 'Peasant or slave',
        figure: 'slave',
        who: 'Most men work a small farm and owe rent, tax and service in war to someone above them. Beneath them are the slaves, captured in war or born in the household: in Athens they mine the silver, in Rome they work the great estates and fight in the arena. The citizens debating liberty are a small minority above them all.',
        ruler: 'A landlord, a king — or a master',
      },
    ],
    // WHITE MARBLE, with bronze fittings — light ground, veined.
    theme: {
      bg: 'linear-gradient(180deg, #d9d5cc 0, #e4e1da 28%, #d8d4ca 70%, #cdc8bd calc(100% - 16rem), #3a3d44 100%)',
      accent: '#7c541a',
      chromeAccent: '#c9a45a',
      text: '#161514',
      muted: '#44413a',
      surface: 'linear-gradient(170deg, #f6f4ef 0%, #e8e4db 100%)',
      chip: '#f3f0ea',
      display: "'Cinzel', 'Palatino', Georgia, serif",
      // long grey veins, then the fluting of a column
      texture:
        "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='640'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.009 .034' numOctaves='3' seed='11' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .4 0 0 0 0 .39 0 0 0 0 .42 1.1 0 0 0 -.5'/%3E%3C/filter%3E%3Crect width='640' height='640' filter='url(%23n)'/%3E%3C/svg%3E\"), repeating-linear-gradient(90deg, rgba(60,55,45,0.07) 0px, rgba(255,255,255,0.25) 3px, transparent 6px, transparent 190px)",
    },
  },
  {
    id: 'medieval',
    name: 'The Middle Ages',
    short: 'Medieval',
    dates: '476 AD – 1400 AD',
    start: 476,
    end: 1400,
    tagline:
      'Rome falls and the lights dim. Kings rule by the grace of God, serfs are bound to the soil — yet in charters, parliaments, and free cities, the first cracks appear in the wall of absolute power.',
    commonMan: [
      {
        status: 'Serf',
        figure: 'serf',
        who: "Bound to the soil he was born on. He may not leave, marry, or mill his own grain without his lord's leave, and owes days of labour every week.",
        ruler: 'His lord',
      },
    ],
    // ROUGH-HEWN GREY STONE, lit like an illuminated page — dark ground, gold lettering.
    theme: {
      bg: 'linear-gradient(180deg, #3a3d44 0, #33363d 30%, #2f3138 70%, #2c2d34 calc(100% - 16rem), #5a1420 100%)',
      accent: '#e0b04a',
      text: '#f3f0e8',
      muted: '#c4c1b7',
      surface: 'linear-gradient(175deg, #4b4e56 0%, #3d4047 100%)',
      chip: '#26282d',
      display: "'Almendra', 'Palatino', Georgia, serif",
      // coarse grain, the joints of big blocks, and a ghost of stained glass
      texture:
        "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='320'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.5' numOctaves='4' seed='5' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .75 -.12'/%3E%3C/filter%3E%3Crect width='320' height='320' filter='url(%23n)'/%3E%3C/svg%3E\"), repeating-linear-gradient(0deg, rgba(0,0,0,0.35) 0px, rgba(255,255,255,0.05) 3px, transparent 5px, transparent 210px), repeating-linear-gradient(90deg, rgba(0,0,0,0.28) 0px, transparent 3px, transparent 340px), repeating-linear-gradient(115deg, rgba(150,40,60,0.07) 0px, rgba(150,40,60,0.07) 3px, transparent 3px, transparent 80px), repeating-linear-gradient(65deg, rgba(50,90,180,0.07) 0px, rgba(50,90,180,0.07) 3px, transparent 3px, transparent 100px)",
    },
  },
  {
    id: 'earlymodern',
    name: 'Renaissance & Early Modern',
    short: 'Renaissance',
    dates: '1400 AD – 1650 AD',
    start: 1400,
    end: 1650,
    tagline:
      'Print breaks the monopoly on knowledge. Conscience breaks the monopoly on faith. Merchants and Republics grow rich while the Sun King builds the most absolute state Europe has ever seen.',
    commonMan: [
      {
        status: 'Subject',
        figure: 'subject',
        who: "A peasant with a king above his lord. If he lives on the wrong coast, a corsair's captive at the oar; on the wrong continent, cargo.",
        ruler: 'King, landlord — or corsair',
      },
    ],
    // CRIMSON DAMASK SILK, gilt-edged — a woven figure and a sheen across it.
    theme: {
      bg: 'linear-gradient(180deg, #5a1420 0, #6d1a29 26%, #5e1522 68%, #4d101b calc(100% - 16rem), #e9dfc6 100%)',
      accent: '#e6c675',
      chromeAccent: '#d4a13a',
      text: '#f6e9d2',
      muted: '#e6cab6',
      surface:
        'linear-gradient(165deg, rgba(38, 6, 12, 0.72) 0%, rgba(64, 12, 22, 0.72) 100%)',
      chip: '#3a0b14',
      display: "'Cormorant Garamond', 'Palatino', Georgia, serif",
      // the sheen first, then the damask figure in two offset repeats
      texture:
        'linear-gradient(112deg, transparent 0%, rgba(255,210,190,0.10) 28%, transparent 46%, transparent 62%, rgba(255,210,190,0.07) 80%, transparent 100%), radial-gradient(ellipse 26px 44px at 50% 50%, rgba(255,170,150,0.09) 0 58%, transparent 61%) 0 0 / 96px 150px, radial-gradient(ellipse 12px 20px at 50% 50%, rgba(40,0,6,0.22) 0 58%, transparent 61%) 0 0 / 96px 150px, radial-gradient(ellipse 26px 44px at 50% 50%, rgba(255,170,150,0.09) 0 58%, transparent 61%) 48px 75px / 96px 150px, radial-gradient(ellipse 12px 20px at 50% 50%, rgba(40,0,6,0.22) 0 58%, transparent 61%) 48px 75px / 96px 150px',
    },
  },
  {
    id: 'enlightenment',
    name: 'The Enlightenment',
    short: 'Enlightenment',
    dates: '1650 AD – 1789 AD',
    start: 1650,
    end: 1789,
    tagline:
      'The sky brightens. Locke, Montesquieu, Smith. Rights come before rulers; power must be divided; markets can be free. For the first time in history, an entire nation is founded on these ideas.',
    commonMan: [
      {
        status: 'Subject → Citizen',
        figure: 'free',
        who: 'A farmer or tradesman who can read, own land, and speak his mind — and is beginning to suspect he does not need a king. Not yet true of everyone. For the first time, true of someone.',
        ruler: 'Increasingly, himself',
      },
    ],
    // PARCHMENT AND IRON-GALL INK — light ground, navy and sepia lettering.
    theme: {
      bg: 'linear-gradient(180deg, #e9dfc6 0, #f0e7d0 28%, #eadfc4 70%, #dfd2b4 calc(100% - 16rem), #2a2622 100%)',
      accent: '#1f3a6b',
      chromeAccent: '#d4a13a',
      text: '#1c160b',
      muted: '#50442b',
      surface: 'linear-gradient(172deg, #f9f3e2 0%, #f0e6cd 100%)',
      chip: '#f7f0dd',
      display: "'IM Fell English', 'Palatino', Georgia, serif",
      // paper grain, then the foxing of age
      texture:
        "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='280' height='280'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' seed='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .35 0 0 0 0 .25 0 0 0 0 .1 0 0 0 .22 0'/%3E%3C/filter%3E%3Crect width='280' height='280' filter='url(%23n)'/%3E%3C/svg%3E\"), url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='700' height='700'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.022' numOctaves='3' seed='9' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .55 0 0 0 0 .38 0 0 0 0 .15 1 0 0 0 -.56'/%3E%3C/filter%3E%3Crect width='700' height='700' filter='url(%23n)'/%3E%3C/svg%3E\")",
    },
  },
  {
    id: 'industrial',
    name: 'The Industrial Age',
    short: 'Industrial',
    dates: '1789 AD – 1914 AD',
    start: 1789,
    end: 1914,
    tagline:
      'Steam, steel, and unprecedented prosperity — and, in its shadow, a new idea: that the state should engineer society. One revolution builds a Republic of laws. The other builds the guillotine.',
    commonMan: [
      {
        lane: 'world',
        status: 'Freed serf',
        figure: 'subject',
        who: "Emancipated on paper, a subject still. He trades the lord's field for the factory, the colony, or the conscript army.",
        ruler: 'Tsar, Kaiser, empire',
      },
      {
        lane: 'america',
        status: 'Free man',
        figure: 'free',
        who: 'A farmer on his own land, a wage worker, an immigrant just off the boat from one of those empires — and, after 1865, the slave made a citizen.',
        ruler: 'Himself',
      },
    ],
    // BRASS, CAST IRON AND SOOT — riveted plate, dark ground, brass lettering.
    theme: {
      bg: 'linear-gradient(180deg, #2a2622 0, #332a20 30%, #2b2520 70%, #25211e calc(100% - 16rem), #bdbab2 100%)',
      accent: '#dba646',
      text: '#f7eedb',
      muted: '#cdbb9b',
      surface: 'linear-gradient(175deg, #3d332a 0%, #2c2620 100%)',
      chip: '#1d1916',
      display: "'Rokkitt', 'Rockwell', 'Roboto Slab', Georgia, serif",
      // rivets at the corners of each plate, the seams between plates, soot
      texture:
        "radial-gradient(circle at 14px 14px, rgba(232,186,100,0.5) 0 2.5px, rgba(0,0,0,0.5) 3.5px, transparent 5px) 0 0 / 180px 180px, repeating-linear-gradient(0deg, rgba(0,0,0,0.4) 0px, rgba(255,220,160,0.06) 2px, transparent 4px, transparent 180px), repeating-linear-gradient(90deg, rgba(0,0,0,0.4) 0px, rgba(255,220,160,0.06) 2px, transparent 4px, transparent 180px), url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.7' numOctaves='3' seed='4' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .6 -.1'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)'/%3E%3C/svg%3E\")",
    },
  },
  {
    id: 'modern',
    name: 'The Modern Age',
    short: 'Modern',
    dates: '1914 AD – 1991 AD',
    start: 1914,
    end: 1991,
    tagline:
      'The century of the total state. Collectivism — national and international — kills tens of millions of civilians and prisoners. Meanwhile, in the free world, the state grows quietly, program by program.',
    commonMan: [
      {
        lane: 'world',
        status: 'Property of the Party',
        figure: 'party',
        who: "A collective farmer who may not leave his village; a prisoner in the Gulag; a soldier in someone's total war. The serf is back, with a red star on his cap.",
        ruler: 'The State',
      },
      {
        lane: 'america',
        status: 'Citizen',
        figure: 'citizen',
        who: 'He owns a house, a car, and a vote. No ordinary man in history has lived this well — and each decade a little more of his life needs permission, and a little more of his pay is spoken for before he sees it.',
        ruler: 'Himself — with more rules every decade',
      },
    ],
    // NEWSPRINT AND POURED CONCRETE — grey ground, black ink, signal red.
    theme: {
      bg: 'linear-gradient(180deg, #bdbab2 0, #c7c4bc 28%, #bfbcb4 70%, #b3b0a8 calc(100% - 16rem), #0c0f18 100%)',
      accent: '#b0120d',
      chromeAccent: '#e0564e',
      text: '#0e0e0e',
      muted: '#3c3a35',
      surface: 'linear-gradient(175deg, #edeae2 0%, #e2dfd6 100%)',
      chip: '#eae7df',
      display: "'Oswald', 'Arial Narrow', sans-serif",
      // halftone dots, then the board-marks of shuttered concrete
      texture:
        "radial-gradient(circle at 50% 50%, rgba(0,0,0,0.13) 0 1px, transparent 1.4px) 0 0 / 6px 6px, repeating-linear-gradient(0deg, rgba(0,0,0,0.10) 0px, transparent 2px, transparent 120px), url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.6' numOctaves='3' seed='8' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .1 0 0 0 0 .1 0 0 0 0 .1 0 0 0 .4 -.05'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)'/%3E%3C/svg%3E\")",
    },
  },
  {
    id: 'now',
    name: 'The Contested Present',
    short: 'Now',
    dates: '1991 AD – Today',
    start: 1991,
    end: 2026,
    tagline:
      "The Wall falls; history is declared over. It wasn't. The language changes — equality becomes equity, Liberalism means its opposite — but the question is the one Sumer asked: how much of your life belongs to the state?",
    commonMan: [
      {
        lane: 'world',
        status: 'It depends where',
        figure: 'party',
        doubt: true,
        who: 'Free and prosperous in Seoul, Warsaw or Tallinn. Watched, scored and silenced in Beijing or Pyongyang. The line between them is the one this timeline has been tracing.',
        ruler: 'Himself — or the Party',
      },
      {
        lane: 'america',
        status: 'Citizen?',
        figure: 'citizen',
        doubt: true,
        who: 'The most prosperous ordinary person who has ever lived, by a distance. Also the most regulated, licensed and monitored free man there has been.',
        ruler: 'The open question',
      },
    ],
    // GLASS AND SCREEN-GLOW — near-black, a pixel grid, cyan and magenta light.
    theme: {
      bg: 'linear-gradient(180deg, #0c0f18 0, #101626 30%, #120f1f 70%, #0f0e14 calc(100% - 16rem), #100f0e 100%)',
      accent: '#5fd4e6',
      text: '#f2f6fc',
      muted: '#b0bacd',
      surface:
        'linear-gradient(160deg, rgba(255, 255, 255, 0.10) 0%, rgba(255, 255, 255, 0.03) 100%)',
      chip: '#0e1320',
      display: "'Barlow Semi Condensed', 'Helvetica Neue', Arial, sans-serif",
      texture:
        'radial-gradient(ellipse 60% 22% at 18% 12%, rgba(95,212,230,0.14), transparent 70%), radial-gradient(ellipse 55% 20% at 85% 55%, rgba(230,90,200,0.12), transparent 70%), repeating-linear-gradient(0deg, rgba(120,200,255,0.05) 0px, transparent 1px, transparent 44px), repeating-linear-gradient(90deg, rgba(120,200,255,0.05) 0px, transparent 1px, transparent 44px)',
    },
  },
]

export function getEra(id: string): Era {
  const era = eras.find((e) => e.id === id)
  if (!era) throw new Error(`Unknown era: ${id}`)
  return era
}
