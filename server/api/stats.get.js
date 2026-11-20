// Numbers for the /stats dashboard. Needs the login cookie.

import {
  addDays,
  dayOf,
  daySummary,
  emptySummary,
  isLoggedIn,
  mapLimit,
  STATS_START,
} from '../utils/stats.js'

const RANGES = { 1: 1, 7: 7, 30: 30, 90: 90, 365: 365 }
const MAPS = [
  'nav',
  'per',
  'act',
  'spk',
  'play',
  'seen',
  'ref',
  'utm',
  'land',
  'dev',
  'br',
  'os',
  'cc',
  'rg',
]

function top(map, limit = 15) {
  return Object.entries(map)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
}

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'cache-control', 'no-store')
  setResponseHeader(event, 'x-robots-tag', 'noindex, nofollow')
  if (!isLoggedIn(event))
    throw createError({ statusCode: 401, statusMessage: 'Log in first' })

  const span = RANGES[Number(getQuery(event).days)] || 30
  const today = dayOf(Date.now())
  const days = []
  for (let i = span - 1; i >= 0; i--) {
    const day = addDays(today, -i)
    if (day >= STATS_START) days.push(day)
  }

  const sums = await mapLimit(days, 10, (day) => daySummary(day, today))

  // Fold the days into one total. Visitors are merged by ID so someone who came on three days counts once.
  const total = emptySummary('range')
  const people = new Map() // vid -> { isNew, cameBack }
  const daily = []
  for (const sum of sums) {
    let fresh = 0
    let back = 0
    for (const [vid, [isNew, , cameBack]] of Object.entries(sum.visitors)) {
      if (isNew) fresh++
      else back++
      const p = people.get(vid) || { isNew: false, cameBack: false }
      p.isNew ||= Boolean(isNew)
      p.cameBack ||= Boolean(cameBack)
      people.set(vid, p)
    }
    daily.push({
      day: sum.day,
      visitors: fresh + back,
      new: fresh,
      returning: back,
      visits: sum.visits,
    })
    total.visits += sum.visits
    total.eng += sum.eng
    sum.engHist.forEach((n, i) => {
      total.engHist[i] = (total.engHist[i] || 0) + n
    })
    sum.hours.forEach((n, i) => {
      total.hours[i] += n
    })
    total.navVisits += sum.navVisits
    total.outVisits += sum.outVisits
    total.perVisits += sum.perVisits
    total.playVisits += sum.playVisits
    Object.assign(total.lab, sum.lab)
    for (const key of MAPS) {
      for (const [k, n] of Object.entries(sum[key] || {}))
        total[key][k] = (total[key][k] || 0) + n
    }
    for (const [story, hist] of Object.entries(sum.far || {})) {
      const into = total.far[story] || (total.far[story] = {})
      for (const [step, n] of Object.entries(hist))
        into[step] = (into[step] || 0) + n
    }
    for (const [url, o] of Object.entries(sum.out)) {
      const cur =
        total.out[url] || (total.out[url] = { n: 0, u: 0, l: o.l, s: o.s })
      cur.n += o.n
      cur.u += o.u
      if (o.l) cur.l = o.l
    }
  }

  let newVisitors = 0
  let newCameBack = 0
  for (const p of people.values()) {
    if (p.isNew) newVisitors++
    if (p.isNew && p.cameBack) newCameBack++
  }

  return {
    today,
    span,
    start: STATS_START,
    totals: {
      visitors: people.size,
      newVisitors,
      returningVisitors: people.size - newVisitors,
      newCameBack,
      visits: total.visits,
      avgEngaged: total.visits ? Math.round(total.eng / total.visits) : 0,
      navVisits: total.navVisits,
      outVisits: total.outVisits,
      perVisits: total.perVisits,
      playVisits: total.playVisits,
      reachedEnd: total.seen.fight || 0,
    },
    daily,
    hours: total.hours,
    engHist: total.engHist,
    labels: total.lab,
    seen: total.seen,
    far: total.far,
    nav: top(total.nav, 25),
    people: top(total.per, 25),
    actions: total.act,
    speeches: top(total.spk, 20),
    plays: top(total.play, 20),
    outlinks: Object.entries(total.out)
      .sort((a, b) => b[1].n - a[1].n)
      .slice(0, 25)
      .map(([url, o]) => ({
        url,
        clicks: o.n,
        visits: o.u,
        label: o.l,
        section: o.s,
      })),
    referrers: top(total.ref),
    campaigns: top(total.utm),
    landings: top(total.land),
    devices: top(total.dev),
    browsers: top(total.br),
    systems: top(total.os),
    countries: top(total.cc),
    states: top(total.rg),
  }
})
