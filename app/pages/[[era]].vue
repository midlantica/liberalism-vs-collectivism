<script setup lang="ts">
  import { eras } from '~/data/eras'
  import { events } from '~/data/events'

  /**
   * One continuous page, but every era is a real route:
   *   /            → the Introduction (top of the climb)
   *   /ancient     → jump straight to the Ancient World
   *   /industrial  → jump straight to the Industrial Age
   *   /spectrum    → jump straight to the animated Spectrum finale
   * As the reader scrolls, the URL quietly follows along.
   */
  definePageMeta({
    validate: (route) => {
      const p = route.params.era
      if (!p) return true
      return [
        'ancient',
        'classical',
        'medieval',
        'earlymodern',
        'enlightenment',
        'industrial',
        'modern',
        'now',
        'reckoning',
        'spectrum',
      ].includes(String(p))
    },
  })

  const route = useRoute()
  const observedEra = ref('')
  const trackFocus = ref<'both' | 'world' | 'america'>('both')

  /**
   * The Spectrum is a pinned, full-screen stage, and it takes the screen well
   * before its own section reaches the middle band the era observer watches —
   * so for a stretch of scroll the finale is filling the viewport while the
   * rail still thinks we are in the last era. That is exactly the stretch in
   * which the era rail must already be gone. So the finale reports itself
   * separately: the moment its stage is covering the screen, it IS the active
   * section, whatever the observer believes.
   */
  const spectrumPinned = ref(false)
  const activeEra = computed(() =>
    spectrumPinned.value ? 'spectrum' : observedEra.value
  )

  function onScrollSpectrum() {
    const el = document.getElementById('spectrum')
    if (!el) return
    const r = el.getBoundingClientRect()
    const h = window.innerHeight
    // the stage is pinned once the section's top has reached the top of the
    // viewport, and stays so until its tail scrolls out from under it
    spectrumPinned.value = r.top <= h * 0.25 && r.bottom >= h * 0.75
  }

  /** Eras render oldest-first: ancient at the top, today at the bottom. */
  const displayEras = eras

  /** Show the lane toggle only once the reader is inside a forked era. */
  const inForkedEra = computed(() =>
    eras.some((e) => e.id === activeEra.value && e.forked)
  )

  /**
   * The sticky era-name header is hidden on first paint (it looks odd pinned
   * to the top before the reader has done anything). Once the reader
   * actually scrolls, reveal it — and keep it visible from then on.
   */
  function onScrollDetectStart() {
    if (window.scrollY > 4) {
      document.body.classList.add('scrolled')
      window.removeEventListener('scroll', onScrollDetectStart)
    }
  }

  /** The page frame takes its colour from the era being read. */
  const chromeAccent = computed(() => {
    if (activeEra.value === 'spectrum') return '#e05252'
    if (activeEra.value === 'reckoning') return '#c8362a'
    const era = eras.find((e) => e.id === activeEra.value)
    return era ? (era.theme.chromeAccent ?? era.theme.accent) : '#e8d9a8'
  })
  watch(
    chromeAccent,
    (c) => {
      if (import.meta.client) {
        document.documentElement.style.setProperty('--chrome-accent', c)
      }
    },
    { immediate: true }
  )

  /** Keep the URL in sync with whichever section is on screen. */
  watch(activeEra, (id) => {
    if (!id) return
    const path = id === 'intro' ? '/' : `/${id}`
    if (window.location.pathname !== path) {
      history.replaceState(history.state, '', path)
    }
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', onScrollDetectStart)
    window.removeEventListener('scroll', onScrollSpectrum)
    window.removeEventListener('resize', onScrollSpectrum)
  })

  onMounted(() => {
    // Deep link straight to an era (or the finale)
    const target = route.params.era ? String(route.params.era) : ''
    if (target) {
      const el = document.getElementById(
        target === 'spectrum' || target === 'reckoning'
          ? target
          : `era-${target}`
      )
      if (el) {
        document.documentElement.style.scrollBehavior = 'auto'
        el.scrollIntoView({ block: 'start' })
        // once more after fonts/layout settle
        setTimeout(() => {
          el.scrollIntoView({ block: 'start' })
          document.documentElement.style.scrollBehavior = ''
        }, 120)
      }
      document.body.classList.add('scrolled')
    } else {
      window.addEventListener('scroll', onScrollDetectStart, { passive: true })
    }

    // Reveal-on-scroll for gates and the coda (event cards self-manage)
    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            revealObserver.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.15 }
    )
    document
      .querySelectorAll('.reveal')
      .forEach((el) => revealObserver.observe(el))

    // Track which era is on screen (for the rail + URL)
    const eraObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            observedEra.value = (entry.target as HTMLElement).dataset.era ?? ''
          }
        }
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    document
      .querySelectorAll('[data-era]')
      .forEach((el) => eraObserver.observe(el))

    // and the finale reports its own pinned state, which outranks the observer
    window.addEventListener('scroll', onScrollSpectrum, { passive: true })
    window.addEventListener('resize', onScrollSpectrum, { passive: true })
    onScrollSpectrum()
  })

  const eventCount = events.length
