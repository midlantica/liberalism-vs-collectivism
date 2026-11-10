/**
 * Scroll-driven steps for a pinned stage beside (or above) a column of text.
 *
 * The story scrolls past the stage as ordinary blocks (`.step`). Whichever
 * block has reached the reading line is the current step. Nothing is keyed to
 * scroll distance, so a story can be read at any pace, backwards, or entered
 * half-way, and the stage — a pure function of the step number — always shows
 * the right picture.
 *
 * Before the page is interactive the step is `initial` (by convention the
 * last one: the finished picture), so a reader without scripts still gets it.
 */
export function useScrollSteps(
  storyEl: Ref<HTMLElement | null>,
  stageEl: Ref<HTMLElement | null>,
  initial: number
) {
  const step = ref(initial)

  /** where on the screen a block has to arrive to become the current step */
  function readingLine(): number {
    const stage = stageEl.value?.getBoundingClientRect()
    const h = window.innerHeight
    // side by side: a little below the middle. stacked: in the middle of the
    // space the pinned stage leaves underneath itself.
    const stacked = stage && stage.width > window.innerWidth * 0.8
    return stacked ? stage.bottom + (h - stage.bottom) * 0.55 : h * 0.6
  }

  let ticking = false
  function onScroll() {
    if (ticking) return
    ticking = true
    requestAnimationFrame(() => {
      ticking = false
      const els = storyEl.value?.querySelectorAll<HTMLElement>('.step')
      if (!els) return
      const line = readingLine()
      let current = 0
      els.forEach((el, i) => {
        if (el.getBoundingClientRect().top <= line) current = i
      })
      step.value = current
    })
  }

  /** bring step i's block to the reading line */
  function goTo(i: number) {
    storyEl.value
      ?.querySelectorAll<HTMLElement>('.step')
      [i]?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  onMounted(() => {
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    onScroll()
  })
  onUnmounted(() => {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
  })

  return { step, goTo }
}
