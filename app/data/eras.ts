// ─────────────────────────────────────────────────────────────────────────────
// ERAS — the great chapters of the timeline.
// Each era gets its own atmosphere: background treatment, accent colour,
// and a tagline shown on its full-screen "Era Gate".
// Years: negative = BC, positive = AD.
// ─────────────────────────────────────────────────────────────────────────────

export interface EraTheme {
  /** CSS background for the whole era section */
  bg: string
  /** Accent colour used for headings, rail dots, connectors */
  accent: string
  /** Main text colour within the era */
  text: string
  /** Muted / secondary text colour */
  muted: string
  /** Optional subtle texture overlay (CSS background-image value) */
  texture?: string
  /** Optional hero image shown behind the Era Gate (path under /public) */
  heroImage?: string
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
  /** True once the timeline has forked into World + America lanes (1789+) */
  forked?: boolean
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
      'The first cities rise from the river mud. With them rise the first kings, the first taxes — and the first slaves. Freedom is not yet an idea. It is not even a word.',
    theme: {
      bg: 'linear-gradient(180deg, #2b2416 0%, #3a2f1b 30%, #40331d 70%, #33291a 100%)',
      accent: '#d9b968',
      text: '#e8dcc0',
      muted: '#a89a78',
      texture:
        'repeating-linear-gradient(0deg, rgba(0,0,0,0.12) 0px, rgba(0,0,0,0.12) 1px, transparent 1px, transparent 90px), repeating-linear-gradient(90deg, rgba(0,0,0,0.10) 0px, rgba(0,0,0,0.10) 1px, transparent 1px, transparent 140px)',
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
    theme: {
      bg: 'linear-gradient(180deg, #1f2420 0%, #2a3028 35%, #2e2c24 70%, #241f19 100%)',
      accent: '#b8a26a',
      text: '#ddd8c8',
      muted: '#96917d',
      texture:
        'repeating-linear-gradient(90deg, rgba(255,255,255,0.02) 0px, rgba(255,255,255,0.02) 2px, transparent 2px, transparent 120px)',
    },
  },
  {
    id: 'medieval',
    name: 'The Middle Ages',
    short: 'Medieval',
    dates: '476 – 1400',
    start: 476,
    end: 1400,
    tagline:
      'Rome falls and the lights dim. Kings rule by the grace of God, serfs are bound to the soil — yet in charters, parliaments, and free cities, the first cracks appear in the wall of absolute power.',
    theme: {
      bg: 'linear-gradient(180deg, #171a24 0%, #1d2230 40%, #201d2c 75%, #181520 100%)',
      accent: '#8fa3c8',
      text: '#d5d9e4',
      muted: '#8a8fa3',
      texture:
        'repeating-linear-gradient(115deg, rgba(120,60,140,0.05) 0px, rgba(120,60,140,0.05) 3px, transparent 3px, transparent 80px), repeating-linear-gradient(65deg, rgba(60,90,160,0.05) 0px, rgba(60,90,160,0.05) 3px, transparent 3px, transparent 100px)',
    },
  },
  {
    id: 'earlymodern',
    name: 'Renaissance & Early Modern',
    short: 'Renaissance',
    dates: '1400 – 1650',
    start: 1400,
    end: 1650,
    tagline:
      'Print breaks the monopoly on knowledge. Conscience breaks the monopoly on faith. Merchants and republics grow rich while the Sun King builds the most absolute state Europe has ever seen.',
    theme: {
      bg: 'linear-gradient(180deg, #262220 0%, #322c26 35%, #38302a 70%, #2a2521 100%)',
      accent: '#d3b384',
      text: '#e6ddd0',
      muted: '#a3988a',
      texture:
        'repeating-linear-gradient(0deg, rgba(255,255,255,0.02) 0px, rgba(255,255,255,0.02) 1px, transparent 1px, transparent 70px)',
    },
  },
  {
    id: 'enlightenment',
    name: 'The Enlightenment',
    short: 'Enlightenment',
    dates: '1650 – 1789',
    start: 1650,
    end: 1789,
    tagline:
      'The sky brightens. Locke, Montesquieu, Smith. Rights come before rulers; power must be divided; markets can be free. For the first time in history, an entire nation is founded on these ideas.',
    theme: {
      bg: 'linear-gradient(180deg, #22262b 0%, #2c3239 35%, #333a42 70%, #272d34 100%)',
      accent: '#e8d9a8',
      text: '#e9e6dc',
      muted: '#a2a49e',
    },
  },
  {
    id: 'industrial',
    name: 'The Industrial Age',
    short: 'Industrial',
    dates: '1789 – 1914',
    start: 1789,
    end: 1914,
    forked: true,
    tagline:
      'Steam, steel, and unprecedented prosperity — and, in its shadow, a new idea: that the state should engineer society. One revolution builds a republic of laws. The other builds the guillotine.',
    theme: {
      bg: 'linear-gradient(180deg, #1e2022 0%, #26282b 40%, #2b2a2c 75%, #1f1e21 100%)',
      accent: '#b9bec6',
      text: '#dcdee2',
      muted: '#8e9298',
      texture:
        'repeating-linear-gradient(90deg, rgba(255,255,255,0.02) 0px, rgba(255,255,255,0.02) 1px, transparent 1px, transparent 40px)',
    },
  },
  {
    id: 'modern',
    name: 'The Modern Age',
    short: 'Modern',
    dates: '1914 – 1991',
    start: 1914,
    end: 1991,
    forked: true,
    tagline:
      'The century of the total state. Collectivism — national and international — kills over one hundred million people in peacetime. Meanwhile, in the free world, the state grows quietly, program by program.',
    theme: {
      bg: 'linear-gradient(180deg, #201b1e 0%, #2a1e22 40%, #2e1e23 75%, #221a1d 100%)',
      accent: '#d98c8c',
      text: '#e2d8d8',
      muted: '#9d8b8b',
    },
  },
  {
    id: 'now',
    name: 'The Contested Present',
    short: 'Now',
    dates: '1991 – Today',
    start: 1991,
    end: 2026,
    forked: true,
    tagline:
      'The Wall falls; history is declared over. It wasn\'t. The language changes — equality becomes equity, liberalism means its opposite — but the question is the one Sumer asked: how much of your life belongs to the state?',
    theme: {
      bg: 'linear-gradient(180deg, #1d1a26 0%, #26202f 40%, #2b2231 75%, #201b28 100%)',
      accent: '#c4a3d4',
      text: '#ded8e4',
      muted: '#97909f',
    },
  },
]

export function getEra(id: string): Era {
  const era = eras.find((e) => e.id === id)
  if (!era) throw new Error(`Unknown era: ${id}`)
  return era
}