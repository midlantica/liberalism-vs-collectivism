// ─────────────────────────────────────────────────────────────────────────────
// THE SPECTRUM — the finale's script.
//
// The chart is ONE fixed artboard, 1080 × 1161, the size of the Figma frame
// "Political-spectrum5". Every layer below is an export of a Figma layer and
// sits at that layer's own x / y / w / h, so the finished chart registers with
// the original graphic at any screen size. The stage scales the artboard as a
// single object; nothing is positioned in percentages.
//
// The story is a list of STEPS. Each step is a block of ordinary text on the
// page; whichever block the reader has scrolled to is the current step, and
// the chart's state depends on nothing but that step's number. Edit the words
// freely — kicker, title and text are plain strings.
//
//   cam    the part of the artboard this step is about. On a wide screen the
//          whole chart fits and the camera stays put; on a phone it zooms and
//          pans to this rectangle so the detail can actually be read.
// ─────────────────────────────────────────────────────────────────────────────

export const ARTBOARD = { w: 1080, h: 1161 }

export interface Rect {
  x: number
  y: number
  w: number
  h: number
}

export const FULL: Rect = { x: 0, y: 0, w: ARTBOARD.w, h: ARTBOARD.h }

export interface Step {
  id: string
  act: number
  kicker: string
  title: string
  text: string
  cam: Rect
}

export const acts = [
  'One Crown',
  'The Vertical Axis',
  'The Other Revolution',
  'Two Spectrums',
  'The Stolen Word',
  'The Slide — and the Climb',
]

