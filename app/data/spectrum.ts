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

import type { ShotPlan } from '~/utils/cannonShot'

export const ARTBOARD = { w: 1080, h: 1161 }

export interface Rect {
  x: number
  y: number
  w: number
  h: number
}

export const FULL: Rect = { x: 0, y: 0, w: ARTBOARD.w, h: ARTBOARD.h }

/** Act VI's frame from 1913 on: the wall on the left, the flag on the axis.
 *  One frame for every step of the slide, so the camera holds still while the
 *  flag sinks and the wall rises, instead of lurching between them. */
const SLIDE: Rect = { x: 0, y: 300, w: 640, h: 540 }

export interface Step {
  id: string
  act: number
  kicker: string
  title: string
  text: string
  cam: Rect
  /** Act VI only: the year whose federal-spending reading sits under the step */
  spend?: number
}

export const acts = [
  'The Line You Were Taught',
  'The Other Axis',
  'The Other Revolution',
  'Dueling Spectrums',
  'The Stolen Word',
  'The Slide — and the Climb',
]

export const steps: Step[] = [
  // ═════════════════ I · THE LINE YOU WERE TAUGHT ═════════════════
  {
    id: 'taught',
    act: 0,
    kicker: 'What everyone knows',
    title: 'Politics runs left to right.',
    text: 'Communists at one end. Fascists at the other. Everybody else strung out in between, and the further you stand from the Left, the closer you must be to the Nazis. You have seen this line all your life. It is on the news and in the classroom. The words come from the French Assembly of 1789: those who wanted the Revolution to go further sat on the left, those who wanted it to stop sat on the right.',
    cam: { x: 0, y: 300, w: 1080, h: 470 },
  },
  {
    id: 'ends',
    act: 0,
    kicker: 'Look at the two ends',
    title: 'They are the same place.',
    text: 'One party. One leader. Secret police, camps, a planned economy, and no part of your life the state does not claim. Mussolini, a socialist editor before he was a fascist, said it for both of them: "Everything within the State, nothing outside the State, nothing against the State." A line whose two ends meet is not measuring what it says it measures.',
    cam: { x: 0, y: 300, w: 1080, h: 470 },
  },
  {
    id: 'floor',
    act: 0,
    kicker: 'So put it where it belongs',
    title: 'That line is the floor.',
    text: 'Left to right, it only ever measured which kind of collective would own you: the international one — Socialism, Communism — or the national one — Fascism, National Socialism. Every point on it is big government. Both ends are 100%. And it leaves a question hanging: where do the people go who want less of the state altogether?',
    cam: { x: 0, y: 560, w: 1080, h: 601 },
  },

  // ════════════════════════ II · THE OTHER AXIS ════════════════════════
  {
    id: 'crown',
    act: 1,
    kicker: 'For five thousand years',
    title: 'Everyone lived on the floor.',
    text: 'Pharaoh, emperor, king, tsar. Before there were parties there was the crown: one man, total power, and everyone else a subject. Monarchy sits at the dead centre of the floor, and for nearly all of history there was nowhere else to stand.',
    cam: { x: 190, y: 830, w: 700, h: 331 },
  },
  {
    id: 'spark',
    act: 1,
    kicker: '1776',
    title: 'An idea, written down.',
    text: 'Thirteen British colonies, heirs to Magna Carta and the Glorious Revolution and steeped in Locke and Montesquieu, do the unthinkable. They revolt — not to seize the crown, but to do without one. The idea will later be called Liberalism. Small government, big individual, free market.',
    cam: { x: 440, y: 215, w: 480, h: 370 },
  },
  {
    id: 'axis',
    act: 1,
    kicker: 'A second spectrum',
    title: 'Straight up, across the first.',
    text: "Not left. Not right. Up. It runs at right angles to the floor, because it measures something the floor cannot: how much of your life is your own. At the top, 0% government — the anarchists' country, where nobody actually lives. Just below it is where the Founders aimed.",
    cam: { x: 230, y: 80, w: 620, h: 620 },
  },
  {
    id: 'republic',
    act: 1,
    kicker: 'A Republic',
    title: '"…if you can keep it."',
    text: 'Power divided, chained, and set against itself. Separation of powers is not a flaw in the design. It is the design — and the part most of the world has never understood. The new nation plants its flag near the top of the axis.',
    cam: { x: 270, y: 190, w: 660, h: 340 },
  },
  {
    id: 'slavery',
    act: 1,
    kicker: 'But not all were free',
    title: 'The promise outran the practice.',
    text: "The new Republic did not end slavery. Winning independence from the British Empire had taken everything the colonies had. The Constitution promised more than the country yet delivered. Collecting on that promise would take eighty years and some 750,000 lives — and it was the Founders' own words that were used to demand it.",
    cam: { x: 270, y: 190, w: 660, h: 340 },
  },

  // ══════════════════════ III · THE OTHER REVOLUTION ══════════════════════
  {
    id: 'france',
    act: 2,
    kicker: '1789 · France',
    title: 'The revolution cannon fires.',
    text: 'France follows America out of Monarchy. Liberté! Égalité! Fraternité! It soars — but it never built the restraints. It did not dissolve absolute power; it handed it from the crown to "the Nation, one and indivisible." Terror, then Napoleon. The ball falls back to the floor and rolls off to the Left.',
    cam: { x: 0, y: 200, w: 640, h: 961 },
  },
  {
    id: 'flare',
    act: 2,
    kicker: 'Égalité over Liberté',
    title: 'The base spreads.',
    text: 'When equality of outcome is the aim, somebody has to do the equalizing. Much of Europe followed France, not America: votes and some guaranteed rights, but an all-powerful state handing them down. At the foot of the freedom axis the state spreads — wide, red, and heavy. As many as a hundred million dead in one century lie along that floor.',
    cam: { x: 140, y: 780, w: 800, h: 381 },
  },

  // ═════════════════════════ IV · DUELING SPECTRUMS ═════════════════════════
  {
    id: 'parties',
    act: 3,
    kicker: 'The actual US political spectrum',
    title: 'It runs up the other axis.',
    text: 'American politics is an argument about altitude: how much should government do? Measure each side by that, and the Founders, the original liberals, stand near the top with the libertarians. Republicans and conservatives, when they mean it, come next. In the mixed middle sits the uniparty: the career politicians of both parties, who quarrel on camera and vote together to grow the state. Democrats and progressives stand lower, where government is big and the individual is small. They call themselves liberal; the original liberals stood at the other end.',
    cam: { x: 170, y: 165, w: 770, h: 795 },
  },
  {
    id: 'smear',
    act: 3,
    kicker: 'The smear',
    title: '"Far right."',
    text: 'The Left can only see the floor. So anyone who is not standing on their half of it must be standing on the other half. Want lower taxes, free speech, a smaller state? Fascist. Racist. Far right.',
    cam: { x: 0, y: 250, w: 720, h: 400 },
  },
  {
    id: 'realfarright',
    act: 3,
    kicker: 'Follow the arrow',
    title: 'This is the far right.',
    text: "It is down there, next door to the far left, a stone's throw from 100% government. People who loathe concentrated power cannot be fascists; Fascism is concentrated power. The label is not an argument. It is a way of never having one.",
    cam: { x: 560, y: 430, w: 520, h: 500 },
  },

  // ═══════════════════════ V · THE STOLEN WORD ═══════════════════════
  {
    id: 'liberal',
    act: 4,
    kicker: 'A word with a meaning',
    title: 'Liberal.',
    text: 'From liber — free. For more than a century it meant one thing: freedom from concentrated power. Free speech, free press, free conscience, free enterprise, all under the rule of law. The Founders were liberals. This is where the word lived.',
    cam: { x: 270, y: 200, w: 660, h: 280 },
  },
  {
    id: 'stolen',
    act: 4,
    kicker: 'Then it was taken',
    title: 'Same word. Opposite meaning.',
    text: 'In the 1930s the New Dealers took the name for themselves. Within a generation "liberal" meant its opposite: bigger government, higher taxes, more of your life decided for you. The original had to be relabeled just to be understood — "classical" Liberalism, or even "Neo-Liberalism." Freedom from the state became freedom for the state.',
    cam: { x: 270, y: 220, w: 420, h: 730 },
  },

  // ═══════════════════ VI · THE SLIDE — AND THE CLIMB ═══════════════════
  {
    id: 'growth',
    act: 5,
    kicker: '1789–1860 · The young Republic',
    title: 'The freest people on Earth.',
    text: 'For seventy years the federal government is almost invisible. It delivers the mail, keeps a small army and collects a tariff at the ports. There is no income tax. A farmer can live his whole life and never meet a federal official. Thirteen states on the Atlantic become thirty-three, reaching the Pacific. The freest people on Earth, that is, if you were free: by 1860 four million were enslaved.',
    cam: { x: 270, y: 215, w: 680, h: 420 },
    spend: 1830,
  },
  {
    id: 'civilwar',
    act: 5,
    kicker: '1861–1870 · The Civil War',
    title: 'A new birth of freedom.',
    text: 'The war settles what the Founding left open, and three amendments write it into the Constitution. The 13th abolishes slavery. The 14th makes the freedmen citizens and, for the first time, binds the states to due process and equal protection. The 15th gives them the vote. The war also leaves Washington stronger than the states for good, and it tries out the first income tax, which lapses in 1872.',
    cam: { x: 270, y: 215, w: 680, h: 420 },
    spend: 1865,
  },
  {
    id: 'gilded',
    act: 5,
    kicker: '1870–1913 · The Gilded Age',
    title: 'Gilded? It was golden.',
    text: 'In forty years the American economy grows about fivefold and passes Britain to become the largest on Earth. Railroads span the continent. Steel, oil, electric light, the telephone, the automobile and the airplane all arrive. More than twenty million immigrants cross an ocean to get in. Through all of it Washington spends about three cents of every dollar the country earns, and takes no tax on income. Its critics name the children in the mills and Jim Crow. But children had worked on every farm on Earth; what sent them to school was the wealth this age made. And Jim Crow had to be written into law, because the market kept undoing it: a bigot who turns away good workers or paying customers hands them to his rival.',
    cam: { x: 270, y: 215, w: 680, h: 420 },
    spend: 1900,
  },
  {
    id: 'progressive',
    act: 5,
    kicker: '1913 · The Progressive Era',
    title: 'The first bricks.',
    text: "A new idea arrives from Europe: the state should engineer society, and experts should run it. In a single year the 16th Amendment brings a permanent federal income tax, the 17th takes the Senate away from the state legislatures, and the Federal Reserve is given the money. Washington now has a hold on every American's life, and a claim on their pay, at first on only the richest few. This is where the slide begins.",
    cam: SLIDE,
    spend: 1913,
  },
  {
    id: 'ww1',
    act: 5,
    kicker: '1917–1929 · War, then the Twenties',
    title: 'The ratchet clicks.',
    text: 'The Great War shows what the new machinery can do: a top tax rate of 77 percent, the railroads run from Washington, men jailed for what they said. Harding and Coolidge cut it back and the Twenties roar. But it never returns to where it started. Each emergency leaves the state a little larger than the last one did.',
    cam: SLIDE,
    spend: 1925,
  },
  {
    id: 'newdeal',
    act: 5,
    kicker: '1933 · The New Deal',
    title: 'A wall goes up.',
    text: 'Alphabet agencies, price controls, cartels. The largest peacetime expansion of government in American history. The courts struck some of it down, but much of it was never taken down again. This is when its builders take the name "liberal" with them.',
    cam: SLIDE,
    spend: 1940,
  },
  {
    id: 'greatsociety',
    act: 5,
    kicker: '1965 · The Great Society',
    title: 'The welfare state goes permanent.',
    text: 'Medicare, Medicaid, food stamps, federal housing, federal schooling. Trillions spent. As Reagan put it in 1988: "Some years ago, the Federal Government declared war on poverty, and poverty won."',
    cam: SLIDE,
    spend: 1970,
  },
  {
    id: 'debt',
    act: 5,
    kicker: 'Today',
    title: 'It has momentum now.',
    text: 'More than {debt} borrowed against your children. Counting the states and cities, government now spends more than a third of everything the country produces. Nobody voted for this weight as a whole, and no single election lifts it. This is not yet the floor. But it is a long way from where the flag was planted, and a state this size does not sit still. It does things to the people underneath it.',
    cam: SLIDE,
    spend: 2024,
  },
  {
    id: 'whole',
    act: 5,
    kicker: 'The whole picture',
    title: 'Two spectrums. Pick your axis.',
    text: 'One runs along the floor, from one total state to another. The other runs straight up, away from all of them. We are not on their line at all. Next: what the slide down it does to a people.',
    cam: FULL,
  },
]

