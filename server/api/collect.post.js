// Receives a visit report from app/plugins/stats.client.ts. Always answers 204, so a
// spammer probing the endpoint learns nothing about what was kept.

import {
  browserOf,
  cleanVisit,
  dayOf,
  geoOf,
  isHumanRequest,
  osOf,
  putJSON,
} from '../utils/stats.js'

export default defineEventHandler(async (event) => {
  setResponseStatus(event, 204)
  setResponseHeader(event, 'cache-control', 'no-store')
  if (!isHumanRequest(event)) return null

  const raw = await readRawBody(event, 'utf8').catch(() => '')
  if (!raw || raw.length > 24000) return null
  let body
  try {
    body = JSON.parse(raw)
  } catch {
    return null
  }

  const visit = cleanVisit(body)
  if (!visit) return null
  const ua = getHeader(event, 'user-agent') || ''
  Object.assign(visit, { br: browserOf(ua), os: osOf(ua) }, geoOf(event))

  try {
    await putJSON(`s/${dayOf(visit.st)}/${visit.sid}`, visit)
  } catch (error) {
    console.error('stats: could not store visit', error)
  }
  return null
})
