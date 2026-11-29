// First-party analytics for /stats: storage, robot filtering, and the day summaries the
// dashboard reads. (Ported from the DSA Positions site's /analytics.)
//
// Storage layout (Netlify Blobs in production, .data/ on disk in dev):
//   s/<day>/<sessionId>  one record per visit, overwritten by that visit as it goes on
//   d/<day>              the summary of a finished day, written once by the dashboard
// Each visit writes only its own key and the dashboard alone writes summaries, so no two
// writers ever touch the same blob.

import { createHash, createHmac, timingSafeEqual } from 'node:crypto'
import { getStore } from '@netlify/blobs'

// Days are cut at midnight in this time zone.
export const STATS_TZ = 'America/Chicago'
// First day with data. The dashboard never looks earlier than this.
export const STATS_START = '2026-11-20'
// A visit older than this can no longer be updated, so a finished day can be summarised safely.
const MAX_VISIT_MS = 12 * 60 * 60 * 1000

const ALLOWED_HOSTS = new Set([
  'liberalism-vs-collectivism.com',
  'www.liberalism-vs-collectivism.com',
  'liberalism-vs-collectivism.netlify.app',
])

// Crawlers, link previewers, monitors, headless browsers and HTTP libraries.
export const BOT_RE =
  /bot\b|bot\/|crawl|spider|slurp|scrape|fetch|preview|headless|phantom|puppeteer|playwright|selenium|webdriver|lighthouse|pagespeed|gtmetrix|pingdom|uptime|monitor|statuscake|facebookexternalhit|meta-externalagent|embedly|quora link|vkshare|curl|wget|python|httpx|aiohttp|axios|node-fetch|undici|okhttp|java\/|go-http|libwww|perl|ruby|php\/|postman|insomnia|scrapy|apache-http|ahrefs|semrush|mj12|dotbot|petal|yandex|baidu|bytespider|gptbot|chatgpt|oai-searchbot|claude|anthropic|perplexity|ccbot|amazonbot|applebot|duckassist|cohere|diffbot|google-extended|googleother|bingpreview|adsbot|mediapartners/i

// ---------------------------------------------------------------- storage

let blobStore
function store() {
  if (!blobStore) blobStore = getStore({ name: 'stats', consistency: 'strong' })
  return blobStore
}
const devKey = (key) => `stats:${key.replaceAll('/', ':')}`

export async function putJSON(key, value) {
  if (import.meta.dev) return useStorage('data').setItem(devKey(key), value)
  await store().setJSON(key, value)
}

export async function getJSON(key) {
  if (import.meta.dev)
    return (await useStorage('data').getItem(devKey(key))) ?? null
  return store().get(key, { type: 'json' })
}

export async function listKeys(prefix) {
  if (import.meta.dev) {
    const keys = await useStorage('data').getKeys(devKey(prefix))
    return keys.map((k) => k.replace(/^stats:/, '').replaceAll(':', '/'))
  }
  const { blobs } = await store().list({ prefix })
  return blobs.map((b) => b.key)
}

// Run fn over items with at most `limit` in flight, so a long range does not open hundreds of requests.
export async function mapLimit(items, limit, fn) {
  const out = new Array(items.length)
  let next = 0
  const worker = async () => {
    while (next < items.length) {
      const i = next++
      out[i] = await fn(items[i], i)
    }
  }
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, worker)
  )
  return out
}

// ---------------------------------------------------------------- dates

const dayFmt = new Intl.DateTimeFormat('en-CA', {
  timeZone: STATS_TZ,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})
const hourFmt = new Intl.DateTimeFormat('en-US', {
  timeZone: STATS_TZ,
  hour: 'numeric',
  hourCycle: 'h23',
})

export const dayOf = (ms) => dayFmt.format(new Date(ms))
export const hourOf = (ms) => Number(hourFmt.format(new Date(ms))) % 24

// Calendar arithmetic on YYYY-MM-DD strings, done at noon UTC so DST never skips a day.
export function addDays(day, n) {
  const d = new Date(`${day}T12:00:00Z`)
  d.setUTCDate(d.getUTCDate() + n)
  return d.toISOString().slice(0, 10)
}

// ---------------------------------------------------------------- incoming visits

