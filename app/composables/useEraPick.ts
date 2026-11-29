/**
 * What the era rail and the introduction's time bar share: the era being
 * pointed at (lit in both places) and the era chosen there but not yet gone
 * to (half-selected in both places, after a flash).
 */
export function useEraPick() {
  const hovered = useState<string | null>('era-hovered', () => null)
  const picked = useState<string | null>('era-picked', () => null)
  /** counts the picks, so the flash replays even on the same era */
  const picks = useState('era-picks', () => 0)

  /** pointing with a mouse or the keyboard; a finger's tap is a pick */
  function point(id: string, e: Event) {
    if (e instanceof PointerEvent && e.pointerType !== 'mouse') return
    if (e.type === 'focus' && !(e.target as Element).matches(':focus-visible'))
      return
    hovered.value = id
  }
  function unpoint() {
    hovered.value = null
  }

  /** the first click chooses an era; a second click on it goes there */
  function choose(id: string) {
    if (picked.value === id) {
      picked.value = null
      document
        .getElementById(`era-${id}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }
    picked.value = id
    picks.value++
  }

  /** two quick washes of the era's colour */
  function flash(el: Element | null | undefined, colour: string) {
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      return
    const on = { boxShadow: `inset 0 0 0 12rem ${colour}`, color: '#14120f' }
    const off = {
      boxShadow: 'inset 0 0 0 12rem transparent',
      color: getComputedStyle(el).color,
    }
    el.animate([off, on, off, on, off], { duration: 900, easing: 'ease-out' })
  }

  return { hovered, picked, picks, point, unpoint, choose, flash }
}
