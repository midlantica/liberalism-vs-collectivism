// ─────────────────────────────────────────────────────────────────────────────
// SOURCES TEXT — reads United-States-Eras-Sources.txt into something a page
// can render. The .txt stays the one copy of the sources; edit it, not this.
//
// The file's shape:
//   preamble            title, "Checked <date>.", the ✓ ✎ ○ legend,
//                       "What is NOT sourced here:" and its • bullets
//   ────────────
//   MAIN SOURCES        "[KEY]  text", continued on indented lines
//   ────────────
//   eras                "1776–1860  Founding of the US", then entries that
//                       start with ✓ ✎ or ○, continued on indented lines
//   ────────────
//   SCOREBOARD          plain headings, then indented "label: text" entries
// ─────────────────────────────────────────────────────────────────────────────

export type Mark = '✓' | '✎' | '○' | ''

export interface SourceEntry {
  mark: Mark
  text: string
  /** indented follow-on lines that start a sentence of their own: "Was: …", "Note: …" */
  notes: string[]
}

export interface SourceSection {
  id: string
  heading: string
  /** the years, for an era section */
  years?: string
  entries: SourceEntry[]
}

export interface SourcesDoc {
  checked: string
  legend: { mark: Mark; text: string }[]
  notSourced: string[]
  keys: { key: string; text: string }[]
  eras: SourceSection[]
  scoreboard: SourceSection[]
}

const MARKS = ['✓', '✎', '○']
const SEPARATOR = /\n\s*─{10,}\s*\n/

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[–—]/g, '-')
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')

/** Collect "start line + indented continuation lines" into entries. */
function entries(
  lines: string[],
  isStart: (l: string) => boolean
): SourceEntry[] {
  const out: SourceEntry[] = []
  for (const raw of lines) {
    const line = raw.trimEnd()
    if (!line.trim()) continue
    if (isStart(line)) {
      const t = line.trim()
      const mark = (MARKS.includes(t[0]!) ? t[0] : '') as Mark
      out.push({ mark, text: mark ? t.slice(1).trim() : t, notes: [] })
    } else if (out.length) {
      const e = out[out.length - 1]!
      const t = line.trim()
      if (/^(Was|Note):/.test(t)) e.notes.push(t)
      else if (e.notes.length) e.notes[e.notes.length - 1] += ' ' + t
      else e.text += ' ' + t
    }
  }
  return out
}

export function parseSources(raw: string): SourcesDoc {
  const [pre = '', keysBlock = '', erasBlock = '', boardBlock = ''] =
    raw.split(SEPARATOR)

  const preLines = pre.split('\n')
  const checked = (preLines.find((l) => l.startsWith('Checked ')) ?? '')
    .replace(/^Checked\s+/, '')
    .replace(/\.$/, '')
  const legend = preLines
    .map((l) => l.trim())
    .filter((l) => MARKS.includes(l[0]!) && /^\S\s{2,}/.test(l))
    .map((l) => ({ mark: l[0] as Mark, text: l.slice(1).trim() }))
  const nsAt = preLines.findIndex((l) => l.startsWith('What is NOT sourced'))
  const notSourced = entries(nsAt < 0 ? [] : preLines.slice(nsAt + 1), (l) =>
    l.startsWith('• ')
  ).map((e) => e.text.replace(/^•\s*/, ''))

  const keys = entries(
    keysBlock.split('\n').filter((l) => !l.startsWith('MAIN SOURCES')),
    (l) => /^\[[A-Z]+\]/.test(l)
  ).map((e) => {
    const m = e.text.match(/^\[([A-Z]+)\]\s*(.*)$/)!
    return { key: m[1]!, text: m[2]! }
  })

  // eras: a heading line is "YYYY–YYYY  Title"
  const eras: SourceSection[] = []
  const eraHead = /^(\d{4}–\d{4}(?:\.\.\.)?)\s{2,}(.+)$/
  let buf: string[] = []
  const flushEra = () => {
    const s = eras[eras.length - 1]
    if (s) s.entries = entries(buf, (l) => MARKS.includes(l[0]!))
    buf = []
  }
  for (const line of erasBlock.split('\n')) {
    const m = line.match(eraHead)
    if (m) {
      flushEra()
      eras.push({
        id: 'us-eras-' + slug(m[1]!),
        years: m[1]!,
        heading: m[2]!.trim(),
        entries: [],
      })
    } else buf.push(line)
  }
  flushEra()

  // scoreboard: unindented lines are headings; entries start with a mark or "  label:"
  const scoreboard: SourceSection[] = []
  buf = []
  const flushBoard = () => {
    const s = scoreboard[scoreboard.length - 1]
    if (s)
      s.entries = entries(
        buf,
        (l) => MARKS.includes(l[0]!) || /^ {2}(?! )[^:]{1,24}:/.test(l)
      )
    buf = []
  }
  for (const line of boardBlock.split('\n')) {
    if (line.startsWith('SCOREBOARD') || !line.trim()) {
      buf.push(line)
      continue
    }
    if (/^[A-Z][^✓✎○]/.test(line) && !/^\s/.test(line)) {
      flushBoard()
      scoreboard.push({
        id: 'us-eras-' + slug(line),
        heading: line.trim(),
        entries: [],
      })
    } else buf.push(line)
  }
  flushBoard()

  return { checked, legend, notSourced, keys, eras, scoreboard }
}

// ── inline links ─────────────────────────────────────────────────────────────

export type Piece =
  | { kind: 'text'; text: string }
  | { kind: 'url'; text: string; href: string }
  | { kind: 'key'; text: string; href: string }

const URL_RE =
  /\b(?:https?:\/\/)?(?:[a-z0-9-]+\.)+(?:gov|org|com|edu|net)(?:\/[^\s),;]*)?/gi
const KEY_RE = /\[([A-Z]+)(?=[\s\]])[^\]]*\]/g

/** Split a line of source text into plain text, web links and [KEY] references. */
export function pieces(text: string, knownKeys: Set<string>): Piece[] {
  const hits: { at: number; end: number; piece: Piece }[] = []
  for (const m of text.matchAll(URL_RE)) {
    let t = m[0]
    while (/[.,]$/.test(t)) t = t.slice(0, -1)
    const href = /^https?:/.test(t) ? t : 'https://' + t
    hits.push({
      at: m.index!,
      end: m.index! + t.length,
      piece: { kind: 'url', text: t, href },
    })
  }
  for (const m of text.matchAll(KEY_RE)) {
    if (!knownKeys.has(m[1]!)) continue
    hits.push({
      at: m.index!,
      end: m.index! + m[0].length,
      piece: { kind: 'key', text: m[0], href: '#src-' + m[1]!.toLowerCase() },
    })
  }
  hits.sort((a, b) => a.at - b.at)
  const out: Piece[] = []
  let i = 0
  for (const h of hits) {
    if (h.at < i) continue
    if (h.at > i) out.push({ kind: 'text', text: text.slice(i, h.at) })
    out.push(h.piece)
    i = h.end
  }
  if (i < text.length) out.push({ kind: 'text', text: text.slice(i) })
  return out
}
