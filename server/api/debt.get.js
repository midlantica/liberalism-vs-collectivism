// The national debt for the Leviathan's running counter, from the Treasury's
// own daily figure ("Debt to the Penny", Fiscal Data API: free, no key).
//
// Treasury publishes one total per business day, as of the close of the day
// before. The counter starts from that and runs on at the pace of the past
// year, so between updates it is an estimate, but one that is reset to the
// official number every day. Cached for six hours: the figure only changes
// once a day.

const API =
  'https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v2/accounting/od/debt_to_penny'
const DAY = 24 * 3600 * 1000

async function record(query) {
  const res = await $fetch(API, {
    query: {
      fields: 'record_date,tot_pub_debt_out_amt',
      sort: '-record_date',
      'page[size]': 1,
      ...query,
    },
    timeout: 8000,
  })
  const row = res?.data?.[0]
  const dollars = Number(row?.tot_pub_debt_out_amt)
  if (!row?.record_date || !(dollars > 1e13))
    throw new Error('unexpected Treasury response')
  return { date: row.record_date, dollars }
}

/** close of business in Washington, roughly, on a YYYY-MM-DD record date */
const closeOf = (date) => Date.parse(`${date}T21:00:00Z`)

export default defineCachedEventHandler(
  async (event) => {
    try {
      const now = await record({})
      const yearAgo = new Date(closeOf(now.date) - 365 * DAY)
        .toISOString()
        .slice(0, 10)
      const then = await record({ filter: `record_date:lte:${yearAgo}` })
      const seconds = (closeOf(now.date) - closeOf(then.date)) / 1000
      return {
        date: now.date,
        dollars: now.dollars,
        at: closeOf(now.date),
        perSecond: (now.dollars - then.dollars) / seconds,
        source: 'U.S. Treasury, Debt to the Penny',
      }
    } catch (err) {
      // the page falls back to its built-in estimate
      throw createError({ statusCode: 502, statusMessage: String(err) })
    }
  },
  { name: 'debt', getKey: () => 'latest', maxAge: 6 * 3600, swr: true }
)