// Decide whether a /api/collect request came from a real browser on the real site.
export function isHumanRequest(event) {
  const ua = getHeader(event, 'user-agent') || ''
  // Every real browser's user agent starts with Mozilla/5.0; link previewers and scripts mostly don't.
  if (!ua.startsWith('Mozilla/5.0') || BOT_RE.test(ua)) return false
  // Headless Chrome names itself in the client-hint header even when it fakes its user agent.
  if (/headless/i.test(getHeader(event, 'sec-ch-ua') || '')) return false
  // Every real browser sends a language; most scripts do not.
  if (!getHeader(event, 'accept-language')) return false
  const site = getHeader(event, 'sec-fetch-site')
  if (site && site !== 'same-origin') return false
  const origin = getHeader(event, 'origin') || ''
  let host = ''
  try {
    host = new URL(origin).hostname
  } catch {
    return false
  }
  if (ALLOWED_HOSTS.has(host)) return true
  return import.meta.dev && (host === 'localhost' || host === '127.0.0.1')
}

const ID_RE = /^[a-z0-9]{16,32}$/
const SECTION_RE = /^[a-z0-9-]{1,40}$/
// a step of one of the scroll stories: "spectrum:12"
const STEP_RE = /^(spectrum|leviathan):\d{1,2}$/
const STORIES = ['spectrum', 'leviathan']
// the things a reader can do that are worth counting (see app/plugins/stats.client.ts)
const ACTIONS = new Set([
  'begin',
  'save-open',
  'save-download',
  'save-copy',
  'whole-chart',
  'poster',
  'video-grid',
  'ratchet',
  'torch',
  'sources',
  'print',
])