</script>

<template>
  <div class="site">
    <EraRail :active-era="activeEra">
      <YearOdometer v-show="activeEra !== 'spectrum'" />
    </EraRail>

    <!-- ═══════════════ INTRODUCTION — one screen, no scrolling ═══════════════ -->
    <header id="intro" class="plinth hero" data-era="intro">
      <h1 class="plinth-title">
        <span>The West’s long road to Freedom…</span>
        <span>and the slow slide back</span>
      </h1>

      <FreedomAxis
        class="plinth-axis"
        medley
        note="The timeline’s spine is coloured by this axis. Watch it as you travel through the centuries."
      >
        <div class="plinth-text">
          <p>
            For nearly all of recorded history, the question “who rules?” had
            one answer: someone else. Kings, pharaohs, emperors — power
            concentrated, the individual owned. Liberty appeared only as a
            flicker: Athens for a century, Rome for a few.
          </p>
          <p>
            Then, for one brief moment, a whole nation was founded on the
            opposite answer: <em>you rule yourself</em>. Government limited,
            rights unalienable, power divided and chained. This is how long that
            took — and how quickly, under gentler names, the old answer has been
            creeping back.
          </p>
          <p class="plinth-aside">
            A declaration first: this is the West’s story, told from the West —
            the line from Athens and Rome through England to Philadelphia. Other
            civilizations have their own roads and their own tellers. This is
            ours.
          </p>
        </div>
      </FreedomAxis>

      <div class="scroll-hint">
        <span>{{ eventCount }} moments · 5,500 years · scroll</span>
        <span class="chevron">▾</span>
      </div>
    </header>

    <!-- ═══════════════ THE TIMELINE (top = ancient, bottom = now) ═══════════════ -->
    <main>
      <EraSection
        v-for="era in displayEras"
        :key="era.id"
        :era="era"
        :track-focus="trackFocus"
      />
    </main>

    <TrackToggle v-model="trackFocus" :visible="inForkedEra" />

    <!-- ═══════════════ THE RECKONING (what the total state cost) ═══════════════ -->
    <TheReckoning />

    <!-- ═══════════════ THE SPECTRUM (animated finale) ═══════════════ -->
    <SpectrumFinale />

    <!-- ═══════════════ CODA — the page closes where it opened ═══════════════ -->
    <footer class="plinth coda">
      <h2 class="plinth-title">
        <span
          >For five thousand years,<br class="mobile-break" />
          mankind dreamed of freedom.</span
        >
        <span
          >Then, for one brief moment,<br class="mobile-break" />
          we held it in our hands.</span
        >
        <span
          >We became the freest,<br class="mobile-break" />
          most flourishing people in history.</span
        >
        <span
          >Now it is slipping away.<br class="mobile-break" />
          What will we do to keep it?</span
        >
      </h2>

      <FreedomAxis
        class="plinth-axis"
        note="The spine was red for five thousand years and blue for a moment. Which way it turns next is not written anywhere. It is chosen."
      />

      <div class="keep">
        <figure class="keep-art">
          <FreedomTemple />
          <figcaption>
            To the future and beyond — or back to the ash heap.
          </figcaption>
        </figure>
        <div class="keep-how">
          <h3>How to keep it</h3>
          <ol>
            <li>
              <b>Keep power divided.</b> Distrust anyone who wants it gathered
              in one place “just this once.”
            </li>
            <li>
              <b>Guard the words.</b> Liberal means free. Do not let it mean its
              opposite.
            </li>
            <li>
              <b>Defend the speech you hate.</b> It is the only kind that ever
              needs defending.
            </li>
            <li>
              <b>Ask what it costs, and who decides.</b> Every program is a
              brick. Count them.
            </li>
            <li>
              <b>Teach your children how rare this is.</b> Nobody misses what
              they were never told they had.
            </li>
          </ol>
        </div>
      </div>

      <PictureCredits />
    </footer>
  </div>
</template>

