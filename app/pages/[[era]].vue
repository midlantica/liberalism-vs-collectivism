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
        target === 'spectrum' ? 'spectrum' : `era-${target}`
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

    <!-- ═══════════════ INTRODUCTION (top of page — where you start) ═══════════════ -->
    <header id="intro" class="plinth hero" data-era="intro">
      <p class="plinth-kicker">
        {{ eventCount }} moments · 5,500 years · one civilization
      </p>
      <h1 class="plinth-title">The West's Long Road to Freedom</h1>
      <p class="plinth-sub">— and the slow slide back —</p>

      <div class="plinth-text">
        <p>
          For nearly all of recorded history, the question "who rules?" had one
          answer: someone else. Kings, pharaohs, emperors — power concentrated,
          the individual owned. Liberty appeared only as a flicker: Athens for a
          century, Rome for a few, an island parliament here, a merchant
          republic there.
        </p>
        <p>
          Then, for one brief moment, an entire nation was founded on the
          opposite answer: <em>you rule yourself</em>. Government limited,
          rights unalienable, power divided and chained. This is how long it
          took to get there — and how quickly, under new names and gentler
          slogans, the old answer has been creeping back.
        </p>
        <p class="plinth-aside">
          A declaration first. This is the West's story, told from the West: the
          line that runs from Athens and Rome through England to Philadelphia,
          where limited government was worked out, lost, and fought for. Other
          civilizations have their own roads and their own tellers. This is
          ours.
        </p>
      </div>

      <FreedomAxis class="plinth-axis" />
      <p class="plinth-note">
        The timeline's spine is coloured by this axis. Watch it as you travel
        through the centuries.
      </p>

      <div class="scroll-hint">
        <span>Scroll — travel through 5,500 years</span>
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
      <p class="plinth-kicker">Full circle</p>
      <h2 class="plinth-title">The Rarest Thing in History</h2>
      <p class="plinth-sub">— and it is ours to keep, or to lose —</p>

      <div class="plinth-text">
        <p>
          Out of some 5,500 years of recorded civilization, government limited
          by the consent of free individuals has existed for a handful of
          generations, in a handful of places. It is not the default. It does
          not sustain itself. It is not guaranteed to your grandchildren.
        </p>
      </div>

      <FreedomAxis class="plinth-axis" />
      <p class="plinth-note">
        The spine was red for five thousand years and blue for a moment. Which
        way it turns next is not written anywhere. It is chosen.
      </p>

      <p class="coda-line">We must protect this inheritance.</p>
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

  /* ═══════════════ THE PLINTH — introduction and coda share one look ═══════════════ */
  .plinth {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: 6rem 1.5rem 5rem;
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
    justify-content: center;
  }
  .plinth-kicker {
    margin: 0 0 1.2rem;
    font-family: var(--font-ui);
    font-size: 0.95rem;
    font-weight: 600;
    letter-spacing: 0.3em;
    text-transform: uppercase;
    color: #a39b8a;
  }
  .plinth-title {
    margin: 0;
    max-width: 18em;
    font-family: var(--font-display);
    font-size: clamp(2.3rem, 5.6vw, 4.2rem);
    font-weight: 700;
    line-height: 1.08;
    color: #ece5d3;
  }
  .plinth-sub {
    margin: 0.6rem 0 0;
    font-family: var(--font-display);
    font-style: italic;
    font-size: clamp(1.5rem, 3.4vw, 2.5rem);
    line-height: 1.15;
    color: #b09a8a;
  }
  /* body copy: never more than about sixty characters to the line */
  .plinth-text {
    max-width: 26em;
    margin: 2.6rem auto 0;
    text-align: left;
    font-size: clamp(1.15rem, 1.7vw, 1.35rem);
  }
  .plinth-text p {
    margin: 0 0 1.1em;
    line-height: 1.6;
    color: #d3cbb9;
  }
  .plinth-text em {
    color: #ece5d3;
  }
  .plinth-aside {
    padding-left: 1em;
    border-left: 3px solid #e8d9a8;
    font-size: 0.92em;
    color: #b5ad9b !important;
  }
  .plinth-axis {
    margin-top: 3rem;
  }
  .plinth-note {
    max-width: 30em;
    margin: 1.6rem auto 0;
    font-size: clamp(1.02rem, 1.4vw, 1.15rem);
    font-style: italic;
    line-height: 1.55;
    color: #a39b8a;
  }

  .scroll-hint {
    margin-top: 3rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.2rem;
    font-family: var(--font-ui);
    font-size: 0.9rem;
    letter-spacing: 0.26em;
    text-transform: uppercase;
    color: #a39b8a;
  }
  .chevron {
    font-size: 1.4rem;
    animation: bob 2s ease-in-out infinite;
  }
  @keyframes bob {
    0%,
    100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(7px);
    }
  }

  /* ═══════════════ CODA ═══════════════ */
  .coda {
    padding-top: 8rem;
    padding-bottom: 6rem;
  }
  .coda-line {
    margin: 3.2rem 0 0;
    font-family: var(--font-display);
    font-size: clamp(1.8rem, 3.6vw, 2.6rem);
    font-style: italic;
    color: #e8d9a8;
  }
</style>