function cleanText(value, max) {
  if (typeof value !== 'string') return ''
  return value
    .replace(/[\u0000-\u001f\u007f<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max)
}

function cleanCount(value, max = 500) {
  const n = Math.floor(Number(value))
  return Number.isFinite(n) && n > 0 ? Math.min(n, max) : 0
}

// Copy at most `limit` entries of a {key: value} object through a per-entry cleaner.
function cleanMap(obj, limit, cleanKey, cleanValue) {
  const out = {}
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return out
  let n = 0
  for (const [rawKey, rawValue] of Object.entries(obj)) {
    if (n >= limit) break
    const key = cleanKey(rawKey)
    if (!key) continue
    const value = cleanValue(rawValue)
    if (value === null || value === 0) continue
    out[key] = value
    n++
  }
  return out
}

function cleanUrl(raw) {
  try {
    const url = new URL(raw)
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return ''
    url.hash = ''
    return url.href.slice(0, 300)
  } catch {
    return ''
  }
}

const sectionKey = (k) => (SECTION_RE.test(k) ? k : '')
const labelKey = (k) => (SECTION_RE.test(k) || STEP_RE.test(k) ? k : '')

// Turn the browser's report into a stored visit record, or null if it does not hold up.
export function cleanVisit(body, now = Date.now()) {
  if (!body || typeof body !== 'object') return null
  const { sid, vid } = body
  if (!ID_RE.test(sid || '') || !ID_RE.test(vid || '')) return null
  const st = Number(body.st)
  if (
    !Number.isFinite(st) ||
    st > now + 5 * 60 * 1000 ||
    st < now - MAX_VISIT_MS
  )
    return null

  const referrer = cleanText(body.ref, 100).toLowerCase()
  const furthest = {}
  for (const story of STORIES) {
    const n = Math.floor(Number(body.far?.[story]))
    if (Number.isFinite(n) && n >= 0 && n < 60) furthest[story] = n
  }
  return {
    sid,
    vid,
    st,
    at: now,
    isNew: body.isNew === true,
    vn: cleanCount(body.vn, 100000) || 1,
    ref: /^[a-z0-9.-]+\.[a-z]{2,}$/.test(referrer) ? referrer : '',
    utm: cleanText(body.utm, 60).toLowerCase(),
    land: SECTION_RE.test(body.land || '') ? body.land : '',
    dev: ['mobile', 'tablet', 'desktop'].includes(body.dev)
      ? body.dev
      : 'desktop',
    eng: cleanCount(body.eng, MAX_VISIT_MS / 1000),
    nav: cleanMap(body.nav, 40, sectionKey, (v) => cleanCount(v, 200)),
    lab: cleanMap(body.lab, 80, labelKey, (v) => cleanText(v, 80) || null),
    out: cleanMap(body.out, 60, cleanUrl, (v) => {
      const n = cleanCount(v?.n, 50)
      return n
        ? {
            n,
            l: cleanText(v.l, 90),
            s: SECTION_RE.test(v.s || '') ? v.s : '',
          }
        : null
    }),
    per: cleanMap(
      body.per,
      40,
      (k) => cleanText(k, 60),
      (v) => cleanCount(v, 50)
    ),
    act: cleanMap(
      body.act,
      20,
      (k) => (ACTIONS.has(k) ? k : ''),
      (v) => cleanCount(v, 100)
    ),
    spk: cleanMap(
      body.spk,
      20,
      (k) => cleanText(k, 80),
      (v) => cleanCount(v, 50)
    ),
    play: cleanMap(
      body.play,
      20,
      (k) => cleanText(k, 80),
      (v) => cleanCount(v, 50)
    ),
    seen: Array.isArray(body.seen)
      ? [...new Set(body.seen.filter((id) => SECTION_RE.test(id || '')))].slice(
          0,
          40
        )
      : [],
    far: furthest,
  }
}

export function browserOf(ua) {
  if (/edg\//i.test(ua)) return 'Edge'
  if (/opr\/|opera/i.test(ua)) return 'Opera'
  if (/samsungbrowser/i.test(ua)) return 'Samsung Internet'
  if (/firefox|fxios/i.test(ua)) return 'Firefox'
  if (/chrome|crios/i.test(ua)) return 'Chrome'
  if (/safari/i.test(ua)) return 'Safari'
  return 'Other'
}

export function osOf(ua) {
  if (/iphone|ipad|ipod/i.test(ua)) return 'iOS'
  if (/android/i.test(ua)) return 'Android'
  if (/windows/i.test(ua)) return 'Windows'
  if (/mac os x|macintosh/i.test(ua)) return 'macOS'
  if (/cros/i.test(ua)) return 'ChromeOS'
  if (/linux/i.test(ua)) return 'Linux'
  return 'Other'
}

// Netlify passes the visitor's location in x-nf-geo (base64 JSON); older runtimes use x-country.
export function geoOf(event) {
  const raw = getHeader(event, 'x-nf-geo')
  if (raw) {
    try {
      const geo = JSON.parse(Buffer.from(raw, 'base64').toString('utf8'))
      const cc = String(geo?.country?.code || '').toUpperCase()
      const region = String(geo?.subdivision?.code || '').toUpperCase()
      return {
        cc: /^[A-Z]{2}$/.test(cc) ? cc : '',
        rg: cc === 'US' && /^[A-Z]{2}$/.test(region) ? region : '',
      }
    } catch {
      /* fall through */
    }
  }
  const cc = String(getHeader(event, 'x-country') || '').toUpperCase()
  return { cc: /^[A-Z]{2}$/.test(cc) ? cc : '', rg: '' }
}

// ---------------------------------------------------------------- summaries

const ENG_BUCKETS = [10, 30, 60, 180, 600, 1800] // <10s, 10-30s, 30s-1m, 1-3m, 3-10m, 10-30m, 30m+

export function emptySummary(day) {
  return {
    v: 1,
    day,
    visits: 0,
    visitors: {},
    eng: 0,
    engHist: new Array(ENG_BUCKETS.length + 1).fill(0),
    hours: new Array(24).fill(0),
    nav: {},
    navVisits: 0,
    lab: {},
    out: {},
    outVisits: 0,
    per: {},
    perVisits: 0,
    act: {},
    spk: {},
    play: {},
    playVisits: 0,
    seen: {},
    far: { spectrum: {}, leviathan: {} },
    ref: {},
    utm: {},
    land: {},
    dev: {},
    br: {},
    os: {},
    cc: {},
    rg: {},
  }
}

const bump = (map, key, n = 1) => {
  if (key) map[key] = (map[key] || 0) + n
}

export function addVisit(sum, v) {
  sum.visits++
  // Per visitor and day: [first visit happened today, sessions today, came back after an earlier visit]
  const who = sum.visitors[v.vid] || (sum.visitors[v.vid] = [0, 0, 0])
  if (v.isNew) who[0] = 1
  who[1]++
  if (v.vn > 1) who[2] = 1
  sum.eng += v.eng
  const bucket = ENG_BUCKETS.findIndex((b) => v.eng < b)
  sum.engHist[bucket === -1 ? ENG_BUCKETS.length : bucket]++
  sum.hours[hourOf(v.st)]++
  for (const [id, n] of Object.entries(v.nav || {})) bump(sum.nav, id, n)
  if (Object.keys(v.nav || {}).length) sum.navVisits++
  Object.assign(sum.lab, v.lab || {})
  for (const [url, o] of Object.entries(v.out || {})) {
    const cur = sum.out[url] || (sum.out[url] = { n: 0, u: 0, l: o.l, s: o.s })
    cur.n += o.n
    cur.u++
    if (o.l) cur.l = o.l
    if (o.s) cur.s = o.s
  }
  if (Object.keys(v.out || {}).length) sum.outVisits++
  for (const [name, n] of Object.entries(v.per || {})) bump(sum.per, name, n)
  if (Object.keys(v.per || {}).length) sum.perVisits++
  // actions count the visits that did them, not every click
  for (const name of Object.keys(v.act || {})) bump(sum.act, name)
  for (const [name, n] of Object.entries(v.spk || {})) bump(sum.spk, name, n)
  for (const [name, n] of Object.entries(v.play || {})) bump(sum.play, name, n)
  if (Object.keys(v.play || {}).length) sum.playVisits++
  for (const id of v.seen || []) bump(sum.seen, id)
  for (const [story, n] of Object.entries(v.far || {}))
    bump(sum.far[story] || (sum.far[story] = {}), String(n))
  bump(sum.ref, v.ref || '(direct)')
  bump(sum.utm, v.utm)
  bump(sum.land, v.land)
  bump(sum.dev, v.dev)
  bump(sum.br, v.br)
  bump(sum.os, v.os)
  bump(sum.cc, v.cc || '??')
  bump(sum.rg, v.rg)
  return sum
}

export async function summarizeDay(day) {
  const keys = await listKeys(`s/${day}/`)
  const visits = await mapLimit(keys, 20, (key) =>
    getJSON(key).catch(() => null)
  )
  const sum = emptySummary(day)
  for (const v of visits) if (v) addVisit(sum, v)
  return sum
}

// A finished day's summary, computed once and kept; today and yesterday are always counted live.
export async function daySummary(day, today) {
  if (day >= addDays(today, -1)) return summarizeDay(day)
  const cached = await getJSON(`d/${day}`).catch(() => null)
  if (cached?.v === 1) return cached
  const sum = await summarizeDay(day)
  await putJSON(`d/${day}`, sum)
  return sum
}

// ---------------------------------------------------------------- dashboard login

const COOKIE = 'lvc_stats'
const COOKIE_DAYS = 30

export function statsPassword() {
  return useRuntimeConfig().statsPassword || ''
}

const sha = (text) => createHash('sha256').update(text).digest()
const sign = (password, exp) =>
  createHmac('sha256', sha(`lvc-stats:${password}`))
    .update(String(exp))
    .digest('hex')

export function passwordMatches(input) {
  const password = statsPassword()
  if (!password || typeof input !== 'string') return false
  return timingSafeEqual(sha(input), sha(password))
}

export function setLoginCookie(event) {
  const exp = Date.now() + COOKIE_DAYS * 86400000
  setCookie(event, COOKIE, `${exp}.${sign(statsPassword(), exp)}`, {
    httpOnly: true,
    secure: !import.meta.dev,
    sameSite: 'strict',
    path: '/',
    maxAge: COOKIE_DAYS * 86400,
  })
}

export function clearLoginCookie(event) {
  deleteCookie(event, COOKIE, { path: '/' })
}

export function isLoggedIn(event) {
  const password = statsPassword()
  const [exp, mac] = String(getCookie(event, COOKIE) || '').split('.')
  if (!password || !exp || !mac || Number(exp) < Date.now()) return false
  const expected = Buffer.from(sign(password, exp))
  const given = Buffer.from(mac)
  return expected.length === given.length && timingSafeEqual(expected, given)
}
