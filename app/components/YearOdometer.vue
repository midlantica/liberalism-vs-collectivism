<script setup lang="ts">
  /**
   * THE YEAR — a running date at the head of the rail.
   *
   * It reads the year off whichever events are passing the middle of the
   * screen and interpolates between them, so it spins through the ancient
   * world by the century and crawls through the twentieth by the year. The
   * unevenness is the point: most of history went by with nothing to mark.
   */
  const year = ref<number | null>(null)

  let marks: HTMLElement[] = []
  let ticking = false

  function read() {
    ticking = false
    if (!marks.length) {
      marks = [...document.querySelectorAll<HTMLElement>('[data-year]')]
    }
    const mid = window.innerHeight / 2
    let before: { y: number; top: number } | null = null
    let after: { y: number; top: number } | null = null
    for (const el of marks) {
      const top = el.getBoundingClientRect().top
      const y = Number(el.dataset.year)
      if (top <= mid) {
        if (!before || top > before.top) before = { y, top }
      } else if (!after || top < after.top) {
        after = { y, top }
      }
    }
    if (!before) {
      year.value = null // still in the introduction
    } else if (!after) {
      year.value = before.y
    } else {
      const f = (mid - before.top) / (after.top - before.top || 1)
      year.value = before.y + (after.y - before.y) * f
    }
  }

  function onScroll() {
    if (ticking) return
    ticking = true
    requestAnimationFrame(read)
  }

  onMounted(() => {
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    read()
  })
  onUnmounted(() => {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
  })

  const shown = computed(() => {
    if (year.value === null) return { n: '3500', era: 'BC' }
    const y = year.value
    // the further back, the coarser our knowledge — and the faster it turns
    const step = y < -1000 ? 10 : y < 0 ? 5 : 1
    const r = Math.round(y / step) * step
    if (r <= 0) return { n: String(Math.max(1, -r)), era: 'BC' }
    return { n: String(Math.min(r, new Date().getFullYear())), era: 'AD' }
  })
</script>

<template>
  <div class="odometer" aria-live="off">
    <span class="od-label">The year</span>
    <span class="od-year">
      <b>{{ shown.n }}</b>
      <i>{{ shown.era }}</i>
    </span>
  </div>
</template>

<style scoped>
  .odometer {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.1rem;
    padding: 1rem 0.3rem 0.85rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }
  .od-label {
    font-family: var(--font-ui);
    font-size: 0.58rem;
    font-weight: 600;
    letter-spacing: 0.3em;
    text-transform: uppercase;
    color: #aca594;
  }
  .od-year {
    display: flex;
    align-items: baseline;
    gap: 0.3rem;
    font-family: var(--font-display);
    color: #ece5d3;
  }
  .od-year b {
    font-size: 1.35rem;
    font-weight: 700;
    line-height: 1.1;
    font-variant-numeric: tabular-nums;
  }
  .od-year i {
    font-family: var(--font-ui);
    font-style: normal;
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    color: #b09a8a;
  }

  /* on a phone the rail is a strip: the year sits at its left end */
  @media (max-width: 900px) {
    .odometer {
      height: 100%;
      justify-content: center;
      padding: 0 0.7rem;
      border-bottom: none;
      border-right: 1px solid rgba(255, 255, 255, 0.1);
    }
    .od-label {
      display: none;
    }
    .od-year b {
      font-size: 1.1rem;
    }
    .od-year i {
      font-size: 0.56rem;
    }
  }
</style>
