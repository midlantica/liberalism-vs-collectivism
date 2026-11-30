// ─────────────────────────────────────────────────────────────────────────────
// WHICH WAY IS UP? — the picture book, set in the site's own clothes.
//
// The WORDS live in text-files/Which-Way-Is-Up.txt and are read from it at
// build time: edit the words there, not here. This file only says how each
// page is dressed: which era it borrows its ground and masthead from, which
// picture (a key in data/images.ts), where on the road it stands.
//
// Printed by scripts/booklet-pdf.mjs from the /booklet page (dev only).
// ─────────────────────────────────────────────────────────────────────────────

import raw from '~~/text-files/Which-Way-Is-Up.txt?raw'
import type { Standing } from './march'

export type Block =
  | { kind: 'p'; lines: string[] }
  /** "Who decides?  The king." — answer '' where the reader writes it in */
  | { kind: 'qa'; items: { q: string; a: string }[] }
  | { kind: 'list'; items: string[] }

export interface BookletWords {
  n: number
  /** the label after the page number, e.g. "EGYPT" */
  label: string
  blocks: Block[]
}

const QUESTION =
  /^(Who decides(?: now)?\?|Can you say no\?|Can you leave\?)(?:\s{2,}(.*))?$/

/** the .txt, page by page; [brackets] are notes on the art and are not set */
export function parseBooklet(text: string): BookletWords[] {
  const pages: BookletWords[] = []
  let page: BookletWords | null = null
  let para: string[] = []
  const flush = () => {
    if (page && para.length) page.blocks.push({ kind: 'p', lines: para })
    para = []
  }
  for (const line of text.split('\n')) {
    const head = line.match(/^─+ PAGE (\d+)(?: · (.+?))? ─+$/)
    if (head) {
      flush()
      page = { n: Number(head[1]), label: head[2] ?? '', blocks: [] }
      pages.push(page)
      continue
    }
    // the closing rule: what follows is the to-do list, not the book
    if (/^─{12,}$/.test(line)) {
      flush()
      page = null
      continue
    }
    if (!page) continue
    const t = line.trim()
    const last = page.blocks[page.blocks.length - 1]
    const q = t.match(QUESTION)
    if (!t || t.startsWith('[')) {
      flush()
    } else if (q) {
      flush()
      const item = { q: q[1]!, a: (q[2] ?? '').replace(/^_+$/, '') }
      if (last?.kind === 'qa') last.items.push(item)
      else page.blocks.push({ kind: 'qa', items: [item] })
    } else if (t.startsWith('• ')) {
      flush()
      if (last?.kind === 'list') last.items.push(t.slice(2))
      else page.blocks.push({ kind: 'list', items: [t.slice(2)] })
    } else {
      para.push(t)
    }
  }
  flush()
  return pages
}

export type Layout =
  /** the intro's blueprint: cover, the three questions, the end */
  | 'cover'
  | 'questions'
  | 'start'
  | 'up'
  | 'back'
  /** an era page: masthead, road, picture, card */
  | 'story'
  /** the sources page */
  | 'grownups'

export interface BookletPage {
  layout: Layout
  /** which era's ground, card and masthead the page wears */
  era?: string
  /** a key in data/images.ts */
  image?: string
  /** where the picture's eye should fall when it is cropped (object-position) */
  focus?: string
  /** a figure from THE MARCH, drawn large, in place of a picture */
  figure?: Standing
  /** on the road: the year shown in the black chip */
  year?: string
  /** 0 = total state, 100 = liberty: the colour of the road on this page */
  freedom?: number
  /** the masthead's figures: who is lit (defaults to the era's common man) */
  lit?: Standing[]
}

export const PAGES: Record<number, BookletPage> = {
  1: { layout: 'cover' },
  2: { layout: 'questions' },
  3: { layout: 'start' },
  4: {
    layout: 'story',
    era: 'ancient',
    image: 'egypt',
    year: '2560 BC',
    freedom: 4,
  },
  5: {
    layout: 'story',
    era: 'ancient',
    image: 'man-ancient',
    year: '2560 BC',
    freedom: 4,
  },
  6: {
    layout: 'story',
    era: 'classical',
    image: 'athens-democracy',
    year: '450 BC',
    freedom: 30,
  },
  7: {
    layout: 'story',
    era: 'classical',
    image: 'augustus',
    focus: 'center 2%',
    year: '27 BC',
    freedom: 10,
  },
  8: {
    layout: 'story',
    era: 'medieval',
    image: 'man-medieval',
    year: '1100 AD',
    freedom: 12,
  },
  9: {
    layout: 'story',
    era: 'earlymodern',
    image: 'sun-king',
    year: '1650 AD',
    freedom: 16,
  },
  10: {
    layout: 'story',
    era: 'medieval',
    image: 'magna-carta',
    year: '1215 AD',
    freedom: 30,
    lit: ['serf'],
  },
  11: {
    layout: 'story',
    era: 'earlymodern',
    image: 'putney',
    focus: 'center 30%',
    year: '1647 AD',
    freedom: 45,
  },
  12: {
    layout: 'story',
    era: 'enlightenment',
    image: 'glorious-revolution',
    focus: 'center 20%',
    year: '1689 AD',
    freedom: 55,
    lit: ['subject'],
  },
  13: {
    layout: 'story',
    era: 'enlightenment',
    image: 'declaration',
    year: '1776 AD',
    freedom: 78,
    lit: ['free'],
  },
  14: {
    layout: 'story',
    era: 'enlightenment',
    figure: 'slave',
    year: '1800 AD',
    freedom: 40,
    lit: ['slave'],
  },
  15: {
    layout: 'story',
    era: 'industrial',
    image: 'abolition-britain',
    focus: 'center 25%',
    year: '1865 AD',
    freedom: 70,
    lit: ['free'],
  },
  16: {
    layout: 'story',
    era: 'modern',
    image: 'civil-rights-act',
    focus: 'center 40%',
    year: '1965 AD',
    freedom: 85,
    lit: ['citizen'],
  },
  17: {
    layout: 'story',
    era: 'industrial',
    image: 'steam-engine',
    year: '1900 AD',
    freedom: 88,
    lit: ['free'],
  },
  18: {
    layout: 'story',
    era: 'modern',
    image: 'man-modern-world',
    focus: 'center 30%',
    year: '1917 AD',
    freedom: 8,
    lit: ['party'],
  },
  19: {
    layout: 'story',
    era: 'modern',
    image: 'hero-modern',
    year: '1961 AD',
    freedom: 5,
    lit: ['party'],
  },
  20: {
    layout: 'story',
    era: 'modern',
    image: 'berlin-wall',
    year: '1989 AD',
    freedom: 80,
    lit: ['citizen'],
  },
  21: {
    layout: 'story',
    era: 'now',
    image: 'hero-now',
    focus: 'center 12%',
    year: 'Today',
    freedom: 60,
  },
  22: { layout: 'up' },
  23: { layout: 'grownups' },
  24: { layout: 'back' },
}

export const bookletWords = parseBooklet(raw)
