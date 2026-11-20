// First-party analytics for /stats. Reports to /api/collect on this site only (see
// server/api/collect.post.js). Ported from the DSA Positions site.
//
// What it records per visit: which sections were read (a [data-era] block held in the middle
// of the screen for a few seconds), how far through the Spectrum and the Leviathan the reader
// got, era-rail clicks, quote cards opened, speeches chosen and videos started, a few actions
// (Begin, saving the chart, the Reckoning poster…), outbound link clicks, active reading time,
// where the visit came from, and whether this browser has been here before (a random ID in
// localStorage). No cookies, no IP addresses, no third parties.
//
// Robots and spam: nothing is sent until a trusted human input event (scroll wheel, touch,
// mouse, key). Automated browsers (navigator.webdriver) and the site owner's own browser
// (marked when you log in to /stats) are skipped.

const OPTOUT_KEY = 'lvc-stats-optout'
const VISITOR_KEY = 'lvc-stats-visitor'
const SESSION_KEY = 'lvc-stats-session'
const SESSION_IDLE_MS = 30 * 60 * 1000
const SESSION_MAX_MS = 10 * 60 * 60 * 1000 // the server stops accepting a visit after 12 hours
const IDLE_MS = 60 * 1000 // reading time stops after a minute with no input
const SEEN_AFTER_S = 3
const STORIES = ['spectrum', 'leviathan'] as const

const BOT_UA =
  /bot\b|bot\/|crawl|spider|slurp|headless|phantom|puppeteer|playwright|selenium|lighthouse|pagespeed/i

type Counts = Record<string, number>
interface Session {
  sid: string
  vid: string
  st: number
  last: number
  isNew: boolean
  vn: number
  ref: string
  utm: string
  land: string
  dev: string
  eng: number
  nav: Counts
  lab: Record<string, string>
  out: Record<string, { n: number; l: string; s: string }>
  per: Counts
  act: Counts
  spk: Counts
  play: Counts
  seen: string[]
  far: Partial<Record<(typeof STORIES)[number], number>>
  human: boolean
}
export type TrackKind = 'person' | 'act' | 'speech' | 'play'

function readStore<T>(storage: Storage, key: string): T | null {
  try {
    return JSON.parse(storage.getItem(key) || 'null') as T | null
  } catch {
    return null
  }
}
function writeStore(storage: Storage, key: string, value: unknown) {
  try {
    storage.setItem(key, JSON.stringify(value))
  } catch {
    /* private mode or full */
  }
}
function randomId() {
  const bytes = new Uint8Array(12)
  crypto.getRandomValues(bytes)
  return Array.from(bytes, (b) => b.toString(36).padStart(2, '0'))
    .join('')
    .slice(0, 20)
}