export const stepIndex: Record<string, number> = Object.fromEntries(
  steps.map((s, i) => [s.id, i])
)

// ─────────────────────────────────────────────────────────────────────────────
// LAYERS — in Figma's own stacking order, bottom first.
//   from / until  the steps between which the layer is on the chart
//   back          a later step at which a layer that has left comes back
//   fx            how it arrives (see SpectrumStage.vue)
//   src           the file, where it is not /spectrum-art/<id>.<ext>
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
  back?: string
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

/** the centre line of the freedom axis, and of the whole chart */
export const AXIS_X = 539.5

export const layers: Layer[] = [
  L('fire', 'webp', 0, 759, 1080, 402, 'floor'),
  // the foot of the axis flaring along the floor
  L('base', 'svg', 216, 892.39, 652, 83, 'flare', {
    fx: 'spread',
    src: '/red-base-arrows-spread.svg',
  }),
  L('clouds', 'webp', 0, 0, 1080, 340, 'axis'),
  L('skycover', 'svg', 0, 158.32, 1080, 194, 'axis'),
  // the blue wash over the upper chart (the Mid-Section frame's own fill,
  // hard-light over the sky — blended in SpectrumStage.vue)
  L('bluewash', 'svg', 0, 0.5, 1080, 787, 'axis'),
  // the note steps aside for Act VI: the wall of programs is built in its column
  L('leftnote', 'svg', 24.2, 262.95, 273, 266, 'smear', {
    until: 'growth',
    back: 'whole',
    fx: 'drop',
    alt: 'The Left call these people ‘Fascists’ and ‘Racists’!',
  }),
  L('bar', 'svg', 483.34, 227.12, 113, 730, 'axis', {
    fx: 'rise',
    alt: 'The freedom axis: blue at the top, red at the foot',
  }),
  // the axis names itself — but stands aside while the flag is travelling it
  L('actual', 'svg', 492.2, 432.5, 95, 515, 'parties', {
    until: 'growth',
    back: 'whole',
    alt: 'The actual US political spectrum',
  }),
  L('republic', 'svg', 466.2, 301.5, 145, 125, 'republic', {
    fx: 'drop',
    alt: 'Republic. Liberalism — relabeled ‘classical Liberalism’ or even ‘Neo-Liberalism’',
  }),
  // one name on each side of FREEDOM/LIBERTY, up under the anarchists
  L('libertarians', 'svg', 181.67, 176.54, 133, 23, 'parties', {
    alt: 'Libertarians',
  }),
  L('libertarians2', 'svg', 746.16, 176.54, 133, 23, 'parties', {
    src: '/spectrum-art/libertarians.svg',
  }),
  L('uniparty', 'svg', 289.2, 585.5, 183, 103, 'parties', {
    alt: 'The Uniparty',
  }),
  L('democrats', 'svg', 289.2, 765.46, 183, 168, 'parties', {
    alt: 'Democrats, Progressives — not liberal',
  }),
  L('republicans', 'svg', 289.2, 390.39, 183, 113, 'parties', {
    alt: 'Republicans, Conservatives',
  }),
  L('mixed', 'svg', 638.8, 640.12, 159, 80, 'parties', {
    alt: 'Mixed government and economy',
  }),
  L('biggovt', 'svg', 638.26, 842.92, 256, 77, 'flare', {
    alt: 'Big government, small individual',
  }),
  L('founders', 'png', 312.31, 265.13, 137, 117, 'republic', {
    fx: 'drop',
    alt: 'Liberals: the US Founders — the Betsy Ross and Gadsden flags',
  }),
  // with its drop shadow, which spills past the bar's own box
  L('arrowbar', 'svg', 104.05, 975.91, 871, 186, 'floor'),
  L('fascist', 'png', 973.36, 1058, 82.14, 82.79, 'floor', {
    fx: 'drop',
    alt: 'Fascism',
  }),
  L('nazi', 'svg', 973.36, 965.43, 82.14, 82.79, 'floor', {
    fx: 'drop',
    alt: 'National Socialism',
  }),
  L('communist', 'svg', 20.28, 1067.97, 84.7, 80.21, 'floor', {
    fx: 'drop',
    alt: 'Communism',
  }),
  L('socialist', 'png', 20.28, 976.91, 84.7, 80.21, 'floor', {
    fx: 'drop',
    alt: 'Socialism',
  }),
  L('tyranny', 'svg', 202.98, 1110.57, 685, 39, 'floor', {
    alt: 'Tyranny / Dictatorship / Totalitarianism',
  }),
  L('govt100', 'svg', 411.59, 1041.28, 270, 67, 'floor', {
    fx: 'drop',
    alt: '100% government',
  }),
  L('trueleft', 'svg', 190.88, 958.28, 296, 70, 'floor', {
    alt: 'True Left',
  }),
  // dead centre of the floor, under the foot of the axis
  L('crown', 'svg', AXIS_X - 41.5, 958.28, 83, 77, 'crown', {
    alt: 'Monarchy',
  }),
  L('trueright', 'svg', 589.53, 958.28, 312, 70, 'floor', {
    alt: 'True Right',
  }),
  L('internationalism', 'svg', 22.35, 928.84, 148, 21, 'floor', {
    alt: 'International',
  }),
  L('nationalism', 'svg', 967.15, 928.84, 92, 21, 'floor', {
    alt: 'National',
  }),
  L('mao', 'png', 94.73, 1100.95, 59.55, 39.77, 'floor', { fx: 'drop' }),
  L('ccp', 'png', 757.27, 1039.11, 61.16, 39.17, 'floor', { fx: 'drop' }),
  L('title', 'svg', 0, 0, 1080, 90.99, 'taught', { alt: 'Political Spectrum' }),
  // the band behind the anarchists is a soft-light wash over the sky: a blend
  // an <img> cannot do from inside itself, so it is a layer of its own
  L('anarband', 'svg', 0, 90.34, 1080, 76, 'axis'),
  L('anarchists', 'svg', 0, 90.34, 1080, 76, 'axis', { alt: 'Anarchists' }),
  L('zerogovt', 'svg', 421.85, 102.82, 234.31, 78.89, 'axis', {
    fx: 'drop',
    alt: '0% government',
  }),
  L('freedom', 'svg', 370.84, 190.38, 338.33, 38.34, 'axis', {
    alt: 'Freedom / Liberty',
  }),
  L('farright', 'svg', 900.92, 814, 170, 92, 'floor', {
    alt: 'Far Right — not liberals! They hate liberals!',
  }),
  L('farleft', 'svg', 23, 814, 170, 92, 'floor', {
    alt: 'Far Left — not liberals! They hate liberals!',
  }),
  L('woke', 'svg', 137.96, 1030.06, 96, 54, 'floor', {
    alt: 'ESG, DEI, CRT, BLM',
  }),
  L('german', 'svg', 1034.79, 956.1, 41, 30, 'floor'),
  L('italy', 'svg', 1034.79, 1051.46, 41, 29, 'floor'),
  L('france', 'svg', 10.4, 963.99, 43, 31, 'floor'),
  L('russia', 'svg', 7.99, 1059.38, 45, 33, 'floor'),
  L('eu', 'svg', 229.84, 885.58, 56.86, 56.86, 'floor', { alt: 'EU' }),
  L('stamparrow', 'svg', 669, 586.13, 309, 222, 'realfarright', {
    fx: 'draw',
  }),
  L('stamptext', 'svg', 723.82, 564.58, 255, 174, 'realfarright', {
    alt: 'This is the “Far Right”',
  }),
  L('stamp', 'svg', 581.64, 524.68, 98, 98, 'smear', {
    fx: 'slam',
    alt: '“Far Right” — struck out',
  }),
]

