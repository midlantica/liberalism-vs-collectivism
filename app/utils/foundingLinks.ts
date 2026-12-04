import {
  foundingTexts,
  type FoundingChange,
  type FoundingText,
} from '~/data/founding'

/**
 * EVERY PLACE IN THE FOUNDING TEXTS HAS AN ADDRESS, to send to someone:
 *   /constitution                        the whole text
 *   /constitution/preamble               We the People
 *   /constitution/article-1              an article
 *   /constitution/article-1/section-8    one of its sections
 *   /constitution/signers
 *   /constitution/amendments             the part after the signers
 *   /constitution/amendment-14           an amendment
 *   /constitution/amendment-14/section-1 one of its sections
 *   /bill-of-rights/amendment-2          the ten, as proposed in 1789
 *   /declaration, /declaration/signers
 * Add ?as=signed for the Constitution as signed in 1787, or ?changes=shown
 * for today's reading with the changes marked. Roman numerals work too
 * (/constitution/article-i). The page opens the sheet at the place
 * (pages/[...slug].vue), and the sheet keeps the address bar on whatever is
 * in view (FoundingTexts.vue).
 */

export interface FoundingSpot {
  /** the block's index in the text */
  i: number
  /** its address under the text: 'article-1/section-8' */
  path: string
  /** how it is named: 'Article I, Section 8' */
  label: string
  /** and in short, as lawyers write it: 'Art. I, § 8' */
  short: string
}

const ROMAN: [number, string][] = [
  [50, 'L'],
  [40, 'XL'],
  [10, 'X'],
  [9, 'IX'],
  [5, 'V'],
  [4, 'IV'],
  [1, 'I'],
]
export function toRoman(n: number) {
  let out = ''
  for (const [v, s] of ROMAN) {
    while (n >= v) {
      out += s
      n -= v
    }
  }
  return out
}
export function fromRoman(s: string) {
  const v: Record<string, number> = { I: 1, V: 5, X: 10, L: 50 }
  const r = s.toUpperCase()
  let n = 0
  for (let k = 0; k < r.length; k++) {
    const a = v[r[k]!] ?? NaN
    const b = v[r[k + 1]!] ?? 0
    n += a < b ? -a : a
  }
  return n
}

/** every place in a text a link can land, in reading order */
export function spotsOf(t: FoundingText): FoundingSpot[] {
  const out: FoundingSpot[] = []
  let parent: { path: string; label: string; short: string } | null = null
  for (const [i, b] of t.blocks.entries()) {
    if ('p' in b) {
      if (b.lead)
        out.push({
          i,
          path: 'preamble',
          label: 'The Preamble',
          short: 'Preamble',
        })
    } else if ('h' in b) {
      const art = b.h.match(/^Article\. ([IVX]+)\.$/)
      const am = b.h.match(/^Amendment ([IVXL]+)$/)
      const sec = b.h.match(/^Section\.? (\d+)\.$/)
      if (art || am) {
        const n = (art ?? am)![1]!
        const kind = art ? 'Article' : 'Amendment'
        parent = {
          path: `${kind.toLowerCase()}-${fromRoman(n)}`,
          label: `${kind} ${n}`,
          short: `${art ? 'Art.' : 'Amend.'} ${n}`,
        }
        out.push({ i, ...parent })
      } else if (sec && parent) {
        out.push({
          i,
          path: `${parent.path}/section-${sec[1]}`,
          label: `${parent.label}, Section ${sec[1]}`,
          short: `${parent.short}, § ${sec[1]}`,
        })
      }
    } else if ('part' in b) {
      parent = null
      out.push({ i, path: 'amendments', label: b.part, short: 'Amendments' })
    } else if ('signers' in b) {
      parent = null
      out.push({ i, path: 'signers', label: 'The Signers', short: 'Signers' })
    }
  }
  return out
}

const spotCache = new Map<string, FoundingSpot[]>()
export function spotsFor(t: FoundingText) {
  let s = spotCache.get(t.id)
  if (!s) spotCache.set(t.id, (s = spotsOf(t)))
  return s
}

/**
 * The text and place an address names, from its parts after the domain:
 * ['constitution', 'article-1', 'section-8']. Undefined if it names none.
 */
export function foundingAt(segments: string[]) {
  const [id, ...rest] = segments.map((s) => s.toLowerCase())
  const text = foundingTexts.find((t) => t.id === id)
  if (!text) return undefined
  if (!rest.length) return { text, spot: undefined }
  // article-i → article-1
  const path = rest
    .map((s) =>
      s.replace(
        /^(article|amendment|section)-([ivxl]+)$/,
        (_, k, r) => `${k}-${fromRoman(r)}`
      )
    )
    .join('/')
  const spot = spotsFor(text).find((s) => s.path === path)
  return spot ? { text, spot } : undefined
}

/** the address of a text, or of a place in it */
export function foundingPath(
  t: FoundingText,
  spot?: FoundingSpot,
  reading?: { signed?: boolean; marked?: boolean }
) {
  const q = reading?.signed
    ? '?as=signed'
    : reading?.marked
      ? '?changes=shown'
      : ''
  return `/${t.id}${spot ? `/${spot.path}` : ''}${q}`
}

/** a paragraph as it reads today: the amendments' changes set in */
function readToday(text: string, changes: FoundingChange[]) {
  for (const c of changes) {
    if (c.old && text.includes(c.old)) {
      text = text.replace(c.old, c.new ?? '')
    } else if (c.after && c.new && text.includes(c.after)) {
      text = text.replace(c.after, `${c.after} ${c.new}`)
    }
  }
  return text.replace(/ {2,}/g, ' ').trim()
}

/**
 * The words at a place, for a link's preview: the first paragraph under it
 * as it reads today, cut short at a word.
 */
export function foundingExcerpt(t: FoundingText, spot?: FoundingSpot) {
  const changes = t.amended?.changes ?? []
  let words = ''
  const start = spot?.i ?? 0
  const b0 = t.blocks[start]
  if (b0 && 'signers' in b0) {
    const names = b0.signers.flatMap((s) => s.names)
    words = `Signed by ${[...(b0.lead?.slice(0, 1) ?? []), ...names.slice(0, 4)].join(', ')} and ${names.length - 4} more.`
  } else {
    // an amendment repealed whole says so first
    const am = spot?.path.match(/^amendment-(\d+)/)
    const repeal =
      am && changes.find((c) => c.repeals === toRoman(Number(am[1])))
    for (let k = start; k < t.blocks.length; k++) {
      const b = t.blocks[k]!
      if ('p' in b) {
        words = readToday(b.p, changes)
        break
      }
      // the Amendments: their note says what they are
      if ('note' in b && spot?.path === 'amendments') {
        words = b.note
        break
      }
      if (k > start && ('part' in b || 'signers' in b)) break
    }
    if (repeal) words = `Repealed by Amendment ${repeal.by}. ${words}`
  }
  words = words.replace(/\s+/g, ' ')
  if (words.length <= 200) return words
  const cut = words.slice(0, 200)
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:]$/, '')}…`
}

/** how a place is titled in a link's preview and a share */
export function foundingTitle(t: FoundingText, spot?: FoundingSpot) {
  return spot ? `${spot.label} — ${t.name}` : t.name
}
