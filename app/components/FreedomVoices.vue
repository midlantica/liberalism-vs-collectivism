<script setup lang="ts">
  interface Cue {
    at?: number
    text: string
  }

  interface Voice {
    id: string
    speaker: string
    occasion: string
    date: string
    videoId: string
    cues: Cue[]
  }

  const voices: Voice[] = [
    {
      id: 'henry-liberty',
      speaker: 'Patrick Henry',
      occasion: 'Second Virginia Convention',
      // no one took the speech down; William Wirt rebuilt it from listeners' memories.
      // The film: Jacob Lief as Henry in the St. John's Church Foundation's
      // reenactment, inside the church itself, 3 July 2022 (Richmond
      // Times-Dispatch, video by Alexa Welch Edlund)
      date: 'March 23, 1775 · as reconstructed by William Wirt, 1817 · re-enacted in St. John’s Church',
      videoId: 'fZDk-dz-M14',
      cues: [
        {
          text: 'Is life so dear, or peace so sweet, as to be purchased at the price of chains and slavery? Forbid it, Almighty God! I know not what course others may take; but as for me, give me liberty or give me death!',
        },
      ],
    },
    {
      id: 'thatcher-free-society',
      speaker: 'Margaret Thatcher',
      occasion: 'The Free Society',
      date: 'October 10, 1975',
      videoId: 'cVje4C1nTt0',
      cues: [
        {
          text: 'Some Socialists seem to believe that people should be numbers in a State computer. We believe they should be individuals.',
        },
        {
          text: 'We are all unequal. No one, thank heavens, is like anyone else, however much the Socialists may pretend otherwise. We believe that everyone has the right to be unequal—but to us every human being is equally important.',
        },
        {
          text: 'Engineers, miners, manual workers, shop assistants, farm workers, postmen, housewives—these are the essential foundations of our society. Without them there would be no nation.',
        },
      ],
    },
    {
      id: 'hayek-origins',
      speaker: 'Friedrich A. Hayek',
      occasion: 'On The Road to Serfdom',
      date: 'Archival interview',
      videoId: '3r4vFnPCCjU',
      // his words in this interview, checked against the video's own
      // transcript (copied to text-files/Hayek-transcript.txt), at 1:19-2:18,
      // 2:40-3:05 and 3:26-3:32. The first skips two clauses the captions
      // garble ("improved only by the idea..."). Only lines he says in the
      // video go here.
      cues: [
        {
          text: 'Already the early French Socialists were essentially totalitarians. Hitler, no less than Lenin, or Marx even, drew on what was in its consequences a totalitarian conception of government. … They would be bound to use the same compulsory methods, essentially restricting and diminishing individual freedom, always in the service of a very good purpose, of course. … Basically, there is no difference between socialism and fascism.',
        },
        {
          text: 'I did never say, as it is alleged, once you start on this track you are bound to go along to the bitter end. It was just a warning that if you tried consistently [to] follow the principles on which it is based, then it would lead to totalitarianism.',
        },
        {
          text: 'I am afraid the moral traditions are made by history. If you move in a certain direction, moral traditions change.',
        },
      ],
    },
    {
      id: 'hayek-cartoons',
      speaker: 'Friedrich A. Hayek',
      occasion: 'The Road to Serfdom, in cartoons',
      date: 'Look magazine, 1945',
      videoId: '_Uru2Yi6tyw',
      cues: [],
    },
    {
      id: 'friedman-stay-free',
      speaker: 'Milton Friedman',
      occasion: 'Free to Choose: How to Stay Free',
      date: '1980',
      videoId: '4PntXDxC9Bw',
      cues: [
        {
          text: 'You don’t have to walk these corridors very long before you begin to realize that the concentration of power in the hands of a few people, however well-intentioned, is a real threat to the freedom of the individual.',
        },
        {
          text: 'What we need is widespread public recognition that the central government should be limited to its basic functions. Voluntary cooperation—through the market and in other ways—is a far better way to solve our problems than turning them over to government.',
        },
      ],
    },
    {
      id: 'mccloskey-great-enrichment',
      speaker: 'Deirdre McCloskey',
      occasion: 'What Caused the Economic Boom of Wealth?',
      date: 'Learn Liberty, April 29, 2014',
      videoId: 'a0nsKBx77EQ',
      // her words to come: only lines she actually says in the video go here
      cues: [],
    },
    {
      id: 'sowell-free-man',
      speaker: 'Thomas Sowell',
      occasion: 'A Free Man',
      date: 'Recorded December 19, 2024',
      videoId: 'KMTWDEYsRVE',
      // his words in this interview, checked against Hoover's transcript
      // (hoover.org/research/thomas-sowell-my-life; a copy is in
      // text-files/sowell-transcript.txt). The first is the Labor Department,
      // 1960, studying the minimum wage in Puerto Rico; the second ends his
      // answer on the families of Harlem. The transcript's "welfare site" is
      // "welfare state". Only lines he says in the video go here.
      cues: [
        {
          text: 'One third of the money for the Labor Department came from administering the minimum wage law. And I suddenly realized that the people who were pushing this were not necessarily looking out for the poor. They were looking out for their own careers.',
        },
        {
          text: "You've created the welfare state, destroyed the family, and the net result: you people made a lot of people worse off while you thought you were making them better off.",
        },
      ],
    },
    {
      id: 'reagan-up-down',
      speaker: 'Ronald Reagan',
      occasion: 'A Time for Choosing',
      date: 'October 27, 1964',
      videoId: 'wpVvgNs8tqI',
      cues: [
        {
          text: 'You and I are told increasingly we have to choose between a left or right. Well I’d like to suggest there is no such thing as a left or right. There’s only an up or down: [up] man’s old-aged dream, the ultimate in individual freedom consistent with law and order, or down to the ant heap of totalitarianism.',
        },
        {
          text: 'And regardless of their sincerity, their humanitarian motives, those who would trade our freedom for security have embarked on this downward course.',
        },
      ],
    },
    {
      id: 'reagan-california',
      speaker: 'Ronald Reagan',
      occasion: 'First Inaugural Address as Governor of California',
      date: 'January 2, 1967',
      videoId: 'cUkYIrXCxz4',
      cues: [
        {
          text: 'Freedom is a fragile thing and is never more than one generation away from extinction. It is not ours by inheritance; it must be fought for and defended constantly by each generation, for it comes only once to a people. Those who have known freedom and then lost it have never known it again.',
        },
        {
          text: 'If no one among us is capable of governing himself, then who among us has the capacity to govern someone else?',
        },
        {
          text: 'Government is the people’s business, and every man, woman and child becomes a shareholder with the first penny of tax paid.',
        },
        {
          text: 'We have come to a crossroads—a time of decision. The path we follow turns away from any idea that government and those who serve it are omnipotent. It is a path impossible to follow unless we have faith in the collective wisdom and genius of the people.',
        },
      ],
    },
    {
      id: 'reagan-farewell',
      speaker: 'Ronald Reagan',
      occasion: 'Farewell Address to the Nation',
      date: 'January 11, 1989',
      videoId: 'UKVsq2daR8Q',
      cues: [
        {
          text: 'We’ve got to do a better job of getting across that America is freedom—freedom of speech, freedom of religion, freedom of enterprise. And freedom is special and rare. It’s fragile; it needs protection.',
        },
        {
          text: 'So, we’ve got to teach history based not on what’s in fashion but what’s important: why the Pilgrims came here, who Jimmy Doolittle was, and what those thirty seconds over Tokyo meant.',
        },
      ],
    },
  ]

  const current = ref(0)
  const voice = computed(() => voices[current.value]!)
  const embedUrl = computed(
    () =>
      `https://www.youtube-nocookie.com/embed/${voice.value.videoId}?rel=0&modestbranding=1`
  )

  function move(by: number) {
    current.value = (current.value + by + voices.length) % voices.length
  }

  /* ── two views: one at a time with the arrows, or every video in a grid.
        The player is taken down while the grid is open, so nothing plays on
        out of sight. ── */
  const grid = ref(false)
  const oneButton = ref<HTMLButtonElement | null>(null)
  const thumb = (v: Voice) =>
    `https://i.ytimg.com/vi/${v.videoId}/hqdefault.jpg`
  // three rows of three dots, as on any grid button
  const gridDots = [4, 10, 16].flatMap((y) =>
    [4, 10, 16].map((x) => ({ x, y }))
  )

  function showGrid(on: boolean) {
    if (on && !grid.value) $track?.('act', 'video-grid')
    grid.value = on
  }

  async function pick(i: number) {
    current.value = i
    grid.value = false
    await nextTick()
    oneButton.value?.focus({ preventScroll: true })
    // on a phone the grid is tall: bring the player back into view
    const film = filmEl.value?.getBoundingClientRect()
    if (film && (film.top < 0 || film.bottom > window.innerHeight))
      filmEl.value!.scrollIntoView({ block: 'center' })
  }

  function onKeydown(event: KeyboardEvent) {
    if (grid.value) {
      if (event.key === 'Escape') showGrid(false)
      return
    }
    if (event.key === 'ArrowLeft') move(-1)
    if (event.key === 'ArrowRight') move(1)
  }

  /* ── for /stats: which speeches people choose, and which they start. A click
        into the YouTube player moves focus into its frame, which is the only
        sign of a play a cross-site frame gives the page. ── */
  const { $track } = useNuxtApp()
  const filmEl = ref<HTMLElement | null>(null)
  const label = (v: Voice) => `${v.speaker}: ${v.occasion}`
  watch(current, () => $track?.('speech', label(voice.value)))
  function onBlur() {
    setTimeout(() => {
      const el = document.activeElement
      if (el?.tagName === 'IFRAME' && filmEl.value?.contains(el))
        $track?.('play', label(voice.value))
    })
  }
  onMounted(() => window.addEventListener('blur', onBlur))
  onUnmounted(() => window.removeEventListener('blur', onBlur))