// ── the Liberalism card: open while it is read and in the finished chart,
//    tucked shut in between ──
export const CARD = { x: 637.2, y: 252, w: 248, hClosed: 115, hOpen: 271 }
// Figma exports an emoji as a solid box. The art in /spectrum-art is the two
// card exports in /public with those boxes taken out, and the emoji are set
// as live type where the boxes were: [emoji, x, y] in the card's own pixels,
// each in a 14px square. Only the first shows while the card is shut.
export const cardEmoji: Array<[string, number, number]> = [
  ['🗣️', 22.66, 80.73],
  ['📰', 22.66, 97.73],
  ['🙏', 22.66, 115.73],
  ['💭', 211.23, 115.73],
  ['📜', 22.66, 132.73],
  ['👥', 22.66, 149.73],
  ['⚖️', 22.66, 173.73],
  ['🧠', 22.66, 191.73],
  ['📈', 22.66, 215.73],
  ['💼', 22.66, 232.73],
]

// ── the US flag on the freedom axis: its top edge, step by step. It is
//    planted just under the Republic, holds there for a century and more,
//    and only then starts down. ──
export const FLAG = { x: AXIS_X - 30.33, w: 60.65, h: 43.8 }
export const flagLevels: Array<[string, number]> = [
  ['republic', 440],
  ['civilwar', 432],
  ['progressive', 478],
  ['ww1', 508],
  ['newdeal', 580],
  ['greatsociety', 660],
  ['debt', 735],
]