export default defineNuxtPlugin(() => {
  const noop = (_kind: TrackKind, _value?: string) => {}
  const disabled = (() => {
    try {
      const params = new URLSearchParams(location.search)
      if (params.has('notrack')) localStorage.setItem(OPTOUT_KEY, '1')
      if (params.has('track')) localStorage.setItem(OPTOUT_KEY, '0')
      if (localStorage.getItem(OPTOUT_KEY) === '1') return true
    } catch {
      /* storage blocked: still count, as a new visitor */
    }
    return (
      navigator.webdriver === true ||
      BOT_UA.test(navigator.userAgent) ||
      !navigator.sendBeacon
    )
  })()
  if (disabled) return { provide: { track: noop } }

  const now = Date.now()

  // Visitor: persists across visits. Session: this tab, until 30 minutes idle.
  type Visitor = { id: string; first: number; visits: number }
  let visitor = readStore<Visitor>(localStorage, VISITOR_KEY)
  let session = readStore<Session>(sessionStorage, SESSION_KEY)
  if (
    !session ||
    now - session.last > SESSION_IDLE_MS ||
    now - session.st > SESSION_MAX_MS
  ) {
    const firstEver = !visitor
    if (!visitor) visitor = { id: randomId(), first: now, visits: 0 }
    visitor.visits++
    writeStore(localStorage, VISITOR_KEY, visitor)
    session = {
      sid: randomId(),
      vid: visitor.id,
      st: now,
      last: now,
      isNew: firstEver,
      vn: visitor.visits,
      ref: referrerHost(),
      utm: new URLSearchParams(location.search).get('utm_source') || '',
      land: landing(),
      dev: deviceType(),
      eng: 0,
      nav: {},
      lab: {},
      out: {},
      per: {},
      act: {},
      spk: {},
      play: {},
      seen: [],
      far: {},
      human: false,
    }
    // Save at once, so a reload before the first input continues this visit instead of starting another.
    writeStore(sessionStorage, SESSION_KEY, session)
  }
  const s = session

  let dirty = true
  let lastInput = 0
  const dwell: Counts = {}
  const lastStep: Counts = {}

  function referrerHost() {
    try {
      const host = new URL(document.referrer).hostname.replace(/^www\./, '')
      return host && host !== location.hostname.replace(/^www\./, '')
        ? host
        : ''
    } catch {
      return ''
    }
  }

  /** the section the visit began on: /spectrum → spectrum, / → intro */
  function landing() {
    const path = location.pathname.replace(/^\/+|\/+$/g, '')
    if (!path) return 'intro'
    return /^[a-z0-9-]{1,40}$/.test(path) ? path : ''
  }

  function deviceType() {
    const w = Math.min(screen.width, screen.height)
    const touch = matchMedia('(pointer: coarse)').matches
    if (touch && w < 600) return 'mobile'
    if (touch && w < 1100) return 'tablet'
    return 'desktop'
  }

  function save() {
    s.last = Date.now()
    writeStore(sessionStorage, SESSION_KEY, s)
  }

  function send() {
    if (!s.human || !dirty) return
    dirty = false
    save()
    const { human: _human, last: _last, ...report } = s
    try {
      navigator.sendBeacon(
        '/api/collect',
        new Blob([JSON.stringify(report)], { type: 'text/plain' })
      )
    } catch {
      /* ignore */
    }
  }

  function change() {
    dirty = true
    save()
  }

  /* ── labels: the rail's names for the sections, and each scroll story's step kickers ── */
  function sections() {
    return [...document.querySelectorAll<HTMLElement>('[data-era]')]
  }
  function collectLabels() {
    for (const b of document.querySelectorAll<HTMLElement>('[data-rail]')) {
      const id = b.dataset.rail
      if (id) s.lab[id] = (b.textContent || '').replace(/\s+/g, ' ').trim()
    }
    s.lab.sources = 'Sources page'
    for (const story of STORIES) {
      document
        .querySelectorAll<HTMLElement>(`#${story} .step`)
        .forEach((el, i) => {
          const kicker = el.querySelector('.step-kicker')?.textContent
          const title = el.querySelector('.step-title')?.textContent
          const text = [kicker, title]
            .map((t) => (t || '').replace(/\s+/g, ' ').trim())
            .filter(Boolean)
            .join(' · ')
          if (text) s.lab[`${story}:${i}`] = text.slice(0, 80)
        })
    }
  }

  function sectionOf(el: Element) {
    return (el.closest('[data-era]') as HTMLElement | null)?.dataset.era || ''
  }

  function linkLabel(a: HTMLAnchorElement) {
    const text = (a.textContent || '').replace(/\s+/g, ' ').trim()
    const alt = a.querySelector('img')?.alt
    return (text || alt || '').slice(0, 90)
  }

  function onHuman(event: Event) {
    if (!event.isTrusted) return
    lastInput = Date.now()
    if (!s.human) {
      s.human = true
      collectLabels()
      dirty = true
      send()
    }
  }

  function onClick(event: MouseEvent) {
    if (!event.isTrusted) return
    const target = event.target as Element | null
    const rail = target?.closest?.<HTMLElement>('[data-rail]')
    if (rail?.dataset.rail) {
      const id = rail.dataset.rail
      s.nav[id] = (s.nav[id] || 0) + 1
      change()
      return
    }
    const a = target?.closest?.<HTMLAnchorElement>('a[href]')
    if (!a) return
    let url: URL
    try {
      url = new URL(a.href, location.href)
    } catch {
      return
    }
    if (url.origin === location.origin) {
      if (url.pathname === '/sources') bump(s.act, 'sources')
      return
    }
    if (!/^https?:$/.test(url.protocol)) return
    url.hash = ''
    const key = url.href.slice(0, 300)
    const entry =
      s.out[key] || (s.out[key] = { n: 0, l: linkLabel(a), s: sectionOf(a) })
    entry.n++
    change()
    send()
  }

  function bump(map: Counts, key: string) {
    map[key] = (map[key] || 0) + 1
    change()
  }

  // Once a second: add reading time; count a section as read after a few seconds in the
  // middle of the screen; note the furthest step of a scroll story while it is on screen.
  function tick() {
    if (document.hidden || !s.human || Date.now() - lastInput > IDLE_MS) return
    s.eng++
    const mid = innerHeight / 2
    const onSources = location.pathname.replace(/\/+$/, '') === '/sources'
    const blocks: Array<[string, DOMRect | null]> = onSources
      ? [['sources', document.body.getBoundingClientRect()]]
      : sections().map((el) => [
          el.dataset.era || '',
          el.getBoundingClientRect(),
        ])
    for (const [id, r] of blocks) {
      if (!id || s.seen.includes(id)) continue
      if (!r || r.top > mid || r.bottom < mid) {
        dwell[id] = 0
        continue
      }
      dwell[id] = (dwell[id] || 0) + 1
      if (dwell[id] >= SEEN_AFTER_S) s.seen.push(id)
    }
    // a step only counts once it has held still on screen for two seconds, so
    // passing through a story on the way somewhere else (the rail's smooth
    // scroll) does not count as reading it
    for (const story of STORIES) {
      const box = document.getElementById(story)?.getBoundingClientRect()
      const on = !!box && box.top <= mid && box.bottom >= mid
      const steps = [...document.querySelectorAll(`#${story} .step`)]
      const at = on
        ? steps.findIndex((el) => el.classList.contains('current'))
        : -1
      const held = at >= 0 && at === lastStep[story]
      lastStep[story] = at
      if (held && at > (s.far[story] ?? -1)) s.far[story] = at
    }
    dirty = true
    if (s.eng % 15 === 0) save()
  }

  for (const type of [
    'wheel',
    'touchstart',
    'pointerdown',
    'pointermove',
    'keydown',
    'scroll',
  ]) {
    addEventListener(
      type,
      type === 'scroll'
        ? (event) => {
            if (lastInput) onHuman(event)
          }
        : onHuman,
      { passive: true, capture: true }
    )
  }
  document.addEventListener('click', onClick, { capture: true })
  document.addEventListener(
    'auxclick',
    (event) => {
      if (event.button === 1) onClick(event)
    },
    { capture: true }
  )
  addEventListener('beforeprint', () => {
    bump(s.act, 'print')
    send()
  })
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) send()
  })
  addEventListener('pagehide', send)
  setInterval(tick, 1000)
  // Pages are often left open; catch up every two minutes so a crash or killed tab loses little.
  setInterval(send, 120000)

  const maps: Record<TrackKind, Counts> = {
    person: s.per,
    act: s.act,
    speech: s.spk,
    play: s.play,
  }
  return {
    provide: {
      /** count something a reader did: track('person', 'Karl Marx'), track('act', 'begin') */
      track(kind: TrackKind, value?: string) {
        const map = maps[kind]
        if (!map || !value) return
        bump(map, String(value).slice(0, 80))
      },
    },
  }
})