</script>

<template>
  <div
    class="voices"
    tabindex="0"
    aria-label="Historic speeches on freedom"
    @keydown="onKeydown"
  >
    <nav class="voice-controls" aria-label="Choose a speech">
      <button
        v-show="!grid"
        type="button"
        class="voice-arrow voice-previous"
        aria-label="Previous speech"
        @click="move(-1)"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="m9.55 12l7.35 7.35q.375.375.363.875t-.388.875t-.875.375t-.875-.375l-7.7-7.675q-.3-.3-.45-.675t-.15-.75t.15-.75t.45-.675l7.7-7.7q.375-.375.888-.363t.887.388t.375.875t-.375.875z"
          />
        </svg>
      </button>

      <div class="voice-dots" :class="{ away: grid }">
        <button
          v-for="(_, i) in voices"
          :key="i"
          type="button"
          class="voice-dot"
          :class="{ active: current === i }"
          :aria-label="`Show speech ${i + 1} of ${voices.length}`"
          :aria-current="current === i ? 'true' : undefined"
          @click="current = i"
        />
      </div>

      <button
        v-show="!grid"
        type="button"
        class="voice-arrow voice-next"
        aria-label="Next speech"
        @click="move(1)"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="m9.55 12l7.35 7.35q.375.375.363.875t-.388.875t-.875.375t-.875-.375l-7.7-7.675q-.3-.3-.45-.675t-.15-.75t.15-.75t.45-.675l7.7-7.7q.375-.375.888-.363t.887.388t.375.875t-.375.875z"
          />
        </svg>
      </button>
      <div class="voice-view" role="group" aria-label="View">
        <button
          ref="oneButton"
          type="button"
          :aria-pressed="!grid"
          aria-label="One video at a time"
          title="One at a time"
          @click="showGrid(false)"
        >
          <!-- the one in front, its neighbours waiting either side -->
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="7" y="5" width="10" height="14" rx="1.2" />
            <rect x="2" y="7.5" width="3" height="9" rx="0.8" />
            <rect x="19" y="7.5" width="3" height="9" rx="0.8" />
          </svg>
        </button>
        <button
          type="button"
          :aria-pressed="grid"
          aria-label="All videos as a grid"
          title="Grid"
          @click="showGrid(true)"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect
              v-for="d in gridDots"
              :key="`${d.x}-${d.y}`"
              :x="d.x"
              :y="d.y"
              width="4"
              height="4"
              rx="0.8"
            />
          </svg>
        </button>
      </div>
    </nav>

    <ul v-if="grid" class="voice-grid">
      <li v-for="(v, i) in voices" :key="v.id">
        <button
          type="button"
          class="voice-tile"
          :aria-current="current === i ? 'true' : undefined"
          @click="pick(i)"
        >
          <span class="voice-thumb">
            <img
              :src="thumb(v)"
              alt=""
              width="480"
              height="360"
              loading="lazy"
              referrerpolicy="strict-origin-when-cross-origin"
            />
          </span>
          <span class="voice-tile-who">{{ v.speaker }}</span>
          <span class="voice-tile-what">{{ v.occasion }}</span>
        </button>
      </li>
    </ul>

    <div v-else class="voice-stage">
      <div ref="filmEl" class="voice-film">
        <iframe
          :key="voice.id"
          :src="embedUrl"
          :title="`${voice.speaker}: ${voice.occasion}`"
          loading="lazy"
          allow="
            accelerometer;
            autoplay;
            clipboard-write;
            encrypted-media;
            gyroscope;
            picture-in-picture;
            web-share;
          "
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
        />
      </div>

      <article class="voice-text" aria-live="polite">
        <header>
          <h3>{{ voice.speaker }}</h3>
          <p>{{ voice.occasion }} · {{ voice.date }}</p>
        </header>

        <div v-if="voice.cues.length" class="transcript">
          <p v-for="cue in voice.cues" :key="cue.text">{{ cue.text }}</p>
        </div>
      </article>
    </div>
  </div>