export const steps: Step[] = [
  // ═══════════════════════════ I · ONE CROWN ═══════════════════════════
  {
    id: 'crown',
    act: 0,
    kicker: 'For five thousand years',
    title: 'One crown.',
    text: 'Pharaoh, emperor, king, tsar. Absolute rule was the system that had "stood the test of time": one crown, total power, and everyone else a subject. There was no spectrum. There was only this.',
    cam: { x: 360, y: 860, w: 360, h: 301 },
  },

  // ════════════════════════ II · THE VERTICAL AXIS ════════════════════════
  {
    id: 'spark',
    act: 1,
    kicker: '1776',
    title: 'An idea, written down.',
    text: 'Thirteen British colonies, heirs to Magna Carta and the Glorious Revolution and steeped in Locke and Montesquieu, do the unthinkable. They revolt — not to seize the crown, but to do without one. The idea has a name: Liberalism. Small government, big individual, free market.',
    cam: { x: 560, y: 250, w: 420, h: 360 },
  },
  {
    id: 'axis',
    act: 1,
    kicker: 'A new direction',
    title: 'Straight up, out of Monarchy.',
    text: "Not left. Not right. Up. Rights come before rulers, and the state exists only to protect them. At the top: 0% government, total liberty — the anarchists' country, where nobody actually lives. Just below it is where the Founders aimed.",
    cam: { x: 280, y: 80, w: 520, h: 560 },
  },
  {
    id: 'republic',
    act: 1,
    kicker: 'A Republic',
    title: '"…if you can keep it."',
    text: 'Power divided, chained, and set against itself. Separation of powers is not a flaw in the design. It is the design — and the part most of the world has never understood. The new nation plants its flag near the top of the axis.',
    cam: { x: 300, y: 180, w: 620, h: 330 },
  },
  {
    id: 'slavery',
    act: 1,
    kicker: 'But not all were free',
    title: 'The promise outran the practice.',
    text: "Slavery had been a constant of every civilization on Earth, and the new republic did not end it. The Constitution promised more than the country yet delivered. Collecting on that promise would take eighty years and some 600,000 lives — and it was the Founders' own words that were used to demand it.",
    cam: { x: 300, y: 180, w: 620, h: 330 },
  },

  // ══════════════════════ III · THE OTHER REVOLUTION ══════════════════════
  {
    id: 'france',
    act: 2,
    kicker: '1789 · France',
    title: 'The revolution cannon fires.',
    text: 'France follows America out of Monarchy. Liberté! Égalité! Fraternité! It soars — but it never built the restraints. It did not dissolve absolute power; it handed it from the crown to "the Nation, one and indivisible." Terror, then Napoleon. The ball falls back to earth and rolls off to the Left.',
    cam: { x: 0, y: 200, w: 640, h: 961 },
  },
  {
    id: 'flare',
    act: 2,
    kicker: 'Égalité over Liberté',
    title: 'The base spreads.',
    text: 'When equality of outcome is the aim, somebody has to do the equalizing. At the foot of the freedom axis the state spreads — wide, red, and heavy. Big government, small individual.',
    cam: { x: 180, y: 800, w: 720, h: 361 },
  },
  {
    id: 'trueleft',
    act: 2,
    kicker: 'A second spectrum appears',
    title: 'The true Left.',
    text: 'It does not run up toward liberty. It runs sideways, along the floor. One way lies the international collective: workers of the world, class against class, the state as the engine of history.',
    cam: { x: 0, y: 800, w: 640, h: 361 },
  },
  {
    id: 'trueright',
    act: 2,
    kicker: '…and its mirror',
    title: 'The true Right.',
    text: 'The other way lies the national collective: the same total state, wrapped in a flag instead of a class. Two wings of one big-government bird.',
    cam: { x: 440, y: 800, w: 640, h: 361 },
  },
  {
    id: 'leftcamp',
    act: 2,
    kicker: 'Internationalism',
    title: 'Socialism. Communism.',
    text: 'The Jacobins, the Soviets, Mao, the CCP. On the order of a hundred million dead in a single century — not in battle, but at the hands of their own governments. Its softer heirs keep the method and change the vocabulary.',
    cam: { x: 0, y: 800, w: 380, h: 361 },
  },
  {
    id: 'rightcamp',
    act: 2,
    kicker: 'Nationalism',
    title: 'Fascism. National Socialism.',
    text: 'Mussolini said it plainly: "Everything within the state, nothing outside the state, nothing against the state." That is not too much liberty. It is the opposite of liberty — and it sits right beside the communists, on the same floor.',
    cam: { x: 700, y: 800, w: 380, h: 361 },
  },
  {
    id: 'tyranny',
    act: 2,
    kicker: '100% GOVT',
    title: 'Every horizontal road ends here.',
    text: 'Totalitarianism. Dictatorship. Tyranny. Left or right, the destination is the same and so is the fire. The two camps hate each other the way rival heirs do. The only way out is up.',
    cam: { x: 140, y: 900, w: 800, h: 261 },
  },

  // ═════════════════════════ IV · TWO SPECTRUMS ═════════════════════════
  {
    id: 'parties',
    act: 3,
    kicker: 'The actual US political spectrum',
    title: 'It is vertical.',
    text: 'American politics is an argument about altitude. The Founders and the libertarians near the top. Republicans and conservatives below them. The uniparty in the mixed middle. Democrats and progressives down where government is big and the individual is small.',
    cam: { x: 300, y: 230, w: 640, h: 720 },
  },
  {
    id: 'smear',
    act: 3,
    kicker: 'The smear',
    title: '"Far right."',
    text: 'The Left can only see the floor. So anyone who is not standing on their half of it must be standing on the other half. Want lower taxes, free speech, a smaller state? Fascist. Racist. Far right.',
    cam: { x: 0, y: 250, w: 720, h: 380 },
  },
  {
    id: 'realfarright',
    act: 3,
    kicker: 'Follow the arrow',
    title: 'This is the far right.',
    text: "It is down there, next door to the far left, a stone's throw from 100% government. People who loathe concentrated power cannot be fascists; fascism is concentrated power. The label is not an argument. It is a way of never having one.",
    cam: { x: 560, y: 430, w: 520, h: 500 },
  },

  // ═══════════════════════ V · THE STOLEN WORD ═══════════════════════
  {
    id: 'liberal',
    act: 4,
    kicker: 'A word with a meaning',
    title: 'Liberal.',
    text: 'From liber — free. For two centuries it meant one thing: freedom from concentrated power. Free speech, free press, free conscience, free enterprise, all under the rule of law. The Founders were liberals. This is where the word lived.',
    cam: { x: 300, y: 200, w: 620, h: 260 },
  },
  {
    id: 'stolen',
    act: 4,
    kicker: 'Then it was taken',
    title: 'Watch the label move.',
    text: 'In the 1930s the New Dealers took the name for themselves. Within a generation "liberal" meant its opposite: bigger government, higher taxes, more of your life decided for you. The original needed a qualifier just to be understood — "classical." Freedom from the state became freedom for the state.',
    cam: { x: 300, y: 200, w: 340, h: 760 },
  },

  // ═══════════════════ VI · THE SLIDE — AND THE CLIMB ═══════════════════
  {
    id: 'progressive',
    act: 5,
    kicker: '1913 · The Progressive Era',
    title: 'The first bricks.',
    text: "A new idea arrives from Europe: the state should engineer society. A federal income tax. A central bank. Washington claims a permanent share of every American's labor — and the flag starts to sink.",
    cam: { x: 0, y: 330, w: 640, h: 640 },
  },
  {
    id: 'newdeal',
    act: 5,
    kicker: '1933 · The New Deal',
    title: 'A wall goes up.',
    text: 'Alphabet agencies, price controls, cartels. The largest peacetime expansion of government in American history, and almost none of it was ever taken down again.',
    cam: { x: 0, y: 330, w: 640, h: 640 },
  },
  {
    id: 'greatsociety',
    act: 5,
    kicker: '1965 · The Great Society',
    title: 'The welfare state goes permanent.',
    text: 'Medicare, Medicaid, food stamps, federal housing, federal schooling. Trillions spent. As Reagan put it twenty years on: "We fought a war on poverty, and poverty won."',
    cam: { x: 0, y: 330, w: 640, h: 640 },
  },
  {
    id: 'debt',
    act: 5,
    kicker: 'Today',
    title: 'It has momentum now.',
    text: 'More than $30 trillion borrowed against your children. Nobody voted for this weight as a whole, and no single election lifts it. It drags the flag down the freedom axis year after year, whoever is in office.',
    cam: { x: 0, y: 330, w: 640, h: 640 },
  },
  {
    id: 'climb',
    act: 5,
    kicker: 'The top of the axis still glows',
    title: 'The way back is up.',
    text: 'This slide is not gravity. It is policy, and policy can be reversed. Smaller government, freer people. Not left, not right — up.',
    cam: { x: 280, y: 80, w: 520, h: 620 },
  },
  {
    id: 'whole',
    act: 5,
    kicker: 'The whole picture',
    title: 'Two spectrums. Pick your axis.',
    text: 'One runs along the floor, from one total state to another. The other runs straight up, away from all of them. We are not on their line at all.',
    cam: FULL,
  },
]

