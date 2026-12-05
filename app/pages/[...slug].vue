<script setup lang="ts">
  import { eras } from '~/data/eras'
  import { events } from '~/data/events'
  import { images } from '~/data/images'
  import { SECTIONS } from '~/data/sections'
  import {
    foundingAt,
    foundingExcerpt,
    foundingTitle,
  } from '~/utils/foundingLinks'

  /** for the footer's link to the picture credits on the Sources page */
  const pictureCount = Object.keys(images).length

  /* the national debt, asked of Treasury once for the whole page: the
     Leviathan's counter and every line that names the debt share it */
  await loadDebt()

  /**
   * One continuous page, but every era is a real route:
   *   /            → the Introduction (top of the climb)
   *   /ancient     → jump straight to the Ancient World
   *   /industrial  → jump straight to the Industrial Age
   *   /spectrum    → jump straight to the animated Spectrum finale
   *   /leviathan   → jump straight to the Leviathan
   * As the reader scrolls, the URL quietly follows along.
   *
   * And every place in the founding texts is one too, opening its sheet over
   * the top of the page: /constitution, /constitution/article-1/section-8,
   * /bill-of-rights/amendment-2 (utils/foundingLinks.ts has them all).
   */
  definePageMeta({
    validate: (route) => {
      const s = ([] as string[]).concat(route.params.slug ?? [])
      if (!s.length) return true
      if (s.length === 1 && SECTIONS.includes(s[0]!)) return true
      return !!foundingAt(s)
    },
  })

  const route = useRoute()
  const slug = ([] as string[]).concat(route.params.slug ?? [])
  /** the era or closing section the address names, if it names one */
  const sectionAsked =
    slug.length === 1 && SECTIONS.includes(slug[0]!) ? slug[0]! : ''
  /** the founding text, and the place in it, the address names */
  const docAsked = sectionAsked ? undefined : foundingAt(slug)

  /* a link to a place in a founding text previews as that place: its name,
     and its first words as they read today */
  if (docAsked) {
    const title = `${foundingTitle(docAsked.text, docAsked.spot)} · The Long Road to Freedom`
    const description = foundingExcerpt(docAsked.text, docAsked.spot)
    useSeoMeta({
      title,
      description,
      ogTitle: title,
      ogDescription: description,
    })
  }
  const observedEra = ref('')
  const trackFocus = ref<'both' | 'world' | 'america'>('both')

  /**
   * The Spectrum and the Leviathan are pinned, full-screen stages, and each
   * takes the screen well before its own section reaches the middle band the
   * era observer watches — so for a stretch of scroll a stage is filling the
   * viewport while the rail still thinks we are in the section before. So
   * they report themselves separately: the moment a stage is covering the
   * screen, it IS the active section, whatever the observer believes.
   */
  const PINNED = ['spectrum', 'leviathan']
  const pinnedSection = ref('')
  const activeEra = computed(() => pinnedSection.value || observedEra.value)

  function onScrollPinned() {
    const h = window.innerHeight
    // a stage is pinned once its section's top has reached the top of the
    // viewport, and stays so until its tail scrolls out from under it
    pinnedSection.value =
      PINNED.find((id) => {
        const r = document.getElementById(id)?.getBoundingClientRect()
        return !!r && r.top <= h * 0.25 && r.bottom >= h * 0.75
      }) ?? ''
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
    if (activeEra.value === 'leviathan') return '#e0703a'
    if (activeEra.value === 'reckoning') return '#c8362a'
    if (activeEra.value === 'dream') return '#d4a13a'
    if (activeEra.value === 'fight') return '#7aa8f0'
    const era = eras.find((e) => e.id === activeEra.value)
    return era ? (era.theme.chromeAccent ?? era.theme.accent) : '#d4a13a'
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

  /**
   * Keep the URL in sync with whichever section is on screen, or, while a
   * founding text is open, with the place in it being read.
   */
  const { here: docHere, openFounding } = useFounding()
  const sectionPath = computed(() =>
    !activeEra.value
      ? ''
      : activeEra.value === 'intro'
        ? '/'
        : `/${activeEra.value}`
  )
  watch([sectionPath, docHere], () => {
    const path = docHere.value ?? sectionPath.value
    if (!path) return
    if (window.location.pathname + window.location.search !== path) {
      history.replaceState(history.state, '', path)
    }
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', onScrollDetectStart)
    window.removeEventListener('scroll', onScrollPinned)
    window.removeEventListener('resize', onScrollPinned)
  })

  onMounted(() => {
    // Deep link to a founding text: the page waits at the top behind it, so
    // closing it starts the story from the beginning
    if (docAsked) {
      openFounding(docAsked.text.id, {
        part: docAsked.spot?.path,
        signed: route.query.as === 'signed',
        marked: route.query.changes === 'shown',
      })
    }

    // Deep link straight to an era (or the finale)
    const target = sectionAsked
    if (target) {
      const el = document.getElementById(
        ['spectrum', 'leviathan', 'reckoning', 'dream', 'fight'].includes(
          target
        )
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

    // and the pinned stages report their own state, which outranks the observer
    window.addEventListener('scroll', onScrollPinned, { passive: true })
    window.addEventListener('resize', onScrollPinned, { passive: true })
    onScrollPinned()
  })

  const eventCount = events.length

  /* the intro's two counts, answered by the last screen: there is no year
     zero, so 3500 BC to AD 1776 is 5,275 years */
  const theirYears = 1776 + 3500 - 1
  const ourYears = new Date().getFullYear() - 1776

  /* the essay names the debt with the same figure as every other line */
  const debt = useDebt()
</script>

<template>
  <div class="site">
    <EraRail :active-era="activeEra">
      <YearOdometer />
    </EraRail>

    <!-- the one quote card: the intro's faces and the timeline's portraits open it -->
    <VoiceCard />
    <!-- the one walk-through: a card with a gallery (data/galleries.ts) opens it -->
    <GalleryTour />

    <!-- ═══════════════ INTRODUCTION — 5,500 years in one band ═══════════════ -->
    <IntroBand id="intro" data-era="intro" :moments="eventCount" />

    <!-- ═══════════════ THE TIMELINE (top = ancient, bottom = now) ═══════════════ -->
    <main>
      <template v-for="era in displayEras" :key="era.id">
        <EraSection :era="era" :track-focus="trackFocus" />
        <!-- the two words in the name, said where the road forks: after the
             Founders, before the French Revolution -->
        <TwoWords
          v-if="era.id === 'enlightenment'"
          id="two-words"
          data-era="enlightenment"
        />
      </template>
    </main>

    <TrackToggle v-model="trackFocus" :visible="inForkedEra" />

    <!-- ═══════════════ THE SPECTRUM (animated finale) ═══════════════ -->
    <SpectrumFinale />

    <!-- ═══════════════ THE LEVIATHAN (what the slide does to a people) ═══════════════ -->
    <LeviathanFinale />

    <!-- ═══════════════ THE RECKONING (where the slide ends: what the total state cost) ═══════════════ -->
    <TheReckoning />

    <!-- ═══════════════ THE DREAM OF FREEDOM ═══════════════ -->
    <section id="dream" class="coda-declaration" data-era="dream">
      <EraStickyHeader
        name="The Dream of Freedom"
        detail="Voices across the generations"
        accent="#d4a13a"
      />
      <div class="dream-content">
        <h2 class="declaration">
          <span class="declaration-first">
            Mankind dreamed of <em>freedom</em> for five thousand years.
          </span>
        </h2>

        <FreedomVoices />
      </div>
    </section>

    <!-- ═══════════════ THE FIGHT FOR FREEDOM ═══════════════ -->
    <footer id="fight" class="plinth coda" data-era="fight">
      <EraStickyHeader
        name="The Fight for Freedom"
        detail="The work of every generation"
        accent="#7aa8f0"
      />
      <!-- the closing essay: kept in sync with Fight-for-Freedom.txt -->
      <article class="fight">
        <p class="fight-kicker">
          <span class="nobr"
            >{{ theirYears.toLocaleString('en-US') }} years of someone
            else</span
          >
          · <span class="nobr">{{ ourYears }} years of you</span>
        </p>
        <h2 class="fight-title">
          <span>Freedom was not defeated.</span>{{ ' ' }}
          <span>It was betrayed.</span>
        </h2>

        <div class="fight-essay">
          <p>
            For five thousand years the answer to "who rules?" was someone else.
            Pharaohs, emperors, kings, commissars: the names changed, the answer
            never did. Then a few stubborn Englishmen, and their even more
            stubborn cousins across the Atlantic, wrote down the opposite answer
            and dared the world to stop them. <em>You do.</em>
          </p>
          <p>
            It worked. It worked better than anything in the history of the
            species. For the first time a man could grow rich by serving his
            neighbor instead of robbing him, and the poor of the whole world
            climbed out behind him. The freest people on Earth became the
            richest, the most inventive and the most generous. They were no
            better than other peoples: every people had conquered, and every
            people had kept slaves. What was new was a civilization that came to
            call it wrong, and then stopped it, at its own cost. They hunted the
            slave trade off the seas. With an awkward ally in Stalin, they broke
            the Nazis. They beat the Soviets, and hundreds of millions walked
            out of the prison states and into the light.
          </p>
          <p>
            It was no fluke. Freedom beats Collectivism every time. A free
            people heeds real economic signals: a price says what is scarce, a
            loss says what is wasted, and people free to act put it right.
            Collectivism overrides the signals and crushes the spirit that would
            answer them. It misallocates on a massive scale, and in the end
            there is no hiding it. It can win for a while. But every intrusion
            on freedom handicaps it, and pushed far enough it brings mass
            poverty, and then famines that kill by the million.
          </p>
          <p class="fight-turn turn-warn">
            Nobody could beat freedom in the open. So they stopped trying.
          </p>
          <p>
            The collectivists lost the argument, again and again, so they went
            around it. They began in the 1920s and 1930s, and in 1967 a German
            student radical gave the plan its name:
            <strong>the Long March Through the Institutions</strong>. The
            schools, the universities, the newsrooms, the bureaucracies, the
            churches. One appointment, one syllabus, one style guide at a time.
            Patient, polite and relentless. All told, it took only four or five
            generations to upend what had taken thousands of years to build.
          </p>
          <blockquote>
            "All organizations that are not actually
            <span class="nobr">right-wing</span> will over time become
            <span class="nobr">left-wing</span>."
            <cite>
              O’Sullivan’s First Law
              <span
                >(often confused with Robert Conquest’s laws of politics)</span
              >
            </cite>
          </blockquote>
          <p>
            They lied about what they were building. The income tax of 1913 was
            sold as a levy on the rich, starting at one percent; five years
            later the top rate was 77. They renamed everything. Socialism became
            progress, spending became investment, censorship became safety, envy
            became equity. They took our word, liberal, and wore it.
          </p>
          <p>
            And they taught us to be ashamed of what worked. Thrift became
            greed. The family became a patriarchy. Love of country became
            bigotry. Merit became privilege. The Founders became nothing but
            slaveholders, as if theirs were not the very words used to end
            slavery.
          </p>
          <p class="fight-turn turn-warn">
            We were not conquered. We were talked out of it.
          </p>
          <p>
            Every one of their revolutions begins by cutting the thread. The
            Jacobins started the calendar again at Year One. The Bolsheviks
            dynamited Moscow's great cathedral. Mao sent the Red Guards to smash
            the Four Olds, old customs, old culture, old habits, old ideas, and
            they dug up the graves at Confucius's birthplace. In Cambodia the
            clock was set back to what the world came to call Year Zero. A
            people who remember can compare. A people cut off from their past
            can be told anything.
          </p>
          <p class="fight-turn turn-warn">
            It is not only our past they burn. It is everyone's.
          </p>
          <p>
            China's, Russia's, Cambodia's, Tibet's: every culture Collectivism
            has reached, it has tried to wipe clean and begin again. Ours is
            only the latest, the richest, and the one with the most to lose.
          </p>
          <p>
            Civilizations rarely fall in a day. They burn slowly, and the people
            inside are the last to smell the smoke. Look around. The cradles are
            emptying: Americans now have about 1.6 children per woman, below the
            2.1 it takes to carry on, and much of Europe and East Asia has far
            fewer. The debt passes {{ trillions(debt.dollars) }}, a bill left
            for children we are not having. In 2022 only 13 percent of American
            eighth graders were proficient in their own country's history. A
            people that does not know its story cannot defend it. It cannot even
            tell when it is gone.
          </p>
          <p class="fight-turn turn-warn">
            This is not history. It is happening now, in front of us.
          </p>
          <p>
            We know where that road ends, because we have counted the graves: as
            many as a hundred million in a single century, from Ukraine to
            Cambodia, killed by an idea worked out in the reading room of the
            British Museum. Every one of them was promised paradise.
          </p>
          <p>
            Collectivism has one answer for everything: one party, one truth,
            one history that begins today. Freedom has room for many. Under it a
            Lutheran church, a synagogue, a Hindu temple and a Chinese grocer
            can share one street, and each keep its own songs, its own prayers
            and its own memory. That is not weakness. It is the best arrangement
            anyone has found for the peoples of the world to live side by side
            as equals, and keep what is theirs, without one of them being
            slaughtered for the sake of the rest.
          </p>
          <p class="fight-turn">
            But a betrayal is not a defeat. What was taught can be taught again.
            What was renamed can be called by its name. What was taken by
            stealth can be taken back in the open.
          </p>
          <p class="fight-turn turn-call">
            So fight. Not with rifles. With something harder to find.
          </p>
        </div>

        <ol class="fight-orders">
          <li>
            <b>Keep power divided.</b> Distrust anyone who wants it gathered in
            one place "just this once."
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
            <b>Ask what it costs, and who decides.</b> Every program is a brick.
            Count them.
          </li>
          <li>
            <b>Raise a family.</b> No program can stand in for the people who
            were never born.
          </li>
          <li>
            <b>Teach your children how rare this is.</b> Nobody misses what they
            were never told they had.
          </li>
          <li>
            <b>Keep the thread.</b> Read the old books, all of them, ours and
            everyone else's. Continuity is the one thing they cannot abide.
          </li>
        </ol>

        <!-- the old books, starting with our own: the full texts -->
        <FoundingTexts />

        <div class="fight-essay">
          <p>
            The men of 1776 pledged their lives, their fortunes and their sacred
            honor. We are asked for far less: attention, a little courage, some
            backbone at the dinner table, the school board and the ballot box.
            They climbed out of five thousand years of someone else. We can
            climb back.
          </p>
          <!-- verbatim from the Reagan Library's transcript -->
          <blockquote>
            "You and I are told increasingly we have to choose between a left or
            right. Well I'd like to suggest there is no such thing as a left or
            right. There's only an up or down: [up] man's old-aged dream, the
            ultimate in individual freedom consistent with law and order, or
            down to the ant heap of totalitarianism. And regardless of their
            sincerity, their humanitarian motives, those who would trade our
            freedom for security have embarked on this downward course."
            <cite>
              Ronald Reagan
              <span>“A Time for Choosing,” October 27, 1964</span>
            </cite>
          </blockquote>
        </div>

        <p class="fight-last">Not left. Not right. <span>Up.</span></p>
      </article>

      <!-- the site's small print, well clear of the last line -->
      <div class="site-foot">
        <p>
          <NuxtLink to="/sources"
            >Sources for every figure on this site</NuxtLink
          >
          <span aria-hidden="true"> · </span>
          <NuxtLink to="/sources#pictures"
            >Picture credits ({{ pictureCount }})</NuxtLink
          >
        </p>
        <!-- legal lines go here, one <p> each -->
      </div>
    </footer>
  </div>
</template>

<style scoped>
  /* the small print: a plain line at the very foot of the page */
  .site-foot {
    margin-top: auto;
    padding: clamp(4rem, 14vh, 8rem) clamp(1.2rem, 3.4vw, 3rem) 1.4rem;
    text-align: center;
    font-family: var(--font-ui);
    font-size: 0.8rem;
    letter-spacing: 0.06em;
    color: #7d776b;
  }
  .site-foot p {
    margin: 0 0 0.3rem;
  }
  .site-foot a {
    color: #9e9c95;
    text-decoration: none;
  }
  .site-foot a:hover {
    color: var(--gold);
    text-decoration: underline;
  }
  /* on a phone, clear of the Top button floating over the corner */
  @media (max-width: 900px) {
    .site-foot {
      padding-bottom: 4.6rem;
    }
  }
  /* the page keeps clear of the rail's column / strip (see app.vue) */
  .site {
    padding-left: var(--rail-w);
    padding-bottom: var(--rail-h);
    /* nothing may widen the page — a phone zooms the whole site out if it does.
     (clip, not hidden: hidden would break every sticky element inside.) */
    overflow-x: clip;
  }

  /* ═══════════════ THE PLINTH — the coda's ground ═══════════════
     Built to fit ONE screen with nothing cut off, down to a 14-inch laptop:
     sizes are tied to the height of the window as well as its width. (The
     introduction has its own look now: IntroBand.vue.) */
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
  /* ═══════════════ THE CHOICE — a full-screen typographic pause ═══════════════ */
  .coda-declaration {
    min-height: 100vh;
    min-height: 100svh;
    background:
      radial-gradient(
        ellipse 70% 65% at 75% 20%,
        rgba(67, 82, 137, 0.2),
        transparent 70%
      ),
      linear-gradient(135deg, #160f11 0%, #11141e 58%, #0d1018 100%);
  }
  .dream-content {
    min-height: 100vh;
    min-height: 100svh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: clamp(0.75rem, 1.8vh, 1.4rem);
    padding: clamp(8rem, 15vh, 10rem) clamp(1.4rem, 5vw, 5rem)
      clamp(2rem, 4.5vh, 4rem);
  }
  .declaration {
    position: relative;
    top: -1em;
    width: min(100%, 76rem);
    margin: 0 0 -0.65em;
    font-family: var(--font-headline);
    font-weight: 400;
    text-align: center;
    color: var(--cream);
  }
  .declaration > span {
    display: block;
  }
  .declaration-first {
    font-size: clamp(1.454rem, min(2.372vw, 3.672vh), 2.41rem);
    line-height: 1.1;
    text-wrap: balance;
  }
  .declaration-first em {
    color: var(--gold-hi);
  }

  /* ═══════════════ CODA ═══════════════ */
  .coda {
    min-height: 100vh;
    min-height: 100svh;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    padding: 0;
  }
  /* ── the closing essay: one column, read like a speech ── */
  .fight {
    /* the essay's headline and its last line: always a step below the
       section's masthead (EraStickyHeader), and above the turns */
    --fight-head: clamp(1.25rem, 2.5vw, 2.1rem);
    max-width: 36rem;
    margin: 0 auto;
    padding: clamp(8rem, 16vh, 10rem) clamp(1.2rem, 4vw, 2rem)
      clamp(1rem, 3vh, 2.4rem);
  }
  .fight-kicker {
    margin: 0;
    text-align: center;
    font-family: var(--font-ui);
    font-size: clamp(0.78rem, 1.15vw, 0.9rem);
    font-weight: 600;
    letter-spacing: 0.26em;
    text-transform: uppercase;
    color: var(--gold);
  }
  .fight-title {
    margin: 0.35em 0 1.25em;
    text-align: center;
    font-family: var(--font-headline);
    font-size: var(--fight-head);
    font-weight: 600;
    line-height: 1.1;
    color: var(--cream);
    text-wrap: balance;
  }
  /* each sentence on a line of its own, where it fits */
  .fight-title span {
    display: inline-block;
  }
  .fight-essay p {
    margin: 0 0 1.05em;
    font-family: var(--font-body);
    font-size: clamp(0.98rem, 1.3vw, 1.05rem);
    line-height: 1.7;
    color: #dddbd4;
    text-wrap: pretty;
  }
  .fight-essay em {
    font-style: normal;
    font-weight: 600;
    color: #8fb4f0;
  }
  /* the other side's plan, by its own name, in the colour of the warnings */
  .fight-essay strong {
    font-weight: 700;
    color: #e98080;
  }
  /* the turns of the argument: the essay's own serif, a step up, in colour */
  .fight-essay .fight-turn {
    margin: 1.4em 0;
    font-family: var(--font-body);
    font-size: clamp(1.1rem, 1.6vw, 1.25rem);
    font-weight: 600;
    line-height: 1.45;
    color: var(--cream);
    text-wrap: balance;
  }
  .fight-essay .turn-warn {
    color: #e98080;
  }
  .fight-essay .turn-call {
    color: #8fb4f0;
  }
  .fight blockquote {
    margin: 1.6em 0;
    padding: 0.15rem 0 0.15rem 1rem;
    border-left: 2px solid rgba(122, 168, 240, 0.62);
    font-family: var(--font-body);
    /* the quote leads, at the size of the essay; who said it, and the
       footnote to that, step down from it */
    font-size: clamp(0.98rem, 1.3vw, 1.05rem);
    line-height: 1.5;
    color: #dcdad3;
    text-wrap: balance;
  }
  .nobr {
    white-space: nowrap;
  }
  .fight cite {
    display: block;
    margin-top: 0.6em;
    font-family: var(--font-ui);
    font-size: 0.78em;
    font-style: normal;
    font-weight: 700;
    line-height: 1.3;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #8eb2eb;
  }
  .fight cite span {
    display: block;
    margin-top: 0.1em;
    font-size: 0.92em;
    font-weight: 500;
    letter-spacing: 0.02em;
    text-transform: none;
    color: #a4a29b;
    text-wrap: balance;
  }
  /* the six orders: numbered, in two columns where there is room */
  .fight-orders {
    counter-reset: order;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.7rem;
    margin: 0.4rem 0 2rem;
    padding: 0;
    list-style: none;
  }
  .fight-orders li {
    counter-increment: order;
    position: relative;
    padding: 0.8rem 0.95rem 0.85rem 2.5rem;
    border: 1px solid rgba(122, 168, 240, 0.18);
    border-radius: 8px;
    background: rgba(30, 44, 80, 0.22);
    font-family: var(--font-body);
    font-size: 0.9rem;
    line-height: 1.5;
    color: #cdcbc4;
    text-wrap: pretty;
  }
  .fight-orders li::before {
    content: counter(order);
    position: absolute;
    left: 0.95rem;
    top: 0.72rem;
    font-family: var(--font-headline);
    font-size: 1.3rem;
    font-weight: 600;
    line-height: 1;
    color: #7aa8f0;
  }
  .fight-orders b {
    display: block;
    margin-bottom: 0.15rem;
    font-family: var(--font-headline);
    font-size: 1.08em;
    font-weight: 600;
    line-height: 1.2;
    color: var(--cream);
  }
  /* the last word: the axis the whole site argues for */
  .fight-last {
    margin: 1.6em 0 0;
    text-align: center;
    font-family: var(--font-headline);
    font-size: var(--fight-head);
    font-weight: 600;
    line-height: 1;
    color: var(--cream);
  }
  .fight-last span {
    background: linear-gradient(180deg, #a9c6ff 0%, #4c86e0 100%);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }

  @media (max-width: 900px) {
    .fight {
      padding-top: 6.5rem;
    }
    .fight-orders {
      grid-template-columns: 1fr;
    }
  }
</style>
