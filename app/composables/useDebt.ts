import { DEBT } from '~/data/leviathan'

/**
 * The national debt: one figure for the whole page. The page asks for
 * Treasury's latest daily total (/api/debt, "Debt to the Penny") once, as it
 * loads; the Leviathan's counter runs on from it, and every line of copy that
 * names the debt reads it too, so the words and the counter never disagree.
 * If Treasury can't be reached, the built-in figure in data/leviathan.ts.
 *
 * In the data files, write {debt} for "$40 trillion" and {Debt} for
 * "$40 Trillion" (titles). Whole trillions, rounded down, so "more than
 * {debt}" stays true until the next figure arrives.
 */
export interface Debt {
  /** Treasury's record date, YYYY-MM-DD */
  date: string
  dollars: number
  /** when that figure stood, in ms */
  at: number
  /** the past year's pace */
  perSecond: number
  /** true once Treasury's own figure is in */
  live: boolean
}

export function useDebt() {
  return useState<Debt>('debt', () => ({ ...DEBT, live: false }))
}

/** once, from the page: Treasury's figure, shared with everything below */
export async function loadDebt() {
  const debt = useDebt()
  const { data } = await useAsyncData('debt', () =>
    $fetch<Omit<Debt, 'live'>>('/api/debt').catch(() => null)
  )
  const d = data.value
  if (d && d.dollars > 1e13 && d.at > 0 && d.perSecond > 0)
    debt.value = { ...d, live: true }
}

/** "$40 trillion" */
export function trillions(dollars: number, title = false) {
  return `$${Math.floor(dollars / 1e12)} ${title ? 'Trillion' : 'trillion'}`
}

/** copy with its {debt} and {Debt} marks filled in from the shared figure */
export function useDebtCopy() {
  const debt = useDebt()
  return (text: string) =>
    text.includes('{')
      ? text
          .replace(/\{debt\}/g, trillions(debt.value.dollars))
          .replace(/\{Debt\}/g, trillions(debt.value.dollars, true))
      : text
}