export const stepIndex: Record<string, number> = Object.fromEntries(
  steps.map((s, i) => [s.id, i])
)

// ─────────────────────────────────────────────────────────────────────────────
// LAYERS — in Figma's own stacking order, bottom first.
//   from / until  the steps between which the layer is on the chart
//   fx            how it arrives (see SpectrumStage.vue)
// ─────────────────────────────────────────────────────────────────────────────

export type LayerFx =
  | 'fade'
  | 'rise' // wipes upward from its foot — the freedom axis
  | 'spread' // grows outward from its centre
  | 'drop' // falls into place
  | 'slam' // stamped on
  | 'draw' // wipes along its length, top-left to bottom-right

export interface Layer extends Rect {
  id: string
  src: string
  from: string
  until?: string
  fx?: LayerFx
  alt?: string
}

const L = (
  id: string,
  ext: 'svg' | 'png' | 'webp',
  x: number,
  y: number,
  w: number,
  h: number,
  from: string,
  extra: Partial<Layer> = {}
): Layer => ({
  id,
  src: `/spectrum-art/${id}.${ext}`,
  x,
  y,
  w,
  h,
  from,
  ...extra,
})

// The "Far Right" stamp and its arrow live just outside the frame in Figma.
// They are moved onto the chart as one rigid group by this offset.
const SX = -515
const SY = 5