// ── the name under the flag. The Republic's own plate names it at first;
//    the tag appears once the flag is moving, and is renamed as it sinks. ──
export const flagNames: Array<[string, string, string]> = [
  ['progressive', 'Still Liberalism?!', '#2c2fc4'],
  ['newdeal', 'Progressivism', '#6a2c9c'],
  ['greatsociety', 'Welfare State', '#96297a'],
  ['debt', 'Democratic Socialism?', '#b02a3c'],
]

// ── a caption beside the flag for the long years it held its ground ──
export const eraNotes: Record<string, { head: string; lines: string[] }> = {
  growth: {
    head: '1789–1860',
    lines: ['13 states become 33', 'No income tax', 'A tariff pays for it all'],
  },
  civilwar: {
    head: 'The Constitution, amended',
    lines: [
      '1865: 13th, slavery abolished',
      '1868: 14th, equal protection',
      '1870: 15th, the vote',
    ],
  },
  gilded: {
    head: '1870–1913',
    lines: [
      'The economy grows fivefold',
      'Rail, steel, oil, electric light',
      '20 million immigrants arrive',
    ],
  },
}

// ── the wall of programs rises here, bottom-up, in the column the Left's
//    note leaves free during Act VI ──
export const WALL: Rect = { x: 22, y: 330, w: 258, h: 470 }

