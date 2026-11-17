// ─────────────────────────────────────────────────────────────────────────────
// THE MARCH — the common man's standing, drawn as a row of figures that
// straighten up age by age: bent under a chain, then a hoe, then a yoke,
// then upright with his own tools, then striding with a briefcase.
//
// And then, in the 20th century, one of them turns round.
//
// Every figure is a pictogram on the same 48×64 grid, facing right, feet on
// the ground at y≈62, drawn with round-capped strokes so it still reads at
// 18px tall. Postures are written as joints (hip → knee → ankle → toe,
// shoulder → elbow → hand), one limb per line, so a pose can be adjusted by
// moving one point. (prettier-ignore keeps them on one line each.)
// ─────────────────────────────────────────────────────────────────────────────

export type Standing =
  'slave' | 'serf' | 'subject' | 'free' | 'citizen' | 'party'

/** The road, in order. The Party's man is not on it: he walks it backwards. */
export const MARCH: Standing[] = ['slave', 'serf', 'subject', 'free', 'citizen']

type Pt = [number, number]

export interface Figure {
  /** cx, cy, r */
  head: [number, number, number]
  /** hip → neck */
  torso: [Pt, Pt]
  /** legs (hip → knee → ankle → toe), then arms (shoulder → elbow → hand) */
  limbs: Pt[][]
  /** solid shapes: briefcase, buckets */
  fill?: string
  /** thin strokes: handles, poles */
  line?: string
  /** flat-ended bands: shackles, a hoe blade */
  band?: string
  /** a heavy flat-ended stroke: the hammer's head */
  block?: string
  /** beaded chain */
  chain?: string
  /** drawn facing left */
  mirror?: boolean
  /** a peaked cap with a star on it */
  cap?: boolean
}

// stooped, a hoe over his shoulder, the blade hanging behind
// prettier-ignore
const serf: Figure = {
  head: [31.5, 14, 5.2],
  torso: [[21, 35], [27.5, 20]],
  limbs: [
    [[21, 36], [17, 47], [13.5, 57], [17.5, 59.5]],
    [[21, 36], [27, 46.5], [26, 57], [30, 59.5]],
    [[26, 22], [22.5, 29.5], [19.5, 36]],
    [[28, 22], [33, 28], [32.5, 21.5]],
  ],
  line: 'M35 23 L8 8',
  band: 'M8.5 8 L6.5 16.5',
}

export const FIGURES: Record<Standing, Figure> = {
  // bent double, arms hanging, a chain from wrist to ankle
  // prettier-ignore
  slave: {
    head: [34, 23, 5],
    torso: [[19, 37], [29, 26]],
    limbs: [
      [[19, 37], [14, 47], [10.5, 57], [14.5, 59.5]],
      [[19, 37], [26.5, 46.5], [25.5, 57], [29.5, 59.5]],
      [[27, 27], [26, 36], [27.5, 44]],
      [[29, 27], [32, 35.5], [33, 44]],
    ],
    band: 'M30.8 44.6 L35.2 44.6 M23 55.4 L28 55.4',
    chain: 'M33.5 47 Q38 56 28.5 56.5',
  },

  serf,

  // under the yoke (sub iugum): a carrying pole, a load at each end
  // prettier-ignore
  subject: {
    head: [28.5, 12.5, 5.3],
    torso: [[22, 35], [25, 19]],
    limbs: [
      [[22, 35], [18, 46.5], [15, 57], [19, 59.5]],
      [[22, 35], [27.5, 46], [27.5, 57], [31.5, 59.5]],
      [[23.5, 21], [19, 26], [14, 21]],
      [[26, 21], [31, 26.5], [35, 21.5]],
    ],
    line: 'M3 21.5 L45 21.5 M5.5 21.5 L4 31 M5.5 21.5 L7 31 M42.5 21.5 L41 31 M42.5 21.5 L44 31',
    fill: 'M1 31 L11 31 L10 39 Q6 40.5 2 39 Z M38 31 L48 31 L47 39 Q43 40.5 39 39 Z',
  },

  // upright, his own hammer in his hand
  // prettier-ignore
  free: {
    head: [26, 9.5, 5.4],
    torso: [[23, 35], [24.5, 18]],
    limbs: [
      [[23, 35], [18.5, 46.5], [14, 57], [18, 59.5]],
      [[23, 35], [29, 46], [31, 57], [35, 59.5]],
      [[23.5, 20], [20, 27.5], [17.5, 34]],
      [[25.5, 19.5], [30, 26.5], [34, 32]],
    ],
    line: 'M33 31 L39.5 41.5',
    block: 'M35.5 44.5 L43.5 39.5',
  },

  // chin up, full stride, a briefcase
  // prettier-ignore
  citizen: {
    head: [25, 8.5, 5.4],
    torso: [[23, 35], [23.5, 17.5]],
    limbs: [
      [[23, 35], [17, 46], [11.5, 56.5], [15, 59.5]],
      [[23, 35], [30, 45.5], [33, 57.5], [37.5, 58]],
      [[24.5, 19.5], [28.5, 27], [33, 31]],
      [[23, 19.5], [18.5, 27], [13, 33]],
    ],
    fill: 'M5.5 36.5 Q5.5 35.5 6.5 35.5 L17 35.5 Q18 35.5 18 36.5 L18 43.5 Q18 44.5 17 44.5 L6.5 44.5 Q5.5 44.5 5.5 43.5 Z',
    line: 'M10 35.5 L10 33.2 L14 33.2 L14 35.5',
  },

  // "The serf is back, with a red star on his cap." — the serf, turned round
  party: { ...serf, mirror: true, cap: true },
}

/** a five-pointed star centred on 0,0, outer radius 4 */
export const STAR =
  Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5
    const r = i % 2 ? 1.6 : 4
    return `${i ? 'L' : 'M'}${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`
  }).join('') + 'Z'
