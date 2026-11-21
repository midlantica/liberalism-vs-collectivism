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
      occasion: 'Virginia Convention',
      date: 'March 23, 1775',
      videoId: 'qmrH_wfhrx0',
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
      cues: [
        {
          text: 'The individual knows very little. We all benefit from knowledge that no single mind possesses, communicated through traditions, institutions, and the free choices of millions of people.',
        },
        {
          text: 'A liberal society does not promise that we can design every result. It gives people room to use what they know, discover what none of us yet knows, and carry progress farther than any central authority could plan.',
        },
      ],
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
      cues: [
        {
          text: 'I was a Marxist. After taking Milton Friedman’s course, I was still a Marxist. What began to change my mind was working in government and seeing that institutions respond to their own incentives—not simply to the hopes attached to them.',
        },
        {
          text: 'The crucial question is not what policy sounds compassionate. It is what actually happens after people, with all their different knowledge and incentives, begin responding to it.',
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
          text: 'You and I are told increasingly we have to choose between a left or right. Well, I’d like to suggest there is no such thing as a left or right. There’s only an up or down: up to man’s age-old dream, the ultimate in individual freedom consistent with law and order, or down to the ant heap of totalitarianism.',
        },
        {
          text: 'And regardless of the sincerity of their humanitarian motives, those who would trade our freedom for security have embarked on this downward course.',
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

  function onKeydown(event: KeyboardEvent) {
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

      <div class="voice-dots">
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
    </nav>

    <div class="voice-stage">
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
    position: relative;
    width: min(100%, 76rem);
    color: #ece5d3;
    outline: none;
  }
  .voices:focus-visible {
    outline: 2px solid #c9aa68;
    outline-offset: 0.75rem;
  }
  .voice-stage {
    display: grid;
    grid-template-columns: minmax(0, 1.45fr) minmax(18rem, 0.85fr);
    aspect-ratio: 2.82 / 1;
    align-items: stretch;
    margin: 0 clamp(2.8rem, 4.5vw, 4.25rem);
    overflow: hidden;
    border: 1px solid rgba(201, 170, 104, 0.16);
  }
  .voice-film {
    align-self: center;
    aspect-ratio: 16 / 9;
    height: 100%;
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
    padding: clamp(0.8rem, 2vw, 1.6rem) clamp(1.2rem, 2.5vw, 2.5rem);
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
    color: #f1dfae;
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
    color: #d4ccbc;
  }
  .transcript p:first-child::first-letter {
    float: left;
    margin: 0.08em 0.1em 0 0;
    font-family: var(--font-headline);
    font-size: 3.1em;
    line-height: 0.75;
    color: #c9aa68;
  }
  .voice-controls {
    display: flex;
    align-items: center;
    justify-content: center;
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
    color: #bdb4a3;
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
    color: #f1dfae;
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
    border-color: #f1dfae;
    outline: none;
    transform: scale(1.2);
  }
  .voice-dot.active {
    border-color: #c9aa68;
    background: #c9aa68;
  }

  @media (max-width: 760px) {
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

  @media (prefers-reduced-motion: reduce) {
    .voices,
    .voices * {
      scroll-behavior: auto;
    }
  }
</style>