// ── the French cannonball: fired out of the crown, up toward the Republic,
//    and back down to the floor, where it bounces off to the Left and rolls
//    to a stop on France's own flag in the corner. A real flight under
//    gravity (see utils/cannonShot.ts): the floor is the level of the True
//    Left arrow, and the resting place is the French flag's centre. ──
export const SHOT: ShotPlan = {
  from: [AXIS_X, 977],
  apex: [388, 325],
  floor: 977,
  rest: 31.5,
  radius: 23,
  gravity: 2000,
  bounce: 0.42,
  grip: 0.85,
}

// ── Act I: the left–right line the reader was taught, before it is dropped
//    to the floor. Tags sit along it at these x positions (artboard px). ──
export const TAUGHT_Y = 520
export const taughtTags: Array<{
  x: number
  label: string
  end?: boolean
  orphan?: boolean
}> = [
  { x: 110, label: 'Communists', end: true },
  { x: 285, label: 'Socialists' },
  { x: 440, label: 'Democrats', orphan: true },
  { x: 628, label: 'Republicans', orphan: true },
  { x: 808, label: 'Conservatives', orphan: true },
  { x: 980, label: 'Fascists', end: true },
]

// ─────────────────────────────────────────────────────────────────────────────
// THE BILL — federal spending as a share of GDP, the one number that runs
// under Act VI. Peacetime years are the story; the two war peaks are shown so
// the ratchet can be seen: up for the emergency, never all the way back down.
// Source: OMB Historical Tables (1930 on); earlier years are the standard
// estimates from Treasury receipts and outlays against reconstructed GDP.
// ─────────────────────────────────────────────────────────────────────────────
/** shown on the Sources page */
export const SPENDING_SOURCE =
  'Federal spending as a share of GDP. 1930 on: OMB Historical Tables, Table 1.2. Earlier years: federal outlays (Census, Historical Statistics of the United States, Series Y 457) against nominal GDP (MeasuringWorth).'

export const spending: Array<[year: number, pctOfGdp: number]> = [
  [1792, 2],
  [1830, 2],
  [1860, 2],
  [1865, 13],
  [1870, 4],
  [1900, 3],
  [1913, 2.5],
  [1919, 24],
  [1925, 3.5],
  [1933, 8],
  [1940, 10],
  [1945, 41],
  [1950, 15],
  [1970, 19],
  [1985, 22],
  [2000, 18],
  [2020, 31],
  [2024, 23],
]