<style scoped>
  /* the page keeps clear of the rail's column / strip (see app.vue) */
  .site {
    padding-right: var(--rail-w);
    padding-bottom: var(--rail-h);
    /* nothing may widen the page — a phone zooms the whole site out if it does.
     (clip, not hidden: hidden would break every sticky element inside.) */
    overflow-x: clip;
  }

  /* ═══════════════ THE PLINTH — introduction and coda share one look ═══════════════
     Both are built to fit ONE screen with nothing cut off, down to a 14-inch
     laptop: sizes are tied to the height of the window as well as its width. */
  .plinth {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: clamp(1rem, 3.4vh, 2.4rem) clamp(1.2rem, 3.4vw, 3rem)
      clamp(0.6rem, 2vh, 1.4rem);
    background:
      radial-gradient(
        ellipse 90% 60% at 100% 0%,
        rgba(50, 90, 170, 0.22),
        transparent 65%
      ),
      radial-gradient(
        ellipse 90% 60% at 0% 0%,
        rgba(140, 30, 30, 0.2),
        transparent 65%
      ),
      linear-gradient(180deg, #16141a 0%, #171412 100%);
  }
  .hero {
    min-height: 100vh;
    min-height: 100svh;
  }
  /* compact coda headline: dramatic, but subordinate to the finale */
  .plinth-title {
    margin: 0;
    text-align: center;
    font-family: var(--font-headline);
    font-weight: 400;
    font-size: clamp(1.15rem, min(2.6vw, 4.3vh), 2.3rem);
    line-height: 1.02;
    letter-spacing: 0.005em;
    color: #ece5d3;
  }
  .plinth-title span {
    display: block;
  }
  .plinth-title span + span {
    margin-top: 0.18em;
    font-style: italic;
    color: #d9c9a8;
  }
  .mobile-break {
    display: none;
  }
  .plinth-axis {
    margin-top: clamp(0.9rem, 3.2vh, 2rem);
    max-width: 78rem;
  }
  /* body copy in two short columns: never near sixty characters to the line */
  .plinth-text {
    columns: 2 15rem;
    column-gap: clamp(1.2rem, 2.6vw, 2.4rem);
    /* Baskerville sets wide: a touch smaller keeps the intro on one screen */
    font-size: clamp(0.8rem, min(1.15vw, 2.05vh), 1.08rem);
  }
  .plinth-text p {
    margin: 0 0 0.8em;
    line-height: 1.42;
    color: #e6dfcf;
    break-inside: avoid;
  }
  .plinth-text em {
    color: #ece5d3;
  }
  .plinth-aside {
    padding-left: 0.8em;
    border-left: 3px solid #e8d9a8;
    color: #d0c9b8 !important;
  }

  .scroll-hint {
    margin-top: auto;
    padding-top: 0.6rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    font-family: var(--font-ui);
    font-size: 0.82rem;
    letter-spacing: 0.26em;
    text-transform: uppercase;
    color: #bfb7a5;
  }
  .chevron {
    font-size: 1.1rem;
    line-height: 1;
    animation: bob 2s ease-in-out infinite;
  }
  @keyframes bob {
    0%,
    100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(5px);
    }
  }

  /* ═══════════════ CODA ═══════════════ */
  .coda {
    min-height: 100vh;
    min-height: 100svh;
  }
  .keep {
    display: grid;
    grid-template-columns: minmax(0, 0.8fr) minmax(0, 1fr);
    align-items: center;
    gap: clamp(1.4rem, 4vw, 3.6rem);
    width: 100%;
    max-width: 62rem;
    margin-top: clamp(0.9rem, 3vh, 2rem);
  }
  .keep-art {
    margin: 0;
    max-width: min(100%, 52vh);
    justify-self: end;
  }
  .keep-art figcaption {
    margin-top: 0.5rem;
    text-align: center;
    font-style: italic;
    font-size: clamp(0.9rem, 2.2vh, 1.1rem);
    color: #d0c9b8;
  }
  .keep-how h3 {
    margin: 0 0 0.5em;
    font-family: var(--font-headline);
    font-weight: 400;
    font-size: clamp(1.5rem, 4.4vh, 2.3rem);
    color: #e8d9a8;
  }
  .keep-how ol {
    margin: 0;
    padding-left: 1.3em;
    font-size: clamp(0.95rem, min(1.4vw, 2.6vh), 1.2rem);
    line-height: 1.38;
    color: #d3cbb9;
  }
  .keep-how li {
    margin-bottom: 0.5em;
    padding-left: 0.2em;
  }
  .keep-how li::marker {
    font-family: var(--font-ui);
    font-weight: 700;
    color: #7aa8f0;
  }
  .keep-how b {
    color: #ece5d3;
  }
  .coda :deep(.credits) {
    margin-top: auto;
    padding-top: 1rem;
  }

  @media (max-width: 900px) {
    .plinth-title {
      max-width: 24rem;
      font-size: clamp(1.45rem, 6vw, 1.8rem);
      line-height: 1.12;
    }
    .plinth-title span + span {
      margin-top: 0.32em;
    }
    .mobile-break {
      display: initial;
    }
    .plinth-axis {
      margin-top: clamp(1.5rem, 5vh, 2.5rem);
    }
    .plinth-axis :deep(.axis-note) {
      max-width: 22rem;
      margin-right: auto;
      margin-bottom: 1.2rem;
      margin-left: auto;
      font-size: 0.95rem;
      line-height: 1.35;
    }
    .plinth-text {
      columns: 1;
    }
    .keep {
      grid-template-columns: 1fr;
    }
    .keep-art {
      justify-self: center;
      max-width: 22rem;
    }
  }
</style>
