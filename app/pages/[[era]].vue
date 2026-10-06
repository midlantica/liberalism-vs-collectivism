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
    <header id="intro" class="hero" data-era="intro">
      <p class="hero-kicker">
        Introduction · {{ eventCount }} moments · 5,500 years
      </p>
      <h1 class="hero-title">The Long Road to Freedom</h1>
      <p class="hero-sub">— and the slow slide back —</p>

      <div class="hero-thesis">
        <p>
          For nearly all of recorded history, the question "who rules?" had one
          answer: someone else. Kings, pharaohs, emperors, and chiefs — power
          concentrated, the individual owned. Liberty, where it appeared at all,
          appeared as a flicker: Athens for a century, Rome for a few, a
          merchant republic here, an island parliament there.
        </p>
        <p>
          Then, for one brief moment, an entire nation was founded on the
          opposite answer:
          <em>you rule yourself</em>. Government limited, rights unalienable,
          power divided and chained. This site traces the whole road — how long
          it took to get there, and how quickly, under new names and gentler
          slogans, the old answer has been creeping back.
        </p>
      </div>

      <!-- the freedom axis legend -->
      <div class="axis-legend">
        <div class="axis-bar" />
        <div class="axis-labels">
          <span class="axis-left"
            >TOTAL STATE<br /><small>tyranny · collectivism</small></span
          >
          <span class="axis-right"
            >LIBERTY<br /><small>small govt · big individual</small></span
          >
        </div>
        <p class="axis-note">
          The timeline's spine is coloured by this axis. Watch its colour as you
          travel through the centuries.
        </p>
      </div>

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

    <!-- ═══════════════ THE SPECTRUM (animated finale) ═══════════════ -->
    <SpectrumFinale />

    <!-- ═══════════════ CODA (bottom of page — the present day) ═══════════════ -->
    <footer class="coda">
      <div class="coda-inner reveal">
        <h2>The Rarest Thing in History</h2>
        <p>
          Out of roughly 5,500 years of recorded civilization, government
          limited by the consent of free individuals has existed for a handful
          of generations, in a handful of places. It is not the default. It is
          not self-sustaining. It is not guaranteed to your grandchildren.
        </p>
        <p class="coda-line">We must protect this inheritance.</p>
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

  /* ═══════════════ HERO / INTRODUCTION ═══════════════ */
  .hero {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 2.5rem 1.5rem 3rem;
    background:
      radial-gradient(
        ellipse 90% 60% at 50% 0%,
        rgba(60, 80, 130, 0.18),
        transparent 65%
      ),
      radial-gradient(
        ellipse 90% 55% at 50% 100%,
        rgba(120, 30, 30, 0.16),
        transparent 65%
      ),
      linear-gradient(180deg, #16141a 0%, #171412 100%);
  }
  .hero-kicker {
    font-family: var(--font-ui);
    font-size: 0.68rem;
    font-weight: 600;
    letter-spacing: 0.3em;
    text-transform: uppercase;
    color: #8d8778;
    margin: 0 0 1rem;
  }
  .hero-title {
    margin: 0;
    font-family: var(--font-display);
    font-size: clamp(1.5rem, 3.2vw, 2.1rem);
    font-weight: 700;
    line-height: 1.15;
    color: #ece5d3;
    letter-spacing: 0.01em;
  }
  .hero-sub {
    margin: 0.35rem 0 0;
    font-family: var(--font-display);
    font-style: italic;
    font-size: clamp(1.5rem, 3.2vw, 2.1rem);
    font-weight: 400;
    line-height: 1.15;
    color: #b09a8a;
    letter-spacing: 0.01em;
  }
  .hero-thesis {
    max-width: 46rem;
    margin: 1.8rem auto 0;
    text-align: left;
  }
  .hero-thesis p {
    font-size: 0.95rem;
    line-height: 1.65;
    color: #c8c0ae;
    margin: 0 0 0.9rem;
  }

  /* freedom-axis legend */
  .axis-legend {
    width: min(30rem, 88vw);
    margin: 1.4rem auto 0;
  }
  .axis-bar {
    height: 10px;
    border-radius: 5px;
    background: linear-gradient(
      to right,
      #a32626 0%,
      #7a2f7a 50%,
      #2b6fd6 100%
    );
    box-shadow: 0 0 18px rgba(120, 70, 140, 0.35);
  }
  .axis-labels {
    display: flex;
    justify-content: space-between;
    margin-top: 0.55rem;
    font-family: var(--font-ui);
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.1em;
  }
  .axis-left {
    color: #c96a6a;
    text-align: left;
  }
  .axis-right {
    color: #7aa3e8;
    text-align: right;
  }
  .axis-labels small {
    font-weight: 400;
    letter-spacing: 0.04em;
    color: #8d8778;
    text-transform: lowercase;
  }
  .axis-note {
    margin: 0.8rem 0 0;
    font-size: 0.82rem;
    font-style: italic;
    color: #8d8778;
    text-align: center;
  }

  .scroll-hint {
    margin-top: 2.2rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.2rem;
    font-family: var(--font-ui);
    font-size: 0.7rem;
    letter-spacing: 0.26em;
    text-transform: uppercase;
    color: #8d8778;
  }
  .chevron {
    font-size: 1.2rem;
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
    padding: 7rem 1.5rem 8rem;
    text-align: center;
    background:
      radial-gradient(
        ellipse 80% 60% at 50% 30%,
        rgba(50, 80, 150, 0.14),
        transparent 70%
      ),
      #14121a;
  }
  .coda-inner {
    max-width: 40rem;
    margin: 0 auto;
  }
  .coda h2 {
    font-family: var(--font-display);
    font-size: clamp(1.8rem, 4.5vw, 2.8rem);
    color: #e6dfcf;
    margin: 0 0 1.4rem;
  }
  .coda p {
    font-size: 1.02rem;
    line-height: 1.8;
    color: #beb6a4;
    margin: 0 0 1.1rem;
  }
  .coda-line {
    margin-top: 2rem !important;
    font-family: var(--font-display);
    font-size: 1.3rem;
    font-style: italic;
    color: #e8d9a8;
  }

  /* global reveal (coda uses it) */
  .coda .reveal {
    opacity: 0;
    transform: translateY(26px);
    transition:
      opacity 0.9s ease,
      transform 0.9s ease;
  }
  .coda .reveal.visible {
    opacity: 1;
    transform: none;
  }
</style>