export const layers: Layer[] = [
  L('fire', 'webp', 0, 759.32, 1080, 401.68, 'tyranny'),
  L('flareA', 'svg', 217.04, 892.39, 652.49, 77.69, 'flare', { fx: 'spread' }),
  L('flareB', 'svg', 371.46, 892.39, 314.47, 87.53, 'flare', { fx: 'spread' }),
  L('clouds', 'webp', 0, 0, 1080, 339.84, 'axis'),
  L('skycover', 'svg', 0, 158.32, 1080, 193.03, 'axis'),
  // the faint blue wash behind the upper chart (the Mid-Section frame's own fill)
  L('bluewash', 'svg', 0, 181.5, 1080, 516, 'axis'),
  L('leftnote', 'svg', 23.5, 277.44, 274.15, 327.57, 'smear', {
    fx: 'drop',
    alt: 'The Left call these people ‘Fascists’ and ‘Racists’!',
  }),
  L('bar', 'svg', 496.57, 227.4, 112.31, 729.35, 'axis', {
    fx: 'rise',
    alt: 'The freedom axis: blue at the top, red at the foot',
  }),
  L('uniparty', 'svg', 325.17, 558.55, 183, 121.98, 'parties', {
    alt: 'Uniparty RINOs',
  }),
  L('democrats', 'svg', 325.17, 780.51, 183, 143.04, 'parties', {
    alt: 'Democrats, Progressives — not liberal',
  }),
  L('republicans', 'svg', 325.17, 348.55, 183, 132, 'parties', {
    alt: 'Republicans, Conservatives',
  }),
  L('libertarians', 'svg', 641.26, 258.49, 132.12, 22.72, 'parties', {
    alt: 'Libertarians',
  }),
  L('mixed', 'svg', 643.79, 585.96, 158.82, 79.84, 'parties', {
    alt: 'Mixed government and economy',
  }),
  L('biggovt', 'svg', 643.18, 846.1, 239.36, 74.4, 'flare', {
    alt: 'Big government, small individual',
  }),
  L('founders', 'png', 348.2, 269, 136.79, 83.82, 'republic', {
    fx: 'drop',
    alt: 'US Founders — the Betsy Ross and Gadsden flags',
  }),
  L('arrowbar', 'svg', 120.05, 976.91, 838.89, 165.09, 'trueleft'),
  L('fascist', 'png', 973.36, 1058, 82.14, 82.79, 'rightcamp', {
    fx: 'drop',
    alt: 'Fascism',
  }),
  L('nazi', 'svg', 973.36, 965.43, 82.14, 82.79, 'rightcamp', {
    fx: 'drop',
    alt: 'National Socialism',
  }),
  L('communist', 'svg', 20.28, 1067.97, 84.7, 80.21, 'leftcamp', {
    fx: 'drop',
    alt: 'Communism',
  }),
  L('socialist', 'png', 20.28, 976.91, 84.7, 80.21, 'leftcamp', {
    fx: 'drop',
    alt: 'Socialism',
  }),
  L('tyranny', 'svg', 202.98, 1110.57, 686.41, 38.57, 'tyranny', {
    alt: 'Totalitarianism / Dictatorship / Tyranny',
  }),
  L('govt100', 'svg', 411.59, 1041.28, 269.23, 66.36, 'tyranny', {
    fx: 'drop',
    alt: '100% government',
  }),
  L('trueleft', 'svg', 190.88, 958.28, 296, 70, 'trueleft', {
    alt: 'True Left',
  }),
  L('crown', 'svg', 496.88, 958.28, 82.65, 76.71, 'crown', {
    alt: 'Monarchy',
  }),
  L('trueright', 'svg', 589.53, 958.28, 312, 70, 'trueright', {
    alt: 'True Right',
  }),
  L('internationalism', 'svg', 22.35, 928.83, 182.17, 20.88, 'leftcamp', {
    alt: 'Internationalism',
  }),
  L('nationalism', 'svg', 931.69, 928.83, 125.62, 20.88, 'rightcamp', {
    alt: 'Nationalism',
  }),
  L('mao', 'png', 92.99, 1086.65, 78.47, 52.41, 'leftcamp', { fx: 'drop' }),
  L('ccp', 'png', 745.59, 1031.63, 84.52, 54.14, 'rightcamp', { fx: 'drop' }),
  L('title', 'svg', 0, 0, 1080, 90.99, 'crown', { alt: 'Political Spectrum' }),
  L('anarchists', 'svg', 0, 90.34, 1080, 75.97, 'axis', { alt: 'Anarchists' }),
  L('zerogovt', 'svg', 421.85, 102.82, 234.31, 78.89, 'axis', {
    fx: 'drop',
    alt: '0% government',
  }),
  L('freedom', 'svg', 370.84, 190.38, 338.33, 38.34, 'axis', {
    alt: 'Freedom / Liberty',
  }),
  L('farright', 'svg', 900.92, 820, 170, 86, 'rightcamp', {
    alt: 'Far Right — not liberals! They hate liberals!',
  }),
  L('farleft', 'svg', 23, 820, 170, 86, 'leftcamp', {
    alt: 'Far Left — not liberals! They hate liberals!',
  }),
  L('woke', 'svg', 137.96, 1030.06, 95.33, 53.86, 'leftcamp', {
    alt: 'ESG, DEI, CRT, BLM',
  }),
  L('german', 'svg', 1034.79, 956.1, 40.15, 29.35, 'rightcamp'),
  L('italy', 'svg', 1034.79, 1051.46, 40.15, 28.95, 'rightcamp'),
  L('france', 'svg', 10.4, 963.99, 42.06, 30.93, 'leftcamp'),
  L('russia', 'svg', 7.99, 1059.38, 44.19, 32.31, 'leftcamp'),
  L('eu', 'svg', 229.84, 885.58, 56.86, 56.86, 'leftcamp', { alt: 'EU' }),
  L(
    'stamparrow',
    'svg',
    1186.73 + SX,
    504.39 + SY,
    299.3,
    305.78,
    'realfarright',
    {
      fx: 'draw',
    }
  ),
  L(
    'stamptext',
    'svg',
    1246.49 + SX,
    485.47 + SY,
    225.57,
    211.91,
    'realfarright',
    {
      alt: 'This is the “Far Right”',
    }
  ),
  L('stamp', 'svg', 1098.65 + SX, 455.38 + SY, 97.95, 97.95, 'smear', {
    fx: 'slam',
    alt: '“Far Right” — struck out',
  }),
]

// ── the Liberalism card: shut in the finished chart, open while it is read ──
export const CARD = {
  x: 642.19,
  y: 299.05,
  w: 248.35,
  hClosed: 114.56,
  hOpen: 281,
}

// ── the US flag on the freedom axis: its top edge, step by step ──
export const FLAG = { x: 509.68, w: 60.65, h: 43.8 }
export const flagLevels: Array<[string, number]> = [
  ['republic', 347.54],
  ['progressive', 410],
  ['newdeal', 490],
  ['greatsociety', 575],
  ['debt', 668],
]

// ── the wall of programs rises here, bottom-up ──
export const WALL: Rect = { x: 22, y: 612, w: 296, h: 202 }

// ── the French cannonball: out of the crown, up, and off to the Left ──
export const BALL_PATH =
  'M538 990 C 520 700, 500 420, 452 330 C 420 300, 400 420, 372 880 ' +
  'C 350 760, 318 740, 296 884 C 280 820, 258 812, 240 888 ' +
  'C 180 890, 110 930, 31 979'