</template>

<style scoped>
  .voices {
    /* the side margin of the stage and the grid, clear of the arrows */
    --voice-inset: clamp(2.8rem, 4.5vw, 4.25rem);
    position: relative;
    width: min(100%, 76rem);
    color: var(--cream);
    outline: none;
  }
  .voices:focus-visible {
    outline: 2px solid var(--gold);
    outline-offset: 0.75rem;
  }
  .voice-stage {
    display: grid;
    grid-template-columns: minmax(0, 1.45fr) minmax(18rem, 0.85fr);
    /* the gutter between the film and its words */
    column-gap: clamp(1.25rem, 2.5vw, 2.5rem);
    aspect-ratio: 2.82 / 1;
    align-items: stretch;
    margin: 0 var(--voice-inset);
    overflow: hidden;
    border: 1px solid rgba(201, 170, 104, 0.16);
  }
  /* the film fills its column's width, never more, so it cannot spill into
     the gutter */
  .voice-film {
    align-self: center;
    aspect-ratio: 16 / 9;
    width: 100%;
    background: #000;
    box-shadow: 0 1.5rem 4rem rgba(0, 0, 0, 0.42);
  }
  .voice-film iframe {
    display: block;
    width: 100%;
    height: 100%;
    border: 0;
  }
  .voice-text {
    min-width: 0;
    min-height: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    overflow: hidden;
    padding: clamp(0.8rem, 2vw, 1.6rem) clamp(1.2rem, 2.5vw, 2.5rem)
      clamp(0.8rem, 2vw, 1.6rem) 0;
  }
  .voice-text header {
    margin-bottom: 1.25rem;
  }
  .voice-text h3 {
    margin: 0;
    font-family: var(--font-headline);
    font-size: clamp(1.25rem, 1.8vw, 1.75rem);
    font-weight: 400;
    line-height: 1;
    color: var(--cream);
  }
  .voice-text header p {
    margin: 0.5rem 0 0;
    font-family: var(--font-ui);
    font-size: 0.72rem;
    font-weight: 600;
    line-height: 1.35;
    letter-spacing: 0.08em;
    color: #9ca9c7;
  }
  .transcript {
    max-height: min(60%, 14rem);
    overflow-y: auto;
    padding-right: 0.75rem;
    scrollbar-color: #756643 transparent;
    scrollbar-width: thin;
  }
  .transcript p {
    margin: 0 0 1em;
    font-family: var(--font-body);
    font-size: clamp(0.72rem, 0.9vw, 0.88rem);
    line-height: 1.5;
    color: #cfcdc6;
  }
  /* the drop cap in the serif: Khand's capital I is a bare bar, and read
     as a rule, not a letter ("s life so dear") */
  .transcript p:first-child::first-letter {
    float: left;
    margin: 0.08em 0.1em 0 0;
    font-family: var(--font-body);
    font-weight: 700;
    font-size: 3.1em;
    line-height: 0.75;
    color: var(--gold);
  }
  .voice-controls {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    min-height: 2rem;
    margin: 0 0 0.85rem;
  }
  .voice-arrow {
    position: absolute;
    top: 50%;
    width: 2.8rem;
    height: 4.5rem;
    display: grid;
    place-items: center;
    padding: 0;
    border: 0;
    background: transparent;
    color: #b7b5ae;
    cursor: pointer;
    transform: translateY(-50%);
    transition:
      color 160ms ease,
      transform 160ms ease;
  }
  .voice-previous {
    left: 0;
  }
  .voice-next {
    right: 0;
  }
  .voice-next {
    right: 0;
  }
  .voice-arrow:hover,
  .voice-arrow:focus-visible {
    color: var(--gold-hi);
    outline: none;
    transform: translateY(-50%) scale(1.12);
  }
  .voice-arrow svg {
    width: 2rem;
    height: 2rem;
  }
  .voice-next svg {
    transform: rotate(180deg);
  }
  .voice-dots {
    grid-column: 2;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.65rem;
  }
  .voice-dot {
    width: 0.55rem;
    height: 0.55rem;
    padding: 0;
    border: 1px solid #9b927f;
    border-radius: 50%;
    background: transparent;
    cursor: pointer;
    transition:
      background 160ms ease,
      border-color 160ms ease,
      transform 160ms ease;
  }
  .voice-dot:hover,
  .voice-dot:focus-visible {
    border-color: var(--gold-hi);
    outline: none;
    transform: scale(1.2);
  }
  .voice-dot.active {
    border-color: var(--gold);
    background: var(--gold);
  }
  /* kept in place, so the grid button does not move under the finger */
  .voice-dots.away {
    visibility: hidden;
  }
  /* the switch: flush with the right edge of the stage and of the grid */
  .voice-view {
    grid-column: 3;
    justify-self: end;
    margin-right: var(--voice-inset);
    display: flex;
    gap: 2px;
    padding: 2px;
    border: 1px solid rgba(201, 170, 104, 0.35);
    border-radius: 0.45rem;
  }
  .voice-view button {
    display: grid;
    place-items: center;
    width: 1.85rem;
    height: 1.65rem;
    padding: 0;
    border: 0;
    border-radius: 0.3rem;
    background: transparent;
    color: #b7b5ae;
    cursor: pointer;
    transition:
      color 160ms ease,
      background 160ms ease;
  }
  .voice-view svg {
    width: 1.15rem;
    height: 1.15rem;
    fill: currentColor;
  }
  .voice-view button:hover {
    color: var(--gold-hi);
  }
  .voice-view button:focus-visible {
    outline: 2px solid var(--gold-hi);
    outline-offset: 1px;
  }
  .voice-view button[aria-pressed='true'] {
    color: #14120f;
    background: var(--gold);
  }

  /* ── the grid ── */
  .voice-grid {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 1.25rem 0.9rem;
    margin: 0 var(--voice-inset);
    padding: 0;
    list-style: none;
  }
  .voice-tile {
    display: block;
    width: 100%;
    padding: 0;
    border: 0;
    background: transparent;
    color: inherit;
    text-align: left;
    cursor: pointer;
  }
  .voice-thumb {
    display: block;
    aspect-ratio: 16 / 9;
    overflow: hidden;
    border: 2px solid transparent;
    border-radius: 0.75rem;
    background: #000;
    transition: border-color 160ms ease;
  }
  /* YouTube's thumbnail is 4:3 with black bars; cover crops them off */
  .voice-thumb img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition:
      transform 220ms ease,
      filter 220ms ease;
    filter: brightness(0.86);
  }
  .voice-tile:hover img,
  .voice-tile:focus-visible img {
    transform: scale(1.05);
    filter: brightness(1.08);
  }
  .voice-tile:focus-visible {
    outline: none;
  }
  .voice-tile:hover .voice-thumb,
  .voice-tile:focus-visible .voice-thumb {
    border-color: var(--gold-hi);
  }
  .voice-tile[aria-current='true'] .voice-thumb {
    border-color: var(--gold);
  }
  .voice-tile-who,
  .voice-tile-what {
    display: block;
    font-family: var(--font-ui);
    line-height: 1.2;
  }
  .voice-tile-who {
    margin-top: 0.45rem;
    font-size: 1rem;
    font-weight: 700;
    color: var(--cream);
  }
  .voice-tile-what {
    font-size: 0.85rem;
    font-weight: 500;
    color: #9ca9c7;
  }

  @media (max-width: 760px) {
    .voices {
      --voice-inset: 0px;
    }
    /* closer together, to leave the switch its room */
    .voice-dots {
      gap: 0.45rem;
    }
    .voice-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      margin: 0;
    }
    .voice-stage {
      grid-template-columns: 1fr;
      aspect-ratio: auto;
      min-height: 0;
      margin: 0;
    }
    .voice-text {
      padding: 1.4rem 1.15rem 1.2rem;
      border-top: 1px solid rgba(201, 170, 104, 0.48);
      overflow: visible;
    }
    .transcript {
      max-height: 16rem;
    }
    .voice-arrow {
      top: 20%;
      width: 2.4rem;
      height: 3.8rem;
      background: rgba(8, 7, 6, 0.68);
    }
    .voice-previous {
      left: 0.35rem;
    }
    .voice-next {
      right: 0.35rem;
    }
    .voice-arrow svg {
      width: 1.75rem;
      height: 1.75rem;
    }
  }

  /* the narrowest phones: no room beside the dots, so the switch goes above */
  @media (max-width: 374px) {
    .voice-controls {
      grid-template-columns: 1fr;
      row-gap: 0.6rem;
    }
    .voice-view {
      grid-column: 1;
      order: -1;
    }
    .voice-dots {
      grid-column: 1;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .voices,
    .voices * {
      scroll-behavior: auto;
    }
  }
</style>
