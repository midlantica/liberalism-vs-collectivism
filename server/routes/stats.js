// /stats: the login form, or the dashboard once logged in. POST logs in or out.
// The password is the NUXT_STATS_PASSWORD environment variable (set in Netlify), never the repo.

import {
  clearLoginCookie,
  isLoggedIn,
  passwordMatches,
  setLoginCookie,
  statsPassword,
} from '../utils/stats.js'
import { dashboardPage, loginPage } from '../utils/stats-page.js'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'cache-control', 'no-store')
  setResponseHeader(event, 'x-robots-tag', 'noindex, nofollow')
  setResponseHeader(event, 'referrer-policy', 'no-referrer')
  setResponseHeader(event, 'x-frame-options', 'DENY')
  const method = event.method

  if (method === 'POST') {
    const form = await readBody(event).catch(() => ({}))
    if (form?.action === 'logout') {
      clearLoginCookie(event)
      return sendRedirect(event, '/stats', 303)
    }
    if (passwordMatches(form?.password)) {
      setLoginCookie(event)
      return sendRedirect(event, '/stats', 303)
    }
    // Slow down guessing.
    await new Promise((resolve) => setTimeout(resolve, 800))
    setResponseStatus(event, 401)
    return htmlResponse(event, loginPage('That password is wrong.'))
  }

  if (method !== 'GET' && method !== 'HEAD') {
    setResponseStatus(event, 405)
    return null
  }
  if (!statsPassword())
    return htmlResponse(
      event,
      loginPage(
        'The stats have no password set yet. Add NUXT_STATS_PASSWORD in Netlify.',
        true
      )
    )
  return htmlResponse(event, isLoggedIn(event) ? dashboardPage() : loginPage())
})

async function htmlResponse(event, html) {
  setResponseHeader(event, 'content-type', 'text/html; charset=utf-8')
  return await html
}
